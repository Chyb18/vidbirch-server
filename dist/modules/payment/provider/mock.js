"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockPaymentProvider = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const crypto = require("crypto");
/**
 * 本地模拟支付 Provider（当前项目唯一支付通道）
 * ------------------------------------------------------------------
 * 按用户决策，本项目不使用聚合支付/真实收款，只跑模拟支付流程：
 *   - 不产生任何真实扣款，不连接外部网关；
 *   - 成功 / 失败是两条物理独立的回调路由，签名里绑定 outcome，不可串用；
 *   - 回调必须验签（HMAC-SHA256）+ 5 分钟时效 + nonce 防重放；
 *   - 查单恒为未支付：订单状态必须由回调驱动，客户端不能自己判定成功；
 *   - 渠道信息对用户端明确标注 sandbox，收银台展示「不产生真实扣款」。
 *
 * 安全边界：密钥只存在服务端（可用 PAYMENT_MOCK_SECRET 覆盖），永不下发前端。
 */
const TTL_MS = 5 * 60 * 1000;
const SECRET_ENV = 'PAYMENT_MOCK_SECRET';
const DEFAULT_SECRET = 'vidbirch-local-mock-payment-secret-v1';
/** 已消费的 nonce → 过期时间；进程内防重放即可，重启后回调已过 TTL */
const usedNonce = new Map();
function secret() {
    return process.env[SECRET_ENV] || DEFAULT_SECRET;
}
function canonical(payload) {
    return Object.keys(payload)
        .filter(k => k !== 'sign')
        .sort()
        .map(k => `${k}=${payload[k]}`)
        .join('&');
}
function sign(payload) {
    return crypto
        .createHmac('sha256', secret())
        .update(canonical(payload))
        .digest('hex');
}
function safeEqual(a, b) {
    const x = Buffer.from(String(a));
    const y = Buffer.from(String(b));
    return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function pruneNonce(now) {
    for (const [k, expire] of usedNonce) {
        if (expire <= now)
            usedNonce.delete(k);
    }
}
let MockPaymentProvider = class MockPaymentProvider {
    constructor() {
        this.name = 'mock';
    }
    /** 后台自检信息（脱敏，不含密钥明文） */
    check() {
        return {
            enabled: true,
            ready: true,
            missing: [],
            mode: '模拟支付（mock）',
            channel: 'mock',
            secretSource: process.env[SECRET_ENV] ? '环境变量' : '内置本地密钥',
            ttlSeconds: Math.round(TTL_MS / 1000),
            note: '不产生真实扣款；成功与失败回调各自独立验签',
        };
    }
    async createOrder(order) {
        const now = Date.now();
        const tradeNo = `MOCK${order.orderNo}`;
        const makeAction = (outcome) => {
            const payload = {
                orderNo: order.orderNo,
                outcome,
                amount: order.amount,
                ts: now,
                nonce: crypto.randomUUID(),
            };
            return {
                url: `/open/payment/notify/mock/${outcome}`,
                body: { ...payload, sign: sign(payload) },
            };
        };
        return {
            providerOrderNo: tradeNo,
            payParams: {
                type: 'mock',
                orderNo: order.orderNo,
                amount: order.amount,
                productName: order.productName,
                providerOrderNo: tradeNo,
                expiresAt: now + TTL_MS,
                demo: true,
                // 两条独立回调：前端只负责提交，结果以服务端订单状态为准
                actions: {
                    success: makeAction('success'),
                    fail: makeAction('fail'),
                },
            },
        };
    }
    /** 查单恒未支付：模拟支付只认回调，避免客户端本地假装成功 */
    async queryOrder() {
        return { paid: false };
    }
    async closeOrder() {
        return true;
    }
    /**
     * 回调解析：签名 → 时效 → nonce → outcome 与路由绑定。
     * 重复 nonce 返回 duplicated=true，由 service 幂等忽略，不重复发货。
     */
    async parseNotify(body, _headers, expectedOutcome) {
        const p = { ...(body || {}) };
        const provided = String(p.sign || '');
        if (!provided)
            throw new core_2.CoolCommException('模拟支付回调缺少签名');
        if (!safeEqual(provided, sign(p))) {
            throw new core_2.CoolCommException('模拟支付回调签名校验失败');
        }
        const outcome = p.outcome === 'fail' ? 'fail' : 'success';
        if (expectedOutcome && outcome !== expectedOutcome) {
            throw new core_2.CoolCommException('模拟支付回调结果与路由不匹配');
        }
        if (p.outcome !== 'success' && p.outcome !== 'fail') {
            throw new core_2.CoolCommException('模拟支付回调结果类型非法');
        }
        const ts = Number(p.ts);
        const now = Date.now();
        if (!Number.isFinite(ts) || now - ts > TTL_MS || ts - now > 60 * 1000) {
            throw new core_2.CoolCommException('模拟支付回调已过期（超过 5 分钟）');
        }
        pruneNonce(now);
        const nonce = String(p.nonce || '');
        if (!nonce)
            throw new core_2.CoolCommException('模拟支付回调缺少 nonce');
        if (usedNonce.has(nonce)) {
            return {
                orderNo: String(p.orderNo || ''),
                paid: false,
                outcome,
                duplicated: true,
                raw: p,
            };
        }
        usedNonce.set(nonce, ts + TTL_MS);
        const orderNo = String(p.orderNo || '');
        if (!orderNo)
            throw new core_2.CoolCommException('模拟支付回调缺少订单号');
        const amount = Number(p.amount);
        return {
            orderNo,
            paid: outcome === 'success',
            amount: Number.isFinite(amount) ? amount : undefined,
            outcome,
            tradeNo: `MOCK_TRADE_${orderNo}`,
            failReason: outcome === 'fail' ? p.failReason || '模拟支付未完成' : undefined,
            raw: p,
        };
    }
};
exports.MockPaymentProvider = MockPaymentProvider;
exports.MockPaymentProvider = MockPaymentProvider = __decorate([
    (0, core_1.Provide)()
], MockPaymentProvider);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibW9jay5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3BheW1lbnQvcHJvdmlkZXIvbW9jay50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7QUFBQSx5Q0FBeUM7QUFDekMsNENBQXNEO0FBQ3RELGlDQUFpQztBQVVqQzs7Ozs7Ozs7Ozs7R0FXRztBQUNILE1BQU0sTUFBTSxHQUFHLENBQUMsR0FBRyxFQUFFLEdBQUcsSUFBSSxDQUFDO0FBQzdCLE1BQU0sVUFBVSxHQUFHLHFCQUFxQixDQUFDO0FBQ3pDLE1BQU0sY0FBYyxHQUFHLHVDQUF1QyxDQUFDO0FBRS9ELDZDQUE2QztBQUM3QyxNQUFNLFNBQVMsR0FBRyxJQUFJLEdBQUcsRUFBa0IsQ0FBQztBQUU1QyxTQUFTLE1BQU07SUFDYixPQUFPLE9BQU8sQ0FBQyxHQUFHLENBQUMsVUFBVSxDQUFDLElBQUksY0FBYyxDQUFDO0FBQ25ELENBQUM7QUFFRCxTQUFTLFNBQVMsQ0FBQyxPQUE0QjtJQUM3QyxPQUFPLE1BQU0sQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDO1NBQ3hCLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsS0FBSyxNQUFNLENBQUM7U0FDekIsSUFBSSxFQUFFO1NBQ04sR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLElBQUksT0FBTyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUM7U0FDOUIsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDO0FBQ2YsQ0FBQztBQUVELFNBQVMsSUFBSSxDQUFDLE9BQTRCO0lBQ3hDLE9BQU8sTUFBTTtTQUNWLFVBQVUsQ0FBQyxRQUFRLEVBQUUsTUFBTSxFQUFFLENBQUM7U0FDOUIsTUFBTSxDQUFDLFNBQVMsQ0FBQyxPQUFPLENBQUMsQ0FBQztTQUMxQixNQUFNLENBQUMsS0FBSyxDQUFDLENBQUM7QUFDbkIsQ0FBQztBQUVELFNBQVMsU0FBUyxDQUFDLENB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