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
exports.AppPaymentOrderController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const order_1 = require("../../entity/order");
const service_1 = require("../../service");
/**
 * 订单与购买
 */
let AppPaymentOrderController = class AppPaymentOrderController extends core_2.BaseController {
    async products() {
        return this.ok(await this.paymentService.products());
    }
    /** 当前可用支付渠道（只返回真正能跑通的，前端据此动态渲染） */
    async channels() {
        return this.ok(await this.paymentService.channels());
    }
    async create(productCode, channel) {
        return this.ok(await this.paymentService.create(this.ctx.user.id, productCode, channel || 'mock'));
    }
    async payParams(orderNo) {
        return this.ok(await this.paymentService.payParams(this.ctx.user.id, orderNo));
    }
    async query(orderNo) {
        return this.ok(await this.paymentService.query(this.ctx.user.id, orderNo));
    }
};
exports.AppPaymentOrderController = AppPaymentOrderController;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", Object)
], AppPaymentOrderController.prototype, "ctx", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", service_1.PaymentService)
], AppPaymentOrderController.prototype, "paymentService", void 0);
__decorate([
    (0, core_1.Get)('/products', { summary: '商品列表' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppPaymentOrderController.prototype, "products", null);
__decorate([
    (0, core_1.Get)('/channels', { summary: '可用支付渠道' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppPaymentOrderController.prototype, "channels", null);
__decorate([
    (0, core_1.Post)('/create', { summary: '创建订单' }),
    __param(0, (0, core_1.Body)('productCode')),
    __param(1, (0, core_1.Body)('channel')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AppPaymentOrderController.prototype, "create", null);
__decorate([
    (0, core_1.Post)('/payParams', { summary: '重新获取支付参数' }),
    __param(0, (0, core_1.Body)('orderNo')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AppPaymentOrderController.prototype, "payParams", null);
__decorate([
    (0, core_1.Post)('/query', { summary: '查询订单' }),
    __param(0, (0, core_1.Body)('orderNo')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AppPaymentOrderController.prototype, "query", null);
exports.AppPaymentOrderController = AppPaymentOrderController = __decorate([
    (0, core_2.CoolController)({ api: [], entity: order_1.PaymentOrderEntity })
], AppPaymentOrderController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib3JkZXIuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9wYXltZW50L2NvbnRyb2xsZXIvYXBwL29yZGVyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHlDQUF5RDtBQUN6RCw0Q0FBbUU7QUFDbkUsOENBQXdEO0FBQ3hELDJDQUErQztBQUUvQzs7R0FFRztBQUVJLElBQU0seUJBQXlCLEdBQS9CLE1BQU0seUJBQTBCLFNBQVEscUJBQWM7SUFRckQsQUFBTixLQUFLLENBQUMsUUFBUTtRQUNaLE9BQU8sSUFBSSxDQUFDLEVBQUUsQ0FBQyxNQUFNLElBQUksQ0FBQyxjQUFjLENBQUMsUUFBUSxFQUFFLENBQUMsQ0FBQztJQUN2RCxDQUFDO0lBRUQsbUNBQW1DO0lBRTdCLEFBQU4sS0FBSyxDQUFDLFFBQVE7UUFDWixPQUFPLElBQUksQ0FBQyxFQUFFLENBQUMsTUFBTSxJQUFJLENBQUMsY0FBYyxDQUFDLFFBQVEsRUFBRSxDQUFDLENBQUM7SUFDdkQsQ0FBQztJQUdLLEFBQU4sS0FBSyxDQUFDLE1BQU0sQ0FDVyxXQUFtQixFQUN2QixPQUFlO1FBRWhDLE9BQU8sSUFBSSxDQUFDLEVBQUUsQ0FDWixNQUFNLElBQUksQ0FBQyxjQUFjLENBQUMsTUFBTSxDQUM5QixJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxFQUFFLEVBQ2hCLFdBQVcsRUFDWCxPQUFPLElBQUksTUFBTSxDQUNsQixDQUNGLENBQUM7SUFDSixDQUFDO0lBR0ssQUFBTixLQUFLLENBQUMsU0FBUyxDQUFrQixPQUFlO1FBQzlDLE9BQU8sSUFBSSxDQUFDLEVBQUUsQ0FDWixNQUFNLElBQUksQ0FBQyxjQUFjLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsRUFBRSxPQUFPLENBQUMsQ0FDL0QsQ0FBQztJQUNKLENBQUM7SUFHSyxBQUFOLEtBQUssQ0FBQyxLQUFLLENBQWtCLE9BQWU7UUFDMUMsT0FBTyxJQUFJLENBQUMsRUFBRSxDQUFDLE1BQU0sSUFBSSxDQUFDLGNBQWMsQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsRUFBRSxFQUFFLE9BQU8sQ0FBQyxDQUFDLENBQUM7SUFDN0UsQ0FBQztDQUVGLENBQUE7QUE1Q1ksOERBQXlCO0FBRXBDO0lBREMsSUFBQSxhQUFNLEdBQUU7O3NEQUNMO0FBR0o7SUFEQyxJQUFBLGFBQU0sR0FBRTs4QkFDTyx3QkFBYztpRUFBQztBQUd6QjtJQURMLElBQUEsVUFBRyxFQUFDLFdBQVcsRUFBRSxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsQ0FBQzs7Ozt5REFHckM7QUFJSztJQURMLElBQUEsVUFBRyxFQUFDLFdBQVcsRUFBRSxFQUFFLE9BQU8sRUFBRSxRQUFRLEVBQUUsQ0FBQzs7Ozt5REFHdkM7QUFHSztJQURMLElBQUEsV0FBSSxFQUFDLFNBQVMsRUFBRSxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsQ0FBQztJQUVsQyxXQUFBLElBQUEsV0FBSSxFQUFDLGFBQWEsQ0FBQyxDQUFBO0lBQ25CLFdBQUEsSUFBQSxXQUFJLEVBQUMsU0FBUyxDQUFDLENBQUE7Ozs7dURBU2pCO0FBR0s7SUFETCxJQUFBLFdBQUksRUFBQyxZQUFZLEVBQUUsRUFBRSxPQUFPLEVBQUUsVUFBVSxFQUFFLENBQUM7SUFDM0IsV0FBQSxJQUFBLFdBQUksRUFBQyxTQUFTLENBQUMsQ0FBQTs7OzswREFJL0I7QUFHSztJQURMLElBQUEsV0FBSSxFQUFDLFFBQVEsRUFBRSxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsQ0FBQztJQUN2QixXQUFBLElBQUEsV0FBSSxFQUFDLFNBQVMsQ0FBQyxDQUFBOzs7O3NEQUUzQjtvQ0ExQ1UseUJBQXlCO0lBRHJDLElBQUEscUJBQWMsRUFBQyxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsTUFBTSxFQUFFLDBCQUFrQixFQUFFLENBQUM7R0FDM0MseUJBQXlCLENBNENyQyJ9