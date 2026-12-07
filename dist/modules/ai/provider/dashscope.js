"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashScopeAIProvider = void 0;
const core_1 = require("@midwayjs/core");
const axios_1 = require("axios");
/**
 * 阿里云百炼（通义万相 + Qwen Image）供应商
 *
 * 视频：异步任务
 *   提交 POST {base}/api/v1/services/aigc/video-generation/video-synthesis
 *   查询 GET  {base}/api/v1/tasks/{taskId}
 * 图片：同步返回
 *   POST {base}/api/v1/services/aigc/multimodal-generation/generation
 *   结果 output.choices[0].message.content[0].image
 *
 * Key / 接口地址 / 真实模型名可由后台「AI 模型 → 接口配置」逐模型下发，
 * 未配置时回退到 .env 环境变量与下方默认映射表。
 */
/** 模式 -> 百炼真实模型名（默认映射，后台可覆盖） */
const VIDEO_MODEL_BY_MODE = {
    t2v: 'wan2.5-t2v-preview',
    i2v: 'wan2.5-i2v-preview',
    vref: 'wan2.6-r2v',
    kf2v: 'wanx2.1-kf2v-plus',
    mref: 'wan2.6-r2v',
};
const IMAGE_MODEL_DEFAULT = 'qwen-image-2.0';
/** 业务模型编码 -> 模式（与 db.json 的 code 对应） */
const MODE_BY_CODE = {
    'video-t2v': 't2v',
    'video-i2v': 'i2v',
    'video-vref': 'vref',
    'video-kf2v': 'kf2v',
    'video-mref': 'mref',
    'image-t2i': 't2i',
    'image-i2i': 'i2i',
};
let DashScopeAIProvider = class DashScopeAIProvider {
    constructor() {
        this.name = 'dashscope';
    }
    /**
     * 前端展示用的真实模型名。与 generate() 走同一份映射表。
     * 支持传入 mode（params）或 modelCode 两种调用方式。
     */
    modelName(modelCode, type, params) {
        const code = String(modelCode || '').toLowerCase();
        const mode = String((params === null || params === void 0 ? void 0 : params.mode) || (params === null || params === void 0 ? void 0 : params.modeLabel) || '') || MODE_BY_CODE[code];
        if (type === 1) {
            if (code.includes('2.7'))
                return 'wan2.7-image';
            if (code.includes('pro'))
                return 'qwen-image-2.0-pro';
            return IMAGE_MODEL_DEFAULT;
        }
        return VIDEO_MODEL_BY_MODE[mode] || VIDEO_MODEL_BY_MODE.t2v;
    }
    /** 后台模型表配置优先，其次环境变量，最后官方默认值 */
    baseOf(config) {
        return ((config === null || config === void 0 ? void 0 : config.baseUrl) ||
            process.env.DASHSCOPE_BASE_URL ||
            'https://dashscope.aliyuncs.com').replace(/\/$/, '');
    }
    keyOf(config) {
        return (config === null || config === void 0 ? void 0 : config.apiKey) || process.env.DASHSCOPE_API_KEY;
    }
    headers(config, asyncTask = false) {
        const h = {
            Authorization: `Bearer ${this.keyOf(config)}`,
            'Content-Type': 'application/json',
        };
        if (asyncTask)
            h['X-DashScope-Async'] = 'enable';
        return h;
    }
    ensureKey(config) {
        if (!this.keyOf(config)) {
            throw new Error('DASHSCOPE_API_KEY 未配置（可在后台「AI 模型 → 接口配置」中逐模型填写）');
        }
    }
    /** 统一封装 POST，把供应商错误码翻译成可读原因（如账户欠费） */
    async post(url, body, config, asyncTask = false, timeout = 60000) {
        var _a;
        try {
            return await axios_1.default.post(url, body, {
                headers: this.headers(config, asyncTask),
                timeout,
            });
        }
        catch (e) {
            const d = (_a = e.response) === null || _a === void 0 ? void 0 : _a.data;
            const code = d === null || d === void 0 ? void 0 : d.code;
            if (code === 'Arrearage') {
                throw new Error('阿里云百炼账户欠费，请结清欠费后重试');
            }
            throw new Error(`百炼接口调用失败${code ? `(${code})` : ''}: ${(d === null || d === void 0 ? void 0 : d.message) || e.message}`);
        }
    }
    /** 前端分辨率 720p/1080p -> 百炼 720P/1080P */
    resolution(params) {
        const r = String((params === null || params === void 0 ? void 0 : params.resolution) || '720p').toUpperCase();
        return ['480P', '720P', '1080P'].includes(r) ? r : '720P';
    }
    /** 前端时长 6/10 秒 -> 百炼 5/10 秒 */
    duration(params) {
        const d = Number((params === null || params === void 0 ? void 0 : params.duration) || 5);
        return d > 6 ? 10 : 5;
    }
    async generate(args) {
        this.ensureKey(args.config);
        if (args.type === 1) {
            return this.generateImage(args);
        }
        return this.generateVideo(args);
    }
    /**
     * 五种创作模式 -> 百炼真实模型 / API 路径 / input 字段
     *   t2v   wan2.5-t2v-preview   video-generation  input.prompt
     *   i2v   wan2.5-i2v-preview   video-generation  input.img_url
     *   vref  wan2.6-r2v           video-generation  input.reference_video_urls
     *   kf2v  wanx2.1-kf2v-plus    image2video       input.first_frame_url / last_frame_url
     *   mref  wan2.6-r2v           video-generation  input.reference_urls
     * 后台配置了 params.apiModel 时统一覆盖，实现「改模型名即改调用」。
     */
    videoSpec(args) {
        var _a;
        const p = args.params || {};
        const images = args.images || [];
        const videoUrls = (p.videoUrls || []).filter((u) => /^https?:\/\//i.test(u));
        const prompt = args.prompt || '';
        const override = (_a = args.config) === null || _a === void 0 ? void 0 : _a.apiModel;
        const legacy = {
            文字转视频: 't2v',
            图片转视频: 'i2v',
            视频参考: 'vref',
            首尾帧视频: 'kf2v',
            多图参考: 'mref',
        };
        let mode = String(p.mode || p.modeLabel || '');
        mode = legacy[mode] || mode;
        if (!mode) {
            // 兼容未带 mode 的旧调用：按模型编码/是否有图推断
            const code = String(args.modelCode || '').toLowerCase();
            if (code.includes('vref'))
                mode = 'vref';
            else if (code.includes('kf2v'))
                mode = 'kf2v';
            else if (code.includes('mref'))
                mode = 'mref';
            else if (code.includes('i2v') || images.length)
                mode = 'i2v';
            else
                mode = 't2v';
        }
        switch (mode) {
            case 'i2v':
                if (!images[0])
                    throw new Error('图片转视频需要上传一张起始图片');
                return {
                    model: override || VIDEO_MODEL_BY_MODE.i2v,
                    path: 'video-generation',
                    input: { prompt, img_url: images[0] },
                    promptExtend: true,
                };
            case 'kf2v':
                if (!images[0] || !images[1]) {
                    throw new Error('首尾帧视频需要同时上传首帧和尾帧');
                }
                return {
                    model: override || VIDEO_MODEL_BY_MODE.kf2v,
                    path: 'image2video',
                    input: {
                        prompt,
                        first_frame_url: images[0],
                        last_frame_url: images[1],
                    },
                    promptExtend: false,
                };
            case 'mref':
                if (!images.length)
                    throw new Error('多图参考需要至少上传一张参考图');
                return {
                    model: override || VIDEO_MODEL_BY_MODE.mref,
                    path: 'video-generation',
                    input: { prompt, reference_urls: images.slice(0, 3) },
                    promptExtend: false,
                };
            case 'vref': {
                if (!videoUrls.length) {
                    throw new Error('视频参考需要公网可访问的视频链接');
                }
                const input = { prompt, reference_video_urls: videoUrls };
                if (images.length)
                    input.reference_urls = images.slice(0, 3);
                return {
                    model: override || VIDEO_MODEL_BY_MODE.vref,
                    path: 'video-generation',
                    input,
                    promptExtend: false,
                };
            }
            case 't2v':
            default:
                return {
                    model: override || VIDEO_MODEL_BY_MODE.t2v,
                    path: 'video-generation',
                    input: { prompt },
                    promptExtend: true,
                };
        }
    }
    async generateVideo(args) {
        var _a, _b;
        const config = args.config;
        const spec = this.videoSpec(args);
        const parameters = {
            duration: this.duration(args.params),
            resolution: this.resolution(args.params),
        };
        if (spec.promptExtend)
            parameters.prompt_extend = true;
        // 首尾帧模型使用独立的 image2video 路径
        const endpoint = spec.path === 'image2video'
            ? `${this.baseOf(config)}/api/v1/services/aigc/image2video/video-synthesis`
            : `${this.baseOf(config)}/api/v1/services/aigc/video-generation/video-synthesis`;
        const res = await this.post(endpoint, { model: spec.model, input: spec.input, parameters }, config, true, 60000);
        const taskId = (_b = (_a = res.data) === null || _a === void 0 ? void 0 : _a.output) === null || _b === void 0 ? void 0 : _b.task_id;
        if (!taskId) {
            throw new Error(`百炼视频提交失败: ${JSON.stringify(res.data)}`);
        }
        return { taskId, status: 0 };
    }
    /**
     * 图片两个模式 -> 百炼真实调用参数
     *   t2i 文生图      content 只有提示词
     *   i2i AI 图片编辑  content = 提示词 + 1~3 张参考图
     * 缺素材时抛明确错误，业务层会自动退还积分。
     */
    imageSpec(args) {
        var _a, _b;
        const p = args.params || {};
        const legacy = {
            文生图: 't2i',
            AI图片编辑: 'i2i',
            'AI 图片编辑': 'i2i',
        };
        let mode = String(p.mode || p.modeLabel || '');
        mode = legacy[mode] || mode;
        if (!mode) {
            mode = ((_a = args.images) === null || _a === void 0 ? void 0 : _a.length) ? 'i2i' : 't2i';
        }
        const content = [{ text: args.prompt || '' }];
        if (mode === 'i2i') {
            const images = args.images || [];
            if (!images.length) {
                throw new Error('AI 图片编辑需要至少上传 1 张参考图片');
            }
            for (const img of images.slice(0, 3)) {
                content.push({ image: img });
            }
        }
        return {
            model: ((_b = args.config) === null || _b === void 0 ? void 0 : _b.apiModel) || this.imageModel(args),
            content,
        };
    }
    async generateImage(args) {
        var _a, _b, _c, _d, _e, _f, _g;
        const config = args.config;
        const spec = this.imageSpec(args);
        const res = await this.post(`${this.baseOf(config)}/api/v1/services/aigc/multimodal-generation/generation`, {
            model: spec.model,
            input: { messages: [{ role: 'user', content: spec.content }] },
            parameters: { prompt_extend: true },
        }, config, false, 120000);
        const image = (_g = (_f = (_e = (_d = (_c = (_b = (_a = res.data) === null || _a === void 0 ? void 0 : _a.output) === null || _b === void 0 ? void 0 : _b.choices) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.message) === null || _e === void 0 ? void 0 : _e.content) === null || _f === void 0 ? void 0 : _f.find((c) => c.image)) === null || _g === void 0 ? void 0 : _g.image;
        if (!image) {
            throw new Error(`百炼图片生成失败: ${JSON.stringify(res.data)}`);
        }
        return {
            taskId: `ds-img-${Date.now()}`,
            status: 2,
            resultUrl: image,
        };
    }
    imageModel(args) {
        return this.modelName(args.modelCode, 1, args.params);
    }
    async queryTask(taskId, type, config) {
        var _a, _b, _c, _d, _e;
        this.ensureKey(config);
        if (taskId.startsWith('ds-img-')) {
            return { status: 2 };
        }
        try {
            const res = await axios_1.default.get(`${this.baseOf(config)}/api/v1/tasks/${taskId}`, {
                headers: this.headers(config),
                timeout: 20000,
            });
            const out = ((_a = res.data) === null || _a === void 0 ? void 0 : _a.output) || {};
            const status = out.task_status;
            if (status === 'SUCCEEDED') {
                const video = out.video_url ||
                    ((_c = (_b = out.results) === null || _b === void 0 ? void 0 : _b.find((r) => r.video_url)) === null || _c === void 0 ? void 0 : _c.video_url) ||
                    ((_d = out.result) === null || _d === void 0 ? void 0 : _d.video_url);
                return { status: 2, resultUrl: video };
            }
            if (status === 'FAILED' || status === 'CANCELLED') {
                return {
                    status: 3,
                    failReason: out.message || out.error_message || '生成失败',
                };
            }
            return { status: status === 'RUNNING' ? 1 : 0 };
        }
        catch (e) {
            const d = (_e = e.response) === null || _e === void 0 ? void 0 : _e.data;
            if ((d === null || d === void 0 ? void 0 : d.code) === 'Arrearage') {
                return { status: 0, failReason: '阿里云百炼账户欠费，结清后自动恢复' };
            }
            return { status: 0, failReason: (d === null || d === void 0 ? void 0 : d.message) || e.message };
        }
    }
};
exports.DashScopeAIProvider = DashScopeAIProvider;
exports.DashScopeAIProvider = DashScopeAIProvider = __decorate([
    (0, core_1.Provide)()
], DashScopeAIProvider);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGFzaHNjb3BlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvYWkvcHJvdmlkZXIvZGFzaHNjb3BlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQUFBLHlDQUF5QztBQUN6QyxpQ0FBMEI7QUFTMUI7Ozs7Ozs7Ozs7OztHQVlHO0FBQ0gsZ0NBQWdDO0FBQ2hDLE1BQU0sbUJBQW1CLEdBQTJCO0lBQ2xELEdBQUcsRUFBRSxvQkFBb0I7SUFDekIsR0FBRyxFQUFFLG9CQUFvQjtJQUN6QixJQUFJLEVBQUUsWUFBWTtJQUNsQixJQUFJLEVBQUUsbUJBQW1CO0lBQ3pCLElBQUksRUFBRSxZQUFZO0NBQ25CLENBQUM7QUFDRixNQUFNLG1CQUFtQixHQUFHLGdCQUFnQixDQUFDO0FBRTdDLHdDQUF3QztBQUN4QyxNQUFNLFlBQVksR0FBMkI7SUFDM0MsV0FBVyxFQUFFLEtBQUs7SUFDbEIsV0FBVyxFQUFFLEtBQUs7SUFDbEIsWUFBWSxFQUFFLE1BQU07SUFDcEIsWUFBWSxFQUFFLE1BQU07SUFDcEIsWUFBWSxFQUFFLE1BQU07SUFDcEIsV0FBVyxFQUFFLEtBQUs7SUFDbEIsV0FBVyxFQUFFLEtBQUs7Q0FDbkIsQ0FBQztBQUdLLElBQU0sbUJBQW1CLEdBQXpCLE1BQU0sbUJBQW1CO0lBQXpCO1FBQ0wsU0FBSSxHQUFHLFdBQVcsQ0FBQztJQXNVckIsQ0FBQztJQXBVQzs7O09BR0c7SUFDSCxTQUFTLENBQUMsU0FBaUIsRUFBRSxJQUFZLEVBQUUsTUFBWTtRQUNyRCxNQUFNLElBQUksR0FBRyxNQUFNLENBQUMsU0FBUyxJQUFJLEVBQUUsQ0FBQyxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQ25ELE1BQU0sSUFBSSxHQUFHLE1BQU0sQ0FBQyxDQUFBLE1BQU0sYUFBTixNQUFNLHVCQUFOLE1BQU0sQ0FBRSxJQUFJLE1BQUksTUFBTSxhQUFOLE1BQU0sdUJBQU4sTUFBTSxDQUFFLFNBQVMsQ0FBQSxJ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