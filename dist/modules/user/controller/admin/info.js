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
exports.AdminUserInfoController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const info_1 = require("../../entity/info");
const account_1 = require("../../../vidbirch/service/account");
/**
 * 用户信息
 */
let AdminUserInfoController = class AdminUserInfoController extends core_2.BaseController {
    /** 分页：在 App 用户列表补上会员状态（积分账户在 vidbirch_user_account 表） */
    async page() {
        const result = await super.page();
        const data = result === null || result === void 0 ? void 0 : result.data;
        const list = (data === null || data === void 0 ? void 0 : data.list) || data || [];
        if (Array.isArray(list) && list.length) {
            const vipMap = await this.vidbirchAccountService.batchVip(list.map((u) => u.id));
            list.forEach((u) => {
                const acc = vipMap[u.id] || {
                    id: 0,
                    vip: false,
                    vipLevel: 0,
                    credit: 0,
                    vipExpireTime: null,
                };
                u.accountId = acc.id;
                u.vip = acc.vip;
                u.vipLevel = acc.vipLevel;
                u.credit = acc.credit;
                u.vipExpireTime = acc.vipExpireTime;
            });
        }
        return result;
    }
};
exports.AdminUserInfoController = AdminUserInfoController;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", account_1.VidbirchAccountService)
], AdminUserInfoController.prototype, "vidbirchAccountService", void 0);
exports.AdminUserInfoController = AdminUserInfoController = __decorate([
    (0, core_2.CoolController)({
        api: ['add', 'delete', 'update', 'info', 'list', 'page'],
        entity: info_1.UserInfoEntity,
        pageQueryOp: {
            fieldEq: ['a.status', 'a.gender', 'a.loginType'],
            keyWordLikeFields: ['a.nickName', 'a.phone'],
        },
    })
], AdminUserInfoController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5mby5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3VzZXIvY29udHJvbGxlci9hZG1pbi9pbmZvLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7OztBQUFBLHlDQUF3QztBQUN4Qyw0Q0FBbUU7QUFDbkUsNENBQW1EO0FBQ25ELCtEQUEyRTtBQUUzRTs7R0FFRztBQVNJLElBQU0sdUJBQXVCLEdBQTdCLE1BQU0sdUJBQXdCLFNBQVEscUJBQWM7SUFJekQseURBQXlEO0lBQ3pELEtBQUssQ0FBQyxJQUFJO1FBQ1IsTUFBTSxNQUFNLEdBQVEsTUFBTSxLQUFLLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDdkMsTUFBTSxJQUFJLEdBQUcsTUFBTSxhQUFOLE1BQU0sdUJBQU4sTUFBTSxDQUFFLElBQUksQ0FBQztRQUMxQixNQUFNLElBQUksR0FBRyxDQUFBLElBQUksYUFBSixJQUFJLHVCQUFKLElBQUksQ0FBRSxJQUFJLEtBQUksSUFBSSxJQUFJLEVBQUUsQ0FBQztRQUN0QyxJQUFJLEtBQUssQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDO1lBQ3ZDLE1BQU0sTUFBTSxHQUFHLE1BQU0sSUFBSSxDQUFDLHNCQUFzQixDQUFDLFFBQVEsQ0FDdkQsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQU0sRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUMzQixDQUFDO1lBQ0YsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQU0sRUFBRSxFQUFFO2dCQUN0QixNQUFNLEdBQUcsR0FBRyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxJQUFJO29CQUMxQixFQUFFLEVBQUUsQ0FBQztvQkFDTCxHQUFHLEVBQUUsS0FBSztvQkFDVixRQUFRLEVBQUUsQ0FBQztvQkFDWCxNQUFNLEVBQUUsQ0FBQztvQkFDVCxhQUFhLEVBQUUsSUFBSTtpQkFDcEIsQ0FBQztnQkFDRixDQUFDLENBQUMsU0FBUyxHQUFHLEdBQUcsQ0FBQyxFQUFFLENBQUM7Z0JBQ3JCLENBQUMsQ0FBQyxHQUFHLEdBQUcsR0FBRyxDQUFDLEdBQUcsQ0FBQztnQkFDaEIsQ0FBQyxDQUFDLFFBQVEsR0FBRyxHQUFHLENBQUMsUUFBUSxDQUFDO2dCQUMxQixDQUFDLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQyxNQUFNLENBQUM7Z0JBQ3RCLENBQUMsQ0FBQyxhQUFhLEdBQUcsR0FBRyxDQUFDLGFBQWEsQ0FBQztZQUN0QyxDQUFDLENBQUMsQ0FBQztRQUNMLENBQUM7UUFDRCxPQUFPLE1BQU0sQ0FBQztJQUNoQixDQUFDO0NBQ0YsQ0FBQTtBQTlCWSwwREFBdUI7QUFFbEM7SUFEQyxJQUFBLGFBQU0sR0FBRTs4QkFDZSxnQ0FBc0I7dUVBQUM7a0NBRnBDLHVCQUF1QjtJQVJuQyxJQUFBLHFCQUFjLEVBQUM7UUFDZCxHQUFHLEVBQUUsQ0FBQyxLQUFLLEVBQUUsUUFBUSxFQUFFLFFBQVEsRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBQztRQUN4RCxNQUFNLEVBQUUscUJBQWM7UUFDdEIsV0FBVyxFQUFFO1lBQ1gsT0FBTyxFQUFFLENBQUMsVUFBVSxFQUFFLFVBQVUsRUFBRSxhQUFhLENBQUM7WUFDaEQsaUJBQWlCLEVBQUUsQ0FBQyxZQUFZLEVBQUUsU0FBUyxDQUFDO1NBQzdDO0tBQ0YsQ0FBQztHQUNXLHVCQUF1QixDQThCbkMifQ==