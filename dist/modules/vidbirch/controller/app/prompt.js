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
exports.AppVidbirchPromptController = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const typeorm_1 = require("@midwayjs/typeorm");
const typeorm_2 = require("typeorm");
const prompt_history_1 = require("../../entity/prompt_history");
/**
 * 提示词历史
 */
let AppVidbirchPromptController = class AppVidbirchPromptController extends core_2.BaseController {
    async history() {
        return this.ok(await this.promptEntity.find({
            where: { userId: this.ctx.user.id },
            order: { id: 'DESC' },
            take: 50,
        }));
    }
    async addHistory(content, type) {
        await this.promptEntity.save({
            userId: this.ctx.user.id,
            type: type || 0,
            content,
        });
        return this.ok();
    }
    async remove(id) {
        await this.promptEntity.delete({ id: Number(id), userId: this.ctx.user.id });
        return this.ok();
    }
};
exports.AppVidbirchPromptController = AppVidbirchPromptController;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", Object)
], AppVidbirchPromptController.prototype, "ctx", void 0);
__decorate([
    (0, typeorm_1.InjectEntityModel)(prompt_history_1.VidbirchPromptHistoryEntity),
    __metadata("design:type", typeorm_2.Repository)
], AppVidbirchPromptController.prototype, "promptEntity", void 0);
__decorate([
    (0, core_1.Get)('/history', { summary: '提示词历史' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppVidbirchPromptController.prototype, "history", null);
__decorate([
    (0, core_1.Post)('/add', { summary: '新增提示词历史' }),
    __param(0, (0, core_1.Body)('content')),
    __param(1, (0, core_1.Body)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], AppVidbirchPromptController.prototype, "addHistory", null);
__decorate([
    (0, core_1.Post)('/delete', { summary: '删除提示词历史' }),
    __param(0, (0, core_1.Body)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AppVidbirchPromptController.prototype, "remove", null);
exports.AppVidbirchPromptController = AppVidbirchPromptController = __decorate([
    (0, core_2.CoolController)({ api: [], entity: prompt_history_1.VidbirchPromptHistoryEntity })
], AppVidbirchPromptController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvbXB0LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvdmlkYmlyY2gvY29udHJvbGxlci9hcHAvcHJvbXB0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHlDQUF5RDtBQUN6RCw0Q0FBbUU7QUFDbkUsK0NBQXNEO0FBQ3RELHFDQUFxQztBQUNyQyxnRUFBMEU7QUFFMUU7O0dBRUc7QUFFSSxJQUFNLDJCQUEyQixHQUFqQyxNQUFNLDJCQUE0QixTQUFRLHFCQUFjO0lBUXZELEFBQU4sS0FBSyxDQUFDLE9BQU87UUFDWCxPQUFPLElBQUksQ0FBQyxFQUFFLENBQ1osTUFBTSxJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQztZQUMzQixLQUFLLEVBQUUsRUFBRSxNQUFNLEVBQUUsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsRUFBRSxFQUFFO1lBQ25DLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUU7WUFDckIsSUFBSSxFQUFFLEVBQUU7U0FDVCxDQUFDLENBQ0gsQ0FBQztJQUNKLENBQUM7SUFHSyxBQUFOLEtBQUssQ0FBQyxVQUFVLENBQWtCLE9BQWUsRUFBZ0IsSUFBWTtRQUMzRSxNQUFNLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDO1lBQzNCLE1BQU0sRUFBRSxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxFQUFFO1lBQ3hCLElBQUksRUFBRSxJQUFJLElBQUksQ0FBQztZQUNmLE9BQU87U0FDRCxDQUFDLENBQUM7UUFDVixPQUFPLElBQUksQ0FBQyxFQUFFLEVBQUUsQ0FBQztJQUNuQixDQUFDO0lBR0ssQUFBTixLQUFLLENBQUMsTUFBTSxDQUFhLEVBQVU7UUFDakMsTUFBTSxJQUFJLENBQUMsWUFBWSxDQUFDLE1BQU0sQ0FBQyxFQUFFLEVBQUUsRUFBRSxNQUFNLENBQUMsRUFBRSxDQUFDLEVBQUUsTUFBTSxFQUFFLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDN0UsT0FBTyxJQUFJLENBQUMsRUFBRSxFQUFFLENBQUM7SUFDbkIsQ0FBQztDQUNGLENBQUE7QUFqQ1ksa0VBQTJCO0FBRXRDO0lBREMsSUFBQSxhQUFNLEdBQUU7O3dEQUNMO0FBR0o7SUFEQyxJQUFBLDJCQUFpQixFQUFDLDRDQUEyQixDQUFDOzhCQUNqQyxvQkFBVTtpRUFBOEI7QUFHaEQ7SUFETCxJQUFBLFVBQUcsRUFBQyxVQUFVLEVBQUUsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLENBQUM7Ozs7MERBU3JDO0FBR0s7SUFETCxJQUFBLFdBQUksRUFBQyxNQUFNLEVBQUUsRUFBRSxPQUFPLEVBQUUsU0FBUyxFQUFFLENBQUM7SUFDbkIsV0FBQSxJQUFBLFdBQUksRUFBQyxTQUFTLENBQUMsQ0FBQTtJQUFtQixXQUFBLElBQUEsV0FBSSxFQUFDLE1BQU0sQ0FBQyxDQUFBOzs7OzZEQU8vRDtBQUdLO0lBREwsSUFBQSxXQUFJLEVBQUMsU0FBUyxFQUFFLEVBQUUsT0FBTyxFQUFFLFNBQVMsRUFBRSxDQUFDO0lBQzFCLFdBQUEsSUFBQSxXQUFJLEVBQUMsSUFBSSxDQUFDLENBQUE7Ozs7eURBR3ZCO3NDQWhDVSwyQkFBMkI7SUFEdkMsSUFBQSxxQkFBYyxFQUFDLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUsNENBQTJCLEVBQUUsQ0FBQztHQUNwRCwyQkFBMkIsQ0FpQ3ZDIn0=