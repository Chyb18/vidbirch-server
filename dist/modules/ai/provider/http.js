"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpAIProvider = void 0;
const core_1 = require("@midwayjs/core");
const axios_1 = require("axios");
/** 内置协议预设：覆盖主流第三方 API 形态，运营只需选一个 */
const PRESETS = {
    /** 同步图片：POST 一次即返回图片（OpenAI 兼容 /images/generations 等） */
    'sync-image': {
        spec: {
            submit: { method: 'POST', path: '/images/generations' },
            syncResultPath: [
                'data.0.url',
                'data.0.image_url.url',
                'data.0.image_url',
                'data.0.b64_json',
                'images.0.url',
                'output.choices.0.message.content.0.image',
                'output.choices.0.message.content.0.image_url.url',
                'output.image',
                'image',
                'url',
            ],
        },
        buildBody: (ctx) => {
            const body = { model: ctx.model, prompt: ctx.promptText, n: 1 };
            if (ctx.size)
                body.size = ctx.size;
            if (ctx.ratio)
                body.aspect_ratio = ctx.ratio;
            if (ctx.image)
                body.image = ctx.image;
            if (Array.isArray(ctx.images) && ctx.images.length > 1) {
                body.images = ctx.images;
            }
            return body;
        },
    },
    /** 异步任务视频：POST 提交拿任务 ID，再 GET 轮询（方舟 / 多数国产视频 API） */
    'async-video': {
        spec: {
            submit: { method: 'POST', path: '/contents/generations/tasks' },
            taskIdPath: ['id', 'task_id', 'taskId', 'output.task_id', 'data.id'],
            poll: {
                enabled: true,
                method: 'GET',
                path: '/contents/generations/tasks/{taskId}',
                statusPath: 'status',
                successValues: ['succeeded', 'success', 'completed', 'SUCCEEDED'],
                failValues: ['failed', 'cancelled', 'canceled', 'error', 'FAILED'],
                resultPath: [
                    'content.video_url',
                    'content.0.video_url.url',
                    'output.video_url',
                    'output.results.0.video_url',
                    'video_url',
                    'data.video_url',
                ],
                failReasonPath: [
                    'error.message',
                    'message',
                    'output.message',
                    'fail_reason',
                ],
            },
        },
        buildBody: (ctx) => {
            const content = [];
            for (const url of (ctx.images || [])) {
                content.push({ type: 'image_url', image_url: { url } });
            }
            for (const url of (ctx.videoUrls || [])) {
                content.push({ type: 'video_url', video_url: { url } });
            }
            content.push({ type: 'text', text: ctx.promptText });
            return { model: ctx.model, content };
        },
    },
    /** 完全自定义：所有路径与请求体由后台模板提供 */
    custom: {
        spec: {
            submit: { method: 'POST' },
            poll: { enabled: false },
        },
    },
};
/* ------------------------------------------------------------------ *
 * 模板与取值工具
 * ------------------------------------------------------------------ */
