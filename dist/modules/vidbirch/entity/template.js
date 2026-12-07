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
exports.VidbirchTemplateEntity = void 0;
const base_1 = require("../../base/entity/base");
const typeorm_1 = require("typeorm");
/**
 * 模板（已写好的提示词工程）
 */
let VidbirchTemplateEntity = class VidbirchTemplateEntity extends base_1.BaseEntity {
};
exports.VidbirchTemplateEntity = VidbirchTemplateEntity;
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '分类ID' }),
    __metadata("design:type", Number)
], VidbirchTemplateEntity.prototype, "categoryId", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '模板名称', length: 200 }),
    __metadata("design:type", String)
], VidbirchTemplateEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '类型', dict: ['AI视频', 'AI图片'], default: 0 }),
    __metadata("design:type", Number)
], VidbirchTemplateEntity.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '封面', nullable: true }),
    __metadata("design:type", String)
], VidbirchTemplateEntity.prototype, "cover", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '提示词工程', type: 'text' }),
    __metadata("design:type", String)
], VidbirchTemplateEntity.prototype, "prompt", void 0);
__decorate([
    (0, typeorm_1.Column)({
        comment: '默认参数（时长/比例/分辨率等）',
        type: 'json',
        transformer: base_1.transformerJson,
        nullable: true,
    }),
    __metadata("design:type", Object)
], VidbirchTemplateEntity.prototype, "params", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '是否热门', dict: ['否', '是'], default: 0 }),
    __metadata("design:type", Number)
], VidbirchTemplateEntity.prototype, "hot", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '使用次数', default: 0 }),
    __metadata("design:type", Number)
], VidbirchTemplateEntity.prototype, "useCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '收藏数', default: 0 }),
    __metadata("design:type", Number)
], VidbirchTemplateEntity.prototype, "collectCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '排序', default: 0 }),
    __metadata("design:type", Number)
], VidbirchTemplateEntity.prototype, "sort", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '状态', dict: ['禁用', '启用'], default: 1 }),
    __metadata("design:type", Number)
], VidbirchTemplateEntity.prototype, "status", void 0);
exports.VidbirchTemplateEntity = VidbirchTemplateEntity = __decorate([
    (0, typeorm_1.Entity)('vidbirch_template')
], VidbirchTemplateEntity);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVtcGxhdGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9lbnRpdHkvdGVtcGxhdGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBQUEsaURBQXFFO0FBQ3JFLHFDQUFnRDtBQUVoRDs7R0FFRztBQUVJLElBQU0sc0JBQXNCLEdBQTVCLE1BQU0sc0JBQXVCLFNBQVEsaUJBQVU7Q0F5Q3JELENBQUE7QUF6Q1ksd0RBQXNCO0FBR2pDO0lBRkMsSUFBQSxlQUFLLEdBQUU7SUFDUCxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLENBQUM7OzBEQUNUO0FBR25CO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLENBQUM7O29EQUM1QjtBQUliO0lBRkMsSUFBQSxlQUFLLEdBQUU7SUFDUCxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxDQUFDLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBRSxPQUFPLEVBQUUsQ0FBQyxFQUFFLENBQUM7O29EQUNqRDtBQUdiO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLENBQUM7O3FEQUM1QjtBQUdkO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLENBQUM7O3NEQUM1QjtBQVFmO0lBTkMsSUFBQSxnQkFBTSxFQUFDO1FBQ04sT0FBTyxFQUFFLGtCQUFrQjtRQUMzQixJQUFJLEVBQUUsTUFBTTtRQUNaLFdBQVcsRUFBRSxzQkFBZTtRQUM1QixRQUFRLEVBQUUsSUFBSTtLQUNmLENBQUM7O3NEQUNVO0FBSVo7SUFGQyxJQUFBLGVBQUssR0FBRTtJQUNQLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEVBQUUsQ0FBQzs7bURBQzlDO0FBR1o7SUFEQyxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLE9BQU8sRUFBRSxDQUFDLEVBQUUsQ0FBQzs7d0RBQ3ZCO0FBR2pCO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLEtBQUssRUFBRSxPQUFPLEVBQUUsQ0FBQyxFQUFFLENBQUM7OzREQUNsQjtBQUdyQjtJQURDLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsT0FBTyxFQUFFLENBQUMsRUFBRSxDQUFDOztvREFDekI7QUFHYjtJQURDLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLENBQUMsSUFBSSxFQUFFLElBQUksQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEVBQUUsQ0FBQzs7c0RBQzNDO2lDQXhDSixzQkFBc0I7SUFEbEMsSUFBQSxnQkFBTSxFQUFDLG1CQUFtQixDQUFDO0dBQ2Ysc0JBQXNCLENBeUNsQyJ9