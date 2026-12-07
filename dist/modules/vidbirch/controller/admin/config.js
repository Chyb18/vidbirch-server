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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminVidbirchConfigController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const config_1 = require("../../entity/config");
const config_2 = require("../../service/config");
const aggregate_1 = require("../../../payment/provider/aggregate");
const service_1 = require("../../../payment/service");
/** 容许结构化编辑的配置键（其余键仍走通用 CRUD 的文本编辑） */
const SECTION_KEYS = ['home.banners', 'home.capabilities', 'pay.products'];
const PAYMENT_KEY = 'pay.aggregate';
/** 密钥脱敏：后台读取时不回明文；保存时若仍是掩码则保留原值 */
function maskKey(v) {
    if (!v)
        return '';
    if (v.length <= 6)
        return `${v.slice(0, 2)}***`;
    return `${v.slice(0, 3)}***${v.slice(-3)}`;
}
function plainObject(v) {
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}
function str(v, fallback = '') {
    const s = String(v !== null && v !== void 0 ? v : '').trim();
    return s || fallback;
}
/**
 * 聚合支付配置强校验：只保留白名单字段，嵌套结构一律与默认值合并，
 * 后台误删/误填一段脏 JSON 也不会让下单链路崩掉。
 */
function cleanPayment(raw, current) {
    const d = aggregate_1.DEFAULT_AGGREGATE_CONFIG;
    const f = plainObject(raw === null || raw === void 0 ? void 0 : raw.fields);
    const r = plainObject(raw === null || raw === void 0 ? void 0 : raw.resp);
    const n = plainObject(raw === null || raw === void 0 ? void 0 : raw.notify);
    const q = plainObject(raw === null || raw === void 0 ? void 0 : raw.query);
    const key = str(raw === null || raw === void 0 ? void 0 : raw.apiKey);
    const curKey = str(current === null || current === void 0 ? void 0 : current.apiKey);
    const out = {
        enabled: (raw === null || raw === void 0 ? void 0 : raw.enabled) === true,
        label: str(raw === null || raw === void 0 ? void 0 : raw.label, d.label),
        gateway: str(raw === null || raw === void 0 ? void 0 : raw.gateway).replace(/\/+$/, ''),
        mchId: str(raw === null || raw === void 0 ? void 0 : raw.mchId),
        apiKey: !key || key === maskKey(curKey) ? curKey : key,
        signType: (raw === null || raw === void 0 ? void 0 : raw.signType) === 'HMAC-SHA256' ? 'HMAC-SHA256' : 'MD5',
        payType: str(raw === null || raw === void 0 ? void 0 : raw.payType),
        createPath: str(raw === null || raw === void 0 ? void 0 : raw.createPath, d.createPath),
        createMethod: (raw === null || raw === void 0 ? void 0 : raw.createMethod) === 'GET' ? 'GET' : 'POST',
        queryPath: str(raw === null || raw === void 0 ? void 0 : raw.queryPath, d.queryPath),
        notifyUrl: str(raw === null || raw === void 0 ? void 0 : raw.notifyUrl),
        returnUrl: str(raw === null || raw === void 0 ? void 0 : raw.returnUrl),
        fields: Object.assign({}, d.fields, f),
        resp: Object.assign({}, d.resp, r),
        notify: Object.assign({}, d.notify, n, {
            successValues: Array.isArray(n.successValues) && n.successValues.length
                ? n.successValues.map(String)
                : d.notify.successValues,
        }),
        query: Object.assign({}, d.query, q, {
            paidValues: Array.isArray(q.paidValues) && q.paidValues.length
                ? q.paidValues.map(String)
                : d.query.paidValues,
        }),
    };
    // 字段名映射不允许空字符串，否则签名会静默对不上
    for (const k of Object.keys(out.fields)) {
        if (!str(out.fields[k]))
            out.fields[k] = d.fields[k];
    }
    return out;
}
/**
 * 服务端强校验：即使有人绕过前端直接调接口，也要过滤掉会让首页/支付崩掉的脏数据。
 * 返回「干净」的条目数组，空数组由调用方拒绝保存。
 */
