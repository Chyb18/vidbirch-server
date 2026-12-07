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
exports.AppVidbirchConfigController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const config_1 = require("../../entity/config");
const config_2 = require("../../service/config");
const account_1 = require("../../service/account");
/**
 * 启动配置
 */
let AppVidbirchConfigController = class AppVidbirchConfigController extends core_2.BaseController {
    /** 启动：是否展示会员引导、会员消息（未登录也可调用） */
    async boot() {
        var _a;
        const configs = await this.configService.map();
        let account = null;
        if ((_a = this.ctx.user) === null || _a === void 0 ? void 0 : _a.id) {
            account = await this.accountService.info(this.ctx.user.id);
        }
        return this.ok({
            showMemberGuide: configs['boot.showMemberGuide'] !== '0',
            memberMessage: configs['member.message'] || '',
            configs,
            account,
        });
    }
    /** 文本配置：关于我们/联系我们/FAQ/隐私/条款/版本 */
    async list() {
        return this.ok(await this.configService.map());
    }
};
exports.AppVidbirchConfigController = AppVidbirchConfigController;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", Object)
], AppVidbirchConfigController.prototype, "ctx", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", config_2.VidbirchConfigService)
], AppVidbirchConfigController.prototype, "configService", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", account_1.VidbirchAccountService)
], AppVidbirchConfigController.prototype, "accountService", void 0);
__decorate([
    (0, core_2.CoolTag)(core_2.TagTypes.IGNORE_TOKEN),
    (0, core_1.Get)('/boot', { summary: '启动配置' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppVidbirchConfigController.prototype, "boot", null);
__decorate([
    (0, core_1.Get)('/list', { summary: '业务配置列表' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppVidbirchConfigController.prototype, "list", null);
exports.AppVidbirchConfigController = AppVidbirchConfigController = __decorate([
    (0, core_2.CoolUrlTag)(),
    (0, core_2.CoolController)({ api: [], entity: config_1.VidbirchConfigEntity })
], AppVidbirchConfigController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvdmlkYmlyY2gvY29udHJvbGxlci9hcHAvY29uZmlnLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7OztBQUFBLHlDQUE2QztBQUM3Qyw0Q0FNMkI7QUFDM0IsZ0RBQTJEO0FBQzNELGlEQUE2RDtBQUM3RCxtREFBK0Q7QUFFL0Q7O0dBRUc7QUFHSSxJQUFNLDJCQUEyQixHQUFqQyxNQUFNLDJCQUE0QixTQUFRLHFCQUFjO0lBVTdELGdDQUFnQztJQUcxQixBQUFOLEtBQUssQ0FBQyxJQUFJOztRQUNSLE1BQU0sT0FBTyxHQUFHLE1BQU0sSUFBSSxDQUFDLGFBQWEsQ0FBQyxHQUFHLEVBQUUsQ0FBQztRQUMvQyxJQUFJLE9BQU8sR0FBRyxJQUFJLENBQUM7UUFDbkIsSUFBSSxNQUFBLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSwwQ0FBRSxFQUFFLEVBQUUsQ0FBQztZQUN0QixPQUFPLEdBQUcsTUFBTSxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUM3RCxDQUFDO1FBQ0QsT0FBTyxJQUFJLENBQUMsRUFBRSxDQUFDO1lBQ2IsZUFBZSxFQUFFLE9BQU8sQ0FBQyxzQkFBc0IsQ0FBQyxLQUFLLEdBQUc7WUFDeEQsYUFBYSxFQUFFLE9BQU8sQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLEVBQUU7WUFDOUMsT0FBTztZQUNQLE9BQU87U0FDUixDQUFDLENBQUM7SUFDTCxDQUFDO0lBRUQsa0NBQWtDO0lBRTVCLEFBQU4sS0FBSyxDQUFDLElBQUk7UUFDUixPQUFPLElBQUksQ0FBQyxFQUFFLENBQUMsTUFBTSxJQUFJLENBQUMsYUFBYSxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUM7SUFDakQsQ0FBQztDQUNGLENBQUE7QUFoQ1ksa0VBQTJCO0FBRXRDO0lBREMsSUFBQSxhQUFNLEdBQUU7O3dEQUNMO0FBR0o7SUFEQyxJQUFBLGFBQU0sR0FBRTs4QkFDTSw4QkFBcUI7a0VBQUM7QUFHckM7SUFEQyxJQUFBLGFBQU0sR0FBRTs4QkFDTyxnQ0FBc0I7bUVBQUM7QUFLakM7SUFGTCxJQUFBLGNBQU8sRUFBQyxlQUFRLENBQUMsWUFBWSxDQUFDO0lBQzlCLElBQUEsVUFBRyxFQUFDLE9BQU8sRUFBRSxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsQ0FBQzs7Ozt1REFhakM7QUFJSztJQURMLElBQUEsVUFBRyxFQUFDLE9BQU8sRUFBRSxFQUFFLE9BQU8sRUFBRSxRQUFRLEVBQUUsQ0FBQzs7Ozt1REFHbkM7c0NBL0JVLDJCQUEyQjtJQUZ2QyxJQUFBLGlCQUFVLEdBQUU7SUFDWixJQUFBLHFCQUFjLEVBQUMsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLE1BQU0sRUFBRSw2QkFBb0IsRUFBRSxDQUFDO0dBQzdDLDJCQUEyQixDQWdDdkMifQ==