const EXACT_TOKEN = /^\{\{\s*([A-Za-z0-9_.[\]]+)\s*\}\}$/;
const INNER_TOKEN = /\{\{\s*([A-Za-z0-9_.[\]]+)\s*\}\}/g;
function getByPath(obj, path) {
    return String(path)
        .split('.')
        .reduce((o, k) => (o === null || o === undefined ? undefined : o[k]), obj);
}
function resolveToken(key, ctx) {
    const idx = key.match(/^([A-Za-z_][A-Za-z0-9_]*)\[(\d+)\]$/);
    if (idx) {
        const arr = ctx[idx[1]];
        return Array.isArray(arr) ? arr[Number(idx[2])] : undefined;
    }
    if (key.includes('.'))
        return getByPath(ctx, key);
    return ctx[key];
}
/** 递归渲染模板；完整 {{token}} 保留原始类型，内嵌 token 做字符串插值 */
function render(value, ctx) {
    if (typeof value === 'string') {
        const exact = value.match(EXACT_TOKEN);
        if (exact)
            return resolveToken(exact[1], ctx);
        return value.replace(INNER_TOKEN, (_all, key) => {
            const v = resolveToken(key, ctx);
            if (v === undefined || v === null)
                return '';
            return typeof v === 'object' ? JSON.stringify(v) : String(v);
        });
    }
    if (Array.isArray(value))
        return value.map((v) => render(v, ctx));
    if (value && typeof value === 'object') {
        const out = {};
        for (const k of Object.keys(value))
            out[k] = render(value[k], ctx);
        return out;
    }
    return value;
}
function renderPath(path, ctx, taskId) {
    var _a;
    const c = { ...ctx, taskId: (_a = taskId !== null && taskId !== void 0 ? taskId : ctx.taskId) !== null && _a !== void 0 ? _a : '' };
    return String(render(path || '', c)).replace(/\{taskId\}/g, c.taskId);
}
function isUrlLike(v) {
    return (typeof v === 'string' &&
        (/^https?:\/\//i.test(v) || /^data:image\//i.test(v)));
}
/** 在一个值内部寻找 URL-like 字符串（限定范围，避免把输入素材误当结果） */
function coerceToUrl(v) {
    if (isUrlLike(v))
        return v;
    if (typeof v === 'string' && /^[A-Za-z0-9+/=]{200,}$/.test(v)) {
        return `data:image/png;base64,${v}`;
    }
    if (Array.isArray(v)) {
        for (const item of v) {
            const found = coerceToUrl(item);
            if (found)
                return found;
        }
    }
    else if (v && typeof v === 'object') {
        for (const k of Object.keys(v)) {
            if (/^(input|request|prompt|messages)$/i.test(k))
                continue;
            const found = coerceToUrl(v[k]);
            if (found)
                return found;
        }
    }
    return undefined;
}
function asPaths(v) {
    if (!v)
        return [];
    return Array.isArray(v) ? v : [v];
}
function pickValue(obj, paths) {
    for (const p of asPaths(paths)) {
        const v = getByPath(obj, p);
        if (v !== undefined && v !== null && v !== '')
            return v;
    }
    return undefined;
}
function pickUrl(obj, paths) {
    for (const p of asPaths(paths)) {
        const v = getByPath(obj, p);
        const url = coerceToUrl(v);
        if (url)
            return url;
    }
    return undefined;
}
function deepMerge(base, override) {
    if (override === undefined)
        return base;
    if (Array.isArray(override) || typeof override !== 'object' || override === null) {
        return override;
    }
    const out = { ...(base && typeof base === 'object' ? base : {}) };
    for (const k of Object.keys(override)) {
        out[k] = deepMerge(out[k], override[k]);
    }
    return out;
}
/** 供应商错误码 -> 可读中文原因 */
function translateError(e) {
    var _a, _b, _c, _d;
    const d = (_a = e.response) === null || _a === void 0 ? void 0 : _a.data;
    const code = (d === null || d === void 0 ? void 0 : d.code) || ((_b = d === null || d === void 0 ? void 0 : d.error) === null || _b === void 0 ? void 0 : _b.code) || (d === null || d === void 0 ? void 0 : d.error_code);
    const msg = (d === null || d === void 0 ? void 0 : d.message) || ((_c = d === null || d === void 0 ? void 0 : d.error) === null || _c === void 0 ? void 0 : _c.message) || (d === null || d === void 0 ? void 0 : d.msg) || e.message;
    const known = {
        Arrearage: '供应商账户欠费，请结清欠费后重试',
        ModelNotOpen: '该模型尚未在供应商控制台开通，请先开通后重试',
        InvalidEndpointOrModel: '真实模型名或接入点不存在，请检查 apiModel 配置',
        NotFound: '接口地址或模型不存在，请检查 Base URL 与提交路径',
        AccessDenied: 'API Key 无权限调用该模型',
        Throttling: '接口限流，请稍后重试',
    };
    if (code && known[code])
        return new Error(known[code]);
    const status = (_d = e.response) === null || _d === void 0 ? void 0 : _d.status;
    if (status === 401 || status === 403) {
        return new Error('接口鉴权失败：API Key 无效、过期或无权限');
    }
    if (status === 429)
        return new Error('接口调用过于频繁或额度不足，请稍后重试');
    return new Error(`模型接口调用失败${code ? `(${code})` : ''}: ${msg}`);
}
let HttpAIProvider = class HttpAIProvider {
    constructor() {
        this.name = 'http';
    }
    /** 用户端展示的真实模型名：后台填的 apiModel 优先 */
    modelName(modelCode, _type, params) {
        return ((params === null || params === void 0 ? void 0 : params.apiModel) && String(params.apiModel)) || modelCode;
    }
    /** 解析后台配置：预设默认值 + 运营覆盖项 */
    resolve(config, type = 1) {
        const raw = (config === null || config === void 0 ? void 0 : config.http) && typeof config.http === 'object' ? config.http : {};
        const presetName = String(raw.preset || '') || (type === 0 ? 'async-video' : 'sync-image');
        const def = PRESETS[presetName];
        if (!def) {
            throw new Error(`未知的接口协议预设「${presetName}」，可选：${Object.keys(PRESETS).join(' / ')}`);
        }
        const spec = deepMerge(def.spec, raw);
        spec.preset = presetName;
        return { spec, buildBody: def.buildBody };
    }
    /** 构造模板上下文 */
    ctx(config, spec, opts = {}) {
        var _a;
        const p = opts.params || {};
        const model = config.apiModel || opts.modelCode || '';
        const baseUrl = String(config.baseUrl || '').replace(/\/$/, '');
        const apiKey = String(config.apiKey || '');
        const prompt = String(opts.prompt || '');
        const images = opts.images || [];
        const simple = {
            ...p,
            model,
            apiModel: model,
            prompt,
            images,
            image: images[0],
            videoUrls: Array.isArray(p.videoUrls)
                ? p.videoUrls.filter((u) => /^https?:\/\//i.test(String(u)))
                : [],
            duration: Number(p.duration || 0) || undefined,
            ratio: p.ratio,
            resolution: p.resolution,
            size: p.size || '1024x1024',
            mode: p.mode || p.modeLabel || '',
            type: (_a = opts.type) !== null && _a !== void 0 ? _a : 1,
            modelCode: opts.modelCode || '',
            apiKey,
            baseUrl,
            taskId: opts.taskId || '',
        };
        const suffix = spec.promptSuffix
            ? String(render(spec.promptSuffix, simple) || '').trim()
            : '';
        return {
            ...simple,
            promptText: suffix ? `${prompt} ${suffix}` : prompt,
        };
    }
    /** 配置自检：填错时给运营明确提示，而不是发一个注定失败的请求 */
    validate(config, spec) {
        var _a, _b;
        if (!(config === null || config === void 0 ? void 0 : config.apiKey)) {
            throw new Error('该模型未配置 API Key：请在后台「AI 模型 → 接口配置」中填写专属 Key');
        }
        if (!(config === null || config === void 0 ? void 0 : config.baseUrl)) {
            throw new Error('该模型未配置 Base URL：请填写供应商接口地址（如 https://api.example.com/v1）');
        }
        if (!(config === null || config === void 0 ? void 0 : config.apiModel)) {
            throw new Error('该模型未配置真实模型名 apiModel：请填写供应商提供的 Model ID 或接入点 ID');
        }
        if (!((_a = spec.submit) === null || _a === void 0 ? void 0 : _a.path)) {
            throw new Error('该模型未配置提交路径 submit.path（如 /images/generations）');
        }
        if (((_b = spec.poll) === null || _b === void 0 ? void 0 : _b.enabled) && !asPaths(spec.taskIdPath).length) {
            throw new Error('异步模式必须配置 taskIdPath（提交响应中任务 ID 的取值路径）');
        }
    }
    authHeaders(spec, ctx) {
        const type = spec.authType || 'bearer';
        if (type === 'none')
            return {};
        const value = String(render(spec.authValue || 'Bearer {{apiKey}}', ctx));
        if (type === 'header') {
            return { [spec.authHeader || 'X-Api-Key']: value.replace(/^Bearer\s+/i, '') };
        }
        return { Authorization: value };
    }
    /** 发起一次 HTTP 调用（提交或轮询） */
    async call(spec, ctx, endpoint, taskId) {
        const method = String(endpoint.method || 'POST').toUpperCase();
        const path = renderPath(endpoint.path || '', ctx, taskId);
        const url = /^https?:\/\//i.test(path) ? path : `${ctx.baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
        const headers = {
            'Content-Type': 'application/json',
            ...render(endpoint.headers || {}, ctx),
            ...this.authHeaders(spec, ctx),
        };
        const timeout = Number(spec.timeout || 120000);
        try {
            const res = await axios_1.default.request({
                url,
                method: method,
                headers,
                data: method === 'GET' ? undefined : endpoint.body,
                timeout,
            });
            return res.data;
        }
        catch (e) {
            throw translateError(e);
        }
    }
    async generate(args) {
        var _a;
        const config = args.config || {};
        const { spec, buildBody } = this.resolve(config, args.type);
        this.validate(config, spec);
        const ctx = this.ctx(config, spec, {
            prompt: args.prompt,
            params: args.params,
            images: args.images,
            type: args.type,
            modelCode: args.modelCode,
        });
        // 预设生成基础请求体，运营可在 submit.body 中覆盖 / 追加任意字段
        const baseBody = buildBody ? buildBody(ctx) : undefined;
        const customBody = spec.submit.body;
        let body;
        if (baseBody && customBody) {
            body = { ...baseBody, ...render(customBody, ctx) };
        }
        else if (baseBody) {
            body = baseBody;
        }
        else {
            body = customBody ? render(customBody, ctx) : {};
        }
        const data = await this.call(spec, ctx, { ...spec.submit, body });
        if ((_a = spec.poll) === null || _a === void 0 ? void 0 : _a.enabled) {
            const taskId = pickValue(data, spec.taskIdPath);
            if (!taskId) {
                throw new Error(`提交成功但未取到任务 ID，请检查 taskIdPath 配置。响应片段：${JSON.stringify(data).slice(0, 400)}`);
            }
            return { taskId: String(taskId), status: 0 };
        }
        const url = pickUrl(data, spec.syncResultPath);
        if (!url) {
            throw new Error(`调用成功但未解析到结果链接，请检查 syncResultPath 配置。响应片段：${JSON.stringify(data).slice(0, 400)}`);
        }
        return { taskId: `http-sync-${Date.now()}`, status: 2, resultUrl: url };
    }
    async queryTask(taskId, type, config) {
        var _a;
        // 同步模型：generate 已直接返回结果，无需查询
        if (taskId.startsWith('http-sync-'))
            return { status: 2 };
        const c = config || {};
        const { spec } = this.resolve(c, type);
        if (!((_a = spec.poll) === null || _a === void 0 ? void 0 : _a.enabled))
            return { status: 2 };
        this.validate(c, spec);
        const ctx = this.ctx(c, spec, { type, taskId });
        try {
            const data = await this.call(spec, ctx, spec.poll, taskId);
            const rawStatus = spec.poll.statusPath
                ? pickValue(data, [spec.poll.statusPath])
                : undefined;
            const status = String(rawStatus !== null && rawStatus !== void 0 ? rawStatus : '').toLowerCase();
            const success = (spec.poll.successValues || []).some((v) => v.toLowerCase() === status);
            const failed = (spec.poll.failValues || []).some((v) => v.toLowerCase() === status);
            if (success) {
                const url = pickUrl(data, spec.poll.resultPath);
                if (!url) {
                    return {
                        status: 3,
                        failReason: '任务已完成但未解析到结果链接，请检查 resultPath 配置',
                    };
                }
                return { status: 2, resultUrl: url };
            }
            if (failed) {
                const reason = pickValue(data, spec.poll.failReasonPath);
                return { status: 3, failReason: String(reason || '供应商返回生成失败') };
            }
            return { status: 1 };
        }
        catch (e) {
            // 网络抖动不写成最终失败，保持「生成中」等待下次轮询
            return { status: 0, failReason: e.message };
        }
    }
};
exports.HttpAIProvider = HttpAIProvider;
exports.HttpAIProvider = HttpAIProvider = __decorate([
    (0, core_1.Provide)()
], HttpAIProvider);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaHR0cC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL2FpL3Byb3ZpZGVyL2h0dHAudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0FBQUEseUNBQXlDO0FBQ3pDLGlDQUEwQjtBQXlFMUIsb0NBQW9DO0FBQ3BDLE1BQU0sT0FBTyxHQUE4QjtJQUN6Qyx5REFBeUQ7SUFDekQsWUFBWSxFQUFFO1FBQ1osSUFBSSxFQUFFO1lBQ0osTUFBTSxFQUFFLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxJQUFJLEVBQUUscUJBQXFCLEVBQUU7WUFDdkQsY0FBYyxFQUFFO2dCQUNkLFlBQVk7Z0JBQ1osc0JBQXNCO2dCQUN0QixrQkFBa0I7Z0JBQ2xCLGlCQUFpQjtnQkFDakIsY0FBYztnQkFDZCwwQ0FBMEM7Z0JBQzFDLGtEQUFrRDtnQkFDbEQsY0FBYztnQkFDZCxPQUFPO2dCQUNQLEtBQUs7YUFDTjtTQUNGO1FBQ0QsU0FBUyxFQUFFLENBQUMsR0FBRyxFQUFFLEVBQUU7WUFDakIsTUFBTSxJQUFJLEdBQVEsRUFBRSxLQUFLLEVBQUUsR0FBRyxDQUFDLEtBQUssRUFBRSxNQUFNLEVBQUUsR0FBRyxDQUFDLFVBQVUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUM7WUFDckUsSUFBSSxHQUFHLENBQUMsSUFBSTtnQkFBRSxJQUFJLENBQUMsSUFBSSxHQUFHLEdBQUcsQ0FBQyxJQUFJLENBQUM7WUFDbkMsSUFBSSxHQUFHLENBQUMsS0FBSztnQkFBRSxJQUFJLENBQUMsWUFBWSxHQUFHLEdBQUcsQ0FBQyxLQUFLLENBQUM7WUFDN0MsSUFBSSxHQUFHLENBQUMsS0FBSztnQkFBRSxJQUFJLENBQUMsS0FBSyxHQUFHLEdBQUcsQ0FBQyxLQUFLLENBQUM7WUFDdEMsSUFBSSxLQUFLLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsSUFBSSxHQUFHLENBQUMsTUFBTSxDQUFDLE1BQU0sR0FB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