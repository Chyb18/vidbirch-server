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
exports.VidbirchCreationEntity = void 0;
const base_1 = require("../../base/entity/base");
const typeorm_1 = require("typeorm");
/**
 * 创作记录（AI视频/图片任务）
 */
let VidbirchCreationEntity = class VidbirchCreationEntity extends base_1.BaseEntity {
};
exports.VidbirchCreationEntity = VidbirchCreationEntity;
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '用户ID' }),
    __metadata("design:type", Number)
], VidbirchCreationEntity.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '类型', dict: ['AI视频', 'AI图片'], default: 0 }),
    __metadata("design:type", Number)
], VidbirchCreationEntity.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '模板ID', nullable: true }),
    __metadata("design:type", Number)
], VidbirchCreationEntity.prototype, "templateId", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '模型编码', length: 100, nullable: true }),
    __metadata("design:type", String)
], VidbirchCreationEntity.prototype, "modelCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: 'AI供应商', length: 50, nullable: true }),
    __metadata("design:type", String)
], VidbirchCreationEntity.prototype, "provider", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '供应商任务ID', length: 200, nullable: true }),
    __metadata("design:type", String)
], VidbirchCreationEntity.prototype, "providerTaskId", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '提示词', type: 'text', nullable: true }),
    __metadata("design:type", String)
], VidbirchCreationEntity.prototype, "prompt", void 0);
__decorate([
    (0, typeorm_1.Column)({
        comment: '生成参数',
        type: 'json',
        transformer: base_1.transformerJson,
        nullable: true,
    }),
    __metadata("design:type", Object)
], VidbirchCreationEntity.prototype, "params", void 0);
__decorate([
    (0, typeorm_1.Column)({
        comment: '上传图片地址列表',
        type: 'json',
        transformer: base_1.transformerJson,
        nullable: true,
    }),
    __metadata("design:type", Array)
], VidbirchCreationEntity.prototype, "images", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({
        comment: '状态',
        dict: ['排队中', '生成中', '成功', '失败'],
        default: 0,
    }),
    __metadata("design:type", Number)
], VidbirchCreationEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '结果地址', nullable: true }),
    __metadata("design:type", String)
], VidbirchCreationEntity.prototype, "resultUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '消耗积分', default: 0 }),
    __metadata("design:type", Number)
], VidbirchCreationEntity.prototype, "credit", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '失败原因', type: 'text', nullable: true }),
    __metadata("design:type", String)
], VidbirchCreationEntity.prototype, "failReason", void 0);
exports.VidbirchCreationEntity = VidbirchCreationEntity = __decorate([
    (0, typeorm_1.Entity)('vidbirch_creation')
], VidbirchCreationEntity);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlYXRpb24uanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9lbnRpdHkvY3JlYXRpb24udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBQUEsaURBQXFFO0FBQ3JFLHFDQUFnRDtBQUVoRDs7R0FFRztBQUVJLElBQU0sc0JBQXNCLEdBQTVCLE1BQU0sc0JBQXVCLFNBQVEsaUJBQVU7Q0F3RHJELENBQUE7QUF4RFksd0RBQXNCO0FBR2pDO0lBRkMsSUFBQSxlQUFLLEdBQUU7SUFDUCxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLENBQUM7O3NEQUNiO0FBSWY7SUFGQyxJQUFBLGVBQUssR0FBRTtJQUNQLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEVBQUUsQ0FBQzs7b0RBQ2pEO0FBR2I7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsQ0FBQzs7MERBQ3pCO0FBR25CO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsQ0FBQzs7eURBQ3ZDO0FBR2xCO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsRUFBRSxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsQ0FBQzs7d0RBQ3hDO0FBR2pCO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLFNBQVMsRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsQ0FBQzs7OERBQ3JDO0FBR3ZCO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsQ0FBQzs7c0RBQzFDO0FBUWY7SUFOQyxJQUFBLGdCQUFNLEVBQUM7UUFDTixPQUFPLEVBQUUsTUFBTTtRQUNmLElBQUksRUFBRSxNQUFNO1FBQ1osV0FBVyxFQUFFLHNCQUFlO1FBQzVCLFFBQVEsRUFBRSxJQUFJO0tBQ2YsQ0FBQzs7c0RBQ1U7QUFRWjtJQU5DLElBQUEsZ0JBQU0sRUFBQztRQUNOLE9BQU8sRUFBRSxVQUFVO1FBQ25CLElBQUksRUFBRSxNQUFNO1FBQ1osV0FBVyxFQUFFLHNCQUFlO1FBQzVCLFFBQVEsRUFBRSxJQUFJO0tBQ2YsQ0FBQzs7c0RBQ2U7QUFRakI7SUFOQyxJQUFBLGVBQUssR0FBRTtJQUNQLElBQUEsZ0JBQU0sRUFBQztRQUNOLE9BQU8sRUFBRSxJQUFJO1FBQ2IsSUFBSSxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsSUFBSSxDQUFDO1FBQ2hDLE9BQU8sRUFBRSxDQUFDO0tBQ1gsQ0FBQzs7c0RBQ2E7QUFHZjtJQURDLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsUUFBUSxFQUFFLElBQUksRUFBRSxDQUFDOzt5REFDMUI7QUFHbEI7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLE9BQU8sRUFBRSxDQUFDLEVBQUUsQ0FBQzs7c0RBQ3pCO0FBR2Y7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxNQUFNLEVBQUUsUUFBUSxFQUFFLElBQUksRUFBRSxDQUFDOzswREFDdkM7aUNBdkRSLHNCQUFzQjtJQURsQyxJQUFBLGdCQUFNLEVBQUMsbUJBQW1CLENBQUM7R0FDZixzQkFBc0IsQ0F3RGxDIn0=