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
exports.AIService = void 0;
const core_1 = require("@midwayjs/core");
const mock_1 = require("../provider/mock");
const dashscope_1 = require("../provider/dashscope");
const http_1 = require("../provider/http");
const interface_1 = require("../interface");
/**
 * AI 服务：业务层唯一入口，屏蔽具体协议
 *
 * 「协议」是代码层注册的一类 API 调用方式（dashscope / http / mock），数量固定；
 * 「模型」是后台 ai_model 表里的一行，逐条配置 Key / Base URL / 真实模型名。
 * 新增模型无需改代码；只有新增协议才需要实现 IAIProvider 并在下方注册。
 */
let AIService = class AIService {
    /** 协议注册表：后台 provider 字段只能取这里的 key */
    registry() {
        return {
            dashscope: this.dashscopeAIProvider,
            http: this.httpAIProvider,
            mock: this.mockAIProvider,
        };
    }
    provider(name) {
        const key = String(name || 'mock');
        const p = this.registry()[key];
        if (!p) {
            throw new Error(`未注册的接口协议「${key}」。请在后台「AI 模型 → 接口协议」中选择：${interface_1.AI_PROTOCOLS.map((x) => x.value).join(' / ')}`);
        }
        return p;
    }
    /** 供后台下拉使用，避免前后端协议清单不一致 */
    protocols() {
        return { protocols: interface_1.AI_PROTOCOLS, presets: interface_1.HTTP_PRESETS };
    }
    /**
     * 取模型对应的真实调用名（供用户端展示）。
     * 后台填了 apiModel 就以它为准；否则交给协议适配器给默认名。
     */
    modelName(provider, modelCode, type, params) {
        if (params === null || params === void 0 ? void 0 : params.apiModel)
            return String(params.apiModel);
        try {
            const p = this.provider(provider);
            return p.modelName ? p.modelName(modelCode, type, params) : modelCode;
        }
        catch (_a) {
            // 列表接口不能因为一条配置错误的模型而整体失败
            return modelCode;
        }
    }
    /** 配置自检：不发起真实调用，只校验必填项与协议是否注册 */
    validateConfig(provider, params) {
        var _a;
        const p = params && typeof params === 'object' ? params : {};
        try {
            this.provider(provider);
        }
        catch (e) {
            return { ok: false, message: e.message };
        }
        if (provider === 'http') {
            const http = p.http && typeof p.http === 'object' ? p.http : {};
            const preset = String(http.preset || '') || (p.type === 0 ? 'async-video' : 'sync-image');
            if (!['sync-image', 'async-video', 'custom'].includes(preset)) {
                return { ok: false, message: `未知的接口协议预设「${preset}」` };
            }
            const missing = [];
            if (!p.apiKey)
                missing.push('API Key');
            if (!p.baseUrl)
                missing.push('Base URL');
            if (!p.apiModel)
                missing.push('真实模型名 apiModel');
            if (!((_a = http.submit) === null || _a === void 0 ? void 0 : _a.path) && preset === 'custom')
                missing.push('提交路径 submit.path');
            if (missing.length) {
                return { ok: false, message: `缺少必填配置：${missing.join('、')}` };
            }
            return { ok: true, message: `配置完整（协议 ${provider} / 预设 ${preset}），可提交一次生成验证` };
        }
        if (provider === 'dashscope' && !p.apiModel) {
            return { ok: true, message: '未填真实模型名，将使用百炼默认模型映射' };
        }
        return { ok: true, message: `配置完整（协议 ${provider}）` };
    }
    async generate(args) {
        return this.provider(args.provider).generate(args);
    }
    async queryTask(provider, taskId, type, config) {
        if (!taskId)
            return { status: 0 };
        return this.provider(provider).queryTask(taskId, type, config);
    }
};
exports.AIService = AIService;
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", mock_1.MockAIProvider)
], AIService.prototype, "mockAIProvider", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", dashscope_1.DashScopeAIProvider)
], AIService.prototype, "dashscopeAIProvider", void 0);
__decorate([
    (0, core_1.Inject)(),
    __metadata("design:type", http_1.HttpAIProvider)
], AIService.prototype, "httpAIProvider", void 0);
exports.AIService = AIService = __decorate([
    (0, core_1.Provide)()
], AIService);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9haS9zZXJ2aWNlL2luZGV4LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7OztBQUFBLHlDQUFpRDtBQUNqRCwyQ0FBa0Q7QUFDbEQscURBQTREO0FBQzVELDJDQUFrRDtBQUNsRCw0Q0FRc0I7QUFFdEI7Ozs7OztHQU1HO0FBRUksSUFBTSxTQUFTLEdBQWYsTUFBTSxTQUFTO0lBVXBCLHFDQUFxQztJQUM3QixRQUFRO1FBQ2QsT0FBTztZQUNMLFNBQVMsRUFBRSxJQUFJLENBQUMsbUJBQW1CO1lBQ25DLElBQUksRUFBRSxJQUFJLENBQUMsY0FBYztZQUN6QixJQUFJLEVBQUUsSUFBSSxDQUFDLGNBQWM7U0FDMUIsQ0FBQztJQUNKLENBQUM7SUFFTyxRQUFRLENBQUMsSUFBYTtRQUM1QixNQUFNLEdBQUcsR0FBRyxNQUFNLENBQUMsSUFBSSxJQUFJLE1BQU0sQ0FBQyxDQUFDO1FBQ25DLE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUMvQixJQUFJLENBQUMsQ0FBQyxFQUFFLENBQUM7WUFDUCxNQUFNLElBQUksS0FBSyxDQUNiLFlBQVksR0FBRywyQkFBMkIsd0JBQVksQ0FBQyxHQUFHLENBQ3hELENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUNmLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQ2hCLENBQUM7UUFDSixDQUFDO1FBQ0QsT0FBTyxDQUFDLENBQUM7SUFDWCxDQUFDO0lBRUQsMkJBQTJCO0lBQzNCLFNBQVM7UUFDUCxPQUFPLEVBQUUsU0FBUyxFQUFFLHdCQUFZLEVBQUUsT0FBTyxFQUFFLHdCQUFZLEVBQUUsQ0FBQztJQUM1RCxDQUFDO0lBRUQ7OztPQUdHO0lBQ0gsU0FBUyxDQUFDLFFBQWdCLEVBQUUsU0FBaUIsRUFBRSxJQUFZLEVBQUUsTUFBWTtRQUN2RSxJQUFJLE1BQU0sYUFBTixNQUFNLHVCQUFOLE1BQU0sQ0FBRSxRQUFRO1lBQUUsT0FBTyxNQUFNLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQ3JELElBQUksQ0FBQztZQUNILE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQyxRQUFRLENBQUMsUUFBUSxDQUFDLENBQUM7WUFDbEMsT0FBTyxDQUFDLENBQUMsU0FBUyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsU0FBUyxDQUFDLFNBQVMsRUFBRSxJQUFJLEVBQUUsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLFNBQVMsQ0FBQztRQUN4RSxDQUFDO1FBQUMsV0FBTSxDQUFDO1lBQ1AseUJBQXlCO1lBQ3pCLE9BQU8sU0FBUyxDQUFDO1FBQ25CLENBQUM7SUFDSCxDQUFDO0lBRUQsaUNBQWlDO0lBQ2pDLGNBQWMsQ0FBQyxRQUFnQixFQUFFLE1BQVk7O1FBQzNDLE1BQU0sQ0FBQyxHQUFHLE1BQU0sSUFBSSxPQUFPLE1BQU0sS0FBSyxRQUFRLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO1FBQzdELElBQUksQ0FBQztZQUNILElBQUksQ0FBQyxRQUFRLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDMUIsQ0FBQztRQUFDLE9BQU8sQ0FBTSxFQUFFLENBQUM7WUFDaEIsT0FBTyxFQUFFLEVBQUUsRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLENBQUMsQ0FBQyxPQUFPLEVBQUUsQ0FBQztRQUMzQyxDQUFDO1FBQ0QsSUFBSSxRQUFRLEtBQUssTUFBTSxFQUFFLENBQUM7WUFDeEIsTUFBTSxJQUFJLEdBQUcsQ0FBQyxDQUFDLElBQUksSUFBSSxPQUFPLENBQUMsQ0FBQyxJQUFJLEtBQUssUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUM7WUFDaEUsTUFBTSxNQUFNLEdBQUcsTUFBTSxDQUFDLElBQUksQ0FBQyxNQUFNLElBQUksRUFBRSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsSUFBSSxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsYUFBYSxDQUFDLENBQUMsQ0FBQyxZQUFZLENBQUMsQ0FBQztZQUMxRixJQUFJLENBQUMsQ0FBQyxZQUFZLEVBQUUsYUFBYSxFQUFFLFFBQVEsQ0FBQyxDQUFDLFFBQVEsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDO2dCQUM5RCxPQUFPLEVBQUUsRUFBRSxFQUFFLEtBQUssRUFBRSxPQUFPLEVBQUUsYUFBYSxNQUFNLEdBQUcsRUFBRSxDQUFDO1lBQ3hELENBQUM7WUFDRCxNQUFNLE9BQU8sR0FBYSxFQUFFLENBQUM7WUFDN0IsSUFBSSxDQUFDLENBQUMsQ0FBQyxNQUFNO2dCQUFFLE9BQU8sQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLENBQUM7WUFDdkMsSUFBSSxDQUFDLENBQUMsQ0FBQyxPQUFPO2dCQUFFLE9BQU8sQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLENBQUM7WUFDekMsSUFBSSxDQUFDLENBQUMsQ0FBQyxRQUFRO2dCQUFFLE9BQU8sQ0FBQyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQztZQUNoRCxJQUFJLENBQUMsQ0FBQSxNQUFBLElBQUksQ0FBQyxNQUFNLDBDQUFFLElBQUksQ0FBQSxJQUFJLE1BQU0sS0FBSyxRQUFRO2dCQUFFLE9BQU8sQ0FBQyxJQUFJLENBQUMsa0JBQWtCLENBQUMsQ0FBQztZQUNoRixJQUFJLE9BQU8sQ0FBQyxNQUFNLEVBQUUsQ0FBQztnQkFDbkIsT0FBTyxFQUFFLEVBQUUsRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLFVBQVUsT0FBTyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxFQUFFLENBQUM7WUFDL0QsQ0FBQztZQUNELE9BQU8sRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLE9BQU8sRUFBRSxXQUFXLFFBQVEsU0FBUyxNQUFNLGFBQWEsRUFBRSxDQUFDO1FBQ2hGLENBQUM7UUFDRCxJQUFJLFFBQVEsS0FBSyxXQUFXLElBQUksQ0FBQyxDQUFDLENBQUMsUUFBUSxFQUFFLENBQUM7WUFDNUMsT0FBTyxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsT0FBTyxFQUFFLHFCQUFxQixFQUFFLENBQUM7UUFDdEQsQ0FBQztRQUNELE9BQU8sRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLE9BQU8sRUFBRSxXQUFXLFFBQVEsR0FBRyxFQUFFLENBQUM7SUFDdkQsQ0FBQztJQUVELEtBQUssQ0FBQyxRQUFRLENBQUMsSUFBa0I7UUFDL0IsT0FBTyxJQUFJLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLENBQUM7SUFDckQsQ0FBQztJQUVELEtBQUssQ0FBQyxTQUFTLENBQ2IsUUFBZ0IsRUFDaEIsTUFBYyxFQUNkLElBQVksRUFDWixNQUF1QjtRQUV2QixJQUFJLENBQUMsTUFBTTtZQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsQ0FBQyxFQUFFLENBQUM7UUFDbEMsT0FBTyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsQ0FBQyxDQUFDLFNBQVMsQ0FBQyxNQUFNLEVBQUUsSUFBSSxFQUFFLE1BQU0sQ0FBQyxDQUFDO0lBQ2pFLENBQUM7Q0FDRixDQUFBO0FBL0ZZLDhCQUFTO0FBRXBCO0lBREMsSUFBQSxhQUFNLEdBQUU7OEJBQ08scUJBQWM7aURBQUM7QUFHL0I7SUFEQyxJQUFBLGFBQU0sR0FBRTs4QkFDWSwrQkFBbUI7c0RBQUM7QUFHekM7SUFEQyxJQUFBLGFBQU0sR0FBRTs4QkFDTyxxQkFBYztpREFBQztvQkFScEIsU0FBUztJQURyQixJQUFBLGNBQU8sR0FBRTtHQUNHLFNBQVMsQ0ErRnJCIn0=