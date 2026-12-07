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
exports.VidbirchCreationService = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const typeorm_1 = require("@midwayjs/typeorm");
const typeorm_2 = require("typeorm");
const creation_1 = require("../entity/creation");
const ai_model_1 = require("../entity/ai_model");
const prompt_history_1 = require("../entity/prompt_history");
const template_1 = require("../entity/template");
const account_1 = require("./account");
const template_2 = require("./template");
const asset_1 = require("./asset");
const service_1 = require("../../ai/service");
/**
 * 创作任务：扣积分 -> 调用 AI 适配层 -> 结果转存自有存储 -> 同步状态
 */
let VidbirchCreationService = class VidbirchCreationService extends core_2.BaseService {
    /**
     * 从后台「AI 模型 → 接口配置」里提取供应商配置。
     * 完整透传 params：通用 HTTP 协议需要 submit / poll / 模板 / 结果路径等
     * 全部配置项，不能再只取凭证三个键。凭证统一转成字符串，type 供协议
     * 推断默认预设（0 视频 / 1 图片）。
     */
    providerConfig(params, type) {
        const p = params && typeof params === 'object' ? params : {};
        const config = { ...p };
        if (p.apiKey)
            config.apiKey = String(p.apiKey);
        if (p.baseUrl)
            config.baseUrl = String(p.baseUrl);
        if (p.apiModel)
            config.apiModel = String(p.apiModel);
        if (type !== undefined)
            config.type = type;
        return config;
    }
    /** 我的创作列表 */
    async myPage(userId, query) {
        const page = Number(query.page || 1);
        const size = Number(query.size || 20);
        const qb = this.creationEntity.createQueryBuilder('a');
        qb.where('a.userId = :userId', { userId });
        if (query.type !== undefined && query.type !== '') {
            qb.andWhere('a.type = :type', { type: query.type });
        }
        if (query.status !== undefined && query.status !== '') {
            qb.andWhere('a.status = :status', { status: query.status });
        }
        qb.orderBy('a.id', 'DESC');
        qb.skip((page - 1) * size).take(size);
        const [list, total] = await qb.getManyAndCount();
        return { list, pagination: { page, size, total } };
    }
    /** 我的创作详情 */
    async myInfo(userId, id) {
        return this.creationEntity.findOneBy({ id, userId });
    }
    /** 提交创作 */
    async submit(userId, body) {
        var _a;
        const { type = 0, modelCode, prompt = '', params = {}, images = [], templateId, } = body;
        // 模板创作：提示词 / 模型 / 参数一律以后台配置为准，客户端传参不生效。
        // 既保证同一模板每次生成效果一致，也确保后台提示词不会出现在用户端。
        // templateId 统一归一到数据库真实 ID，避免演示编号写进创作记录导致「最近使用」查不到。
        const resolvedTemplateId = templateId
            ? await this.templateService.resolveTemplateId(templateId)
            : 0;
        const tpl = resolvedTemplateId
            ? await this.templateEntity.findOneBy({ id: resolvedTemplateId })
            : null;
        if (templateId && !tpl) {
            throw new core_2.CoolCommException('模板不存在或已下架');
        }
        const tplParams = (tpl === null || tpl === void 0 ? void 0 : tpl.params) && typeof tpl.params === 'object' ? tpl.params : {};
        const finalModelCode = tpl ? tplParams.modelCode || modelCode : modelCode;
        const finalPrompt = tpl ? tpl.prompt || '' : prompt;
        const model = await this.aiModelEntity.findOneBy({
            code: finalModelCode,
            status: 1,
        });
        if (!model) {
            throw new core_2.CoolCommException('模型不存在或已禁用');
        }
        const provider = model.provider || 'mock';
        // 后台模型表配置的完整接口配置（凭证 + HTTP 模板），优先于 .env
        const config = this.providerConfig(model.params, type);
        // 后台填写的默认生成参数（时长 / 比例 / 分辨率 / 尺寸）作为兜底，
        // 用户端实际选择优先；模板参数再覆盖之。
        const modelDefaults = {};
        for (const k of ['duration', 'ratio', 'resolution', 'size']) {
            const v = (_a = model.params) === null || _a === void 0 ? void 0 : _a[k];
            if (v !== undefined && v !== null && v !== '')
                modelDefaults[k] = v;
        }
        const finalParams = tpl
            ? {
                ...modelDefaults,
                ...tplParams,
                ...params,
                mode: tplParams.mode || params.mode,
                slots: tplParams.slots || params.slots,
            }
            : { ...modelDefaults, ...params };
        // 模板可单独定价（params.costCredit，如参考图的 90 积分）；未配置则按模型积分
        const templateCredit = await this.templateService.costCredit(resolvedTemplateId);
        const credit = templateCredit || model.costCredit || 1;
        await this.accountService.consume(userId, credit, 'creation', undefined, `${type === 0 ? 'AI视频' : 'AI图片'}创作消耗`);
        const creation = await this.creationEntity.save({
            userId,
            type,
            templateId: resolvedTemplateId || undefined,
            modelCode: finalModelCode,
            provider,
            // 模板提示词不落库：用户端「创作历史」会渲染 item.prompt，落库等于把提示词暴露给用户
            prompt: tpl ? '' : prompt,
            params: finalParams,
            images,
            status: 0,
            credit,
        });
        // 模板提示词也不进「提示词历史」，否则用户端创作页的历史下拉里能看到
        if (prompt && !tpl) {
            await this.promptHistoryEntity.save({ userId, type, content: prompt });
        }
        if (resolvedTemplateId) {
            await this.templateService.incrementUse(resolvedTemplateId);
        }
        // 调用 AI 适配层，拿到供应商任务 ID；失败时记录原因并退款
        try {
            const task = await this.aiService.generate({
                type,
                modelCode: finalModelCode,
                prompt: finalPrompt,
                params: finalParams,
                images,
                provider,
                config,
            });
            // 图片为同步结果：供应商 URL 带 Expires，立即转存为自有永久链接
            const savedUrl = await this.assetService.persist(task.resultUrl, type === 0 ? '.mp4' : '.png');
            await this.creationEntity.update(creation.id, {
                providerTaskId: task.taskId,
                status: task.status,
                resultUrl: savedUrl || task.resultUrl,
            });
        }
        catch (e) {
            await this.creationEntity.update(creation.id, {
                status: 3,
                failReason: e.message || '生成失败',
            });
            await this.accountService.grant(userId, credit, 'refund', creation.id, '生成失败退还积分');
        }
        return this.creationEntity.findOneBy({ id: creation.id });
    }
    /** 同步任务状态（用户端轮询） */
    async sync(userId, id) {
        const creation = await this.creationEntity.findOneBy({ id, userId });
        if (!creation) {
            throw new core_2.CoolCommException('记录不存在');
        }
        if (creation.status === 2 || creation.status === 3) {
            // 已完成：若结果仍是供应商临时链接，尝试补转存（幂等）。
            // 用于把改动前生成、尚未转存的历史作品救回来；链接已过期时保留原样，
            // 由 assetService 的失败缓存避免反复请求供应商。
            if (creation.status === 2 &&
                creation.resultUrl &&
                !this.assetService.isOwn(creation.resultUrl)) {
                const backfilled = await this.assetService.persist(creation.resultUrl, creation.type === 0 ? '.mp4' : '.png');
                if (backfilled && backfilled !== creation.resultUrl) {
                    await this.creationEntity.update(id, {
                        resultUrl: backfilled,
                    });
                    return this.creationEntity.findOneBy({ id });
                }
            }
            return creation;
        }
        // 轮询查询任务同样要用该模型后台配置的 Key（不能只读 .env）
        const model = creation.modelCode
            ? await this.aiModelEntity.findOneBy({ code: creation.modelCode })
            : null;
        const config = this.providerConfig(model === null || model === void 0 ? void 0 : model.params, creation.type);
        const result = await this.aiService.queryTask(creation.provider, creation.providerTaskId, creation.type, config);
        // 视频任务完成时同样转存，避免创作历史里的作品 24 小时后失效
        const savedUrl = await this.assetService.persist(result.resultUrl, creation.type === 0 ? '.mp4' : '.png');
        if (result.status !== creation.status ||
            savedUrl ||
            result.failReason) {
            await this.creationEntity.update(id, {
                status: result.status,
                resultUrl: savedUrl,
                failReason: result.failReason,
            });
        }
        return this.creationEntity.findOneBy({ id });
    }
};
exports.VidbirchCreationService = VidbirchCreationService;
__decorate([
    (0, typeorm_1.InjectEntityModel)(creation_1.VidbirchCreationEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchCreationService.prototype, "creationEntity", void 0);
__decorate([
    (0, typeorm_1.InjectEntityModel)(ai_model_1.VidbirchAiModelEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchCreationService.prototype, "aiModelEntity", void 0);
__decorate([
    (0, typeorm_1.InjectEntityModel)(prompt_history_1.VidbirchPromptHistoryEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchCreationService.prototype, "promptHistoryEntity", void 0);
__decorate([
    (0, typeorm_1.InjectEntityModel)(template_1.VidbirchTemplateEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchCreationService.prototype, "templateEntity", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", account_1.VidbirchAccountService)
], VidbirchCreationService.prototype, "accountService", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", template_2.VidbirchTemplateService)
], VidbirchCreationService.prototype, "templateService", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", asset_1.VidbirchAssetService)
], VidbirchCreationService.prototype, "assetService", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", service_1.AIService)
], VidbirchCreationService.prototype, "aiService", void 0);
exports.VidbirchCreationService = VidbirchCreationService = __decorate([
    (0, core_1.Provide)()
], VidbirchCreationService);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlYXRpb24uanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9zZXJ2aWNlL2NyZWF0aW9uLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7OztBQUFBLHlDQUFpRDtBQUNqRCw0Q0FBbUU7QUFDbkUsK0NBQXNEO0FBQ3RELHFDQUFxQztBQUNyQyxpREFBNEQ7QUFDNUQsaURBQTJEO0FBQzNELDZEQUF1RTtBQUN2RSxpREFBNEQ7QUFDNUQsdUNBQW1EO0FBQ25ELHlDQUFxRDtBQUNyRCxtQ0FBK0M7QUFDL0MsOENBQTZDO0FBRzdDOztHQUVHO0FBRUksSUFBTSx1QkFBdUIsR0FBN0IsTUFBTSx1QkFBd0IsU0FBUSxrQkFBVztJQXlCdEQ7Ozs7O09BS0c7SUFDSyxjQUFjLENBQUMsTUFBVyxFQUFFLElBQWE7UUFDL0MsTUFBTSxDQUFDLEdBQUcsTUFBTSxJQUFJLE9BQU8sTUFBTSxLQUFLLFFBQVEsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUM7UUFDN0QsTUFBTSxNQUFNLEdBQW1CLEVBQUUsR0FBRyxDQUFDLEVBQUUsQ0FBQztRQUN4QyxJQUFJLENBQUMsQ0FBQyxNQUFNO1lBQUUsTUFBTSxDQUFDLE1BQU0sR0FBRyxNQUFNLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQy9DLElBQUksQ0FBQyxDQUFDLE9BQU87WUFBRSxNQUFNLENBQUMsT0FBTyxHQUFHLE1BQU0sQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUM7UUFDbEQsSUFBSSxDQUFDLENBQUMsUUFBUTtZQUFFLE1BQU0sQ0FBQyxRQUFRLEdBQUcsTUFBTSxDQUFDLENBQUMsQ0FBQyxRQUFRLENBQUMsQ0FBQztRQUNyRCxJQUFJLElBQUksS0FBSyxTQUFTO1lBQUUsTUFBTSxDQUFDLElBQUksR0FBRyxJQUFJLENBQUM7UUFDM0MsT0FBTyxNQUFNLENBQUM7SUFDaEIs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