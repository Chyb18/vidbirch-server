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
exports.PaymentOrderEntity = void 0;
const base_1 = require("../../base/entity/base");
const typeorm_1 = require("typeorm");
/**
 * 支付订单
 */
let PaymentOrderEntity = class PaymentOrderEntity extends base_1.BaseEntity {
};
exports.PaymentOrderEntity = PaymentOrderEntity;
__decorate([
    (0, typeorm_1.Index)({ unique: true }),
    (0, typeorm_1.Column)({ comment: '订单号', length: 100 }),
    __metadata("design:type", String)
], PaymentOrderEntity.prototype, "orderNo", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '用户ID' }),
    __metadata("design:type", Number)
], PaymentOrderEntity.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '商品编码', length: 100 }),
    __metadata("design:type", String)
], PaymentOrderEntity.prototype, "productCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '商品名称', length: 200 }),
    __metadata("design:type", String)
], PaymentOrderEntity.prototype, "productName", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '金额（分）' }),
    __metadata("design:type", Number)
], PaymentOrderEntity.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '支付渠道', length: 50 }),
    __metadata("design:type", String)
], PaymentOrderEntity.prototype, "provider", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '渠道订单号', length: 200, nullable: true }),
    __metadata("design:type", String)
], PaymentOrderEntity.prototype, "providerOrderNo", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({
        comment: '状态',
        dict: ['待支付', '已支付', '已关闭', '已退款', '支付失败'],
        default: 0,
    }),
    __metadata("design:type", Number)
], PaymentOrderEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '支付时间', nullable: true }),
    __metadata("design:type", Date)
], PaymentOrderEntity.prototype, "paidTime", void 0);
__decorate([
    (0, typeorm_1.Column)({
        comment: '扩展数据',
        type: 'json',
        transformer: base_1.transformerJson,
        nullable: true,
    }),
    __metadata("design:type", Object)
], PaymentOrderEntity.prototype, "extra", void 0);
exports.PaymentOrderEntity = PaymentOrderEntity = __decorate([
    (0, typeorm_1.Entity)('payment_order')
], PaymentOrderEntity);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib3JkZXIuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9wYXltZW50L2VudGl0eS9vcmRlci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7QUFBQSxpREFBcUU7QUFDckUscUNBQWdEO0FBRWhEOztHQUVHO0FBRUksSUFBTSxrQkFBa0IsR0FBeEIsTUFBTSxrQkFBbUIsU0FBUSxpQkFBVTtDQTJDakQsQ0FBQTtBQTNDWSxnREFBa0I7QUFHN0I7SUFGQyxJQUFBLGVBQUssRUFBQyxFQUFFLE1BQU0sRUFBRSxJQUFJLEVBQUUsQ0FBQztJQUN2QixJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsQ0FBQzs7bURBQ3hCO0FBSWhCO0lBRkMsSUFBQSxlQUFLLEdBQUU7SUFDUCxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLENBQUM7O2tEQUNiO0FBR2Y7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsQ0FBQzs7dURBQ3JCO0FBR3BCO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLENBQUM7O3VEQUNyQjtBQUdwQjtJQURDLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxPQUFPLEVBQUUsQ0FBQzs7a0RBQ2Q7QUFJZjtJQUZDLElBQUEsZUFBSyxHQUFFO0lBQ1AsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsRUFBRSxFQUFFLENBQUM7O29EQUN2QjtBQUdqQjtJQURDLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLEdBQUcsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLENBQUM7OzJEQUNsQztBQVF4QjtJQU5DLElBQUEsZUFBSyxHQUFFO0lBQ1AsSUFBQSxnQkFBTSxFQUFDO1FBQ04sT0FBTyxFQUFFLElBQUk7UUFDYixJQUFJLEVBQUUsQ0FBQyxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsTUFBTSxDQUFDO1FBQzFDLE9BQU8sRUFBRSxDQUFDO0tBQ1gsQ0FBQzs7a0RBQ2E7QUFHZjtJQURDLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsUUFBUSxFQUFFLElBQUksRUFBRSxDQUFDOzhCQUNsQyxJQUFJO29EQUFDO0FBUWY7SUFOQyxJQUFBLGdCQUFNLEVBQUM7UUFDTixPQUFPLEVBQUUsTUFBTTtRQUNmLElBQUksRUFBRSxNQUFNO1FBQ1osV0FBVyxFQUFFLHNCQUFlO1FBQzVCLFFBQVEsRUFBRSxJQUFJO0tBQ2YsQ0FBQzs7aURBQ1M7NkJBMUNBLGtCQUFrQjtJQUQ5QixJQUFBLGdCQUFNLEVBQUMsZUFBZSxDQUFDO0dBQ1gsa0JBQWtCLENBMkM5QiJ9