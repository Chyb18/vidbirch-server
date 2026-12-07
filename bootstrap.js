const { Bootstrap } = require('@midwayjs/bootstrap');

// 显式以组件方式引入用户代码
Bootstrap.configure({
  // 编译后的 Configuration 入口（@Configuration 装饰的类）。
  // 旧模板写的是 './dist/index'，但 bundle 未生成该文件，生产启动会 MODULE_NOT_FOUND。
  // 直接引入 dist/configuration 即可，Midway 会据此装配所有组件。
  // eslint-disable-next-line node/no-unpublished-require
  imports: require('./dist/configuration'),
  // 开启目录扫描以注册 @Provide 组件（subscriber / service / controller 等）。
  // 设为 false 会导致 TenantSubscriber 等类未在 IoC 容器注册而启动失败。
  moduleDetector: 'all',
}).run();
