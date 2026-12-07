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
exports.AppVidbirchAuthController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const info_1 = require("../../../user/entity/info");
const auth_1 = require("../../service/auth");
const core_3 = require("@midwayjs/core");
/**
 * VidBirch 注册/登录
 */
let AppVidbirchAuthController = class AppVidbirchAuthController extends core_2.BaseController {
    async register(phone, password, nickName) {
        return this.ok(await this.authService.register(phone, password, nickName));
    }
    async login(phone, password) {
        return this.ok(await this.authService.login(phone, password));
    }
    async guest(deviceId) {
        return this.ok(await this.authService.guest(deviceId));
    }
};
exports.AppVidbirchAuthController = AppVidbirchAuthController;
__decorate([
    (0, core_3.Inject)(),
    __metadata("design:type", auth_1.VidbirchAuthService)
], AppVidbirchAuthController.prototype, "authService", void 0);
__decorate([
    (0, core_2.CoolTag)(core_2.TagTypes.IGNORE_TOKEN),
    (0, core_1.Post)('/register', { summary: '手机号密码注册' }),
    __param(0, (0, core_1.Body)('phone')),
    __param(1, (0, core_1.Body)('password')),
    __param(2, (0, core_1.Body)('nickName')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], AppVidbirchAuthController.prototype, "register", null);
__decorate([
    (0, core_2.CoolTag)(core_2.TagTypes.IGNORE_TOKEN),
    (0, core_1.Post)('/login', { summary: '手机号密码登录' }),
    __param(0, (0, core_1.Body)('phone')),
    __param(1, (0, core_1.Body)('password')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AppVidbirchAuthController.prototype, "login", null);
__decorate([
    (0, core_2.CoolTag)(core_2.TagTypes.IGNORE_TOKEN),
    (0, core_1.Post)('/guest', { summary: '游客/静默注册登录（按设备ID幂等）' }),
    __param(0, (0, core_1.Body)('deviceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AppVidbirchAuthController.prototype, "guest", null);
exports.AppVidbirchAuthController = AppVidbirchAuthController = __decorate([
    (0, core_2.CoolUrlTag)(),
    (0, core_2.CoolController)({ api: [], entity: info_1.UserInfoEntity })
], AppVidbirchAuthController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXV0aC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3ZpZGJpcmNoL2NvbnRyb2xsZXIvYXBwL2F1dGgudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBQUEseUNBQTRDO0FBQzVDLDRDQU0yQjtBQUMzQixvREFBMkQ7QUFDM0QsNkNBQXlEO0FBQ3pELHlDQUF3QztBQUV4Qzs7R0FFRztBQUdJLElBQU0seUJBQXlCLEdBQS9CLE1BQU0seUJBQTBCLFNBQVEscUJBQWM7SUFNckQsQUFBTixLQUFLLENBQUMsUUFBUSxDQUNHLEtBQWEsRUFDVixRQUFnQixFQUNoQixRQUFnQjtRQUVsQyxPQUFPLElBQUksQ0FBQyxFQUFFLENBQUMsTUFBTSxJQUFJLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxLQUFLLEVBQUUsUUFBUSxFQUFFLFFBQVEsQ0FBQyxDQUFDLENBQUM7SUFDN0UsQ0FBQztJQUlLLEFBQU4sS0FBSyxDQUFDLEtBQUssQ0FDTSxLQUFhLEVBQ1YsUUFBZ0I7UUFFbEMsT0FBTyxJQUFJLENBQUMsRUFBRSxDQUFDLE1BQU0sSUFBSSxDQUFDLFdBQVcsQ0FBQyxLQUFLLENBQUMsS0FBSyxFQUFFLFFBQVEsQ0FBQyxDQUFDLENBQUM7SUFDaEUsQ0FBQztJQUlLLEFBQU4sS0FBSyxDQUFDLEtBQUssQ0FBbUIsUUFBZ0I7UUFDNUMsT0FBTyxJQUFJLENBQUMsRUFBRSxDQUFDLE1BQU0sSUFBSSxDQUFDLFdBQVcsQ0FBQyxLQUFLLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQztJQUN6RCxDQUFDO0NBQ0YsQ0FBQTtBQTVCWSw4REFBeUI7QUFFcEM7SUFEQyxJQUFBLGFBQU0sR0FBRTs4QkFDSSwwQkFBbUI7OERBQUM7QUFJM0I7SUFGTCxJQUFBLGNBQU8sRUFBQyxlQUFRLENBQUMsWUFBWSxDQUFDO0lBQzlCLElBQUEsV0FBSSxFQUFDLFdBQVcsRUFBRSxFQUFFLE9BQU8sRUFBRSxTQUFTLEVBQUUsQ0FBQztJQUV2QyxXQUFBLElBQUEsV0FBSSxFQUFDLE9BQU8sQ0FBQyxDQUFBO0lBQ2IsV0FBQSxJQUFBLFdBQUksRUFBQyxVQUFVLENBQUMsQ0FBQTtJQUNoQixXQUFBLElBQUEsV0FBSSxFQUFDLFVBQVUsQ0FBQyxDQUFBOzs7O3lEQUdsQjtBQUlLO0lBRkwsSUFBQSxjQUFPLEVBQUMsZUFBUSxDQUFDLFlBQVksQ0FBQztJQUM5QixJQUFBLFdBQUksRUFBQyxRQUFRLEVBQUUsRUFBRSxPQUFPLEVBQUUsU0FBUyxFQUFFLENBQUM7SUFFcEMsV0FBQSxJQUFBLFdBQUksRUFBQyxPQUFPLENBQUMsQ0FBQTtJQUNiLFdBQUEsSUFBQSxXQUFJLEVBQUMsVUFBVSxDQUFDLENBQUE7Ozs7c0RBR2xCO0FBSUs7SUFGTCxJQUFBLGNBQU8sRUFBQyxlQUFRLENBQUMsWUFBWSxDQUFDO0lBQzlCLElBQUEsV0FBSSxFQUFDLFFBQVEsRUFBRSxFQUFFLE9BQU8sRUFBRSxvQkFBb0IsRUFBRSxDQUFDO0lBQ3JDLFdBQUEsSUFBQSxXQUFJLEVBQUMsVUFBVSxDQUFDLENBQUE7Ozs7c0RBRTVCO29DQTNCVSx5QkFBeUI7SUFGckMsSUFBQSxpQkFBVSxHQUFFO0lBQ1osSUFBQSxxQkFBYyxFQUFDLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUscUJBQWMsRUFBRSxDQUFDO0dBQ3ZDLHlCQUF5QixDQTRCckMifQ==