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
exports.AppVidbirchModelController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const typeorm_1 = require("@midwayjs/typeorm");
const typeorm_2 = require("typeorm");
const ai_model_1 = require("../../entity/ai_model");
const service_1 = require("../../../ai/service");
/**
 * 用户端 AI 模型列表
 *
 * 安全约定：模型 params 里存放的是「服务端专用」的接口配置
 *（apiKey / baseUrl / http 请求模板 / 鉴权值 / 结果路径 …），
 * 一律不下发。这里改用白名单，只透出与用户端渲染有关的少量字段，
 * 避免以后新增配置项时被黑名单漏掉。
 */
const PUBLIC_PARAM_KEYS = [
    'mode',
    'durations',
    'ratios',
    'resolutions',
    'duration',
    'ratio',
    'resolution',
    'size',
    'modelTag',
    'isNew',
    'tags',
];
let AppVidbirchModelController = class AppVidbirchModelController extends core_2.BaseController {
    async modelList(type) {
        const where = { status: 1 };
        if (type !== undefined && type !== null && type !== '') {
            where.type = Number(type);
        }
        const list = await this.modelEntity.find({
            where,
            order: { sort: 'ASC' },
        });
        return this.ok(list.map((m) => {
            const raw = m.params && typeof m.params === 'object' ? m.params : {};
            const safeParams = {};
            for (const k of PUBLIC_PARAM_KEYS) {
                if (raw[k] !== undefined)
                    safeParams[k] = raw[k];
            }
            // 后台配置的真实模型名优先，未配置则交给协议适配器给默认名
            const apiModel = raw.apiModel ||
                this.aiService.modelName(m.provider, m.code, m.type, raw);
            return {
                id: m.id,
                name: m.name,
                code: m.code,
                type: m.type,
                provider: m.provider,
                cover: m.cover,
                description: m.description,
                costCredit: m.costCredit,
                sort: m.sort,
                status: m.status,
                createTime: m.createTime,
                params: safeParams,
                apiModel,
                // 后台可为模型绑定创作模式；未绑定则在该类型下所有模式都可见
                mode: raw.mode || undefined,
            };
        }));
    }
};
exports.AppVidbirchModelController = AppVidbirchModelController;
__decorate([
    (0, typeorm_1.InjectEntityModel)(ai_model_1.VidbirchAiModelEntity),
    __metadata("design:type", typeorm_2.Repository)
], AppVidbirchModelController.prototype, "modelEntity", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", service_1.AIService)
], AppVidbirchModelController.prototype, "aiService", void 0);
__decorate([
    (0, core_1.Get)('/list', { summary: '模型列表' }),
    __param(0, (0, core_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppVidbirchModelController.prototype, "modelList", null);
exports.AppVidbirchModelController = AppVidbirchModelController = __decorate([
    (0, core_2.CoolController)({ api: [], entity: ai_model_1.VidbirchAiModelEntity })
], AppVidbirchModelController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibW9kZWwuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9jb250cm9sbGVyL2FwcC9tb2RlbC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7QUFBQSx5Q0FBb0Q7QUFDcEQsNENBQW1FO0FBQ25FLCtDQUFzRDtBQUN0RCxxQ0FBcUM7QUFDckMsb0RBQThEO0FBQzlELGlEQUFnRDtBQUVoRDs7Ozs7OztHQU9HO0FBQ0gsTUFBTSxpQkFBaUIsR0FBRztJQUN4QixNQUFNO0lBQ04sV0FBVztJQUNYLFFBQVE7SUFDUixhQUFhO0lBQ2IsVUFBVTtJQUNWLE9BQU87SUFDUCxZQUFZO0lBQ1osTUFBTTtJQUNOLFVBQVU7SUFDVixPQUFPO0lBQ1AsTUFBTTtDQUNQLENBQUM7QUFHSyxJQUFNLDBCQUEwQixHQUFoQyxNQUFNLDBCQUEyQixTQUFRLHFCQUFjO0lBUXRELEFBQU4sS0FBSyxDQUFDLFNBQVMsQ0FBZ0IsSUFBUztRQUN0QyxNQUFNLEtBQUssR0FBUSxFQUFFLE1BQU0sRUFBRSxDQUFDLEVBQUUsQ0FBQztRQUNqQyxJQUFJLElBQUksS0FBSyxTQUFTLElBQUksSUFBSSxLQUFLLElBQUksSUFBSSxJQUFJLEtBQUssRUFBRSxFQUFFLENBQUM7WUFDdkQsS0FBSyxDQUFDLElBQUksR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDNUIsQ0FBQztRQUNELE1BQU0sSUFBSSxHQUFHLE1BQU0sSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUM7WUFDdkMsS0FBSztZQUNMLEtBQUssRUFBRSxFQUFFLElBQUksRUFBRSxLQUFLLEVBQUU7U0FDdkIsQ0FBQyxDQUFDO1FBQ0gsT0FBTyxJQUFJLENBQUMsRUFBRSxDQUNaLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRTtZQUNiLE1BQU0sR0FBRyxHQUFHLENBQUMsQ0FBQyxNQUFNLElBQUksT0FBTyxDQUFDLENBQUMsTUFBTSxLQUFLLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO1lBQ3JFLE1BQU0sVUFBVSxHQUFRLEVBQUUsQ0FBQztZQUMzQixLQUFLLE1BQU0sQ0FBQyxJQUFJLGlCQUFpQixFQUFFLENBQUM7Z0JBQ2xDLElBQUksR0FBRyxDQUFDLENBQUMsQ0FBQyxLQUFLLFNBQVM7b0JBQUUsVUFBVSxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUNuRCxDQUFDO1lBQ0QsK0JBQStCO1lBQy9CLE1BQU0sUUFBUSxHQUNaLEdBQUcsQ0FBQyxRQUFRO2dCQUNaLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxDQUFDLENBQUMsQ0FBQyxRQUFRLEVBQUUsQ0FBQyxDQUFDLElBQUksRUFBRSxDQUFDLENBQUMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxDQUFDO1lBQzVELE9BQU87Z0JBQ0wsRUFBRSxFQUFFLENBQUMsQ0FBQyxFQUFFO2dCQUNSLElBQUksRUFBRSxDQUFDLENBQUMsSUFBSTtnQkFDWixJQUFJLEVBQUUsQ0FBQyxDQUFDLElBQUk7Z0JBQ1osSUFBSSxFQUFFLENBQUMsQ0FBQyxJQUFJO2dCQUNaLFFBQVEsRUFBRSxDQUFDLENBQUMsUUFBUTtnQkFDcEIsS0FBSyxFQUFFLENBQUMsQ0FBQyxLQUFLO2dCQUNkLFdBQVcsRUFBRSxDQUFDLENBQUMsV0FBVztnQkFDMUIsVUFBVSxFQUFFLENBQUMsQ0FBQyxVQUFVO2dCQUN4QixJQUFJLEVBQUUsQ0FBQyxDQUFDLElBQUk7Z0JBQ1osTUFBTSxFQUFFLENBQUMsQ0FBQyxNQUFNO2dCQUNoQixVQUFVLEVBQUUsQ0FBQyxDQUFDLFVBQVU7Z0JBQ3hCLE1BQU0sRUFBRSxVQUFVO2dCQUNsQixRQUFRO2dCQUNSLGdDQUFnQztnQkFDaEMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksU0FBUzthQUM1QixDQUFDO1FBQ0osQ0FBQyxDQUFDLENBQ0gsQ0FBQztJQUNKLENBQUM7Q0FDRixDQUFBO0FBaERZLGdFQUEwQjtBQUVyQztJQURDLElBQUEsMkJBQWlCLEVBQUMsZ0NBQXFCLENBQUM7OEJBQzVCLG9CQUFVOytEQUF3QjtBQUcvQztJQURDLElBQUEsYUFBTSxHQUFFOzhCQUNFLG1CQUFTOzZEQUFDO0FBR2Y7SUFETCxJQUFBLFVBQUcsRUFBQyxPQUFPLEVBQUUsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLENBQUM7SUFDakIsV0FBQSxJQUFBLFlBQUssRUFBQyxNQUFNLENBQUMsQ0FBQTs7OzsyREF1QzdCO3FDQS9DVSwwQkFBMEI7SUFEdEMsSUFBQSxxQkFBYyxFQUFDLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUsZ0NBQXFCLEVBQUUsQ0FBQztHQUM5QywwQkFBMEIsQ0FnRHRDIn0=