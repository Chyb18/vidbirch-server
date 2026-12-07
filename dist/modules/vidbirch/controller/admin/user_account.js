"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminVidbirchUserAccountController = void 0;
const core_1 = require("@cool-midway/core");
const user_account_1 = require("../../entity/user_account");
/**
 * 用户账户管理（积分/会员）
 */
let AdminVidbirchUserAccountController = class AdminVidbirchUserAccountController extends core_1.BaseController {
};
exports.AdminVidbirchUserAccountController = AdminVidbirchUserAccountController;
exports.AdminVidbirchUserAccountController = AdminVidbirchUserAccountController = __decorate([
    (0, core_1.CoolController)({
        api: ['add', 'delete', 'update', 'info', 'list', 'page'],
        entity: user_account_1.VidbirchUserAccountEntity,
        pageQueryOp: {
            // 「搜索用户ID」搜索框需要模糊字段（MySQL 对 int 列 LIKE 会隐式转字符串）
            keyWordLikeFields: ['a.userId'],
            fieldEq: ['a.userId', 'a.vipLevel'],
        },
    })
], AdminVidbirchUserAccountController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXNlcl9hY2NvdW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvdmlkYmlyY2gvY29udHJvbGxlci9hZG1pbi91c2VyX2FjY291bnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0FBQUEsNENBQW1FO0FBQ25FLDREQUFzRTtBQUV0RTs7R0FFRztBQVVJLElBQU0sa0NBQWtDLEdBQXhDLE1BQU0sa0NBQW1DLFNBQVEscUJBQWM7Q0FBRyxDQUFBO0FBQTVELGdGQUFrQzs2Q0FBbEMsa0NBQWtDO0lBVDlDLElBQUEscUJBQWMsRUFBQztRQUNkLEdBQUcsRUFBRSxDQUFDLEtBQUssRUFBRSxRQUFRLEVBQUUsUUFBUSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxDQUFDO1FBQ3hELE1BQU0sRUFBRSx3Q0FBeUI7UUFDakMsV0FBVyxFQUFFO1lBQ1gsZ0RBQWdEO1lBQ2hELGlCQUFpQixFQUFFLENBQUMsVUFBVSxDQUFDO1lBQy9CLE9BQU8sRUFBRSxDQUFDLFVBQVUsRUFBRSxZQUFZLENBQUM7U0FDcEM7S0FDRixDQUFDO0dBQ1csa0NBQWtDLENBQTBCIn0=