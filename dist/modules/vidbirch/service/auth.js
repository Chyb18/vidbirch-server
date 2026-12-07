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
exports.VidbirchAuthService = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const typeorm_1 = require("@midwayjs/typeorm");
const typeorm_2 = require("typeorm");
const md5 = require("md5");
const info_1 = require("../../user/entity/info");
const login_1 = require("../../user/service/login");
/**
 * VidBirch 用户注册/登录
 */
let VidbirchAuthService = class VidbirchAuthService extends core_2.BaseService {
    /** 手机号密码注册 */
    async register(phone, password, nickName) {
        if (!phone || !password) {
            throw new core_2.CoolCommException('手机号和密码不能为空');
        }
        const exist = await this.userInfoEntity.findOneBy({ phone });
        if (exist) {
            throw new core_2.CoolCommException('该手机号已注册');
        }
        const user = await this.userInfoEntity.save({
            phone,
            password: md5(password),
            nickName: nickName || `用户${phone.slice(-4)}`,
            loginType: 2, // H5
            status: 1,
        });
        return this.userLoginService.token({ id: user.id });
    }
    /** 登录（复用框架签发） */
    async login(phone, password) {
        return this.userLoginService.password(phone, password);
    }
    /** 静默注册/登录：同一设备复用账号，避免每次启动产生新用户 */
    async guest(deviceId) {
        const did = deviceId || `tmp${Date.now()}${Math.floor(Math.random() * 10000)}`;
        const phone = `guest_${did}`;
        const exist = await this.userInfoEntity.findOneBy({ phone });
        if (exist) {
            return this.userLoginService.token({ id: exist.id });
        }
        const user = await this.userInfoEntity.save({
            phone,
            nickName: 'VidBirch用户',
            loginType: 2,
            status: 1,
        });
        return this.userLoginService.token({ id: user.id });
    }
};
exports.VidbirchAuthService = VidbirchAuthService;
__decorate([
    (0, typeorm_1.InjectEntityModel)(info_1.UserInfoEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchAuthService.prototype, "userInfoEntity", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", login_1.UserLoginService)
], VidbirchAuthService.prototype, "userLoginService", void 0);
exports.VidbirchAuthService = VidbirchAuthService = __decorate([
    (0, core_1.Provide)()
], VidbirchAuthService);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXV0aC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3ZpZGJpcmNoL3NlcnZpY2UvYXV0aC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7QUFBQSx5Q0FBaUQ7QUFDakQsNENBQW1FO0FBQ25FLCtDQUFzRDtBQUN0RCxxQ0FBcUM7QUFDckMsMkJBQTJCO0FBQzNCLGlEQUF3RDtBQUN4RCxvREFBNEQ7QUFFNUQ7O0dBRUc7QUFFSSxJQUFNLG1CQUFtQixHQUF6QixNQUFNLG1CQUFvQixTQUFRLGtCQUFXO0lBT2xELGNBQWM7SUFDZCxLQUFLLENBQUMsUUFBUSxDQUFDLEtBQWEsRUFBRSxRQUFnQixFQUFFLFFBQWlCO1FBQy9ELElBQUksQ0FBQyxLQUFLLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQztZQUN4QixNQUFNLElBQUksd0JBQWlCLENBQUMsWUFBWSxDQUFDLENBQUM7UUFDNUMsQ0FBQztRQUNELE1BQU0sS0FBSyxHQUFHLE1BQU0sSUFBSSxDQUFDLGNBQWMsQ0FBQyxTQUFTLENBQUMsRUFBRSxLQUFLLEVBQUUsQ0FBQyxDQUFDO1FBQzdELElBQUksS0FBSyxFQUFFLENBQUM7WUFDVixNQUFNLElBQUksd0JBQWlCLENBQUMsU0FBUyxDQUFDLENBQUM7UUFDekMsQ0FBQztRQUNELE1BQU0sSUFBSSxHQUFHLE1BQU0sSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUM7WUFDMUMsS0FBSztZQUNMLFFBQVEsRUFBRSxHQUFHLENBQUMsUUFBUSxDQUFDO1lBQ3ZCLFFBQVEsRUFBRSxRQUFRLElBQUksS0FBSyxLQUFLLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDNUMsU0FBUyxFQUFFLENBQUMsRUFBRSxLQUFLO1lBQ25CLE1BQU0sRUFBRSxDQUFDO1NBQ0gsQ0FBQyxDQUFDO1FBQ1YsT0FBTyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBRSxFQUFFLElBQUksQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO0lBQ3RELENBQUM7SUFFRCxpQkFBaUI7SUFDakIsS0FBSyxDQUFDLEtBQUssQ0FBQyxLQUFhLEVBQUUsUUFBZ0I7UUFDekMsT0FBTyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsUUFBUSxDQUFDLEtBQUssRUFBRSxRQUFRLENBQUMsQ0FBQztJQUN6RCxDQUFDO0lBRUQsbUNBQW1DO0lBQ25DLEtBQUssQ0FBQyxLQUFLLENBQUMsUUFBaUI7UUFDM0IsTUFBTSxHQUFHLEdBQUcsUUFBUSxJQUFJLE1BQU0sSUFBSSxDQUFDLEdBQUcsRUFBRSxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLEtBQUssQ0FBQyxFQUFFLENBQUM7UUFDL0UsTUFBTSxLQUFLLEdBQUcsU0FBUyxHQUFHLEVBQUUsQ0FBQztRQUM3QixNQUFNLEtBQUssR0FBRyxNQUFNLElBQUksQ0FBQyxjQUFjLENBQUMsU0FBUyxDQUFDLEVBQUUsS0FBSyxFQUFFLENBQUMsQ0FBQztRQUM3RCxJQUFJLEtBQUssRUFBRSxDQUFDO1lBQ1YsT0FBTyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBRSxFQUFFLEtBQUssQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQ3ZELENBQUM7UUFDRCxNQUFNLElBQUksR0FBRyxNQUFNLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDO1lBQzFDLEtBQUs7WUFDTCxRQUFRLEVBQUUsWUFBWTtZQUN0QixTQUFTLEVBQUUsQ0FBQztZQUNaLE1BQU0sRUFBRSxDQUFDO1NBQ0gsQ0FBQyxDQUFDO1FBQ1YsT0FBTyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBRSxFQUFFLElBQUksQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO0lBQ3RELENBQUM7Q0FDRixDQUFBO0FBL0NZLGtEQUFtQjtBQUU5QjtJQURDLElBQUEsMkJBQWlCLEVBQUMscUJBQWMsQ0FBQzs4QkFDbEIsb0JBQVU7MkRBQWlCO0FBRzNDO0lBREMsSUFBQSxhQUFNLEdBQUU7OEJBQ1Msd0JBQWdCOzZEQUFDOzhCQUx4QixtQkFBbUI7SUFEL0IsSUFBQSxjQUFPLEdBQUU7R0FDRyxtQkFBbUIsQ0ErQy9CIn0=