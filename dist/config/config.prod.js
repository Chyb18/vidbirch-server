"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const entities_1 = require("../entities");
const tenant_1 = require("../modules/base/db/tenant");
/**
 * 生产配置：数据库全部从环境变量读取，便于部署到云端
 * DB_HOST / DB_PORT / DB_USER / DB_PASSWORD / DB_NAME
 */
exports.default = {
    typeorm: {
        dataSource: {
            default: {
                type: 'mysql',
                host: process.env.DB_HOST || '127.0.0.1',
                port: Number(process.env.DB_PORT || 3306),
                username: process.env.DB_USER || 'root',
                password: process.env.DB_PASSWORD || '123456',
                database: process.env.DB_NAME || 'cool',
                // TiDB Cloud Serverless 强制 TLS；本地 MySQL 无需。默认开启，可用 DB_SSL=false 关闭
                ssl: process.env.DB_SSL === 'false' ? undefined : {},
                // 首次初始化云端库时可临时设为 true，之后务必关掉
                synchronize: process.env.DB_SYNC === 'true',
                // 打印日志
                logging: false,
                // 字符集
                charset: 'utf8mb4',
                // 是否开启缓存
                cache: true,
                // 实体路径
                entities: entities_1.entities,
                // 订阅者
                subscribers: [tenant_1.TenantSubscriber],
            },
        },
    },
    cool: {
        // 实体与路径，跟生成代码、前端请求、swagger文档相关 注意：线上不建议开启，以免暴露敏感信息
        eps: false,
        // 是否自动导入模块数据库
        initDB: false,
        // 判断是否初始化的方式
        initJudge: 'db',
        // 是否自动导入模块菜单
        initMenu: false,
    },
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLnByb2QuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi9zcmMvY29uZmlnL2NvbmZpZy5wcm9kLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBRUEsMENBQXVDO0FBQ3ZDLHNEQUE2RDtBQUU3RDs7O0dBR0c7QUFDSCxrQkFBZTtJQUNiLE9BQU8sRUFBRTtRQUNQLFVBQVUsRUFBRTtZQUNWLE9BQU8sRUFBRTtnQkFDUCxJQUFJLEVBQUUsT0FBTztnQkFDYixJQUFJLEVBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxPQUFPLElBQUksV0FBVztnQkFDeEMsSUFBSSxFQUFFLE1BQU0sQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLE9BQU8sSUFBSSxJQUFJLENBQUM7Z0JBQ3pDLFFBQVEsRUFBRSxPQUFPLENBQUMsR0FBRyxDQUFDLE9BQU8sSUFBSSxNQUFNO2dCQUN2QyxRQUFRLEVBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxXQUFXLElBQUksUUFBUTtnQkFDN0MsUUFBUSxFQUFFLE9BQU8sQ0FBQyxHQUFHLENBQUMsT0FBTyxJQUFJLE1BQU07Z0JBQ3ZDLG1FQUFtRTtnQkFDbkUsR0FBRyxFQUFFLE9BQU8sQ0FBQyxHQUFHLENBQUMsTUFBTSxLQUFLLE9BQU8sQ0FBQyxDQUFDLENBQUMsU0FBUyxDQUFDLENBQUMsQ0FBQyxFQUFFO2dCQUNwRCw2QkFBNkI7Z0JBQzdCLFdBQVcsRUFBRSxPQUFPLENBQUMsR0FBRyxDQUFDLE9BQU8sS0FBSyxNQUFNO2dCQUMzQyxPQUFPO2dCQUNQLE9BQU8sRUFBRSxLQUFLO2dCQUNkLE1BQU07Z0JBQ04sT0FBTyxFQUFFLFNBQVM7Z0JBQ2xCLFNBQVM7Z0JBQ1QsS0FBSyxFQUFFLElBQUk7Z0JBQ1gsT0FBTztnQkFDUCxRQUFRLEVBQVIsbUJBQVE7Z0JBQ1IsTUFBTTtnQkFDTixXQUFXLEVBQUUsQ0FBQyx5QkFBZ0IsQ0FBQzthQUNoQztTQUNGO0tBQ0Y7SUFDRCxJQUFJLEVBQUU7UUFDSixtREFBbUQ7UUFDbkQsR0FBRyxFQUFFLEtBQUs7UUFDVixjQUFjO1FBQ2QsTUFBTSxFQUFFLEtBQUs7UUFDYixhQUFhO1FBQ2IsU0FBUyxFQUFFLElBQUk7UUFDZixhQUFhO1FBQ2IsUUFBUSxFQUFFLEtBQUs7S0FDRjtDQUNBLENBQUMifQ==