function cleanSection(key, items) {
    const out = [];
    const seen = new Set();
    const s = (v) => String(v !== null && v !== void 0 ? v : '').trim();
    for (const raw of items) {
        if (!raw || typeof raw !== 'object')
            continue;
        if (key === 'home.banners') {
            const cover = s(raw.cover);
            const tid = raw.templateId;
            if (!cover || tid === undefined || tid === null || tid === '')
                continue;
            out.push({
                id: Number(raw.id) || out.length + 1,
                tag: s(raw.tag),
                title: s(raw.title),
                subtitle: s(raw.subtitle),
                cover,
                covers: Array.isArray(raw.covers)
                    ? raw.covers.filter((x) => typeof x === 'string' && x.trim())
                    : [],
                videoUrl: s(raw.videoUrl),
                templateId: /^\d+$/.test(String(tid)) ? Number(tid) : String(tid),
            });
            continue;
        }
        if (key === 'home.capabilities') {
            const label = s(raw.label);
            const route = s(raw.route);
            if (!label || !route)
                continue;
            const k = s(raw.key) || `item_${out.length + 1}`;
            if (seen.has(k))
                continue;
            seen.add(k);
            const colors = Array.isArray(raw.colors) && raw.colors.length >= 2 && s(raw.colors[0]) && s(raw.colors[1])
                ? [s(raw.colors[0]), s(raw.colors[1])]
                : ['#7C5CFF', '#4A2FD6'];
            out.push({
                key: k,
                label,
                route,
                colors,
                icon: s(raw.icon) || 'sparkles',
                badge: s(raw.badge) || 'sparkles',
                badgeColor: s(raw.badgeColor) || '#FF6B9A',
            });
            continue;
        }
        // pay.products：金额与权益是资金相关数据，只接受合法正数
        const code = s(raw.code);
        const name = s(raw.name);
        const amount = Number(raw.amount);
        const credit = Number(raw.credit || 0);
        const vipDays = Number(raw.vipDays || 0);
        if (!code || !name || !Number.isFinite(amount) || amount <= 0)
            continue;
        if (seen.has(code))
            continue;
        seen.add(code);
        out.push({
            code,
            name,
            amount: Math.round(amount),
            credit: Math.max(0, Math.round(Number.isFinite(credit) ? credit : 0)),
            vipDays: Math.max(0, Math.round(Number.isFinite(vipDays) ? vipDays : 0)),
        });
    }
    return out;
}
/**
 * 业务配置管理
 *
 * 除标准 CRUD 外，额外提供 /section 读写「首页轮播 / AI 能力入口 / 会员套餐」
 * 三个 JSON 数组配置，以及 /payment 读写「聚合支付」唯一支付通道配置。
 */
