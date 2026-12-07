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
exports.VidbirchCreditLogEntity = void 0;
const base_1 = require("../../base/entity/base");
const typeorm_1 = require("typeorm");
/**
 * 积分流水
 */
let VidbirchCreditLogEntity = class VidbirchCreditLogEntity extends base_1.BaseEntity {
};
exports.VidbirchCreditLogEntity = VidbirchCreditLogEntity;
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '用户ID' }),
    __metadata("design:type", Number)
], VidbirchCreditLogEntity.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '方向', dict: ['收入', '支出'], default: 1 }),
    __metadata("design:type", Number)
], VidbirchCreditLogEntity.prototype, "direction", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '积分变动值' }),
    __metadata("design:type", Number)
], VidbirchCreditLogEntity.prototype, "credit", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '变动后余额' }),
    __metadata("design:type", Number)
], VidbirchCreditLogEntity.prototype, "balance", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '业务类型', length: 100, nullable: true }),
    __metadata("design:type", String)
], VidbirchCreditLogEntity.prototype, "bizType", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '业务ID', nullable: true }),
    __metadata("design:type", Number)
], VidbirchCreditLogEntity.prototype, "bizId", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '备注', nullable: true }),
    __metadata("design:type", String)
], VidbirchCreditLogEntity.prototype, "remark", void 0);
exports.VidbirchCreditLogEntity = VidbirchCreditLogEntity = __decorate([
    (0, typeorm_1.Entity)('vidbirch_credit_log')
], VidbirchCreditLogEntity);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlZGl0X2xvZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3ZpZGJpcmNoL2VudGl0eS9jcmVkaXRfbG9nLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7OztBQUFBLGlEQUFvRDtBQUNwRCxxQ0FBZ0Q7QUFFaEQ7O0dBRUc7QUFFSSxJQUFNLHVCQUF1QixHQUE3QixNQUFNLHVCQUF3QixTQUFRLGlCQUFVO0NBc0J0RCxDQUFBO0FBdEJZLDBEQUF1QjtBQUdsQztJQUZDLElBQUEsZUFBSyxHQUFFO0lBQ1AsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxDQUFDOzt1REFDYjtBQUdmO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDLEVBQUUsT0FBTyxFQUFFLENBQUMsRUFBRSxDQUFDOzswREFDeEM7QUFHbEI7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLENBQUM7O3VEQUNkO0FBR2Y7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLENBQUM7O3dEQUNiO0FBR2hCO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsQ0FBQzs7d0RBQ3pDO0FBR2hCO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLENBQUM7O3NEQUM5QjtBQUdkO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLENBQUM7O3VEQUMzQjtrQ0FyQkosdUJBQXVCO0lBRG5DLElBQUEsZ0JBQU0sRUFBQyxxQkFBcUIsQ0FBQztHQUNqQix1QkFBdUIsQ0FzQm5DIn0=