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
exports.PaymentService = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const typeorm_1 = require("@midwayjs/typeorm");
const typeorm_2 = require("typeorm");
const order_1 = require("../entity/order");
const interface_1 = require("../interface");
const mock_1 = require("../provider/mock");
const account_1 = require("../../vidbirch/service/account");
const config_1 = require("../../vidbirch/service/config");
/** 订单状态：4 = 支付失败（可重试），与「已关闭 / 已退款」区分开 */
const STATUS_FAILED = 4;
/**
 * 支付服务：订单 + 权益发放 + 恢复购买
 *
 * 当前唯一支付通道：本地模拟支付（provider/mock.ts）—— 按用户决策不使用聚合支付。
 *   下单 → 模拟收银台 → 成功 / 失败两条独立回调（各自验签）→ 成功后 markPaid（幂等发权益）
 *
 * 边界：模拟支付不产生真实扣款、不能真实收款；权益发放仍走同一套服务端校验，
 * 客户端永远不能自己判定支付成功，回调签名 / 时效 / 防重放全部保留。
 */
let PaymentService = class PaymentService extends core_2.BaseService {
    /**
     * 套餐目录：后台「内容与套餐配置 → 会员套餐」(pay.products) 优先；
     * 配置缺失 / 非法 / 空数组时回退内置 PRODUCTS，保证下单与发货永远可用。
     * 只接受服务端校验过的字段，客户端不参与定价。
     */
    async productCatalog() {
        let list = null;
        try {
            list = await this.configService.json('pay.products');
        }
        catch (_a) {
            list = null;
        }
        if (!Array.isArray(list) || !list.length)
            return interface_1.PRODUCTS;
        const result = {};
        for (const p of list) {
            if (!p || typeof p !== 'object')
                continue;
            const code = String(p.code || '').trim();
            const name = String(p.name || '').trim();
            const amount = Number(p.amount);
            const credit = Number(p.credit || 0);
            const vipDays = Number(p.vipDays || 0);
            if (!code || !name || !Number.isFinite(amount) || amount <= 0)
                continue;
            result[code] = {
                name,
                amount: Math.round(amount),
                credit: Math.max(0, Math.round(Number.isFinite(credit) ? credit : 0)),
                vipDays: Math.max(0, Math.round(Number.isFinite(vipDays) ? vipDays : 0)),
            };
        }
        return Object.keys(result).length ? result : interface_1.PRODUCTS;
    }
    /**
     * 权益发放依据：优先用「下单时写入 extra.productSnapshot 的套餐快照」，
     * 避免运营改价 / 下架套餐后，老订单按新配置发错积分或会员天数。
     */
    async resolveOrderProduct(order) {
        var _a;
        const snap = (_a = order === null || order === void 0 ? void 0 : order.extra) === null || _a === void 0 ? void 0 : _a.productSnapshot;
        if (snap && typeof snap === 'object') {
            const credit = Number(snap.credit);
            const vipDays = Number(snap.vipDays);
            if (Number.isFinite(credit) && Number.isFinite(vipDays)) {
                return {
                    name: String(snap.name || order.productName || ''),
                    amount: Number(snap.amount || order.amount || 0),
                    credit: Math.max(0, credit),
                    vipDays: Math.max(0, vipDays),
                };
            }
        }
        const catalog = await this.productCatalog();
        return catalog[order.productCode];
    }
    provider(name) {
        if (name && name !== 'mock') {
            throw new core_2.CoolCommException(`不支持的支付渠道「${name}」，当前仅开放模拟支付（mock），聚合支付已停用`);
        }
        return this.mockPaymentProvider;
    }
    /** 当前可用渠道：只下发模拟支付一条，并明确标记 sandbox */
    async channels() {
        return [
            {
                code: 'mock',
                label: '模拟支付',
                icon: 'flask-outline',
                badge: '演示',
                desc: '本地模拟支付 · 不产生真实扣款，可验证完整支付流程',
                enabled: true,
                sandbox: true,
            },
        ];
    }
    /** 后台支付自检：返回模拟支付状态，不再读取聚合商户配置 */
    async paymentCheck() {
        return this.mockPaymentProvider.check();
    }
    /** 商品列表（后台配置优先） */
    async products() {
        const catalog = await this.productCatalog();
        return Object.keys(catalog).map(code => ({
            code,
            ...catalog[code],
        }));
    }
    /** 创建订单：只走模拟支付，不依赖任何商户配置 */
    async create(userId, productCode, channel = 'mock') {
        if (channel !== 'mock') {
            throw new core_2.CoolCommException(`不支持的支付渠道「${channel}」，当前仅开放模拟支付（mock），聚合支付已停用`);
        }
        const product = (await this.productCatalog())[productCode];
        if (!product) {
            throw new core_2.CoolCommException('商品不存在');
        }
        const orderNo = `VB${Date.now()}${Math.floor(Math.random() * 1000)}`;
        const order = await this.orderEntity.save({
            orderNo,
            userId,
            productCode,
            productName: product.name,
            amount: product.amount,
            provider: 'mock',
            status: 0,
            extra: {
                channel: 'mock',
                // 下单快照：发货时以此为准，运营后续改套餐不影响历史订单
                productSnapshot: {
                    name: product.name,
                    amount: product.amount,
                    credit: product.credit,
                    vipDays: product.vipDays,
                },
            },
        });
        const result = await this.provider('mock').createOrder(order);
        await this.orderEntity.update(order.id, {
            providerOrderNo: result.providerOrderNo,
        });
        return { orderNo, payParams: result.payParams };
    }
    /** 重新获取支付参数（失败 / 超时后重试会拿到全新订单参数） */
    async payParams(userId, orderNo) {
        const order = await this.orderEntity.findOneBy({ orderNo, userId });
        if (!order)
            throw new core_2.CoolCommException('订单不存在');
        if (order.status === 1)
            throw new core_2.CoolCommException('订单已支付');
        if (order.status === 2 || order.status === 3) {
            throw new core_2.CoolCommException('订单已关闭，请重新下单');
        }
        const result = await this.provider(order.provider).createOrder(order);
        await this.orderEntity.update(order.id, {
            providerOrderNo: result.providerOrderNo,
        });
        return result.payParams;
    }
    /**
     * 查询订单（兼容旧客户端）：模拟支付的 queryOrder 恒为未支付，
     * 只有回调确认成功才会 markPaid，绝不本地假装成功。
     * status=4（支付失败）的订单同样允许查单兜底，避免回调延迟漏单。
     */
    async query(userId, orderNo) {
        const order = await this.orderEntity.findOneBy({ orderNo, userId });
        if (!order)
            throw new core_2.CoolCommException('订单不存在');
        if ([1, 2, 3].includes(order.status))
            return order;
        const result = await this.provider(order.provider).queryOrder(order.providerOrderNo, order);
        if (result.paid) {
            await this.markPaid(order.orderNo, order.providerOrderNo);
        }
        return this.orderEntity.findOneBy({ id: order.id });
    }
    /**
     * 模拟支付异步回调：成功 / 失败两条独立通路，统一在此做订单级强校验。
     * parseNotify 已完成验签 / 时效 / nonce / outcome 与路由绑定；
     * 这里再校验：订单存在 + 渠道匹配 + 金额一致 + 状态允许发货。
     */
    async notify(channel, body, headers, expectedOutcome) {
        if (channel !== 'mock') {
            throw new core_2.CoolCommException(`不支持的支付渠道回调「${channel}」，当前仅开放模拟支付（mock）`);
        }
        const result = await this.provider('mock').parseNotify(body, headers, expectedOutcome);
        if (result.duplicated) {
            return {
                status: 'ok',
                outcome: result.outcome || 'fail',
                orderNo: result.orderNo,
                granted: false,
                duplicated: true,
                message: '回调已处理，幂等忽略',
            };
        }
        const order = await this.orderEntity.findOneBy({ orderNo: result.orderNo });
        if (!order) {
            throw new core_2.CoolCommException('回调订单不存在');
        }
        if (order.provider !== 'mock') {
            throw new core_2.CoolCommException('订单支付渠道与回调渠道不匹配');
        }
        // 回调带金额时必须与订单金额一致，防止「小额支付买大额套餐」
        if (result.amount !== undefined && result.amount !== order.amount) {
            throw new core_2.CoolCommException('回调金额与订单金额不一致');
        }
        if (!result.paid) {
            const extra = { ...(order.extra || {}) };
            extra.lastOutcome = 'fail';
            extra.failReason = result.failReason || '支付未完成';
            extra.failCount = Number(extra.failCount || 0) + 1;
            extra.failTime = new Date().toISOString();
            // 已支付订单不会被失败回调覆盖，避免「付款成功后被判失败」
            if ([0, STATUS_FAILED].includes(order.status)) {
                await this.orderEntity.update(order.id, {
                    status: STATUS_FAILED,
                    extra,
                });
            }
            return {
                status: 'ok',
                outcome: 'fail',
                orderNo: result.orderNo,
                granted: false,
                retryable: true,
                message: '支付未完成，未发放权益',
            };
        }
        if ([2, 3].includes(order.status)) {
            throw new core_2.CoolCommException('订单已关闭或已退款，拒绝发放权益');
        }
        const granted = await this.markPaid(result.orderNo, result.tradeNo);
        const paid = await this.orderEntity.findOneBy({ orderNo: result.orderNo });
        const product = paid ? await this.resolveOrderProduct(paid) : undefined;
        return {
            status: 'ok',
            outcome: 'success',
            orderNo: result.orderNo,
            granted,
            tradeNo: result.tradeNo,
            credit: (product === null || product === void 0 ? void 0 : product.credit) || 0,
            vipDays: (product === null || product === void 0 ? void 0 : product.vipDays) || 0,
            productName: (paid === null || paid === void 0 ? void 0 : paid.productName) || '',
            amount: (paid === null || paid === void 0 ? void 0 : paid.amount) || 0,
            paidTime: (paid === null || paid === void 0 ? void 0 : paid.paidTime) || null,
            duplicated: !granted && (paid === null || paid === void 0 ? void 0 : paid.status) === 1,
            message: granted ? '支付成功，权益已到账' : '订单已处理，权益此前已到账',
        };
    }
    /**
     * 标记已支付并发放权益。
     * 用 CAS（WHERE status = 读到的值）保证并发/重复回调只发一次权益。
     */
    async markPaid(orderNo, tradeNo) {
        const order = await this.orderEntity.findOneBy({ orderNo });
        if (!order || order.status === 1)
            return false;
        const extra = { ...(order.extra || {}) };
        extra.lastOutcome = 'success';
        delete extra.failReason;
        const res = await this.orderEntity.update({ id: order.id, status: order.status }, {
            status: 1,
            paidTime: new Date(),
            providerOrderNo: tradeNo || order.providerOrderNo,
            extra,
        });
        if (!res.affected)
            return false; // 并发下已被其它回调抢先处理
        const product = await this.resolveOrderProduct(order);
        if (!product)
            return true;
        if (product.credit > 0) {
            await this.accountService.grant(order.userId, product.credit, 'purchase', order.id, `购买${product.name}`);
        }
        if (product.vipDays > 0) {
            await this.accountService.activateVip(order.userId, product.vipDays);
        }
        return true;
    }
};
exports.PaymentService = PaymentService;
__decorate([
    (0, typeorm_1.InjectEntityModel)(order_1.PaymentOrderEntity),
    __metadata("design:type", typeorm_2.Repository)
], PaymentService.prototype, "orderEntity", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", mock_1.MockPaymentProvider)
], PaymentService.prototype, "mockPaymentProvider", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", account_1.VidbirchAccountService)
], PaymentService.prototype, "accountService", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", config_1.VidbirchConfigService)
], PaymentService.prototype, "configService", void 0);
exports.PaymentService = PaymentService = __decorate([
    (0, core_1.Provide)()
], PaymentService);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9wYXltZW50L3NlcnZpY2UvaW5kZXgudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBQUEseUNBQWlEO0FBQ2pELDRDQUFtRTtBQUNuRSwrQ0FBc0Q7QUFDdEQscUNBQXFDO0FBQ3JDLDJDQUFxRDtBQUNyRCw0Q0FLc0I7QUFDdEIsMkNBQXVEO0FBQ3ZELDREQUF3RTtBQUN4RSwwREFBc0U7QUFFdEUseUNBQXlDO0FBQ3pDLE1BQU0sYUFBYSxHQUFHLENBQUMsQ0FBQztBQUV4Qjs7Ozs7Ozs7R0FRRztBQUVJLElBQU0sY0FBYyxHQUFwQixNQUFNLGNBQWUsU0FBUSxrQkFBVztJQWE3Qzs7OztPQUlHO0lBQ0ssS0FBSyxDQUFDLGNBQWM7UUFHMUIsSUFBSSxJQUFJLEdBQWlCLElBQUksQ0FBQztRQUM5QixJQUFJLENBQUM7WUFDSCxJQUFJLEdBQUcsTUFBTSxJQUFJLENBQUMsYUFBYSxDQUFDLElBQUksQ0FBUSxjQUFjLENBQUMsQ0FBQztRQUM5RCxDQUFDO1FBQUMsV0FBTSxDQUFDO1lBQ1AsSUFBSSxHQUFHLElBQUksQ0FBQztRQUNkLENBQUM7UUFDRCxJQUFJLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNO1lBQUUsT0FBTyxvQkFBUSxDQUFDO1FBQzFELE1BQU0sTUFBTSxHQUF3QixFQUFFLENBQUM7UUFDdkMsS0FBSyxNQUFNLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztZQUNyQixJQUFJLENBQUMsQ0FBQyxJQUFJLE9BQU8sQ0FBQyxLQUFLLFFBQVE7Z0JBQUUsU0FBUztZQUMxQyxNQUFNLElBQUksR0FBRyxNQUFNLENBQUMsQ0FBQyxDQUFDLElBQUksSUFBSSxFQUFFLENBQUMsQ0FBQyxJQUFJLEVBQUUsQ0FBQztZQUN6QyxNQUFNLElBQUksR0FBRyxNQUFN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