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
exports.AppVidbirchAccountController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const user_account_1 = require("../../entity/user_account");
const account_1 = require("../../service/account");
/**
 * 我的账户：积分、会员、流水
 */
let AppVidbirchAccountController = class AppVidbirchAccountController extends core_2.BaseController {
    async info() {
        return this.ok(await this.accountService.info(this.ctx.user.id));
    }
    async logs(body) {
        return this.ok(await this.accountService.logs(this.ctx.user.id, body.page || 1, body.size || 20));
    }
};
exports.AppVidbirchAccountController = AppVidbirchAccountController;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", Object)
], AppVidbirchAccountController.prototype, "ctx", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", account_1.VidbirchAccountService)
], AppVidbirchAccountController.prototype, "accountService", void 0);
__decorate([
    (0, core_1.Get)('/info', { summary: '账户信息' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppVidbirchAccountController.prototype, "info", null);
__decorate([
    (0, core_1.Post)('/logs', { summary: '积分流水' }),
    __param(0, (0, core_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppVidbirchAccountController.prototype, "logs", null);
exports.AppVidbirchAccountController = AppVidbirchAccountController = __decorate([
    (0, core_2.CoolController)({ api: [], entity: user_account_1.VidbirchUserAccountEntity })
], AppVidbirchAccountController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWNjb3VudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3ZpZGJpcmNoL2NvbnRyb2xsZXIvYXBwL2FjY291bnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBQUEseUNBQXlEO0FBQ3pELDRDQUFtRTtBQUNuRSw0REFBc0U7QUFDdEUsbURBQStEO0FBRS9EOztHQUVHO0FBRUksSUFBTSw0QkFBNEIsR0FBbEMsTUFBTSw0QkFBNkIsU0FBUSxxQkFBYztJQVF4RCxBQUFOLEtBQUssQ0FBQyxJQUFJO1FBQ1IsT0FBTyxJQUFJLENBQUMsRUFBRSxDQUFDLE1BQU0sSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUNuRSxDQUFDO0lBR0ssQUFBTixLQUFLLENBQUMsSUFBSSxDQUFTLElBQVM7UUFDMUIsT0FBTyxJQUFJLENBQUMsRUFBRSxDQUNaLE1BQU0sSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQzVCLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsRUFDaEIsSUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLEVBQ2QsSUFBSSxDQUFDLElBQUksSUFBSSxFQUFFLENBQ2hCLENBQ0YsQ0FBQztJQUNKLENBQUM7Q0FDRixDQUFBO0FBdEJZLG9FQUE0QjtBQUV2QztJQURDLElBQUEsYUFBTSxHQUFFOzt5REFDTDtBQUdKO0lBREMsSUFBQSxhQUFNLEdBQUU7OEJBQ08sZ0NBQXNCO29FQUFDO0FBR2pDO0lBREwsSUFBQSxVQUFHLEVBQUMsT0FBTyxFQUFFLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxDQUFDOzs7O3dEQUdqQztBQUdLO0lBREwsSUFBQSxXQUFJLEVBQUMsT0FBTyxFQUFFLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxDQUFDO0lBQ3ZCLFdBQUEsSUFBQSxXQUFJLEdBQUUsQ0FBQTs7Ozt3REFRakI7dUNBckJVLDRCQUE0QjtJQUR4QyxJQUFBLHFCQUFjLEVBQUMsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLE1BQU0sRUFBRSx3Q0FBeUIsRUFBRSxDQUFDO0dBQ2xELDRCQUE0QixDQXNCeEMifQ==