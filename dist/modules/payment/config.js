"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * 支付模块（解耦）
 * 渠道实现放在 provider/ 下，切换渠道只改配置，不改业务代码
 */
exports.default = () => {
    return {
        name: '支付模块',
        description: '订单、支付适配层、回调、恢复购买',
        middlewares: [],
        globalMiddlewares: [],
        order: 0,
    };
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL21vZHVsZXMvcGF5bWVudC9jb25maWcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFFQTs7O0dBR0c7QUFDSCxrQkFBZSxHQUFHLEVBQUU7SUFDbEIsT0FBTztRQUNMLElBQUksRUFBRSxNQUFNO1FBQ1osV0FBVyxFQUFFLGtCQUFrQjtRQUMvQixXQUFXLEVBQUUsRUFBRTtRQUNmLGlCQUFpQixFQUFFLEVBQUU7UUFDckIsS0FBSyxFQUFFLENBQUM7S0FDTyxDQUFDO0FBQ3BCLENBQUMsQ0FBQyJ9