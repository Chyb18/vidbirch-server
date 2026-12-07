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
exports.VidbirchUserAccountEntity = void 0;
const base_1 = require("../../base/entity/base");
const typeorm_1 = require("typeorm");
/**
 * 用户账户（积分与会员）
 */
let VidbirchUserAccountEntity = class VidbirchUserAccountEntity extends base_1.BaseEntity {
};
exports.VidbirchUserAccountEntity = VidbirchUserAccountEntity;
__decorate([
    (0, typeorm_1.Index)({ unique: true }),
    (0, typeorm_1.Column)({ comment: '用户ID' }),
    __metadata("design:type", Number)
], VidbirchUserAccountEntity.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '积分余额', default: 0 }),
    __metadata("design:type", Number)
], VidbirchUserAccountEntity.prototype, "credit", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '累计获得积分', default: 0 }),
    __metadata("design:type", Number)
], VidbirchUserAccountEntity.prototype, "totalCredit", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '会员等级', dict: ['普通用户', '会员'], default: 0 }),
    __metadata("design:type", Number)
], VidbirchUserAccountEntity.prototype, "vipLevel", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '会员到期时间', nullable: true }),
    __metadata("design:type", Date)
], VidbirchUserAccountEntity.prototype, "vipExpireTime", void 0);
exports.VidbirchUserAccountEntity = VidbirchUserAccountEntity = __decorate([
    (0, typeorm_1.Entity)('vidbirch_user_account')
], VidbirchUserAccountEntity);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXNlcl9hY2NvdW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvdmlkYmlyY2gvZW50aXR5L3VzZXJfYWNjb3VudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7QUFBQSxpREFBb0Q7QUFDcEQscUNBQWdEO0FBRWhEOztHQUVHO0FBRUksSUFBTSx5QkFBeUIsR0FBL0IsTUFBTSx5QkFBMEIsU0FBUSxpQkFBVTtDQWdCeEQsQ0FBQTtBQWhCWSw4REFBeUI7QUFHcEM7SUFGQyxJQUFBLGVBQUssRUFBQyxFQUFFLE1BQU0sRUFBRSxJQUFJLEVBQUUsQ0FBQztJQUN2QixJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLENBQUM7O3lEQUNiO0FBR2Y7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLE9BQU8sRUFBRSxDQUFDLEVBQUUsQ0FBQzs7eURBQ3pCO0FBR2Y7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLE9BQU8sRUFBRSxDQUFDLEVBQUUsQ0FBQzs7OERBQ3RCO0FBR3BCO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxJQUFJLEVBQUUsQ0FBQyxNQUFNLEVBQUUsSUFBSSxDQUFDLEVBQUUsT0FBTyxFQUFFLENBQUMsRUFBRSxDQUFDOzsyREFDN0M7QUFHakI7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsQ0FBQzs4QkFDL0IsSUFBSTtnRUFBQztvQ0FmVCx5QkFBeUI7SUFEckMsSUFBQSxnQkFBTSxFQUFDLHVCQUF1QixDQUFDO0dBQ25CLHlCQUF5QixDQWdCckMifQ==