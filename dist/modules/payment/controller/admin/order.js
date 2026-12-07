"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminPaymentOrderController = void 0;
const core_1 = require("@cool-midway/core");
const order_1 = require("../../entity/order");
/**
 * 订单管理
 */
let AdminPaymentOrderController = class AdminPaymentOrderController extends core_1.BaseController {
};
exports.AdminPaymentOrderController = AdminPaymentOrderController;
exports.AdminPaymentOrderController = AdminPaymentOrderController = __decorate([
    (0, core_1.CoolController)({
        api: ['add', 'delete', 'update', 'info', 'list', 'page'],
        entity: order_1.PaymentOrderEntity,
        pageQueryOp: {
            keyWordLikeFields: ['a.orderNo', 'a.productName'],
            fieldEq: ['a.status', 'a.provider', 'a.userId'],
        },
    })
], AdminPaymentOrderController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib3JkZXIuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9wYXltZW50L2NvbnRyb2xsZXIvYWRtaW4vb3JkZXIudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0FBQUEsNENBQW1FO0FBQ25FLDhDQUF3RDtBQUV4RDs7R0FFRztBQVNJLElBQU0sMkJBQTJCLEdBQWpDLE1BQU0sMkJBQTRCLFNBQVEscUJBQWM7Q0FBRyxDQUFBO0FBQXJELGtFQUEyQjtzQ0FBM0IsMkJBQTJCO0lBUnZDLElBQUEscUJBQWMsRUFBQztRQUNkLEdBQUcsRUFBRSxDQUFDLEtBQUssRUFBRSxRQUFRLEVBQUUsUUFBUSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxDQUFDO1FBQ3hELE1BQU0sRUFBRSwwQkFBa0I7UUFDMUIsV0FBVyxFQUFFO1lBQ1gsaUJBQWlCLEVBQUUsQ0FBQyxXQUFXLEVBQUUsZUFBZSxDQUFDO1lBQ2pELE9BQU8sRUFBRSxDQUFDLFVBQVUsRUFBRSxZQUFZLEVBQUUsVUFBVSxDQUFDO1NBQ2hEO0tBQ0YsQ0FBQztHQUNXLDJCQUEyQixDQUEwQiJ9