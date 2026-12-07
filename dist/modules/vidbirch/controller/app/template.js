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
exports.AppVidbirchTemplateController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const template_1 = require("../../entity/template");
const template_2 = require("../../service/template");
/**
 * 模板：热门、列表、最近使用、收藏
 */
let AppVidbirchTemplateController = class AppVidbirchTemplateController extends core_2.BaseController {
    async hot(type) {
        return this.ok(await this.templateService.hot(type === undefined || type === '' ? undefined : Number(type)));
    }
    async templatePage(body) {
        return this.ok(await this.templateService.pageList(body || {}));
    }
    async templateInfo(id) {
        return this.ok(await this.templateService.info(Number(id)));
    }
    async recent(type) {
        return this.ok(await this.templateService.recent(this.ctx.user.id, type === undefined || type === '' ? undefined : Number(type)));
    }
    async favorites(type) {
        return this.ok(await this.templateService.favorites(this.ctx.user.id, type === undefined || type === '' ? undefined : Number(type)));
    }
    async toggleFavorite(templateId) {
        return this.ok(await this.templateService.toggleFavorite(this.ctx.user.id, templateId));
    }
    async categories(type) {
        return this.ok(await this.templateService.categories(type === undefined || type === '' ? undefined : Number(type)));
    }
};
exports.AppVidbirchTemplateController = AppVidbirchTemplateController;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", Object)
], AppVidbirchTemplateController.prototype, "ctx", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", template_2.VidbirchTemplateService)
], AppVidbirchTemplateController.prototype, "templateService", void 0);
__decorate([
    (0, core_1.Get)('/hot', { summary: '热门模板' }),
    __param(0, (0, core_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppVidbirchTemplateController.prototype, "hot", null);
__decorate([
    (0, core_1.Post)('/page', { summary: '模板分页' }),
    __param(0, (0, core_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppVidbirchTemplateController.prototype, "templatePage", null);
__decorate([
    (0, core_1.Get)('/info', { summary: '模板详情' }),
    __param(0, (0, core_1.Query)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AppVidbirchTemplateController.prototype, "templateInfo", null);
__decorate([
    (0, core_1.Get)('/recent', { summary: '最近使用' }),
    __param(0, (0, core_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppVidbirchTemplateController.prototype, "recent", null);
__decorate([
    (0, core_1.Get)('/favorites', { summary: '收藏模板' }),
    __param(0, (0, core_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppVidbirchTemplateController.prototype, "favorites", null);
__decorate([
    (0, core_1.Post)('/toggleFavorite', { summary: '收藏/取消收藏' }),
    __param(0, (0, core_1.Body)('templateId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AppVidbirchTemplateController.prototype, "toggleFavorite", null);
__decorate([
    (0, core_1.Get)('/categories', { summary: '模板分类（首页分区）' }),
    __param(0, (0, core_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppVidbirchTemplateController.prototype, "categories", null);
exports.AppVidbirchTemplateController = AppVidbirchTemplateController = __decorate([
    (0, core_2.CoolController)({ api: [], entity: template_1.VidbirchTemplateEntity })
], AppVidbirchTemplateController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVtcGxhdGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9jb250cm9sbGVyL2FwcC90ZW1wbGF0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7QUFBQSx5Q0FBZ0U7QUFDaEUsNENBQW1FO0FBQ25FLG9EQUErRDtBQUMvRCxxREFBaUU7QUFFakU7O0dBRUc7QUFFSSxJQUFNLDZCQUE2QixHQUFuQyxNQUFNLDZCQUE4QixTQUFRLHFCQUFjO0lBUXpELEFBQU4sS0FBSyxDQUFDLEdBQUcsQ0FBZ0IsSUFBUztRQUNoQyxPQUFPLElBQUksQ0FBQyxFQUFFLENBQ1osTUFBTSxJQUFJLENBQUMsZUFBZSxDQUFDLEdBQUcsQ0FBQyxJQUFJLEtBQUssU0FBUyxJQUFJLElBQUksS0FBSyxFQUFFLENBQUMsQ0FBQyxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQzdGLENBQUM7SUFDSixDQUFDO0lBR0ssQUFBTixLQUFLLENBQUMsWUFBWSxDQUFTLElBQVM7UUFDbEMsT0FBTyxJQUFJLENBQUMsRUFBRSxDQUFDLE1BQU0sSUFBSSxDQUFDLGVBQWUsQ0FBQyxRQUFRLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDbEUsQ0FBQztJQUdLLEFBQU4sS0FBSyxDQUFDLFlBQVksQ0FBYyxFQUFVO1FBQ3hDLE9BQU8sSUFBSSxDQUFDLEVBQUUsQ0FBQyxNQUFNLElBQUksQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDOUQsQ0FBQztJQUdLLEFBQU4sS0FBSyxDQUFDLE1BQU0sQ0FBZ0IsSUFBUztRQUNuQyxPQUFPLElBQUksQ0FBQyxFQUFFLENBQ1osTUFBTSxJQUFJLENBQUMsZUFBZSxDQUFDLE1BQU0sQ0FDL0IsSUFBSSxDQUFDLEdBQUcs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