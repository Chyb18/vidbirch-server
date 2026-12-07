'use strict';
/**
 * VidBirch 云端生产入口
 *
 * 使用 @midwayjs/mock 的 createApp 启动完整 Midway 应用（本地已连 TiDB 验证通过）。
 * 显式指定 baseDir=dist，确保 @Provide 组件、TypeORM subscribers、实体都被注册。
 * 数据库、端口全部来自环境变量，不依赖 .env 文件。
 */
process.env.NODE_ENV = 'production';
process.env.MIDWAY_TS_MODE = 'false';
const port = process.env.PORT || '8001';
// Midway mock createApp 读取 MIDWAY_HTTP_PORT；Render 注入的是 PORT
process.env.MIDWAY_HTTP_PORT = port;

const { createApp } = require('@midwayjs/mock');
const { join } = require('path');

(async () => {
  const app = await createApp({
    appDir: process.cwd(),
    baseDir: join(process.cwd(), 'dist'),
  });
  console.log('[vidbirch] server ready on port ' + port);
  // 保持事件循环（HTTP server 自身会保活，这里兜底）
  setInterval(() => {}, 60000);
})().catch((e) => {
  console.error('[vidbirch] start failed:', e && e.stack ? e.stack : e);
  process.exit(1);
});
