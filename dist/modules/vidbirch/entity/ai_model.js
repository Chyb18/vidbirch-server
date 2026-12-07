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
exports.VidbirchAiModelEntity = void 0;
const base_1 = require("../../base/entity/base");
const typeorm_1 = require("typeorm");
/**
 * AI 模型配置
 */
let VidbirchAiModelEntity = class VidbirchAiModelEntity extends base_1.BaseEntity {
};
exports.VidbirchAiModelEntity = VidbirchAiModelEntity;
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '模型名称', length: 100 }),
    __metadata("design:type", String)
], VidbirchAiModelEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Index)({ unique: true }),
    (0, typeorm_1.Column)({ comment: '模型编码', length: 100 }),
    __metadata("design:type", String)
], VidbirchAiModelEntity.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '类型', dict: ['AI视频', 'AI图片'], default: 0 }),
    __metadata("design:type", Number)
], VidbirchAiModelEntity.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '供应商', length: 50, nullable: true }),
    __metadata("design:type", String)
], VidbirchAiModelEntity.prototype, "provider", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '封面', nullable: true }),
    __metadata("design:type", String)
], VidbirchAiModelEntity.prototype, "cover", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '描述', type: 'text', nullable: true }),
    __metadata("design:type", String)
], VidbirchAiModelEntity.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        comment: '模型参数配置',
        type: 'json',
        transformer: base_1.transformerJson,
        nullable: true,
    }),
    __metadata("design:type", Object)
], VidbirchAiModelEntity.prototype, "params", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '消耗积分', default: 1 }),
    __metadata("design:type", Number)
], VidbirchAiModelEntity.prototype, "costCredit", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '排序', default: 0 }),
    __metadata("design:type", Number)
], VidbirchAiModelEntity.prototype, "sort", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '状态', dict: ['禁用', '启用'], default: 1 }),
    __metadata("design:type", Number)
], VidbirchAiModelEntity.prototype, "status", void 0);
exports.VidbirchAiModelEntity = VidbirchAiModelEntity = __decorate([
    (0, typeorm_1.Entity)('vidbirch_ai_model')
], VidbirchAiModelEntity);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWlfbW9kZWwuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9lbnRpdHkvYWlfbW9kZWwudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBQUEsaURBQXFFO0FBQ3JFLHFDQUFnRDtBQUVoRDs7R0FFRztBQUVJLElBQU0scUJBQXFCLEdBQTNCLE1BQU0scUJBQXNCLFNBQVEsaUJBQVU7Q0FxQ3BELENBQUE7QUFyQ1ksc0RBQXFCO0FBR2hDO0lBRkMsSUFBQSxlQUFLLEdBQUU7SUFDUCxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsQ0FBQzs7bURBQzVCO0FBSWI7SUFGQyxJQUFBLGVBQUssRUFBQyxFQUFFLE1BQU0sRUFBRSxJQUFJLEVBQUUsQ0FBQztJQUN2QixJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsQ0FBQzs7bURBQzVCO0FBR2I7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxDQUFDLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBRSxPQUFPLEVBQUUsQ0FBQyxFQUFFLENBQUM7O21EQUNqRDtBQUdiO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsRUFBRSxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsQ0FBQzs7dURBQ3RDO0FBR2pCO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLENBQUM7O29EQUM1QjtBQUdkO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsQ0FBQzs7MERBQ3BDO0FBUXBCO0lBTkMsSUFBQSxnQkFBTSxFQUFDO1FBQ04sT0FBTyxFQUFFLFFBQVE7UUFDakIsSUFBSSxFQUFFLE1BQU07UUFDWixXQUFXLEVBQUUsc0JBQWU7UUFDNUIsUUFBUSxFQUFFLElBQUk7S0FDZixDQUFDOztxREFDVTtBQUdaO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUUsQ0FBQyxFQUFFLENBQUM7O3lEQUNyQjtBQUduQjtJQURDLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsT0FBTyxFQUFFLENBQUMsRUFBRSxDQUFDOzttREFDekI7QUFHYjtJQURDLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLENBQUMsSUFBSSxFQUFFLElBQUksQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEVBQUUsQ0FBQzs7cURBQzNDO2dDQXBDSixxQkFBcUI7SUFEakMsSUFBQSxnQkFBTSxFQUFDLG1CQUFtQixDQUFDO0dBQ2YscUJBQXFCLENBcUNqQyJ9