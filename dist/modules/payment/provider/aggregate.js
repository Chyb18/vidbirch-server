"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AggregatePaymentProvider = exports.DEFAULT_AGGREGATE_CONFIG = void 0;
exports.aggregateSign = aggregateSign;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const axios_1 = require("axios");
const crypto = require("crypto");
const config_1 = require("../../vidbirch/service/config");
/** 默认协议（易支付系聚合收银台）。后台「聚合支付配置」可整段覆盖。 */
exports.DEFAULT_AGGREGATE_CONFIG = {
    enabled: false,
    label: '聚合支付',
    gateway: '',
    mchId: '',
    apiKey: '',
    signType: 'MD5',
    payType: '',
    createPath: '/submit.php',
    createMethod: 'POST',
    queryPath: '/api.php?act=order',
    notifyUrl: '',
    returnUrl: '',
    fields: {
        mchId: 'pid',
        outTradeNo: 'out_trade_no',
        amount: 'money',
        name: 'name',
        notifyUrl: 'notify_url',
        returnUrl: 'return_url',
        type: 'type',
        sign: 'sign',
        signType: 'sign_type',
    },
    resp: {
        payUrl: 'payurl',
        qrcode: 'qrcode',
        tradeNo: 'trade_no',
        code: 'code',
        codeSuccess: '1',
        msg: 'msg',
    },
    notify: {
        statusField: 'trade_status',
        successValues: ['TRADE_SUCCESS', 'SUCCESS', 'success'],
        orderNoField: 'out_trade_no',
        tradeNoField: 'trade_no',
        amountField: 'money',
        mchIdField: 'pid',
        signField: 'sign',
    },
    query: {
        statusField: 'status',
        paidValues: ['1', 'TRADE_SUCCESS', 'SUCCESS', 'success'],
        codeField: 'code',
        codeSuccess: '1',
    },
};
const CONFIG_KEY = 'pay.aggregate';
function str(v, fallback = '') {
    return v === undefined || v === null || v === '' ? fallback : String(v);
}
function arr(v, fallback) {
    return Array.isArray(v) && v.length ? v.map(String) : fallback;
}
/** 支持 "data.payurl" 这类点路径取值 */
function pick(obj, path) {
    if (!obj || !path)
        return undefined;
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}
function publicOrigin() {
    return (process.env.PUBLIC_DOMAIN || '').replace(/\/+$/, '');
}
function mask(v) {
    if (!v)
        return '';
    if (v.length <= 6)
        return `${v.slice(0, 2)}***`;
    return `${v.slice(0, 3)}***${v.slice(-3)}`;
}
/**
 * 标准签名：参数按 key 升序、排除 sign / sign_type 与空值，拼成 k=v&...，
 * MD5 模式末尾直接拼 API_KEY 后取 md5；HMAC-SHA256 模式以 API_KEY 做 HMAC。
 */
