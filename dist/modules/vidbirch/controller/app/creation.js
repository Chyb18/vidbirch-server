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
exports.AppVidbirchCreationController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const creation_1 = require("../../entity/creation");
const creation_2 = require("../../service/creation");
/**
 * 创作任务
 */
let AppVidbirchCreationController = class AppVidbirchCreationController extends core_2.BaseController {
    async myPage(body) {
        return this.ok(await this.creationService.myPage(this.ctx.user.id, body || {}));
    }
    async submit(body) {
        return this.ok(await this.creationService.submit(this.ctx.user.id, body));
    }
    async sync(id) {
        return this.ok(await this.creationService.sync(this.ctx.user.id, Number(id)));
    }
    async detail(id) {
        return this.ok(await this.creationService.myInfo(this.ctx.user.id, Number(id)));
    }
};
exports.AppVidbirchCreationController = AppVidbirchCreationController;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", Object)
], AppVidbirchCreationController.prototype, "ctx", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", creation_2.VidbirchCreationService)
], AppVidbirchCreationController.prototype, "creationService", void 0);
__decorate([
    (0, core_1.Post)('/myPage', { summary: '我的创作列表' }),
    __param(0, (0, core_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppVidbirchCreationController.prototype, "myPage", null);
__decorate([
    (0, core_1.Post)('/submit', { summary: '提交创作' }),
    __param(0, (0, core_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppVidbirchCreationController.prototype, "submit", null);
__decorate([
    (0, core_1.Post)('/sync', { summary: '同步任务状态' }),
    __param(0, (0, core_1.Body)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AppVidbirchCreationController.prototype, "sync", null);
__decorate([
    (0, core_1.Get)('/detail', { summary: '创作详情' }),
    __param(0, (0, core_1.Query)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AppVidbirchCreationController.prototype, "detail", null);
exports.AppVidbirchCreationController = AppVidbirchCreationController = __decorate([
    (0, core_2.CoolController)({ api: [], entity: creation_1.VidbirchCreationEntity })
], AppVidbirchCreationController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlYXRpb24uanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9jb250cm9sbGVyL2FwcC9jcmVhdGlvbi50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7QUFBQSx5Q0FBZ0U7QUFDaEUsNENBQW1FO0FBQ25FLG9EQUErRDtBQUMvRCxxREFBaUU7QUFFakU7O0dBRUc7QUFFSSxJQUFNLDZCQUE2QixHQUFuQyxNQUFNLDZCQUE4QixTQUFRLHFCQUFjO0lBUXpELEFBQU4sS0FBSyxDQUFDLE1BQU0sQ0FBUyxJQUFTO1FBQzVCLE9BQU8sSUFBSSxDQUFDLEVBQUUsQ0FDWixNQUFNLElBQUksQ0FBQyxlQUFlLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsRUFBRSxJQUFJLElBQUksRUFBRSxDQUFDLENBQ2hFLENBQUM7SUFDSixDQUFDO0lBR0ssQUFBTixLQUFLLENBQUMsTUFBTSxDQUFTLElBQVM7UUFDNUIsT0FBTyxJQUFJLENBQUMsRUFBRSxDQUFDLE1BQU0sSUFBSSxDQUFDLGVBQWUsQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsRUFBRSxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUM7SUFDNUUsQ0FBQztJQUdLLEFBQU4sS0FBSyxDQUFDLElBQUksQ0FBYSxFQUFVO1FBQy9CLE9BQU8sSUFBSSxDQUFDLEVBQUUsQ0FBQyxNQUFNLElBQUksQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsRUFBRSxNQUFNLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQ2hGLENBQUM7SUFHSyxBQUFOLEtBQUssQ0FBQyxNQUFNLENBQWMsRUFBVTtRQUNsQyxPQUFPLElBQUksQ0FBQyxFQUFFLENBQ1osTUFBTSxJQUFJLENBQUMsZUFBZSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxFQUFFLEVBQUUsTUFBTSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQ2hFLENBQUM7SUFDSixDQUFDO0NBQ0YsQ0FBQTtBQTlCWSxzRUFBNkI7QUFFeEM7SUFEQyxJQUFBLGFBQU0sR0FBRTs7MERBQ0w7QUFHSjtJQURDLElBQUEsYUFBTSxHQUFFOzhCQUNRLGtDQUF1QjtzRUFBQztBQUduQztJQURMLElBQUEsV0FBSSxFQUFDLFNBQVMsRUFBRSxFQUFFLE9BQU8sRUFBRSxRQUFRLEVBQUUsQ0FBQztJQUN6QixXQUFBLElBQUEsV0FBSSxHQUFFLENBQUE7Ozs7MkRBSW5CO0FBR0s7SUFETCxJQUFBLFdBQUksRUFBQyxTQUFTLEVBQUUsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLENBQUM7SUFDdkIsV0FBQSxJQUFBLFdBQUksR0FBRSxDQUFBOzs7OzJEQUVuQjtBQUdLO0lBREwsSUFBQSxXQUFJLEVBQUMsT0FBTyxFQUFFLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxDQUFDO0lBQ3pCLFdBQUEsSUFBQSxXQUFJLEVBQUMsSUFBSSxDQUFDLENBQUE7Ozs7eURBRXJCO0FBR0s7SUFETCxJQUFBLFVBQUcsRUFBQyxTQUFTLEVBQUUsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLENBQUM7SUFDdEIsV0FBQSxJQUFBLFlBQUssRUFBQyxJQUFJLENBQUMsQ0FBQTs7OzsyREFJeEI7d0NBN0JVLDZCQUE2QjtJQUR6QyxJQUFBLHFCQUFjLEVBQUMsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLE1BQU0sRUFBRSxpQ0FBc0IsRUFBRSxDQUFDO0dBQy9DLDZCQUE2QixDQThCekMifQ==