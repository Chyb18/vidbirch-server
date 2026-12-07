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
exports.VidbirchAccountService = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const typeorm_1 = require("@midwayjs/typeorm");
const typeorm_2 = require("typeorm");
const user_account_1 = require("../entity/user_account");
const credit_log_1 = require("../entity/credit_log");
/**
 * 用户账户：积分、会员、流水
 */
let VidbirchAccountService = class VidbirchAccountService extends core_2.BaseService {
    /** 获取账户，不存在则初始化 */
    async getOrCreate(userId) {
        let account = await this.accountEntity.findOneBy({ userId });
        if (!account) {
            const saved = await this.accountEntity.save({
                userId,
                credit: 0,
                totalCredit: 0,
                vipLevel: 0,
            });
            account = saved;
        }
        return account;
    }
    /** 账户信息（含会员是否有效） */
    async info(userId) {
        const account = await this.getOrCreate(userId);
        const vip = account.vipLevel > 0 &&
            (!account.vipExpireTime ||
                new Date(account.vipExpireTime).getTime() > Date.now());
        return {
            id: account.id,
            userId: account.userId,
            credit: account.credit,
            totalCredit: account.totalCredit,
            vipLevel: account.vipLevel,
            vipExpireTime: account.vipExpireTime,
            vip,
        };
    }
    /**
     * 批量查询会员状态（后台 App 用户列表用）。
     * 用同一套 vip 判定规则：等级 > 0 且（无到期时间或未过期）。
     */
    async batchVip(userIds) {
        const ids = [...new Set(userIds.filter((id) => Number(id) > 0))];
        const map = {};
        if (!ids.length)
            return map;
        const rows = await this.accountEntity.find({ where: { userId: (0, typeorm_2.In)(ids) } });
        const now = Date.now();
        for (const a of rows) {
            map[a.userId] = {
                // 积分账户主键：后台「调整积分」按 id 定向更新，避免按 userId 全表更新
                id: a.id,
                vip: a.vipLevel > 0 &&
                    (!a.vipExpireTime ||
                        new Date(a.vipExpireTime).getTime() > now),
                vipLevel: a.vipLevel,
                credit: a.credit,
                vipExpireTime: a.vipExpireTime,
            };
        }
        return map;
    }
    /** 增加积分并记流水 */
    async grant(userId, credit, bizType, bizId, remark) {
        const account = await this.getOrCreate(userId);
        const balance = account.credit + credit;
        await this.accountEntity.update(account.id, {
            credit: balance,
            totalCredit: account.totalCredit + Math.max(credit, 0),
        });
        await this.creditLogEntity.save({
            userId,
            direction: 1,
            credit,
            balance,
            bizType,
            bizId,
            remark,
        });
        return balance;
    }
    /** 原子扣减积分，积分不足直接抛错 */
    async consume(userId, credit, bizType, bizId, remark) {
        await this.getOrCreate(userId);
        const res = await this.accountEntity.query('UPDATE vidbirch_user_account SET credit = credit - ? WHERE userId = ? AND credit >= ?', [credit, userId, credit]);
        if (!res || !res.affectedRows) {
            throw new core_2.CoolCommException('积分不足');
        }
        const account = await this.getOrCreate(userId);
        await this.creditLogEntity.save({
            userId,
            direction: 2,
            credit,
            balance: account.credit,
            bizType,
            bizId,
            remark,
        });
        return account.credit;
    }
    /** 开通/续期会员 */
    async activateVip(userId, days) {
        const account = await this.getOrCreate(userId);
        const now = Date.now();
        const expireBase = account.vipExpireTime &&
            new Date(account.vipExpireTime).getTime() > now
            ? new Date(account.vipExpireTime).getTime()
            : now;
        const vipExpireTime = new Date(expireBase + days * 86400 * 1000);
        await this.accountEntity.update(account.id, {
            vipLevel: 1,
            vipExpireTime,
        });
        return vipExpireTime;
    }
    /** 积分流水 */
    async logs(userId, page, size) {
        return this.creditLogEntity.find({
            where: { userId },
            order: { id: 'DESC' },
            skip: (page - 1) * size,
            take: size,
        });
    }
};
exports.VidbirchAccountService = VidbirchAccountService;
__decorate([
    (0, typeorm_1.InjectEntityModel)(user_account_1.VidbirchUserAccountEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchAccountService.prototype, "accountEntity", void 0);
__decorate([
    (0, typeorm_1.InjectEntityModel)(credit_log_1.VidbirchCreditLogEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchAccountService.prototype, "creditLogEntity", void 0);
exports.VidbirchAccountService = VidbirchAccountService = __decorate([
    (0, core_1.Provide)()
], VidbirchAccountService);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWNjb3VudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3ZpZGJpcmNoL3NlcnZpY2UvYWNjb3VudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7QUFBQSx5Q0FBeUM7QUFDekMsNENBQW1FO0FBQ25FLCtDQUFzRDtBQUN0RCxxQ0FBeUM7QUFDekMseURBQW1FO0FBQ25FLHFEQUErRDtBQUUvRDs7R0FFRztBQUVJLElBQU0sc0JBQXNCLEdBQTVCLE1BQU0sc0JBQXVCLFNBQVEsa0JBQVc7SUFPckQsbUJBQW1CO0lBQ25CLEtBQUssQ0FBQyxXQUFXLENBQUMsTUFBYztRQUM5QixJQUFJLE9BQU8sR0FBRyxNQUFNLElBQUksQ0FBQyxhQUFhLENBQUMsU0FBUyxDQUFDLEVBQUUsTUFBTSxFQUFFLENBQUMsQ0FBQztRQUM3RCxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7WUFDYixNQUFNLEtBQUssR0FBRyxNQUFNLElBQUksQ0FBQyxhQUFhLENBQUMsSUFBSSxDQUFDO2dCQUMxQyxNQUFNO2dCQUNOLE1BQU0sRUFBRSxDQUFDO2dCQUNULFdBQVcsRUFBRSxDQUFDO2dCQUNkLFFBQVEsRUFBRSxDQUFDO2FBQ0wsQ0FBQyxDQUFDO1lBQ1YsT0FBTyxHQUFHLEtBQWtDLENBQUM7UUFDL0MsQ0FBQztRQUNELE9BQU8sT0FBTyxDQUFDO0lBQ2pCLENBQUM7SUFFRCxvQkFBb0I7SUFDcEIsS0FBSyxDQUFDLElBQUksQ0FBQyxNQUFjO1FBQ3ZCLE1BQU0sT0FBTyxHQUFHLE1BQU0sSUFBSSxDQUFDLFdBQVcsQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUMvQyxNQUFNLEdBQUcsR0FDUCxPQUFPLENBQUMsUUFBUSxHQUFHLENBQUM7WUFDcEIsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxhQUFhO2dCQUNyQixJQUFJLElBQUksQ0FBQyxPQUFPLENBQUMsYUFBYSxDQUFDLENBQUMsT0FBTyxFQUFFLEdBQUcsSUFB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