function aggregateSign(params, apiKey, signType, exclude = []) {
    const skip = new Set(['sign', 'sign_type', ...exclude].filter(Boolean));
    const keys = Object.keys(params)
        .filter(k => !skip.has(k) && params[k] !== '' && params[k] !== undefined && params[k] !== null)
        .sort();
    const raw = keys.map(k => `${k}=${params[k]}`).join('&');
    if (signType === 'HMAC-SHA256') {
        return crypto.createHmac('sha256', apiKey).update(raw).digest('hex');
    }
    return crypto.createHash('md5').update(raw + apiKey).digest('hex');
}
function safeEqual(a, b) {
    const x = Buffer.from(String(a));
    const y = Buffer.from(String(b));
    return x.length === y.length && crypto.timingSafeEqual(x, y);
}
let AggregatePaymentProvider = class AggregatePaymentProvider {
    constructor() {
        this.name = 'aggregate';
    }
    /**
     * 配置优先级：后台 pay.aggregate JSON → 环境变量覆盖（密钥可不入库）→ 默认值补齐。
     * 每次读取都走 DB，后台改完即时生效，无需重启。
     */
    async config() {
        var _a, _b;
        let stored = null;
        try {
            stored = await this.configService.json(CONFIG_KEY);
        }
        catch (_c) {
            stored = null;
        }
        if (!stored || typeof stored !== 'object')
            stored = {};
        const d = exports.DEFAULT_AGGREGATE_CONFIG;
        const cfg = {
            enabled: stored.enabled === true,
            label: str(stored.label, d.label),
            gateway: str(stored.gateway, d.gateway).replace(/\/+$/, ''),
            mchId: str(stored.mchId, d.mchId),
            apiKey: str(stored.apiKey, d.apiKey),
            signType: (stored.signType === 'HMAC-SHA256' ? 'HMAC-SHA256' : 'MD5'),
            payType: str(stored.payType, d.payType),
            createPath: str(stored.createPath, d.createPath),
            createMethod: stored.createMethod === 'GET' ? 'GET' : 'POST',
            queryPath: str(stored.queryPath, d.queryPath),
            notifyUrl: str(stored.notifyUrl, d.notifyUrl),
            returnUrl: str(stored.returnUrl, d.returnUrl),
            fields: { ...d.fields, ...(stored.fields || {}) },
            resp: { ...d.resp, ...(stored.resp || {}) },
            notify: { ...d.notify, ...(stored.notify || {}) },
            query: { ...d.query, ...(stored.query || {}) },
        };
        cfg.notify.successValues = arr((_a = stored.notify) === null || _a === void 0 ? void 0 : _a.successValues, d.notify.successValues);
        cfg.query.paidValues = arr((_b = stored.query) === null || _b === void 0 ? void 0 : _b.paidValues, d.query.paidValues);
        // 环境变量覆盖：便于生产用密钥管理，不落数据库
        const env = process.env;
        if (env.AGG_PAY_ENABLED !== undefined)
            cfg.enabled = env.AGG_PAY_ENABLED === 'true';
        if (env.AGG_PAY_LABEL)
            cfg.label = env.AGG_PAY_LABEL;
        if (env.AGG_PAY_GATEWAY)
            cfg.gateway = env.AGG_PAY_GATEWAY.replace(/\/+$/, '');
        if (env.AGG_PAY_MCH_ID)
            cfg.mchId = env.AGG_PAY_MCH_ID;
        if (env.AGG_PAY_API_KEY)
            cfg.apiKey = env.AGG_PAY_API_KEY;
        if (env.AGG_PAY_SIGN_TYPE === 'HMAC-SHA256')
            cfg.signType = 'HMAC-SHA256';
        if (env.AGG_PAY_PAY_TYPE !== undefined)
            cfg.payType = env.AGG_PAY_PAY_TYPE;
        if (env.AGG_PAY_CREATE_PATH)
            cfg.createPath = env.AGG_PAY_CREATE_PATH;
        if (env.AGG_PAY_CREATE_METHOD === 'GET')
            cfg.createMethod = 'GET';
        if (env.AGG_PAY_QUERY_PATH)
            cfg.queryPath = env.AGG_PAY_QUERY_PATH;
        if (env.AGG_PAY_NOTIFY_URL)
            cfg.notifyUrl = env.AGG_PAY_NOTIFY_URL;
        if (env.AGG_PAY_RETURN_URL)
            cfg.returnUrl = env.AGG_PAY_RETURN_URL;
        return cfg;
    }
    /** 缺失项：用于后台自检与「未配置时明确报错」 */
    missing(cfg) {
        const list = [];
        if (!cfg.gateway)
            list.push('网关地址 gateway');
        if (!cfg.mchId)
            list.push('商户号 mchId');
        if (!cfg.apiKey)
            list.push('密钥 apiKey');
        if (!this.notifyUrlOf(cfg))
            list.push('回调地址（PUBLIC_DOMAIN 或 AGG_PAY_NOTIFY_URL）');
        return list;
    }
    notifyUrlOf(cfg) {
        if (cfg.notifyUrl)
            return cfg.notifyUrl;
        const base = publicOrigin();
        return base ? `${base}/open/payment/notify/aggregate` : '';
    }
    returnUrlOf(cfg) {
        if (cfg.returnUrl)
            return cfg.returnUrl;
        const base = publicOrigin();
        return base ? `${base}/open/payment/return` : '';
    }
    assertReady(cfg) {
        const missing = this.missing(cfg);
        if (missing.length) {
            throw new core_2.CoolCommException(`聚合支付未配置完成：缺少 ${missing.join('、')}。请在后台「内容与套餐 → 聚合支付」中补齐，或设置对应 AGG_PAY_* 环境变量`);
        }
        if (!cfg.enabled) {
            throw new core_2.CoolCommException('聚合支付未启用，请在后台「聚合支付配置」中开启');
        }
        if (!/^https?:\/\//i.test(cfg.gateway)) {
            throw new core_2.CoolCommException('聚合支付网关地址必须以 http(s):// 开头');
        }
    }
    /** 后台自检：只回脱敏信息，绝不把 apiKey 返回给浏览器 */
    async check() {
        const cfg = await this.config();
        const missing = this.missing(cfg);
        return {
            enabled: cfg.enabled,
            ready: cfg.enabled && missing.length === 0,
            missing,
            gateway: cfg.gateway || '(未配置)',
            mchId: mask(cfg.mchId),
            apiKey: mask(cfg.apiKey),
            signType: cfg.signType,
            payType: cfg.payType || '(网关自选)',
            createPath: cfg.createPath,
            createMethod: cfg.createMethod,
            queryPath: cfg.queryPath,
            notifyUrl: this.notifyUrlOf(cfg) || '(未配置)',
            returnUrl: this.returnUrlOf(cfg) || '(未配置)',
            keySource: process.env.AGG_PAY_API_KEY ? '环境变量' : '后台配置',
        };
    }
    absolute(cfg, path) {
        if (!path)
            return '';
        try {
            return new URL(path, cfg.gateway).toString();
        }
        catch (_a) {
            return path;
        }
    }
    async call(cfg, path, method, params) {
        let url;
        try {
            const u = new URL(path, cfg.gateway);
            if (method === 'GET') {
                Object.keys(params).forEach(k => u.searchParams.set(k, String(params[k])));
            }
            url = u.toString();
        }
        catch (_a) {
            throw new core_2.CoolCommException('聚合支付网关地址或接口路径配置有误');
        }
        let res;
        try {
            res = await axios_1.default.request({
                url,
                method,
                ...(method === 'POST'
                    ? {
                        data: new URLSearchParams(Object.keys(params).reduce((o, k) => {
                            o[k] = String(params[k]);
                            return o;
                        }, {})).toString(),
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    }
                    : {}),
                timeout: 12000,
                validateStatus: () => true,
            });
        }
        catch (e) {
            throw new core_2.CoolCommException(`连接聚合支付网关失败：${(e === null || e === void 0 ? void 0 : e.message) || '网络异常'}`);
        }
        let data = res.data;
        if (typeof data === 'string') {
            const t = data.trim();
            if (t.startsWith('{') || t.startsWith('[')) {
                try {
                    data = JSON.parse(t);
                }
                catch (_b) {
                    data = { __text: t };
                }
            }
            else if (/^https?:\/\//i.test(t)) {
                // 部分网关直接返回支付链接文本
                data = { [cfg.resp.payUrl]: t };
            }
            else {
                data = { __text: t };
            }
        }
        if (!data || typeof data !== 'object') {
            throw new core_2.CoolCommException('聚合支付网关返回内容无法解析');
        }
        if (res.status >= 400) {
            throw new core_2.CoolCommException(`聚合支付网关返回 HTTP ${res.status}`);
        }
        return data;
    }
    /** 创建订单：向聚合网关下单，拿到收银台链接 / 二维码后交给客户端拉起 */
    async createOrder(order) {
        const cfg = await this.config();
        this.assertReady(cfg);
        const f = cfg.fields;
        const params = {
            [f.mchId]: cfg.mchId,
            [f.outTradeNo]: order.orderNo,
            [f.notifyUrl]: this.notifyUrlOf(cfg),
            [f.returnUrl]: this.returnUrlOf(cfg),
            [f.name]: order.productName,
            [f.amount]: (order.amount / 100).toFixed(2),
        };
        if (cfg.payType)
            params[f.type] = cfg.payType;
        params[f.signType] = cfg.signType;
        params[f.sign] = aggregateSign(params, cfg.apiKey, cfg.signType, [f.sign, f.signType]);
        const data = await this.call(cfg, cfg.createPath, cfg.createMethod, params);
        const code = pick(data, cfg.resp.code);
        if (code !== undefined && String(code) !== String(cfg.resp.codeSuccess)) {
            const msg = pick(data, cfg.resp.msg) || data.__text || '下单被网关拒绝';
            throw new core_2.CoolCommException(`聚合支付下单失败：${String(msg).slice(0, 120)}`);
        }
        const rawPayUrl = pick(data, cfg.resp.payUrl);
        const rawQrcode = pick(data, cfg.resp.qrcode);
        const payUrl = rawPayUrl ? this.absolute(cfg, String(rawPayUrl)) : '';
        const qrcode = rawQrcode ? String(rawQrcode) : '';
        if (!payUrl && !qrcode) {
            throw new core_2.CoolCommException('聚合网关未返回支付链接或二维码，请检查 createPath / 响应字段映射配置');
        }
        const tradeNo = pick(data, cfg.resp.tradeNo);
        const ttl = 5 * 60 * 1000;
        return {
            providerOrderNo: tradeNo ? String(tradeNo) : `agg-${order.orderNo}`,
            payParams: {
                type: 'aggregate',
                orderNo: order.orderNo,
                amount: order.amount,
                productName: order.productName,
                providerOrderNo: tradeNo ? String(tradeNo) : `agg-${order.orderNo}`,
                payUrl,
                qrcode,
                expiresAt: Date.now() + ttl,
                pollInterval: 3000,
                returnUrl: this.returnUrlOf(cfg),
            },
        };
    }
    /**
     * 主动查单：用户点「我已完成支付」或回调延迟时的兜底。
     * 查单失败不抛错（返回未支付），避免把网络抖动变成用户端报错。
     */
    async queryOrder(_providerOrderNo, order) {
        var _a, _b;
        if (!order)
            return { paid: false };
        const cfg = await this.config();
        if (this.missing(cfg).length || !cfg.enabled)
            return { paid: false };
        const params = {
            [cfg.fields.mchId]: cfg.mchId,
            [cfg.fields.outTradeNo]: order.orderNo,
            key: cfg.apiKey,
        };
        let data;
        try {
            data = await this.call(cfg, cfg.queryPath, 'GET', params);
        }
        catch (_c) {
            return { paid: false };
        }
        const code = pick(data, cfg.query.codeField);
        const codeOk = code === undefined || String(code) === String(cfg.query.codeSuccess);
        const status = (_b = (_a = pick(data, cfg.query.statusField)) !== null && _a !== void 0 ? _a : pick(data, 'trade_status')) !== null && _b !== void 0 ? _b : pick(data, 'status');
        const paid = codeOk && cfg.query.paidValues.map(String).includes(String(status));
        return { paid, raw: data };
    }
    /** 聚合平台多为超时自动关单，无需主动调关闭接口 */
    async closeOrder() {
        return true;
    }
    /**
     * 回调解析：验签 → 商户号 → 订单号 → 支付状态 → 金额（若回调带）。
     * 金额校验在 service 层与订单比对，此处只把金额换算成分一并返回。
     */
    async parseNotify(body) {
        var _a;
        const cfg = await this.config();
        // 即使后台误关了通道，也不能让回调变成「免验签」入口
        const missing = this.missing(cfg);
        if (missing.length) {
            throw new core_2.CoolCommException('聚合支付未配置完成，回调已拒绝');
        }
        const p = { ...(body || {}) };
        const n = cfg.notify;
        const signField = n.signField || cfg.fields.sign;
        const provided = (_a = p[signField]) !== null && _a !== void 0 ? _a : p.sign;
        if (!provided) {
            throw new core_2.CoolCommException('聚合支付回调缺少签名');
        }
        const expected = aggregateSign(p, cfg.apiKey, cfg.signType, [
            signField,
            cfg.fields.signType,
        ]);
        if (!safeEqual(String(provided), expected)) {
            throw new core_2.CoolCommException('聚合支付回调签名校验失败');
        }
        const mch = p[n.mchIdField || cfg.fields.mchId];
        if (mch !== undefined && String(mch) !== String(cfg.mchId)) {
            throw new core_2.CoolCommException('聚合支付回调商户号不匹配');
        }
        const orderNo = p[n.orderNoField || cfg.fields.outTradeNo];
        if (!orderNo) {
            throw new core_2.CoolCommException('聚合支付回调缺少商户订单号');
        }
        const status = p[n.statusField];
        const paid = n.successValues.map(String).includes(String(status));
        const amountYuan = p[n.amountField];
        const amount = amountYuan !== undefined && amountYuan !== '' && Number.isFinite(Number(amountYuan))
            ? Math.round(Number(amountYuan) * 100)
            : undefined;
        return {
            orderNo: String(orderNo),
            paid,
            tradeNo: p[n.tradeNoField] ? String(p[n.tradeNoField]) : undefined,
            amount,
            outcome: paid ? 'success' : 'fail',
            failReason: paid ? undefined : `支付状态：${String(status !== null && status !== void 0 ? status : '未知')}`,
            raw: p,
        };
    }
};
exports.AggregatePaymentProvider = AggregatePaymentProvider;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", config_1.VidbirchConfigService)
], AggregatePaymentProvider.prototype, "configService", void 0);
exports.AggregatePaymentProvider = AggregatePaymentProvider = __decorate([
    (0, core_1.Provide)()
], AggregatePaymentProvider);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWdncmVnYXRlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvcGF5bWVudC9wcm92aWRlci9hZ2dyZWdhdGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBb0tBLHNDQWVDO0FBbkxELHlDQUFpRDtBQUNqRCw0Q0FBc0Q7QUFDdEQsaUNBQTBCO0FBQzFCLGlDQUFpQztBQVFqQywwREFBc0U7QUF5RXRFLHVDQUF1QztBQUMxQixRQUFBLHdCQUF3QixHQUFvQjtJQUN2RCxPQUFPLEVBQUUsS0FBSztJQUNkLEtBQUssRUFBRSxNQUFNO0lBQ2IsT0FBTyxFQUFFLEVBQUU7SUFDWCxLQUFLLEVBQUUsRUFBRTtJQUNULE1BQU0sRUFBRSxFQUFFO0lBQ1YsUUFBUSxFQUFFLEtBQUs7SUFDZixPQUFPLEVBQUUsRUFBRTtJQUNYLFVBQVUsRUFBRSxhQUFhO0lBQ3pCLFlBQVksRUFBRSxNQUFNO0lBQ3BCLFNBQVMsRUFBRSxvQkFBb0I7SUFDL0IsU0FBUyxFQUFFLEVBQUU7SUFDYixTQUFTLEVBQUUsRUFBRTtJQUNiLE1BQU0sRUFBRTtRQUNOLEtBQUssRUFBRSxLQUFLO1FBQ1osVUFBVSxFQUFFLGNBQWM7UUFDMUIsTUFBTSxFQUFFLE9BQU87UUFDZixJQUFJLEVBQUUsTUFBTTtRQUNaLFNBQVMsRUFBRSxZQUFZO1FBQ3ZCLFNBQVMsRUFBRSxZQUFZO1FBQ3ZCLElBQUksRUFBRSxNQUFNO1FBQ1osSUFBSSxFQUFFLE1BQU07UUFDWixRQUFRLEVBQUUsV0FBVztLQUN0QjtJQUNELElBQUksRUFBRTtRQUNKLE1BQU0sRUFBRSxRQUFRO1FBQ2hCLE1BQU0sRUFBRSxRQUFRO1FBQ2hCLE9BQU8sRUFBRSxVQUFVO1FBQ25CLElBQUksRUFBRSxNQUFNO1FBQ1osV0FBVyxFQUFFLEdBQUc7UUFDaEIsR0FBRyxFQUFFLEtBQUs7S0FDWDtJQUNELE1BQU0sRUFBRTtRQUNOLFdBQVcsRUFBRSxjQUFjO1FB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QUFNLEdBQXdCO1lBQ2xDLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxFQUFFLEdBQUcsQ0FBQyxLQUFLO1lBQ3BCLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxFQUFFLEtBQUssQ0FBQyxPQUFPO1lBQzdCLENBQUMsQ0FBQyxDQUFDLFNBQVMsQ0FBQyxFQUFFLElBQUksQ0FBQyxXQUFXLENBQUMsR0FBRyxDQUFDO1lBQ3BDLENBQUMsQ0FBQyxDQUFDLFNBQVMsQ0FBQyxFQUFFLElBQUksQ0FBQyxXQUFXLENBQUMsR0FBRyxDQUFDO1lBQ3BDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxFQUFFLEtBQUssQ0FBQyxXQUFXO1lBQzNCLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLE1BQU0sR0FBRyxHQUFHLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDO1NBQzVDLENBQUM7UUFDRixJQUFJLEdBQUcsQ0FBQyxPQUFPO1lBQUUsTUFBTSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsR0FBRyxHQUFHLENBQUMsT0FBTyxDQUFDO1FBQzlDLE1BQU0sQ0FBQyxDQUFDLENBQUMsUUFBUSxDQUFDLEdBQUcsR0FBRyxDQUFDLFFBQVEsQ0FBQztRQUNsQyxNQUFNLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxHQUFHLGFBQWEsQ0FBQyxNQUFNLEVBQUUsR0FBRyxDQUFDLE1BQU0sRUFBRSxHQUFHLENBQUMsUUFBUSxFQUFFLENBQUMsQ0FBQyxDQUFDLElBQUksRUFBRSxDQUFDLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQztRQUV2RixNQUFNLElBQUksR0FBRyxNQUFNLElBQUksQ0FBQyxJQUFJLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxVQUFVLEVBQUUsR0FBRyxDQUFDLFlBQVksRUFBRSxNQUFNLENBQUMsQ0FBQztRQUM1RSxNQUFNLElBQUksR0FBRyxJQUFJLENBQUMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDdkMsSUFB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