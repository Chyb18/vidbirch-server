"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminVidbirchTemplateController = void 0;
const core_1 = require("@cool-midway/core");
const template_1 = require("../../entity/template");
/**
 * 模板管理（提示词工程）
 */
let AdminVidbirchTemplateController = class AdminVidbirchTemplateController extends core_1.BaseController {
};
exports.AdminVidbirchTemplateController = AdminVidbirchTemplateController;
exports.AdminVidbirchTemplateController = AdminVidbirchTemplateController = __decorate([
    (0, core_1.CoolController)({
        api: ['add', 'delete', 'update', 'info', 'list', 'page'],
        entity: template_1.VidbirchTemplateEntity,
        pageQueryOp: {
            keyWordLikeFields: ['a.name', 'a.prompt'],
            fieldEq: ['a.type', 'a.status', 'a.hot', 'a.categoryId'],
        },
    })
], AdminVidbirchTemplateController);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVtcGxhdGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9jb250cm9sbGVyL2FkbWluL3RlbXBsYXRlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQUFBLDRDQUFtRTtBQUNuRSxvREFBK0Q7QUFFL0Q7O0dBRUc7QUFTSSxJQUFNLCtCQUErQixHQUFyQyxNQUFNLCtCQUFnQyxTQUFRLHFCQUFjO0NBQUcsQ0FBQTtBQUF6RCwwRUFBK0I7MENBQS9CLCtCQUErQjtJQVIzQyxJQUFBLHFCQUFjLEVBQUM7UUFDZCxHQUFHLEVBQUUsQ0FBQyxLQUFLLEVBQUUsUUFBUSxFQUFFLFFBQVEsRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBQztRQUN4RCxNQUFNLEVBQUUsaUNBQXNCO1FBQzlCLFdBQVcsRUFBRTtZQUNYLGlCQUFpQixFQUFFLENBQUMsUUFBUSxFQUFFLFVBQVUsQ0FBQztZQUN6QyxPQUFPLEVBQUUsQ0FBQyxRQUFRLEVBQUUsVUFBVSxFQUFFLE9BQU8sRUFBRSxjQUFjLENBQUM7U0FDekQ7S0FDRixDQUFDO0dBQ1csK0JBQStCLENBQTBCIn0=