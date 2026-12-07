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
exports.VidbirchAssetService = void 0;
const core_1 = require("@midwayjs/core");
const info_1 = require("../../plugin/service/info");
/**
 * 生成结果资产服务
 *
 * 百炼 / 方舟返回的是带 Expires / Signature 的供应商临时签名链接（约 24 小时有效），
 * 直接写进创作记录会导致「创作历史里的作品过期失效」。
 * 这里统一把结果下载并转存到自有存储（当前为本地磁盘 + PUBLIC_DOMAIN 对外域名），
 * 数据库里保存的是永久可访问的自有 URL。
 *
 * 存储实现全部收敛在本文件：将来换成 OSS / COS / S3 时，只需替换 doPersist() 的上传调用，
 * 业务层（creation.ts）无需改动。
 */
let VidbirchAssetService = class VidbirchAssetService {
    constructor() {
        /** 同一 URL 并发只转存一次，避免用户端 5 秒轮询重复下载大文件 */
        this.inflight = new Map();
        /** 下载失败的 URL 短时间内不重复重试，避免已过期链接反复请求供应商 */
        this.failed = new Map();
    }
    get publicDomain() {
        return (process.env.PUBLIC_DOMAIN || '').trim().replace(/\/+$/, '');
    }
    /** 是否已经是自有存储地址（含本地默认域名） */
    isOwn(url) {
        if (!url || !/^https?:\/\//i.test(url))
            return true;
        const own = this.publicDomain;
        if (own && url.startsWith(own + '/'))
            return true;
        return /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/upload\//i.test(url);
    }
    /**
     * 把外部临时链接转存为自有 URL。
     * 已经转存过的直接返回；转存失败时保留原链接，不阻断创作结果展示。
     */
    async persist(url, fallbackExt = '.png') {
        if (!url || !/^https?:\/\//i.test(url))
            return url || undefined;
        if (this.isOwn(url))
            return url;
        const lastFail = this.failed.get(url);
        if (lastFail && Date.now() - lastFail < 10 * 60 * 1000)
            return url;
        const hit = this.inflight.get(url);
        if (hit)
            return hit;
        const task = this.doPersist(url, fallbackExt).finally(() => this.inflight.delete(url));
        this.inflight.set(url, task);
        return task;
    }
    async doPersist(url, fallbackExt) {
        try {
            const name = `gen-${Date.now()}-${Math.random()
                .toString(36)
                .slice(2, 8)}${this.extOf(url, fallbackExt)}`;
            // cool-admin 上传插件的 downAndUpload：下载远程文件到本地 /upload/日期/ 并返回对外 URL
            const saved = await this.pluginService.invoke('upload', 'downAndUpload', url, name);
            if (saved && /^https?:\/\//i.test(saved)) {
                this.failed.delete(url);
                console.info(`[vidbirch] 生成结果已转存自有存储: ${saved}`);
                return saved;
            }
            throw new Error('上传插件未返回有效地址');
        }
        catch (e) {
            // 转存失败不阻断创作：保留临时链接（短期仍可用），避免用户什么都拿不到
            this.failed.set(url, Date.now());
            console.warn(`[vidbirch] 生成结果转存失败，保留供应商原始链接: ${(e === null || e === void 0 ? void 0 : e.message) || e}`);
            return url;
        }
    }
    /** 供应商 URL 常带 ?Expires=...&Signature=...，需从 pathname 取真实扩展名 */
    extOf(url, fallbackExt) {
        const clean = url.split('?')[0];
        const m = /\.([a-z0-9]{2,5})$/i.exec(clean);
        if (!m)
            return fallbackExt;
        const ext = m[1].toLowerCase();
        return ['mp4', 'png', 'jpg', 'jpeg', 'webp', 'gif', 'mov', 'webm'].includes(ext)
            ? `.${ext}`
            : fallbackExt;
    }
};
exports.VidbirchAssetService = VidbirchAssetService;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", info_1.PluginService)
], VidbirchAssetService.prototype, "pluginService", void 0);
exports.VidbirchAssetService = VidbirchAssetService = __decorate([
    (0, core_1.Provide)()
], VidbirchAssetService);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXNzZXQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9zZXJ2aWNlL2Fzc2V0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7OztBQUFBLHlDQUFpRDtBQUNqRCxvREFBMEQ7QUFFMUQ7Ozs7Ozs7Ozs7R0FVRztBQUVJLElBQU0sb0JBQW9CLEdBQTFCLE1BQU0sb0JBQW9CO0lBQTFCO1FBSUwsd0NBQXdDO1FBQ2hDLGFBQVEsR0FBRyxJQUFJLEdBQUcsRUFBMkIsQ0FBQztRQUV0RCx5Q0FBeUM7UUFDakMsV0FBTSxHQUFHLElBQUksR0FBRyxFQUFrQixDQUFDO0lBMkU3QyxDQUFDO0lBekVDLElBQVksWUFBWTtRQUN0QixPQUFPLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxhQUFhLElBQUksRUFBRSxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUMsT0FBTyxDQUFDLE1BQU0sRUFBRSxFQUFFLENBQUMsQ0FBQztJQUN0RSxDQUFDO0lBRUQsMkJBQTJCO0lBQzNCLEtBQUssQ0FBQyxHQUFtQjtRQUN2QixJQUFJLENBQUMsR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUM7WUFBRSxPQUFPLElBQUksQ0FBQztRQUNwRCxNQUFNLEdBQUcsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDO1FBQzlCLElBQUksR0FBRyxJQUFJLEdBQUcsQ0FBQyxVQUFVLENBQUMsR0FBRyxHQUFHLEdBQUcsQ0FBQztZQUFFLE9BQU8sSUFBSSxDQUFDO1FBQ2xELE9BQU8sd0RBQXdELENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDO0lBQzVFLENBQUM7SUFFRDs7O09BR0c7SUFDSCxLQUFLLENBQUMsT0FBTyxDQUNYLEdBQW1CLEVBQ25CLFdBQVcsR0FBRyxNQUFNO1FBRXBCLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FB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