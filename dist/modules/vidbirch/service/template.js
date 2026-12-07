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
exports.VidbirchTemplateService = void 0;
const core_1 = require("@midwayjs/core");
const core_2 = require("@cool-midway/core");
const typeorm_1 = require("@midwayjs/typeorm");
const typeorm_2 = require("typeorm");
const template_1 = require("../entity/template");
const template_category_1 = require("../entity/template_category");
const favorite_1 = require("../entity/favorite");
const creation_1 = require("../entity/creation");
/**
 * 模板：热门、最近使用、收藏、分页、分类、模板定价
 *
 * 对外（App）返回的模板统一经过 sanitize：剔除 prompt 字段。
 * 后台配置的提示词工程只允许服务端在创作时读取，不出现在任何接口返回里。
 */
let VidbirchTemplateService = class VidbirchTemplateService extends core_2.BaseService {
    /** 从 getRawMany 结果里读取 templateId（兼容不同驱动生成的列名） */
    rawTemplateId(row) {
        var _a, _b, _c;
        return Number((_c = (_b = (_a = row === null || row === void 0 ? void 0 : row.templateId) !== null && _a !== void 0 ? _a : row === null || row === void 0 ? void 0 : row.a_templateId) !== null && _b !== void 0 ? _b : row === null || row === void 0 ? void 0 : row.f_templateId) !== null && _c !== void 0 ? _c : 0);
    }
    /** App 端模板脱敏：提示词不返回给用户端，创作时由服务端读取模板 */
    sanitize(t) {
        if (!t)
            return t;
        if (Array.isArray(t))
            return t.map((x) => this.sanitize(x));
        const { prompt, ...rest } = t;
        return rest;
    }
    /**
     * 模板 ID 归一：历史前端演示模板用 101~110 编号，而数据库真实模板是 1~10。
     * 收藏、创作、查询统一走这里，避免「收藏写进去了但列表查不出来」的脏数据。
     */
    async resolveTemplateId(rawId) {
        const id = Number(rawId) || 0;
        if (id <= 0)
            return 0;
        const hit = await this.templateEntity.findOneBy({ id });
        if (hit)
            return id;
        if (id >= 101 && id <= 199) {
            const mapped = await this.templateEntity.findOneBy({ id: id - 100 });
            if (mapped)
                return id - 100;
        }
        return id;
    }
    /** App 端模板分类（首页分区 Tab） */
    async categories(type) {
        const where = { status: 1 };
        if (type !== undefined)
            where.type = type;
        return this.categoryEntity.find({
            where,
            order: { sort: 'ASC', id: 'ASC' },
        });
    }
    /**
     * 模板单独定价：读模板 params.costCredit（如参考图的 90 积分）。
     * 未配置返回 0，创作扣费会回退到模型积分。
     */
    async costCredit(templateId) {
        const id = await this.resolveTemplateId(templateId);
        if (!id)
            return 0;
        const t = await this.templateEntity.findOneBy({ id });
        let p = t === null || t === void 0 ? void 0 : t.params;
        if (typeof p === 'string') {
            try {
                p = JSON.parse(p);
            }
            catch (e) {
                return 0;
            }
        }
        const n = Number((p === null || p === void 0 ? void 0 : p.costCredit) || 0);
        return n > 0 ? n : 0;
    }
    /** 按 id 批量取模板，并保持传入顺序（最近使用 / 最近收藏） */
    async listByIds(ids, type) {
        const uniq = Array.from(new Set(ids)).filter((n) => n > 0);
        if (!uniq.length)
            return [];
        const qb = this.templateEntity
            .createQueryBuilder('t')
            .where('t.id IN (:...ids)', { ids: uniq })
            .andWhere('t.status = 1');
        if (type !== undefined)
            qb.andWhere('t.type = :type', { type });
        const list = await qb.getMany();
        const map = new Map(list.map((t) => [Number(t.id), t]));
        // 顺序按 ids；已删除 / 已下架 / 类型不匹配的模板自动跳过
        return uniq
            .map((id) => map.get(id))
            .filter(Boolean)
            .map((t) => this.sanitize(t));
    }
    /** 分页查询（App 端） */
    async pageList(query) {
        const page = Number(query.page || 1);
        const size = Number(query.size || 20);
        const qb = this.templateEntity.createQueryBuilder('a');
        qb.where('a.status = 1');
        if (query.type !== undefined && query.type !== '' && query.type !== null) {
            qb.andWhere('a.type = :type', { type: query.type });
        }
        if (query.categoryId) {
            qb.andWhere('a.categoryId = :categoryId', {
                categoryId: query.categoryId,
            });
        }
        qb.orderBy('a.sort', 'ASC').addOrderBy('a.id', 'DESC');
        qb.skip((page - 1) * size).take(size);
        const [list, total] = await qb.getManyAndCount();
        return { list: this.sanitize(list), pagination: { page, size, total } };
    }
    /** 热门模板 */
    async hot(type) {
        const where = { hot: 1, status: 1 };
        if (type !== undefined)
            where.type = type;
        const list = await this.templateEntity.find({
            where,
            order: { sort: 'ASC', id: 'DESC' },
            take: 50,
        });
        return this.sanitize(list);
    }
    /** 模板详情（App 端，脱敏） */
    async info(id) {
        const t = await this.templateEntity.findOneBy({ id: Number(id), status: 1 });
        return this.sanitize(t);
    }
    /**
     * 最近使用模板：按创作记录中的模板去重，按最后一次使用时间倒序。
     * MySQL 开启 ONLY_FULL_GROUP_BY 时，DISTINCT + ORDER BY 非选择列会直接报错，
     * 因此改用 GROUP BY templateId + MAX(id) 排序。
     */
    async recent(userId, type) {
        const rows = await this.creationEntity
            .createQueryBuilder('a')
            .select('a.templateId', 'templateId')
            .addSelect('MAX(a.id)', 'lastId')
            .where('a.userId = :userId AND a.templateId IS NOT NULL AND a.templateId > 0', { userId })
            .groupBy('a.templateId')
            .orderBy('lastId', 'DESC')
            .limit(20)
            .getRawMany();
        const ids = rows.map((r) => this.rawTemplateId(r));
        return this.listByIds(ids, type);
    }
    /** 收藏的模板：按最近收藏时间倒序 */
    async favorites(userId, type) {
        const rows = await this.favoriteEntity.find({
            where: { userId },
            order: { id: 'DESC' },
            take: 50,
        });
        const ids = rows.map((r) => Number(r.templateId));
        return this.listByIds(ids, type);
    }
    /** 收藏/取消收藏 */
    async toggleFavorite(userId, rawTemplateId) {
        const templateId = await this.resolveTemplateId(rawTemplateId);
        const tpl = await this.templateEntity.findOneBy({
            id: templateId,
            status: 1,
        });
        if (!tpl) {
            throw new core_2.CoolCommException('模板不存在或已下架');
        }
        // 清理历史演示编号写入的脏收藏，保证一个用户一个模板只有一条记录
        if (Number(rawTemplateId) !== templateId) {
            await this.favoriteEntity.delete({
                userId,
                templateId: Number(rawTemplateId),
            });
        }
        const exist = await this.favoriteEntity.findOneBy({ userId, templateId });
        if (exist) {
            await this.favoriteEntity.delete(exist.id);
            await this.templateEntity
                .createQueryBuilder()
                .update(template_1.VidbirchTemplateEntity)
                .set({ collectCount: () => 'collectCount - 1' })
                .where('id = :id AND collectCount > 0', { id: templateId })
                .execute();
            return false;
        }
        await this.favoriteEntity.save({ userId, templateId });
        await this.templateEntity
            .createQueryBuilder()
            .update(template_1.VidbirchTemplateEntity)
            .set({ collectCount: () => 'collectCount + 1' })
            .where('id = :id', { id: templateId })
            .execute();
        return true;
    }
    /** 使用次数 +1 */
    async incrementUse(templateId) {
        const id = await this.resolveTemplateId(templateId);
        if (!id)
            return;
        await this.templateEntity
            .createQueryBuilder()
            .update(template_1.VidbirchTemplateEntity)
            .set({ useCount: () => 'useCount + 1' })
            .where('id = :id', { id })
            .execute();
    }
};
exports.VidbirchTemplateService = VidbirchTemplateService;
__decorate([
    (0, typeorm_1.InjectEntityModel)(template_1.VidbirchTemplateEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchTemplateService.prototype, "templateEntity", void 0);
__decorate([
    (0, typeorm_1.InjectEntityModel)(template_category_1.VidbirchTemplateCategoryEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchTemplateService.prototype, "categoryEntity", void 0);
__decorate([
    (0, typeorm_1.InjectEntityModel)(favorite_1.VidbirchFavoriteEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchTemplateService.prototype, "favoriteEntity", void 0);
__decorate([
    (0, typeorm_1.InjectEntityModel)(creation_1.VidbirchCreationEntity),
    __metadata("design:type", typeorm_2.Repository)
], VidbirchTemplateService.prototype, "creationEntity", void 0);
exports.VidbirchTemplateService = VidbirchTemplateService = __decorate([
    (0, core_1.Provide)()
], VidbirchTemplateService);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGVtcGxhdGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy92aWRiaXJjaC9zZXJ2aWNlL3RlbXBsYXRlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7OztBQUFBLHlDQUFpRDtBQUNqRCw0Q0FBbUU7QUFDbkUsK0NBQXNEO0FBQ3RELHFDQUFxQztBQUNyQyxpREFBNEQ7QUFDNUQsbUVBQTZFO0FBQzdFLGlEQUE0RDtBQUM1RCxpREFBNEQ7QUFFNUQ7Ozs7O0dBS0c7QUFFSSxJQUFNLHVCQUF1QixHQUE3QixNQUFNLHVCQUF3QixTQUFRLGtCQUFXO0lBYXRELGlEQUFpRDtJQUN6QyxhQUFhLENBQUMsR0FBUTs7UUFDNUIsT0FBTyxNQUFNLENBQ1gsTUFBQSxNQUFBLE1BQUEsR0FBRyxhQUFILEdBQUcsdUJBQUgsR0FBRyxDQUFFLFVBQVUsbUNBQUksR0FBRyxhQUFILEdBQUcsdUJBQUgsR0FBRyxDQUFFLFlBQVksbUNBQUksR0FBRyxhQUFILEdBQUcsdUJBQUgsR0FBRyxDQUFFLFlBQVksbUNBQUksQ0FBQyxDQUMvRCxDQUFDO0lBQ0osQ0FBQztJQUVELHVDQUF1QztJQUN2QyxRQUFRLENBQUMsQ0FBTTtRQUNiLElBQUksQ0FBQyxDQUFDO1lBQUUsT0FBTyxDQUFDLENBQUM7UUFDakIsSUFBSSxLQUFLLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQztZQUFFLE9BQU8sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQzVELE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxJQUFJLEVBQUUsR0FBRyxDQUFDLENBQUM7UUFDOUIsT0FBTyxJQUFJLENBQUM7SUFDZCxDQUFDO0lBRUQ7OztPQUdHO0lBQ0gsS0FBSyxDQUFDLGlCQUFpQixDQUFDLEtBQVU7UUFDaEMsTUFBTSxFQUFFLEdBQUcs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