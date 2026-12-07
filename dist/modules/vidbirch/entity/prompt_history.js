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
exports.VidbirchPromptHistoryEntity = void 0;
const base_1 = require("../../base/entity/base");
const typeorm_1 = require("typeorm");
/**
 * 提示词历史
 */
let VidbirchPromptHistoryEntity = class VidbirchPromptHistoryEntity extends base_1.BaseEntity {
};
exports.VidbirchPromptHistoryEntity = VidbirchPromptHistoryEntity;
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ comment: '用户ID' }),
    __metadata("design:type", Number)
], VidbirchPromptHistoryEntity.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '类型', dict: ['AI视频', 'AI图片'], default: 0 }),
    __metadata("design:type", Number)
], VidbirchPromptHistoryEntity.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '提示词内容', type: 'text' }),
    __metadata("design:type", String)
], VidbirchPromptHistoryEntity.prototype, "content", void 0);
exports.VidbirchPromptHistoryEntity = VidbirchPromptHistoryEntity = __decorate([
    (0, typeorm_1.Entity)('vidbirch_prompt_history')
], VidbirchPromptHistoryEntity);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvbXB0X2hpc3RvcnkuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9lbnRpdHkvcHJvbXB0X2hpc3RvcnkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBQUEsaURBQW9EO0FBQ3BELHFDQUFnRDtBQUVoRDs7R0FFRztBQUVJLElBQU0sMkJBQTJCLEdBQWpDLE1BQU0sMkJBQTRCLFNBQVEsaUJBQVU7Q0FVMUQsQ0FBQTtBQVZZLGtFQUEyQjtBQUd0QztJQUZDLElBQUEsZUFBSyxHQUFFO0lBQ1AsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxDQUFDOzsyREFDYjtBQUdmO0lBREMsSUFBQSxnQkFBTSxFQUFDLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsQ0FBQyxNQUFNLEVBQUUsTUFBTSxDQUFDLEVBQUUsT0FBTyxFQUFFLENBQUMsRUFBRSxDQUFDOzt5REFDakQ7QUFHYjtJQURDLElBQUEsZ0JBQU0sRUFBQyxFQUFFLE9BQU8sRUFBRSxPQUFPLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxDQUFDOzs0REFDM0I7c0NBVEwsMkJBQTJCO0lBRHZDLElBQUEsZ0JBQU0sRUFBQyx5QkFBeUIsQ0FBQztHQUNyQiwyQkFBMkIsQ0FVdkMifQ==