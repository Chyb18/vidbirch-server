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
exports.OpenPaymentNotifyController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const order_1 = require("../../entity/order");
const service_1 = require("../../service");
/**
 * 模拟支付回调（免 token）
 * ------------------------------------------------------------------
 * 成功 / 失败是两条物理独立的路由：
 *   POST /open/payment/notify/mock/success
 *   POST /open/payment/notify/mock/fail
 *
 * 两条路由各自把 expectedOutcome 传给 provider，回调签名里也带 outcome，
 * 因此 fail 回调无法打到 success 路由去发货。
 * 响应为纯文本 "success"，结果信息放响应头，便于排查与自动化校验。
 *
 * 聚合支付回调入口已停用（本项目不再使用真实收款）。
 */
let OpenPaymentNotifyController = class OpenPaymentNotifyController extends core_2.BaseController {
    async handle(payload, outcome) {
        const result = await this.paymentService.notify('mock', { ...(payload || {}) }, this.ctx.request.headers, outcome);
        this.ctx.status = 200;
        this.ctx.set('Content-Type', 'text/plain; charset=utf-8');
        this.ctx.set('X-VB-Outcome', String((result === null || result === void 0 ? void 0 : result.outcome) || ''));
        this.ctx.set('X-VB-OrderNo', String((result === null || result === void 0 ? void 0 : result.orderNo) || ''));
        this.ctx.set('X-VB-Granted', String((result === null || result === void 0 ? void 0 : result.granted) === true));
        this.ctx.body = 'success';
    }
    async mockSuccess(body, query) {
        await this.handle({ ...(query || {}), ...(body || {}) }, 'success');
    }
    async mockFail(body, query) {
        await this.handle({ ...(query || {}), ...(body || {}) }, 'fail');
    }
};
exports.OpenPaymentNotifyController = OpenPaymentNotifyController;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", Object)
], OpenPaymentNotifyController.prototype, "ctx", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", service_1.PaymentService)
], OpenPaymentNotifyController.prototype, "paymentService", void 0);
__decorate([
    (0, core_2.CoolTag)(core_2.TagTypes.IGNORE_TOKEN),
    (0, core_1.Post)('/mock/success', { summary: '模拟支付「成功」回调' }),
    __param(0, (0, core_1.Body)()),
    __param(1, (0, core_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], OpenPaymentNotifyController.prototype, "mockSuccess", null);
__decorate([
    (0, core_2.CoolTag)(core_2.TagTypes.IGNORE_TOKEN),
    (0, core_1.Post)('/mock/fail', { summary: '模拟支付「失败」回调' }),
    __param(0, (0, core_1.Body)()),
    __param(1, (0, core_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], OpenPaymentNotifyController.prototype, "mockFail", null);
exports.OpenPaymentNotifyController = OpenPaymentNotifyController = __decorate([
    (0, core_2.CoolUrlTag)(),
    (0, core_2.CoolController)({ api: [], entity: order_1.PaymentOrderEntity })
], OpenPaymentNotifyController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm90aWZ5LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvcGF5bWVudC9jb250cm9sbGVyL29wZW4vbm90aWZ5LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHlDQUEyRDtBQUMzRCw0Q0FNMkI7QUFDM0IsOENBQXdEO0FBQ3hELDJDQUErQztBQUUvQzs7Ozs7Ozs7Ozs7O0dBWUc7QUFHSSxJQUFNLDJCQUEyQixHQUFqQyxNQUFNLDJCQUE0QixTQUFRLHFCQUFjO0lBT3JELEtBQUssQ0FBQyxNQUFNLENBQUMsT0FBWSxFQUFFLE9BQTJCO1FBQzVELE1BQU0sTUFBTSxHQUFRLE1BQU0sSUFBSSxDQUFDLGNBQWMsQ0FBQyxNQUFNLENBQ2xELE1BQU0sRUFDTixFQUFFLEdBQUcsQ0FBQyxPQUFPLElBQUksRUFBRSxDQUFDLEVBQUUsRUFDdEIsSUFBSSxDQUFDLEdBQUcsQ0FBQyxPQUFPLENBQUMsT0FBTyxFQUN4QixPQUFPLENBQ1IsQ0FBQztRQUNGLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQztRQUN0QixJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxjQUFjLEVBQUUsMkJBQTJCLENBQUMsQ0FBQztRQUMxRCxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxjQUFjLEVBQUUsTUFBTSxDQUFDLENBQUEsTUFBTSxhQUFOLE1BQU0sdUJBQU4sTUFBTSxDQUFFLE9BQU8sS0FBSSxFQUFFLENBQUMsQ0FBQyxDQUFDO1FBQzVELElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLGNBQWMsRUFBRSxNQUFNLENBQUMsQ0FBQSxNQUFNLGFBQU4sTUFBTSx1QkFBTixNQUFNLENBQUUsT0FBTyxLQUFJLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDNUQsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsY0FBYyxFQUFFLE1BQU0sQ0FBQyxDQUFBLE1BQU0sYUFBTixNQUFNLHVCQUFOLE1BQU0sQ0FBRSxPQUFPLE1BQUssSUFBSSxDQUFDLENBQUMsQ0FBQztRQUMvRCxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksR0FBRyxTQUFTLENBQUM7SUFDNUIsQ0FBQztJQUlLLEFBQU4sS0FBSyxDQUFDLFdBQVcsQ0FBUyxJQUFTLEVBQVcsS0FBVTtRQUN0RCxNQUFNLElBQUksQ0FBQyxNQUFNLENBQUMsRUFBRSxHQUFHLENBQUMsS0FBSyxJQUFJLEVBQUUsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDLEVBQUUsRUFBRSxTQUFTLENBQUMsQ0FBQztJQUN0RSxDQUFDO0lBSUssQUFBTixLQUFLLENBQUMsUUFBUSxDQUFTLElBQVMsRUFBVyxLQUFVO1FBQ25ELE1BQU0sSUFBSSxDQUFDLE1BQU0sQ0FBQyxFQUFFLEdBQUcsQ0FBQyxLQUFLLElBQUksRUFBRSxDQUFDLEVBQUUsR0FBRyxDQUFDLElBQUksSUFBSSxFQUFFLENBQUMsRUFBRSxFQUFFLE1BQU0sQ0FBQyxDQUFDO0lBQ25FLENBQUM7Q0FDRixDQUFBO0FBakNZLGtFQUEyQjtBQUV0QztJQURDLElBQUEsYUFBTSxHQUFFOzt3REFDTDtBQUdKO0lBREMsSUFBQSxhQUFNLEdBQUU7OEJBQ08sd0JBQWM7bUVBQUM7QUFtQnpCO0lBRkwsSUFBQSxjQUFPLEVBQUMsZUFBUSxDQUFDLFlBQVksQ0FBQztJQUM5QixJQUFBLFdBQUksRUFBQyxlQUFlLEVBQUUsRUFBRSxPQUFPLEVBQUUsWUFBWSxFQUFFLENBQUM7SUFDOUIsV0FBQSxJQUFBLFdBQUksR0FBRSxDQUFBO0lBQWEsV0FBQSxJQUFBLFlBQUssR0FBRSxDQUFBOzs7OzhEQUU1QztBQUlLO0lBRkwsSUFBQSxjQUFPLEVBQUMsZUFBUSxDQUFDLFlBQVksQ0FBQztJQUM5QixJQUFBLFdBQUksRUFBQyxZQUFZLEVBQUUsRUFBRSxPQUFPLEVBQUUsWUFBWSxFQUFFLENBQUM7SUFDOUIsV0FBQSxJQUFBLFdBQUksR0FBRSxDQUFBO0lBQWEsV0FBQSxJQUFBLFlBQUssR0FBRSxDQUFBOzs7OzJEQUV6QztzQ0FoQ1UsMkJBQTJCO0lBRnZDLElBQUEsaUJBQVUsR0FBRTtJQUNaLElBQUEscUJBQWMsRUFBQyxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsTUFBTSxFQUFFLDBCQUFrQixFQUFFLENBQUM7R0FDM0MsMkJBQTJCLENBaUN2QyJ9