"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockAIProvider = void 0;
const core_1 = require("@midwayjs/core");
const uuid = require("uuid");
/**
 * Mock AI 供应商：直接返回占位结果，用于跑通全链路
 * 真实供应商按同样接口实现后，在 AIService 中注册替换
 */
let MockAIProvider = class MockAIProvider {
    constructor() {
        this.name = 'mock';
    }
    modelName(modelCode) {
        return `mock:${modelCode || 'default'}`;
    }
    async generate(args) {
        const taskId = `mock-${uuid.v4()}`;
        const seed = taskId.slice(-8);
        return {
            taskId,
            status: 2,
            resultUrl: args.type === 0
                ? 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
                : `https://picsum.photos/seed/${seed}/1024/1024`,
        };
    }
    async queryTask(taskId, type, config) {
        return { status: 2 };
    }
};
exports.MockAIProvider = MockAIProvider;
exports.MockAIProvider = MockAIProvider = __decorate([
    (0, core_1.Provide)()
], MockAIProvider);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibW9jay5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL2FpL3Byb3ZpZGVyL21vY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0FBQUEseUNBQXlDO0FBQ3pDLDZCQUE2QjtBQVM3Qjs7O0dBR0c7QUFFSSxJQUFNLGNBQWMsR0FBcEIsTUFBTSxjQUFjO0lBQXBCO1FBQ0wsU0FBSSxHQUFHLE1BQU0sQ0FBQztJQTBCaEIsQ0FBQztJQXhCQyxTQUFTLENBQUMsU0FBaUI7UUFDekIsT0FBTyxRQUFRLFNBQVMsSUFBSSxTQUFTLEVBQUUsQ0FBQztJQUMxQyxDQUFDO0lBRUQsS0FBSyxDQUFDLFFBQVEsQ0FBQyxJQUFrQjtRQUMvQixNQUFNLE1BQU0sR0FBRyxRQUFRLElBQUksQ0FBQyxFQUFFLEVBQUUsRUFBRSxDQUFDO1FBQ25DLE1BQU0sSUFBSSxHQUFHLE1BQU0sQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUM5QixPQUFPO1lBQ0wsTUFBTTtZQUNOLE1BQU0sRUFBRSxDQUFDO1lBQ1QsU0FBUyxFQUNQLElBQUksQ0FBQyxJQUFJLEtBQUssQ0FBQztnQkFDYixDQUFDLENBQUMsMEVBQTBFO2dCQUM1RSxDQUFDLENBQUMsOEJBQThCLElBQUksWUFBWTtTQUNyRCxDQUFDO0lBQ0osQ0FBQztJQUVELEtBQUssQ0FBQyxTQUFTLENBQ2IsTUFBYyxFQUNkLElBQVksRUFDWixNQUF1QjtRQUV2QixPQUFPLEVBQUUsTUFBTSxFQUFFLENBQUMsRUFBRSxDQUFDO0lBQ3ZCLENBQUM7Q0FDRixDQUFBO0FBM0JZLHdDQUFjO3lCQUFkLGNBQWM7SUFEMUIsSUFBQSxjQUFPLEdBQUU7R0FDRyxjQUFjLENBMkIxQiJ9