let AdminVidbirchConfigController = class AdminVidbirchConfigController extends core_2.BaseController {
    /** 读取聚合支付配置（apiKey 脱敏；未配置时返回默认值） */
    async payment() {
        const current = (await this.configService.json(PAYMENT_KEY)) || {};
        const cfg = cleanPayment({ ...current, enabled: current.enabled === true }, current);
        const envOverrides = [
            'AGG_PAY_ENABLED',
            'AGG_PAY_GATEWAY',
            'AGG_PAY_MCH_ID',
            'AGG_PAY_API_KEY',
            'AGG_PAY_SIGN_TYPE',
            'AGG_PAY_NOTIFY_URL',
            'AGG_PAY_RETURN_URL',
        ].filter(k => process.env[k] !== undefined);
        return this.ok({
            ...cfg,
            apiKey: maskKey(str(cfg.apiKey)),
            apiKeySet: !!str(cfg.apiKey),
            envOverrides,
            defaults: aggregate_1.DEFAULT_AGGREGATE_CONFIG,
        });
    }
    /** 保存聚合支付配置：强校验 + 清洗；密钥留空或保留掩码时不覆盖原值 */
    async savePayment(body) {
        if (!body || typeof body !== 'object') {
            throw new core_2.CoolCommException('配置格式不正确');
        }
        const current = (await this.configService.json(PAYMENT_KEY)) || {};
        const cleaned = cleanPayment(body, current);
        if (cleaned.enabled && !/^https?:\/\//i.test(cleaned.gateway || '')) {
            throw new core_2.CoolCommException('网关地址必须以 http(s):// 开头');
        }
        await this.configService.set(PAYMENT_KEY, JSON.stringify(cleaned), '聚合支付配置（唯一支付通道）');
        return this.ok({ key: PAYMENT_KEY, enabled: cleaned.enabled });
    }
    /** 配置自检：只回脱敏结果，供后台确认回调地址与密钥是否就绪 */
    async paymentCheck() {
        return this.ok(await this.paymentService.paymentCheck());
    }
    /** 读取某个内容配置的 JSON 数组（未配置返回空数组） */
    async section(key) {
        const k = String(key || '');
        if (!SECTION_KEYS.includes(k)) {
            throw new core_2.CoolCommException('未知配置键');
        }
        const items = await this.configService.json(k);
        return this.ok(Array.isArray(items) ? items : []);
    }
    /** 保存某个内容配置：服务端校验 + 清洗后整段覆盖 */
    async saveSection(body) {
        const k = String((body === null || body === void 0 ? void 0 : body.key) || '');
        if (!SECTION_KEYS.includes(k)) {
            throw new core_2.CoolCommException('未知配置键');
        }
        if (!Array.isArray(body === null || body === void 0 ? void 0 : body.items)) {
            throw new core_2.CoolCommException('内容必须是数组');
        }
        const cleaned = cleanSection(k, body.items);
        if (!cleaned.length) {
            throw new core_2.CoolCommException('没有有效条目，已取消保存（请检查必填字段）');
        }
        await this.configService.set(k, JSON.stringify(cleaned));
        return this.ok({ key: k, count: cleaned.length });
    }
};
exports.AdminVidbirchConfigController = AdminVidbirchConfigController;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", config_2.VidbirchConfigService)
], AdminVidbirchConfigController.prototype, "configService", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", service_1.PaymentService)
], AdminVidbirchConfigController.prototype, "paymentService", void 0);
__decorate([
    (0, core_1.Get)('/payment', { summary: '读取聚合支付配置' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminVidbirchConfigController.prototype, "payment", null);
__decorate([
    (0, core_1.Post)('/payment', { summary: '保存聚合支付配置' }),
    __param(0, (0, core_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminVidbirchConfigController.prototype, "savePayment", null);
__decorate([
    (0, core_1.Get)('/payment/check', { summary: '聚合支付配置自检' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminVidbirchConfigController.prototype, "paymentCheck", null);
__decorate([
    (0, core_1.Get)('/section', { summary: '读取内容配置' }),
    __param(0, (0, core_1.Query)('key')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AdminVidbirchConfigController.prototype, "section", null);
__decorate([
    (0, core_1.Post)('/section', { summary: '保存内容配置' }),
    __param(0, (0, core_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminVidbirchConfigController.prototype, "saveSection", null);
exports.AdminVidbirchConfigController = AdminVidbirchConfigController = __decorate([
    (0, core_2.CoolController)({
        api: ['add', 'delete', 'update', 'info', 'list', 'page'],
        entity: config_1.VidbirchConfigEntity,
        pageQueryOp: {
            keyWordLikeFields: ['a.cKey', 'a.cValue'],
        },
    })
], AdminVidbirchConfigController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvdmlkYmlyY2gvY29udHJvbGxlci9hZG1pbi9jb25maWcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBQUEseUNBQWdFO0FBQ2hFLDRDQUkyQjtBQUMzQixnREFBMkQ7QUFDM0QsaURBQTZEO0FBQzdELG1FQUErRTtBQUMvRSxzREFBMEQ7QUFFMUQsc0NBQXNDO0FBQ3RDLE1BQU0sWUFBWSxHQUFHLENBQUMsY0FBYyxFQUFFLG1CQUFtQixFQUFFLGNBQWMsQ0FBQyxDQUFDO0FBRTNFLE1BQU0sV0FBVyxHQUFHLGVBQWUsQ0FBQztBQUVwQyxtQ0FBbUM7QUFDbkMsU0FBUyxPQUFPLENBQUMsQ0FBUztJQUN4QixJQUFJLENBQUMsQ0FBQztRQUFFLE9BQU8sRUFBRSxDQUFDO0lBQ2xCLElBQUksQ0FBQyxDQUFDLE1BQU0sSUFBSSxDQUFDO1FBQUUsT0FBTyxHQUFHLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxLQUFLLENBQUM7SUFDaEQsT0FBTyxHQUFHLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO0FBQzdDLENBQUM7QUFFRCxTQUFTLFdBQVcsQ0FBQyxDQUFNO0lBQ3pCLE9BQU8sQ0FBQyxJQUFJLE9BQU8sQ0FBQyxLQUFLLFFBQVEsSUFBSSxDQUFDLEtBQUssQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO0FBQ2xFLENBQUM7QUFFRCxTQUFTLEdBQUcsQ0FBQyxDQUFNLEVBQUUsUUFBUSxHQUFHLEVBQUU7SUFDaEMsTUFBTSxDQUFDLEdBQUcsTUFBTSxDQUFDLENBQUMsYUFBRCxDQUFDLGNBQUQsQ0FBQyxHQUFJLEVBQUUsQ0FBQyxDQUFDLElBQUksRUFBRSxDQUFDO0lBQ2pDLE9BQU8sQ0FBQyxJQUFJLFFBQVEsQ0FBQztBQUN2QixDQUFDO0FBRUQ7OztHQUdHO0FBQ0gsU0FBUyxZQUFZLENBQUMsR0FBUSxFQUFFLE9BQVk7SUFDMUMsTUFBTSxDQUFDLEdBQUcsb0NBQXdCLENBQUM7SUFDbkMsTUFBTSxDQUFDLEdBQUcsV0FBVyxDQUFDLEdBQUcsYUFBSCxHQUFHLHVCQUFILEdBQUcsQ0FBRSxNQUFNLENBQUMsQ0FBQztJQUNuQyxNQUFNLENBQUMsR0FBRyxXQUFXLENBQUMsR0FBRyxhQUFILEdBQUcsdUJBQUgsR0FBRyxDQUFFLElBQUksQ0FBQyxDQUFDO0lBQ2pDLE1BQU0sQ0FBQyxHQUFHLFdBQVcsQ0FBQyxHQUFHLGFBQUgsR0FBRyx1QkFBSCxHQUFHLENBQUUsTUFBTSxDQUFDLENBQUM7SUFDbkMsTUFBTSxDQUFDLEdBQUcsV0FBVyxDQUFDLEdBQUcsYUFBSCxHQUFHLHVCQUFILEdBQUcsQ0FBRSxLQUFLLENBQUMsQ0FBQztJQUNsQyxNQUFNLEdBQUcsR0FBRyxHQUFHLENBQUMsR0FBRyxhQUFILEdBQUcsdUJBQUgsR0FBRyxDQUFFLE1BQU0sQ0FBQyxDQUFDO0lBQzdCLE1BQU0sTUFBTSxHQUFHLEdBQUcsQ0FBQyxPQUFPLGFBQVAsT0FBTyx1QkFBUCxPQUFPLENBQUUsTUFBTSxDQUFDLENBQUM7SUFDcEMsTUFBTSxHQUFHLEdBQVE7UUFDZixPQUFPLEVBQUUsQ0FBQSxHQUFHLGFBQUgsR0FBRyx1QkFBSCxHQUFHLENBQUUsT0FBTyxNQUFLLElBQUk7UUFDOUIsS0FBSyxFQUFFLEdBQUcsQ0FBQyxHQUFHLGFBQUgsR0FBRyx1QkFBSCxHQUFHLENBQUUsS0FBSyxFQUFFLENBQUMsQ0FBQyxLQUFLLENBQUM7UUFDL0IsT0FBTyxFQUFFLEdBQUcsQ0FBQyxHQUFHLGFBQUgsR0FBRyx1QkFBSCxHQUFHLENBQUUsT0FBTyxDQUFDLENBQUMsT0FBTyxDQUFDLE1BQU0sRUFBRSxFQUFFLENBQUM7UUFDOUMsS0FBSyxFQUFFLEdBQUcsQ0FBQyxHQUFHLGFBQUgsR0FBRyx1QkFBSCxHQUFHLENBQUUsS0FBSyxDQUFDO1FBQ3RCLE1BQU0sRUFBRSxDQUFDLEdBQUcsSUFBSSxHQUFHLEtBQUssT0FBTyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEdBQUc7UUFDdEQsUUFBUSxFQUFFLENBQUEsR0FBRyxhQUFILEdBQUcsdUJBQUgsR0FBRyxDQUFFLFFBQVEsTUFBSyxhQUFhLENBQUMsQ0FBQyxDQUFDLGFBQWEsQ0FBQyxDQUFDLENBQUMsS0FBSztRQUNqRSxPQUFPLEVBQUUsR0FBRyxDQUFDLEdBQUcsYUFBSCxHQUFHLHVCQUFILEdBQUcsQ0FBRSxPQUFPLENBQUM7UUFDMUIsVUFBVSxFQUFFLEdBQUcsQ0FBQyxHQUFHLGFBQUgsR0FBRyx1QkFBSCxHQUFHLENBQUUsVUFBVSxFQUFFLENBQUMsQ0FBQyxVQUFVLENBQUM7UUFDOUMsWUFBWSxFQUFFLENBQUEsR0FBRyxhQUFILEdBQUcsdUJBQUgsR0FBRyxDQUFFLFlBQVksTUFBSyxLQUFLLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsTUFBTTtRQUMxRCxTQUFTLEVBQUUsR0FBRyxDQUFDLEdBQUcsYUFBSCxHQUFHLHVCQUFILEdBQUcsQ0FBRSxTQUFTLEVBQUUsQ0FBQyxDQUFDLFNBQVMsQ0FBQztRQUMzQyxTQUFTLEVBQUUsR0FBRyxDQUFDLEdBQUcsYUFBSCxHQUFHLHVCQUFILEdBQUcsQ0FBRSxTQUFTLENBQUM7UUFDOUIsU0FBUyxFQUFFLEdBQUcsQ0FBQyxHQUFHLGFBQUgsR0FBRyx1QkFBSCxHQUFHLENBQUUsU0FBUyxDQUFDO1FBQzlCLE1BQU0sRUFBRSxNQUFNLENBQUMsTUFBTSxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsTUFBTSxFQUFFLENBQUMsQ0FBQztRQUN0QyxJQUFJLEVBQUUsTUFBTSxDQUFDLE1BQU0sQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLElBQUksRUFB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