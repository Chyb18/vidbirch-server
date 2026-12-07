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
exports.VidbirchTemplateCategoryEntity = void 0;
const base_1 = require("../../base/entity/base");
const typeorm_1 = require("typeorm");
/**
 * 模板分类
 */
let VidbirchTemplateCategoryEntity = class VidbirchTemplateCategoryEntity extends base_1.BaseEntity {
};
exports.VidbirchTemplateCategoryEntity = VidbirchTemplateCategoryEntity;
__decorate([
    (0, typeorm_1.Column)({ comment: '分类名称', length: 100 }),
    __metadata("design:type", String)
], VidbirchTemplateCategoryEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '类型', dict: ['AI视频', 'AI图片'], default: 0 }),
    __metadata("design:type", Number)
], VidbirchTemplateCategoryEntity.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '图标', nullable: true }),
    __metadata("design:type", String)
], VidbirchTemplateCategoryEntity.prototype, "icon", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '排序', default: 0 }),
    __metadata("design:type", Number)
], VidbirchTemplateCategoryEntity.prototype, "sort", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '状态', dict: ['禁用', '启用'], default: 1 }),
    __metadata("design:type", Number)
], VidbirchTemplateCategoryEntity.prototype, "status", void 0);
exports.VidbirchTemplateCategoryEntity = VidbirchTemplateCategoryEntity = __decorate([
    (0, typeorm_1.Entity)('vidbirch_template_category')
], VidbirchTemplateCategoryEntity);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVtcGxhdGVfY2F0ZWdvcnkuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9lbnRpdHkvdGVtcGxhdGVfY2F0ZWdvcnkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBQUEsaURBQW9EO0FBQ3BELHFDQUFnRDtBQUVoRDs7R0FFRztBQUVJLElBQU0sOEJBQThCLEdBQXBDLE1BQU0sOEJBQStCLFNBQVEsaUJBQVU7Q0FnQjdELENBQUE7QUFoQlksd0VBQThCO0FBRXpDO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLENBQUM7OzREQUM1QjtBQUliO0lBRkMsSUFBQSxlQUFLLEdBQUU7SUFDUCxJQUFBLGdCQUFNLEVBQUMsRUFBRSxPQUFPLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxDQUFDLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBRSxPQUFPLEVBQUUsQ0FBQyxFQUFFLENBQUM7OzREQUNqRDtBQUdiO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLENBQUM7OzREQUM3QjtBQUdiO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxPQUFPLEVBQUUsQ0FBQyxFQUFFLENBQUM7OzREQUN6QjtBQUdiO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDLEVBQUUsT0FBTyxFQUFFLENBQUMsRUFBRSxDQUFDOzs4REFDM0M7eUNBZkosOEJBQThCO0lBRDFDLElBQUEsZ0JBQU0sRUFBQyw0QkFBNEIsQ0FBQztHQUN4Qiw4QkFBOEIsQ0FnQjFDIn0=