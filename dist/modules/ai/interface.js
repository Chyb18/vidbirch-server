"use strict";
/**
 * AI 供应商适配层接口
 * 新增真实供应商时实现此接口，并在 AIService.provider() 中注册即可。
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.HTTP_PRESET_VALUES = exports.HTTP_PRESETS = exports.AI_PROTOCOL_VALUES = exports.AI_PROTOCOLS = void 0;
/**
 * 「接口协议」注册表：后台模型表的 provider 字段只能从这里选。
 * 协议 = 一类 API 的调用方式（代码层，数量固定）；
 * 模型 = 协议下的一个实例（后台可无限新增，逐条配 Key / Base URL / 模型名）。
 * 新增协议才需要写代码；新增模型只需在后台填配置。
 */
exports.AI_PROTOCOLS = [
    {
        value: 'dashscope',
        label: '阿里云百炼（万相 / Qwen Image）',
        hint: '内置 7 种创作模式映射；只填「真实模型名」即可切换到百炼新模型',
    },
    {
        value: 'http',
        label: '通用 HTTP 接口（可接任意供应商）',
        hint: '填 Key / Base URL / 真实模型名 + 选协议预设，无需写代码即可接入第三方模型',
    },
    {
        value: 'mock',
        label: '演示 Mock（不调用真实接口）',
        hint: '返回占位图片/视频，用于零成本演示与联调',
    },
];
exports.AI_PROTOCOL_VALUES = exports.AI_PROTOCOLS.map((p) => p.value);
/** 通用 HTTP 协议的预设：覆盖主流第三方 API 形态 */
exports.HTTP_PRESETS = [
    {
        value: 'sync-image',
        label: '同步图片（OpenAI 兼容 /images/generations）',
        hint: 'POST 一次即返回图片；适用于文生图、图生图',
    },
    {
        value: 'async-video',
        label: '异步任务视频（提交 + 轮询）',
        hint: 'POST 提交拿任务 ID，再 GET 轮询状态与结果；适用于多数视频模型',
    },
    {
        value: 'custom',
        label: '完全自定义（手写请求模板）',
        hint: '自定义提交路径、请求体模板、任务 ID / 结果取值路径、轮询配置',
    },
];
exports.HTTP_PRESET_VALUES = exports.HTTP_PRESETS.map((p) => p.value);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW50ZXJmYWNlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL21vZHVsZXMvYWkvaW50ZXJmYWNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQTs7O0dBR0c7OztBQXFESDs7Ozs7R0FLRztBQUNVLFFBQUEsWUFBWSxHQUFHO0lBQzFCO1FBQ0UsS0FBSyxFQUFFLFdBQVc7UUFDbEIsS0FBSyxFQUFFLHdCQUF3QjtRQUMvQixJQUFJLEVBQUUsa0NBQWtDO0tBQ3pDO0lBQ0Q7UUFDRSxLQUFLLEVBQUUsTUFBTTtRQUNiLEtBQUssRUFBRSxxQkFBcUI7UUFDNUIsSUFBSSxFQUFFLGlEQUFpRDtLQUN4RDtJQUNEO1FBQ0UsS0FBSyxFQUFFLE1BQU07UUFDYixLQUFLLEVBQUUsa0JBQWtCO1FBQ3pCLElBQUksRUFBRSxzQkFBc0I7S0FDN0I7Q0FDTyxDQUFDO0FBRUUsUUFBQSxrQkFBa0IsR0FBYSxvQkFBWSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDO0FBRTdFLG1DQUFtQztBQUN0QixRQUFBLFlBQVksR0FBRztJQUMxQjtRQUNFLEtBQUssRUFBRSxZQUFZO1FBQ25CLEtBQUssRUFBRSxxQ0FBcUM7UUFDNUMsSUFBSSxFQUFFLHlCQUF5QjtLQUNoQztJQUNEO1FBQ0UsS0FBSyxFQUFFLGFBQWE7UUFDcEIsS0FBSyxFQUFFLGlCQUFpQjtRQUN4QixJQUFJLEVBQUUsdUNBQXVDO0tBQzlDO0lBQ0Q7UUFDRSxLQUFLLEVBQUUsUUFBUTtRQUNmLEtBQUssRUFBRSxlQUFlO1FBQ3RCLElBQUksRUFBRSxtQ0FBbUM7S0FDMUM7Q0FDTyxDQUFDO0FBRUUsUUFBQSxrQkFBa0IsR0FBYSxvQkFBWSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDIn0=