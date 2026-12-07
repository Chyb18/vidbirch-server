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
exports.AdminVidbirchAiModelController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const typeorm_1 = require("@midwayjs/typeorm");
const typeorm_2 = require("typeorm");
const ai_model_1 = require("../../entity/ai_model");
const service_1 = require("../../../ai/service");
/**
 * AI 模型管理
 *
 * 除标准 CRUD 外，额外提供两个「运营自检」接口：
 *   protocols —— 返回已注册的接口协议与预设清单，供后台下拉使用
 *   check     —— 逐条校验现有模型配置是否可调用，不发真实请求、不产生费用
 */
let AdminVidbirchAiModelController = class AdminVidbirchAiModelController extends core_2.BaseController {
    async protocols() {
        return this.ok(this.aiService.protocols());
    }
    async check() {
        const list = await this.modelEntity.find({ order: { sort: 'ASC' } });
        const results = list.map((m) => {
            const params = m.params && typeof m.params === 'object' ? m.params : {};
            const r = this.aiService.validateConfig(m.provider, {
                ...params,
                type: m.type,
            });
            return {
                id: m.id,
                code: m.code,
                name: m.name,
                provider: m.provider,
                type: m.type,
                status: m.status,
                ok: r.ok,
                message: r.message,
            };
        });
        return this.ok(results);
    }
};
exports.AdminVidbirchAiModelController = AdminVidbirchAiModelController;
__decorate([
    (0, typeorm_1.InjectEntityModel)(ai_model_1.VidbirchAiModelEntity),
    __metadata("design:type", typeorm_2.Repository)
], AdminVidbirchAiModelController.prototype, "modelEntity", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", service_1.AIService)
], AdminVidbirchAiModelController.prototype, "aiService", void 0);
__decorate([
    (0, core_1.Get)('/protocols', { summary: '接口协议与预设清单' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminVidbirchAiModelController.prototype, "protocols", null);
__decorate([
    (0, core_1.Get)('/check', { summary: '模型配置自检（不发起真实调用）' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminVidbirchAiModelController.prototype, "check", null);
exports.AdminVidbirchAiModelController = AdminVidbirchAiModelController = __decorate([
    (0, core_2.CoolController)({
        api: ['add', 'delete', 'update', 'info', 'list', 'page'],
        entity: ai_model_1.VidbirchAiModelEntity,
        pageQueryOp: {
            keyWordLikeFields: ['a.name', 'a.code'],
            fieldEq: ['a.type', 'a.status', 'a.provider'],
        },
    })
], AdminVidbirchAiModelController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWlfbW9kZWwuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9jb250cm9sbGVyL2FkbWluL2FpX21vZGVsLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7OztBQUFBLHlDQUE2QztBQUM3Qyw0Q0FBbUU7QUFDbkUsK0NBQXNEO0FBQ3RELHFDQUFxQztBQUNyQyxvREFBOEQ7QUFDOUQsaURBQWdEO0FBRWhEOzs7Ozs7R0FNRztBQVNJLElBQU0sOEJBQThCLEdBQXBDLE1BQU0sOEJBQStCLFNBQVEscUJBQWM7SUFRMUQsQUFBTixLQUFLLENBQUMsU0FBUztRQUNiLE9BQU8sSUFBSSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLFNBQVMsRUFBRSxDQUFDLENBQUM7SUFDN0MsQ0FBQztJQUdLLEFBQU4sS0FBSyxDQUFDLEtBQUs7UUFDVCxNQUFNLElBQUksR0FBRyxNQUFNLElBQUksQ0FBQyxXQUFXLENBQUMsSUFBSSxDQUFDLEVBQUUsS0FBSyxFQUFFLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxFQUFFLENBQUMsQ0FBQztRQUNyRSxNQUFNLE9BQU8sR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUU7WUFDN0IsTUFBTSxNQUFNLEdBQUcsQ0FBQyxDQUFDLE1BQU0sSUFBSSxPQUFPLENBQUMsQ0FBQyxNQUFNLEtBQUssUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUM7WUFDeEUsTUFBTSxDQUFDLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLFFBQVEsRUFBRTtnQkFDbEQsR0FBRyxNQUFNO2dCQUNULElBQUksRUFBRSxDQUFDLENBQUMsSUFBSTthQUNiLENBQUMsQ0FBQztZQUNILE9BQU87Z0JBQ0wsRUFBRSxFQUFFLENBQUMsQ0FBQyxFQUFFO2dCQUNSLElBQUksRUFBRSxDQUFDLENBQUMsSUFBSTtnQkFDWixJQUFJLEVBQUUsQ0FBQyxDQUFDLElBQUk7Z0JBQ1osUUFBUSxFQUFFLENBQUMsQ0FBQyxRQUFRO2dCQUNwQixJQUFJLEVBQUUsQ0FBQyxDQUFDLElBQUk7Z0JBQ1osTUFBTSxFQUFFLENBQUMsQ0FBQyxNQUFNO2dCQUNoQixFQUFFLEVBQUUsQ0FBQyxDQUFDLEVBQUU7Z0JBQ1IsT0FBTyxFQUFFLENBQUMsQ0FBQyxPQUFPO2FBQ25CLENBQUM7UUFDSixDQUFDLENBQUMsQ0FBQztRQUNILE9BQU8sSUFBSSxDQUFDLEVBQUUsQ0FBQyxPQUFPLENBQUMsQ0FBQztJQUMxQixDQUFDO0NBQ0YsQ0FBQTtBQWxDWSx3RUFBOEI7QUFFekM7SUFEQyxJQUFBLDJCQUFpQixFQUFDLGdDQUFxQixDQUFDOzhCQUM1QixvQkFBVTttRUFBd0I7QUFHL0M7SUFEQyxJQUFBLGFBQU0sR0FBRTs4QkFDRSxtQkFBUztpRUFBQztBQUdmO0lBREwsSUFBQSxVQUFHLEVBQUMsWUFBWSxFQUFFLEVBQUUsT0FBTyxFQUFFLFdBQVcsRUFBRSxDQUFDOzs7OytEQUczQztBQUdLO0lBREwsSUFBQSxVQUFHLEVBQUMsUUFBUSxFQUFFLEVBQUUsT0FBTyxFQUFFLGlCQUFpQixFQUFFLENBQUM7Ozs7MkRBcUI3Qzt5Q0FqQ1UsOEJBQThCO0lBUjFDLElBQUEscUJBQWMsRUFBQztRQUNkLEdBQUcsRUFBRSxDQUFDLEtBQUssRUFBRSxRQUFRLEVBQUUsUUFBUSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxDQUFDO1FBQ3hELE1BQU0sRUFBRSxnQ0FBcUI7UUFDN0IsV0FBVyxFQUFFO1lBQ1gsaUJBQWlCLEVBQUUsQ0FBQyxRQUFRLEVBQUUsUUFBUSxDQUFDO1lBQ3ZDLE9BQU8sRUFBRSxDQUFDLFFBQVEsRUFBRSxVQUFVLEVBQUUsWUFBWSxDQUFDO1NBQzlDO0tBQ0YsQ0FBQztHQUNXLDhCQUE4QixDQWtDMUMifQ==