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
exports.VidbirchConfigService = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const typeorm_1 = require("@midwayjs/typeorm");
const typeorm_2 = require("typeorm");
const config_1 = require("../entity/config");
/**
 * 业务配置：启动引导、条款、隐私、积分说明、关于、FAQ 等
 */
let VidbirchConfigService = class VidbirchConfigService extends core_2.BaseService {
    async get(key, defaultValue = '') {
        const row = await this.configEntity.findOneBy({ cKey: key });
        return row ? row.cValue : defaultValue;
    }
    async map(prefix) {
        const rows = await this.configEntity.find();
        const result = {};
        rows.forEach(row => {
            if (!prefix || row.cKey.startsWith(prefix)) {
                result[row.cKey] = row.cValue;
            }
        });
        return result;
    }
    /** 按 key 写入/更新配置（供后台「内容与套餐配置」结构化编辑使用） */
    async set(key, value, remark) {
        const row = await this.configEntity.findOneBy({ cKey: key });
        if (row) {
            await this.configEntity.update(row.id, {
                cValue: value,
                ...(remark !== undefined ? { remark } : {}),
            });
            return row.id;
        }
        const saved = await this.configEntity.save({
            cKey: key,
            cValue: value,
            remark: remark || '',
        });
        return saved.id;
    }
    /**
     * 读 JSON 配置。解析失败 / 空值返回 null，调用方负责回退默认值：
     * 后台误填一段非法文本也不会让首页白屏或支付不可用。
     */
    async json(key) {
        const raw = await this.get(key, '');
        if (!raw || !raw.trim())
            return null;
        try {
            return JSON.parse(raw);
        }
        catch (_a) {
            return null;
        }
    }
};
exports.VidbirchConfigService = VidbirchConfigService;
__decorate([
    (0, typeorm_1.InjectEntityModel)(config_1.VidbirchConfigEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchConfigService.prototype, "configEntity", void 0);
exports.VidbirchConfigService = VidbirchConfigService = __decorate([
    (0, core_1.Provide)()
], VidbirchConfigService);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvdmlkYmlyY2gvc2VydmljZS9jb25maWcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBQUEseUNBQXlDO0FBQ3pDLDRDQUFnRDtBQUNoRCwrQ0FBc0Q7QUFDdEQscUNBQXFDO0FBQ3JDLDZDQUF3RDtBQUV4RDs7R0FFRztBQUVJLElBQU0scUJBQXFCLEdBQTNCLE1BQU0scUJBQXNCLFNBQVEsa0JBQVc7SUFJcEQsS0FBSyxDQUFDLEdBQUcsQ0FBQyxHQUFXLEVBQUUsWUFBWSxHQUFHLEVBQUU7UUFDdEMsTUFBTSxHQUFHLEdBQUcsTUFBTSxJQUFJLENBQUMsWUFBWSxDQUFDLFNBQVMsQ0FBQyxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUUsQ0FBQyxDQUFDO1FBQzdELE9BQU8sR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxZQUFZLENBQUM7SUFDekMsQ0FBQztJQUVELEtBQUssQ0FBQyxHQUFHLENBQUMsTUFBZTtRQUN2QixNQUFNLElBQUksR0FBRyxNQUFNLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDNUMsTUFBTSxNQUFNLEdBQTJCLEVBQUUsQ0FBQztRQUMxQyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxFQUFFO1lBQ2pCLElBQUksQ0FBQyxNQUFNLElBQUksR0FBRyxDQUFDLElBQUksQ0FBQyxVQUFVLENBQUMsTUFBTSxDQUFDLEVBQUUsQ0FBQztnQkFDM0MsTUFBTSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsR0FBRyxHQUFHLENBQUMsTUFBTSxDQUFDO1lBQ2hDLENBQUM7UUFDSCxDQUFDLENBQUMsQ0FBQztRQUNILE9BQU8sTUFBTSxDQUFDO0lBQ2hCLENBQUM7SUFFRCx5Q0FBeUM7SUFDekMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxHQUFXLEVBQUUsS0FBYSxFQUFFLE1BQWU7UUFDbkQsTUFBTSxHQUFHLEdBQUcsTUFBTSxJQUFJLENBQUMsWUFBWSxDQUFDLFNBQVMsQ0FBQyxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUUsQ0FBQyxDQUFDO1FBQzdELElBQUksR0FBRyxFQUFFLENBQUM7WUFDUixNQUFNLElBQUksQ0FBQyxZQUFZLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxFQUFFLEVBQUU7Z0JBQ3JDLE1BQU0sRUFBRSxLQUFLO2dCQUNiLEdBQUcsQ0FBQyxNQUFNLEtBQUssU0FBUyxDQUFDLENBQUMsQ0FBQyxFQUFFLE1BQU0sRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUM7YUFDckMsQ0FBQyxDQUFDO1lBQ1YsT0FBTyxHQUFHLENBQUMsRUFBRSxDQUFDO1FBQ2hCLENBQUM7UUFDRCxNQUFNLEtBQUssR0FBRyxNQUFNLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDO1lBQ3pDLElBQUksRUFBRSxHQUFHO1lBQ1QsTUFBTSxFQUFFLEtBQUs7WUFDYixNQUFNLEVBQUUsTUFBTSxJQUFJLEVBQUU7U0FDZCxDQUFDLENBQUM7UUFDVixPQUFPLEtBQUssQ0FBQyxFQUFFLENBQUM7SUFDbEIsQ0FBQztJQUVEOzs7T0FHRztJQUNILEtBQUssQ0FBQyxJQUFJLENBQVUsR0FBVztRQUM3QixNQUFNLEdBQUcsR0FBRyxNQUFNLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQ3BDLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxFQUFFO1lBQUUsT0FBTyxJQUFJLENBQUM7UUFDckMsSUFBSSxDQUFDO1lBQ0gsT0FBTyxJQUFJLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBTSxDQUFDO1FBQzlCLENBQUM7UUFBQyxXQUFNLENBQUM7WUFDUCxPQUFPLElBQUksQ0FBQztRQUNkLENBQUM7SUFDSCxDQUFDO0NBQ0YsQ0FBQTtBQW5EWSxzREFBcUI7QUFFaEM7SUFEQyxJQUFBLDJCQUFpQixFQUFDLDZCQUFvQixDQUFDOzhCQUMxQixvQkFBVTsyREFBdUI7Z0NBRnBDLHFCQUFxQjtJQURqQyxJQUFBLGNBQU8sR0FBRTtHQUNHLHFCQUFxQixDQW1EakMifQ==