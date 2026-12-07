"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminVidbirchCreditLogController = void 0;
const core_1 = require("@cool-midway/core");
const credit_log_1 = require("../../entity/credit_log");
/**
 * 积分流水管理
 */
let AdminVidbirchCreditLogController = class AdminVidbirchCreditLogController extends core_1.BaseController {
};
exports.AdminVidbirchCreditLogController = AdminVidbirchCreditLogController;
exports.AdminVidbirchCreditLogController = AdminVidbirchCreditLogController = __decorate([
    (0, core_1.CoolController)({
        api: ['add', 'delete', 'update', 'info', 'list', 'page'],
        entity: credit_log_1.VidbirchCreditLogEntity,
        pageQueryOp: {
            // 「搜索业务类型」搜索框需要模糊字段，否则 cl-search-key 传的 keyWord 会被忽略
            keyWordLikeFields: ['a.bizType', 'a.remark'],
            fieldEq: ['a.userId', 'a.direction', 'a.bizType'],
        },
    })
], AdminVidbirchCreditLogController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlZGl0X2xvZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3ZpZGJpcmNoL2NvbnRyb2xsZXIvYWRtaW4vY3JlZGl0X2xvZy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7QUFBQSw0Q0FBbUU7QUFDbkUsd0RBQWtFO0FBRWxFOztHQUVHO0FBVUksSUFBTSxnQ0FBZ0MsR0FBdEMsTUFBTSxnQ0FBaUMsU0FBUSxxQkFBYztDQUFHLENBQUE7QUFBMUQsNEVBQWdDOzJDQUFoQyxnQ0FBZ0M7SUFUNUMsSUFBQSxxQkFBYyxFQUFDO1FBQ2QsR0FBRyxFQUFFLENBQUMsS0FBSyxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUM7UUFDeEQsTUFBTSxFQUFFLG9DQUF1QjtRQUMvQixXQUFXLEVBQUU7WUFDWCxxREFBcUQ7WUFDckQsaUJBQWlCLEVBQUUsQ0FBQyxXQUFXLEVBQUUsVUFBVSxDQUFDO1lBQzVDLE9BQU8sRUFBRSxDQUFDLFVBQVUsRUFBRSxhQUFhLEVBQUUsV0FBVyxDQUFDO1NBQ2xEO0tBQ0YsQ0FBQztHQUNXLGdDQUFnQyxDQUEwQiJ9