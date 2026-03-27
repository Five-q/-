// 角色数据定义
const cardData = [
    {
        id: 584001,
        name: "辛克",
        level: 100,
        attack: 500,
        defense: 120,
        health: 800,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.1, // 原点技伤害倍率
        normalDamage: 1.0, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 标记为未进化
        evolutionId: 584002 // 进化后的角色ID
    },
    {
        id: 584002,
        name: "辛巴克",
        level: 100,
        attack: 500,
        defense: 120,
        health: 800,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.1, // 原点技伤害倍率
        normalDamage: 1.0, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: false, // 没有进化形态
        evolved: true // 已进化
    },
    {
        id: 584003,
        name: "小印",
        level: 100,
        attack: 450,
        defense: 140,
        health: 950,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.1, // 原点技伤害倍率
        normalDamage: 1.0, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584004 // 进化后的角色ID
    },
    {
        id: 584004,
        name: "印第安",
        level: 100,
        attack: 450,
        defense: 140,
        health: 950,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.1, // 原点技伤害倍率
        normalDamage: 1.0, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: true // 已进化
    },
    {
        id: 584005,
        name: "多丽",
        level: 100,
        attack: 550,
        defense: 100,
        health: 750,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.1, // 原点技伤害倍率
        normalDamage: 1.0, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584006 // 进化后的角色ID
    },
    {
        id: 584006,
        name: "多络丝",
        level: 100,
        attack: 550,
        defense: 100,
        health: 750,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.1, // 原点技伤害倍率
        normalDamage: 1.0, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: true // 已进化
    },
    {
        id: 584007,
        name: "小克",
        level: 100,
        attack: 580,
        defense: 130,
        health: 900,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.0, // 原点技伤害倍率
        normalDamage: 0.9, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584008, // 进化后的角色ID
        burnChance: 0.2, // 灼烧概率
        burnDamageRate: 0.15, // 灼烧伤害倍率
        burnDuration: 1 // 灼烧持续时间
    },
    {
        id: 584008,
        name: "克罗伊",
        level: 100,
        attack: 580,
        defense: 130,
        health: 900,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.0, // 原点技伤害倍率
        normalDamage: 0.9, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: true, // 已进化
        burnChance: 0.5, // 灼烧概率
        burnDamageRate: 0.15, // 灼烧伤害倍率
        burnDuration: 1 // 灼烧持续时间
    },
    {
        id: 584009,
        name: "阿拉熊",
        level: 100,
        attack: 350,
        defense: 150,
        health: 1000,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.8, // 原点技伤害倍率
        normalDamage: 0.7, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584010, // 进化后的角色ID
        freezeChance: 0.2, // 冰冻概率
        freezeDuration: 1 // 冰冻持续时间
    },
    {
        id: 584010,
        name: "索拉熊",
        level: 100,
        attack: 350,
        defense: 150,
        health: 1000,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.8, // 原点技伤害倍率
        normalDamage: 0.7, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: true, // 已进化
        freezeChance: 0.5, // 冰冻概率
        freezeDuration: 1 // 冰冻持续时间
    },
    {
        id: 584011,
        name: "洛尔",
        level: 100,
        attack: 580,
        defense: 125,
        health: 900,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.9, // 原点技伤害倍率
        normalDamage: 0.8, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584012 // 进化后的角色ID
    },
    {
        id: 584012,
        name: "洛特",
        level: 100,
        attack: 580,
        defense: 125,
        health: 900,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.9, // 原点技伤害倍率
        normalDamage: 0.8, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: true // 已进化
    },
    {
        id: 584013,
        name: "蓝甲",
        level: 100,
        attack: 380,
        defense: 145,
        health: 1000,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.75, // 原点技伤害倍率
        normalDamage: 0.65, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584014 // 进化后的角色ID
    },
    {
        id: 584014,
        name: "蓝甲兽",
        level: 100,
        attack: 380,
        defense: 145,
        health: 1000,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.75, // 原点技伤害倍率
        normalDamage: 0.65, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: true // 已进化
    },
    {
        id: 584015,
        name: "天元",
        level: 100,
        attack: 590,
        defense: 100,
        health: 880,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.85, // 原点技伤害倍率
        normalDamage: 0.9, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584016 // 进化后的角色ID
    },
    {
        id: 584016,
        name: "天启",
        level: 100,
        attack: 590,
        defense: 100,
        health: 880,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.85, // 原点技伤害倍率
        normalDamage: 0.9, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: true // 已进化
    },
    {
        id: 584017,
        name: "冰砖",
        level: 100,
        attack: 400,
        defense: 70,
        health: 550,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.55, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584018, // 进化后的角色ID
        freezeChance: 0.1, // 冰冻概率
        freezeDuration: 1 // 冰冻持续时间
    },
    {
        id: 584018,
        name: "冰鲨",
        level: 100,
        attack: 400,
        defense: 70,
        health: 550,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.55, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: false, // 没有进化形态（最终形态）
        evolved: true, // 已进化
        freezeChance: 0.2, // 冰冻概率
        freezeDuration: 1 // 冰冻持续时间
    },
    {
        id: 584019,
        name: "小飞蛾",
        level: 100,
        attack: 420,
        defense: 65,
        health: 500,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.55, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584020, // 进化后的角色ID
        // 注释：火系角色必定暴击的效果暂时不生效，系别系统后续版本添加
    },
    {
        id: 584020,
        name: "小飞侠",
        level: 100,
        attack: 420,
        defense: 65,
        health: 500,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.65, // 原点技伤害倍率
        normalDamage: 0.55, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: false, // 没有进化形态（最终形态）
        evolved: true, // 已进化
        // 注释：火系角色必定暴击的效果暂时不生效，系别系统后续版本添加
    },
    {
        id: 584021,
        name: "蘑菇蟹",
        level: 100,
        attack: 360,
        defense: 85,
        health: 600,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.55, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584022, // 进化后的角色ID
        // 普攻：对敌方单体造成50%的伤害，降低目标防御力20，持续1回合
        // 原点技：对敌方单体造成55%的伤害
    },
    {
        id: 584022,
        name: "巨菇蟹",
        level: 100,
        attack: 360,
        defense: 85,
        health: 600,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.55, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: false, // 没有进化形态（最终形态）
        evolved: true, // 已进化
        // 普攻：对敌方单体造成50%的伤害，降低目标防御力25，持续1回合
        // 原点技：对敌方单体造成55%的伤害
    },
    {
        id: 584023,
        name: "水印",
        level: 100,
        attack: 550,
        defense: 100,
        health: 820,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.85, // 原点技伤害倍率
        normalDamage: 0.7, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584024, // 进化后的角色ID
        // 普攻：对敌方单体造成70%的伤害，5%概率秒杀目标（秒杀：造成敌方当前生命值上限的伤害，该伤害不受任何影响）
        // 原点技：对敌方单体造成85%的伤害，自身行动时提升自身30点最终伤害（上限3层）
    },
    {
        id: 584025,
        name: "蟹小甲",
        level: 100,
        attack: 380,
        defense: 90,
        health: 520,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.7, // 原点技伤害倍率
        normalDamage: 0.6, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584026, // 进化后的角色ID
        // 普攻：对敌方单体造成60%的伤害
        // 原点技:对敌方单体造成70%的伤害，降低目标防御力20（持续1回合）
    },
    {
        id: 584024,
        name: "水为之",
        level: 100,
        attack: 550,
        defense: 100,
        health: 820,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.85, // 原点技伤害倍率
        normalDamage: 0.7, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: true, // 已进化
        // 普攻：对敌方单体造成70%的伤害，10%概率秒杀目标（秒杀：造成敌方当前生命值上限的伤害，该伤害不受任何影响）
        // 原点技：对敌方单体造成85%的伤害，自身行动时提升自身50点最终伤害（上限3层）
    },
    {
        id: 584026,
        name: "蟹横横",
        level: 100,
        attack: 380,
        defense: 90,
        health: 520,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.7, // 原点技伤害倍率
        normalDamage: 0.6, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: false, // 没有进化形态
        evolved: true, // 已进化
        // 普攻：对敌方单体造成60%的伤害
        // 原点技:对敌方单体造成70%的伤害，降低目标防御力30（持续1回合）
    },
    {
        id: 584027,
        name: "叮当龟",
        level: 100,
        attack: 350,
        defense: 80,
        health: 580,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.6, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584028, // 进化后的角色ID
        // 普攻：对敌方单体造成50%的伤害，自身行动时提升15%格挡率（持续1回合）
        // 原点技：对敌方单体造成60%的伤害，降低自身下一次受到的伤害20点
    },
    {
        id: 584028,
        name: "八达龟",
        level: 100,
        attack: 350,
        defense: 80,
        health: 580,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.6, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: false, // 没有进化形态
        evolved: true, // 已进化
        // 普攻：对敌方单体造成50%的伤害，自身行动时提升25%格挡率（持续1回合）
        // 原点技：对敌方单体造成60%的伤害，降低自身下一次受到的伤害30点
    },
    {
        id: 584029,
        name: "小辣椒",
        level: 100,
        attack: 360,
        defense: 65,
        health: 500,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.6, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584030, // 进化后的角色ID
        // 普攻：对敌方单体造成50%伤害
        // 原点技：对敌方单体造成60%的伤害，行动时提升自身暴击率5%（持续1回合）
    },
    {
        id: 584030,
        name: "火爆椒",
        level: 100,
        attack: 360,
        defense: 65,
        health: 500,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.6, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: false, // 没有进化形态
        evolved: true, // 已进化
        // 普攻：对敌方单体造成50%伤害
        // 原点技：对敌方单体造成60%的伤害，行动时提升自身暴击率10%（持续1回合）
    },
    {
        id: 584031,
        name: "莱斯",
        level: 100,
        attack: 340,
        defense: 75,
        health: 540,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.65, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584032, // 进化后的角色ID
        // 普攻：对敌方单体造成50%伤害
        // 原点技：对敌方单体造成65%的伤害
    },
    {
        id: 584032,
        name: "莱萌",
        level: 100,
        attack: 340,
        defense: 75,
        health: 540,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.65, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: false, // 没有进化形态
        evolved: true, // 已进化
        // 普攻：对敌方单体造成50%伤害
        // 原点技：对敌方单体造成65%的伤害
    },
    {
        id: 584033,
        name: "怯怯",
        level: 100,
        attack: 400,
        defense: 80,
        health: 590,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.6, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: true, // 标记为原始精灵
        hasEvolution: true, // 标记为有进化形态
        evolved: false, // 未进化
        evolutionId: 584034, // 进化后的角色ID
        // 普攻：对敌方单体造成50%伤害，行动时提升自身攻击力20（持续1回合）
        // 原点技：对敌方单体造成60%的伤害
    },
    {
        id: 584034,
        name: "果果",
        level: 100,
        attack: 400,
        defense: 80,
        health: 590,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.6, // 原点技伤害倍率
        normalDamage: 0.5, // 普攻伤害倍率
        dodgeRate: 0.05, // 闪避率
        hitRate: 0.05, // 命中率
        blockRate: 0.05, // 格挡率
        breakRate: 0.05, // 破挡率
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5, // 暴伤率
        isOriginal: false, // 不是原始精灵
        hasEvolution: false, // 没有进化形态
        evolved: true, // 已进化
        // 普攻：对敌方单体造成50%伤害，行动时提升自身攻击力25（持续1回合）
        // 原点技：对敌方单体造成60%的伤害
    },
    {
        id: 584035,
        name: "幽火",
        level: 100,
        attack: 590,
        defense: 100,
        health: 900,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.7,
        normalDamage: 0.55,
        dodgeRate: 0.05,
        hitRate: 1.0, // 必中
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05,
        criticalDamage: 0.5,
        isOriginal: true,
        hasEvolution: true,
        evolved: false,
        evolutionId: 584036,
        // 普攻：对敌方单体造成55%伤害，本次伤害必中
        // 原点技：对敌方单体造成70%的伤害，扣除目标2点原点值
        // 天赋：无
    },
    {
        id: 584036,
        name: "幽冥",
        level: 100,
        attack: 590,
        defense: 100,
        health: 900,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 0.7,
        normalDamage: 0.55,
        dodgeRate: 0.05,
        hitRate: 1.0, // 必中
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05,
        criticalDamage: 0.5,
        isOriginal: false,
        hasEvolution: true,
        evolved: true,
        // 普攻：对敌方单体造成55%伤害，本次伤害必中
        // 原点技：对敌方单体造成70%的伤害，扣除目标2点原点值
        // 天赋：无
    },
    { id: 584037, name: "妙妙" },
    { id: 584038, name: "木藤妙妙" },
    { id: 584039, name: "蒙蒙" },
    { id: 584040, name: "西蒙" },
    { id: 584041, name: "阿拉斯" },
    { id: 584042, name: "阿琉克斯" },
    { id: 584043, name: "岩皮" },
    { id: 584044, name: "岩砂" },
    { id: 584045, name: "晶球" },
    { id: 584046, name: "晶簇" },
    { id: 584047, name: "小叶" },
    { id: 584048, name: "叶青" },
    { id: 584049, name: "赛西" },
    { id: 584050, name: "赛特" },
    { id: 584051, name: "焰火" },
    { id: 584052, name: "焰露法师" },
    { id: 584053, name: "黑山" },
    { id: 584054, name: "黑角" },
    { id: 584055, name: "亚迪" },
    { id: 584056, name: "亚迪斯" },
    { id: 584057, name: "闪金" },
    { id: 584058, name: "尤金" },
    { id: 584059, name: "卡卡" },
    { id: 584060, name: "摩卡" },
    { id: 584061, name: "路路" },
    { id: 584062, name: "米路路" },
    { id: 584063, name: "莉莉" },
    { id: 584064, name: "多莉莉" },
    { id: 584065, name: "齐力" },
    { id: 584066, name: "齐格" },
    { id: 584067, name: "娜美莎" },
    { id: 584068, name: "娜丽莎" },
    { id: 584069, name: "灵犀" },
    { id: 584070, name: "灵若" },
    { id: 584071, name: "冻冻" },
    { id: 584072, name: "瑞冻" },
    { id: 584073, name: "乔乔 (小)" },
    { id: 584074, name: "乔乔 (大)" },
    { id: 584075, name: "洛洛 (小)" },
    { id: 584076, name: "洛洛 (大)" },
    { id: 584077, name: "小黑桃" },
    { id: 584078, name: "黑桃" },
    { id: 584079, name: "小红桃" },
    { id: 584080, name: "红桃" },
    { id: 584081, name: "小幽幽" },
    { id: 584082, name: "幽幽" },
    { id: 584083, name: "龙甲兵" },
    { id: 584084, name: "龙甲骑士" },
    { id: 584085, name: "小石头" },
    { id: 584086, name: "金刚砂" },
    { id: 584087, name: "鼠小宝" },
    { id: 584088, name: "鼠来宝" },
    { id: 584089, name: "古鲁" },
    { id: 584090, name: "古鲁兽" },
    { id: 584091, name: "灯灯" },
    { id: 584092, name: "小灯神" },
    { id: 584093, name: "绿夏种子" },
    { id: 584094, name: "绿夏" },
    { id: 584095, name: "暗角" },
    { id: 584096, name: "暗角王" },
    { id: 584097, name: "艾尔" },
    { id: 584098, name: "艾露" },
    { id: 584099, name: "熊小蛋" },
    { id: 584100, name: "蛮力战熊" },
    { id: 584101, name: "格罗" },
    { id: 584102, name: "格罗斯" },
    { id: 584103, name: "玛尔" },
    { id: 584104, name: "玛尔斯" },
    { id: 584105, name: "杰杰" },
    { id: 584106, name: "杰克" },
    { id: 584107, name: "阿盖" },
    { id: 584108, name: "盖茨兔" },
    { id: 584109, name: "水纹" },
    { id: 584110, name: "水翼" },
    { id: 584111, name: "瑞瑞" },
    { id: 584112, name: "杰瑞" },
    { id: 584113, name: "链刃" },
    { id: 584114, name: "链刃武士" },
    { id: 584115, name: "小艾希" },
    { id: 584116, name: "艾希" },
    { id: 584117, name: "雷鸣" },
    { id: 584118, name: "雷傲" },
    { id: 584119, name: "鹿阿鹿" },
    { id: 584120, name: "鹿道夫" },
    { id: 584121, name: "尼尼" },
    { id: 584122, name: "杰尼" },
    { id: 584123, name: "兜底" },
    { id: 584124, name: "捣蛋兜兜" },
    { id: 584125, name: "阿戈" },
    { id: 584126, name: "戈尔" },
    { id: 584127, name: "二旦" },
    { id: 584128, name: "旦旦" },
    { id: 584129, name: "小罗" },
    { id: 584130, name: "小罗刹" },
    { id: 584131, name: "阿摩" },
    { id: 584132, name: "摩根" },
    { id: 584133, name: "多普" },
    { id: 584134, name: "卡普" },
    { id: 584135, name: "阿呆" },
    { id: 584136, name: "呆呆" },
    { id: 584137, name: "麦克" },
    { id: 584138, name: "麦克尔" },
    { id: 584139, name: "叮当蝠" },
    { id: 584140, name: "大耳蝠" },
    { id: 584141, name: "阿莱" },
    { id: 584142, name: "莱尼" },
    { id: 584143, name: "星星" },
    { id: 584144, name: "蓝兜星星" },
    { id: 584145, name: "小伊" },
    { id: 584146, name: "伊莫" },
    { id: 584147, name: "吉利" },
    { id: 584148, name: "吉欧" },
    { id: 584149, name: "阿钢" },
    { id: 584150, name: "钢铁侠" },
    { id: 584151, name: "安安" },
    { id: 584152, name: "图安" },
    { id: 584153, name: "火灵" },
    { id: 584154, name: "炎火" },
    { id: 584155, name: "弗雷" },
    { id: 584156, name: "圣者弗雷" },
    { id: 584157, name: "厄里斯" },
    { id: 584158, name: "厄里斯" },
    { id: 584159, name: "小天" },
    { id: 584160, name: "天马" },
    { id: 584161, name: "安娜" },
    { id: 584162, name: "狄安娜" },
    { id: 584163, name: "无" },
    { id: 584164, name: "无" },
    { id: 584165, name: "小欧" },
    { id: 584166, name: "欧姆" },
    { id: 584167, name: "团团" },
    { id: 584168, name: "团园" },
    { id: 584169, name: "假面" },
    { id: 584170, name: "假面大盗" },
    { id: 584171, name: "阿伦" },
    { id: 584172, name: "索伦" },
    { id: 584173, name: "年兽" },
    { id: 584174, name: "年兽王" },
    { id: 584175, name: "小烟" },
    { id: 584176, name: "烟灵" },
    { id: 584177, name: "小碗" },
    { id: 584178, name: "碗碗" },
    { id: 584179, name: "狼小利" },
    { id: 584180, name: "金刚战狼" },
    { id: 584181, name: "小羊" },
    { id: 584182, name: "棉花羊" },
    { id: 584183, name: "艾利" },
    { id: 584184, name: "艾情" },
    { id: 584185, name: "水灵" },
    { id: 584186, name: "怒涛" },
    { id: 584187, name: "小红龙" },
    { id: 584188, name: "红龙" },
    { id: 584189, name: "龙小月" },
    { id: 584190, name: "龙月" },
    { id: 584191, name: "龙小岩" },
    { id: 584192, name: "龙岩" },
    { id: 584193, name: "小黄鸟" },
    { id: 584194, name: "小黄鸡" },
    { id: 584195, name: "小酷" },
    { id: 584196, name: "酷亚" },
    { id: 584197, name: "发条小兵" },
    { id: 584198, name: "发条枪兵" },
    { id: 584199, name: "积木小兵" },
    { id: 584200, name: "积木盾兵" },
    { id: 584201, name: "阿干" },
    { id: 584202, name: "干机" },
    { id: 584203, name: "小开心" },
    { id: 584204, name: "开心果" },
    { id: 584205, name: "阿泰" },
    { id: 584206, name: "泰坦" },
    { id: 584207, name: "迪菲鲁" },
    { id: 584208, name: "迪菲" },
    { id: 584209, name: "小菲" },
    { id: 584210, name: "赤焰" },
    { id: 584211, name: "小刀" },
    { id: 584212, name: "魔刀" },
    { id: 584213, name: "吕小布" },
    { id: 584214, name: "吕布" },
    { id: 584215, name: "斗牛" },
    { id: 584216, name: "斗斗克" },
    { id: 584217, name: "小绿灵" },
    { id: 584218, name: "绿灵巫师" },
    { id: 584219, name: "小吧" },
    { id: 584220, name: "吧咕" },
    { id: 584221, name: "草灵" },
    { id: 584222, name: "苍岚" },
    { id: 584223, name: "强袭" },
    { id: 584224, name: "强袭者" },
    { id: 584225, name: "电煞" },
    { id: 584226, name: "雷煞" },
    { id: 584227, name: "霍金" },
    { id: 584228, name: "斯蒂芬" },
    { id: 584229, name: "九尾" },
    { id: 584230, name: "九尾天狐" },
    { id: 584231, name: "阿哲" },
    { id: 584232, name: "哲少" },
    { id: 584233, name: "小蛊" },
    { id: 584234, name: "蛊仔" },
    { id: 584235, name: "小岩" },
    { id: 584236, name: "岩桩" },
    { id: 584237, name: "小撒" },
    { id: 584238, name: "撒旦" },
    { id: 584239, name: "小白" },
    { id: 584240, name: "白浅" },
    { id: 584241, name: "桃桃" },
    { id: 584242, name: "桃花侠" },
    { id: 584243, name: "阿胖" },
    { id: 584244, name: "没头脑" },
    { id: 584245, name: "小奥" },
    { id: 584246, name: "里奥" },
    { id: 584247, name: "关关 (小)" },
    { id: 584248, name: "关关 (大)" },
    { id: 584249, name: "小亚" },
    { id: 584250, name: "赛亚" },
    { id: 584251, name: "阿瘦" },
    { id: 584252, name: "不高兴" },
    { id: 584253, name: "地灵" },
    { id: 584254, name: "撼地" },
    { id: 584255, name: "小影" },
    { id: 584256, name: "月影" },
    { id: 584257, name: "小锋" },
    { id: 584258, name: "刀锋战士" },
    { id: 584259, name: "小蝉" },
    { id: 584260, name: "貂蝉" },
    { id: 584261, name: "小翰" },
    { id: 584262, name: "翰罗" },
    { id: 584263, name: "鹰仔" },
    { id: 584264, name: "鹰眼" },
    { id: 584265, name: "小渡" },
    { id: 584266, name: "摆渡" },
    { id: 584267, name: "小树精" },
    { id: 584268, name: "树精" },
    { id: 584269, name: "地精" },
    { id: 584270, name: "地震地精" },
    { id: 584271, name: "小辰" },
    { id: 584272, name: "辰" },
    { id: 584273, name: "小丁" },
    { id: 584274, name: "胖丁" },
    { id: 584275, name: "小千" },
    { id: 584276, name: "千万" },
    { id: 584277, name: "阿光" },
    { id: 584278, name: "光晕" },
    { id: 584279, name: "小梦" },
    { id: 584280, name: "造梦使" },
    { id: 584281, name: "卡茨" },
    { id: 584282, name: "卡修斯" },
    { id: 584283, name: "小凯萨" },
    { id: 584284, name: "凯萨" },
    { id: 584285, name: "冥虎" },
    { id: 584286, name: "幽冥虎" },
    { id: 584287, name: "小羽" },
    { id: 584288, name: "风羽" },
    { id: 584289, name: "暗黑亚迪" },
    { id: 584290, name: "黑暗期斯" },
    { id: 584291, name: "雷电" },
    { id: 584292, name: "雷厉" },
    { id: 584293, name: "小寂" },
    { id: 584294, name: "无寂" },
    { id: 584295, name: "噩梦" },
    { id: 584296, name: "噩梦兽" },
    { id: 584297, name: "晓生" },
    { id: 584298, name: "百晓生" },
    { id: 584299, name: "阿戈" },
    { id: 584300, name: "戈尔" },
    { id: 584301, name: "梦灵王" },
    { id: 584302, name: "熔岩巨犀" },
    { id: 584303, name: "小杰" },
    { id: 584304, name: "罗杰" },
    { id: 584305, name: "子龙" },
    { id: 584306, name: "赵云" },
    { id: 584307, name: "火星" },
    { id: 584308, name: "火星皇" },
    { id: 584309, name: "圣龙" },
    { id: 584310, name: "圣皇" },
    { id: 584311, name: "诸葛虎" },
    { id: 584312, name: "圣天启" },
    { id: 584313, name: "小水灵" },
    { id: 584314, name: "水灵兽" },
    { id: 584315, name: "水星" },
    { id: 584316, name: "水皇" },
    { id: 584317, name: "云长" },
    { id: 584318, name: "关羽" },
    { id: 584319, name: "小风" },
    { id: 584320, name: "风行" },
    { id: 584321, name: "邪无寂" },
    { id: 584322, name: "翼飞" },
    { id: 584323, name: "张飞" },
    { id: 584324, name: "巨像" },
    { id: 584325, name: "绿巨像" },
    { id: 584326, name: "七凯" },
    { id: 584327, name: "七彩凯" },
    { id: 584328, name: "弑小天" },
    { id: 584329, name: "魔皇弑天" },
    { id: 584330, name: "草皇" },
    { id: 584331, name: "圣草皇" },
    { id: 584332, name: "小林" },
    { id: 584333, name: "梅林" },
    { id: 584334, name: "公瑾" },
    { id: 584335, name: "周瑜" },
    { id: 584336, name: "巨岩" },
    { id: 584337, name: "熔岩巨岩" },
    { id: 584338, name: "全能兵兵" },
    { id: 584339, name: "全能战士" },
    { id: 584340, name: "加西" },
    { id: 584341, name: "加西亚" },
    { id: 584342, name: "炸弹人" },
    { id: 584343, name: "炸弹专家" },
    { id: 584344, name: "圣乔乔" },
    { id: 584345, name: "圣炎火" },
    { id: 584346, name: "小蓝" },
    { id: 584347, name: "斯蓝" },
    { id: 584348, name: "小拉" },
    { id: 584349, name: "夏奇拉" },
    { id: 584350, name: "摩暗" },
    { id: 584351, name: "小暗" },
    { id: 584352, name: "魔裁决者" },
    { id: 584353, name: "小光" },
    { id: 584354, name: "圣裁决者" },
    { id: 584355, name: "小洛" },
    { id: 584356, name: "洛基" },
    { id: 584357, name: "暗黑夜夜" },
    { id: 584358, name: "摩哥斯" },
    { id: 584359, name: "妖王摩哥斯" },
    { id: 584360, name: "妖皇摩哥斯" },
    { id: 584361, name: "小冰" },
    { id: 584362, name: "冰布林" },
    { id: 584363, name: "天使" },
    { id: 584364, name: "炽天使" },
    { id: 584365, name: "冰女" },
    { id: 584366, name: "水晶室女" },
    { id: 584367, name: "小四" },
    { id: 584368, name: "四九战将" },
    { id: 584369, name: "小九" },
    { id: 584370, name: "提提莫" },
    { id: 584371, name: "小傀儡" },
    { id: 584372, name: "战争傀儡" },
    { id: 584373, name: "神圣圣弗雷" },
    { id: 584374, name: "布吉克" },
    { id: 584375, name: "布莱迪斯" },
    { id: 584376, name: "小灯萌" },
    { id: 584377, name: "萌萌灯" },
    { id: 584378, name: "圣怒涛" },
    { id: 584379, name: "圣尤金" },
    { id: 584380, name: "小血怪" },
    { id: 584381, name: "血魔" },
    { id: 584382, name: "玄德" },
    { id: 584383, name: "刘备" },
    { id: 584384, name: "亚南" },
    { id: 584385, name: "迦南" },
    { id: 584386, name: "夜夜 (小)" },
    { id: 584387, name: "夜夜 (大)" },
    { id: 584388, name: "阿乔" },
    { id: 584389, name: "小乔" },
    { id: 584390, name: "烈焰" },
    { id: 584391, name: "赤兔马" },
    { id: 584393, name: "无" },
    { id: 584394, name: "月娥" },
    { id: 584395, name: "嫦娥" },
    { id: 584396, name: "圣洛洛" },
    { id: 584397, name: "奥古" },
    { id: 584398, name: "奥古斯都" },
    { id: 584399, name: "圣苍岚" },
    { id: 584400, name: "盖世玉兔" },
    { id: 584401, name: "朝容" },
    { id: 584402, name: "大容" },
    { id: 584403, name: "加亚" },
    { id: 584404, name: "加洛斯" },
    { id: 584405, name: "小鸟" },
    { id: 584406, name: "乌拉诺斯" },
    { id: 584407, name: "多多" },
    { id: 584408, name: "多多牙" },
    { id: 584409, name: "小冰" },
    { id: 584410, name: "牙密" },
    { id: 584411, name: "小影" },
    { id: 584412, name: "影刃" },
    { id: 584413, name: "小龙" },
    { id: 584414, name: "王座巨龙" },
    { id: 584415, name: "小吉" },
    { id: 584416, name: "吉尔加" },
    { id: 584417, name: "阿金" },
    { id: 584418, name: "猛虎金克" },
    { id: 584419, name: "小机" },
    { id: 584420, name: "阿机" },
    { id: 584421, name: "圣关关" },
    { id: 584422, name: "圣水为之" },
    { id: 584423, name: "兰特" },
    { id: 584424, name: "圣兰特" },
    { id: 584425, name: "圣撼地" },
    { id: 584426, name: "荆棘" },
    { id: 584427, name: "荆棘魔魔" },
    { id: 584428, name: "强尼" },
    { id: 584429, name: "罗德尼" },
    { id: 584430, name: "墨尔" },
    { id: 584431, name: "德墨尔" },
    { id: 584432, name: "灭世龙王" },
    { id: 584433, name: "灭世龙皇" },
    { id: 584434, name: "小热" },
    { id: 584435, name: "热血" },
    { id: 584436, name: "红蓝双双" },
    { id: 584437, name: "圣阿琉克斯" },
    { id: 584438, name: "小暝" },
    { id: 584439, name: "幽暝" },
    { id: 584440, name: "地小龙" },
    { id: 584441, name: "地皇巨龙" },
    { id: 584442, name: "艾美" },
    { id: 584443, name: "艾莉丝" },
    { id: 584444, name: "小月王" },
    { id: 584445, name: "亡月王" },
    { id: 584446, name: "娜娜" },
    { id: 584447, name: "夏娜" },
    { id: 584448, name: "小守卫" },
    { id: 584449, name: "热血守卫者" },
    { id: 584450, name: "哈特" },
    { id: 584451, name: "莱因哈特" },
    { id: 584452, name: "小精灵" },
    { id: 584453, name: "南瓜怪" },
    { id: 584454, name: "南瓜帝兰特" },
    { id: 584455, name: "赛特" },
    { id: 584456, name: "圣雷厉" },
    { id: 584457, name: "阿闪" },
    { id: 584458, name: "闪翼鸟" },
    { id: 584459, name: "小小白" },
    { id: 584460, name: "白伊" },
    { id: 584461, name: "小苍王" },
    { id: 584462, name: "苍穹翼王" },
    { id: 584463, name: "苍芎翼王" },
    { id: 584464, name: "小艾斯" },
    { id: 584465, name: "艾斯" },
    { id: 584466, name: "小飞龙" },
    { id: 584467, name: "圣域飞龙" },
    { id: 584468, name: "蝶翩" },
    { id: 584469, name: "小闪翼鸟" },
    { id: 584470, name: "圣闪翼" },
    { id: 584471, name: "圣风行" },
    { id: 584472, name: "阳阳 (小)" },
    { id: 584473, name: "阳阳 (大)" },
    { id: 584474, name: "小刀翼" },
    { id: 584475, name: "刀翼" },
    { id: 584476, name: "圣贝帝兰特" },
    { id: 584477, name: "齐圣格" },
    { id: 584478, name: "天蝎战狼" },
    { id: 584479, name: "小肥羊" },
    { id: 584480, name: "盖小亚" },
    { id: 584481, name: "盖亚" },
    { id: 584482, name: "疾刃" },
    { id: 584483, name: "星眸" },
    { id: 584484, name: "星眸斗星" },
    { id: 584485, name: "月眸" },
    { id: 584486, name: "月眸斗星" },
    { id: 584487, name: "天枢" },
    { id: 584488, name: "尊者天枢" },
    { id: 584489, name: "热血超进化" },
    { id: 584490, name: "圣迹鸣人" },
    { id: 584491, name: "小冰菇" },
    { id: 584492, name: "小米勒" },
    { id: 584493, name: "米迦勒" },
    { id: 584494, name: "捣蛋帽帽" },
    { id: 584495, name: "天玄" },
    { id: 584496, name: "至尊天玄" },
    { id: 584497, name: "圣貂蝉" },
    { id: 584498, name: "切小娅" },
    { id: 584499, name: "切茜娅" },
    { id: 584500, name: "兰斯洛特" },
    { id: 584501, name: "雷神亚迪斯" },
    { id: 584502, name: "墨菲" },
    { id: 584503, name: "伊西" },
    { id: 584504, name: "圣托斯虚影" },
    { id: 584505, name: "圣炎红龙" },
    { id: 584506, name: "西凌" },
    { id: 584507, name: "御风尊者" },
    { id: 584508, name: "开天·西凌王" },
    { id: 584509, name: "冰十兽" },
    { id: 584510, name: "水晶尊者天枢" },
    { id: 584511, name: "圣夜夜" },
    { id: 584512, name: "无" },
    { id: 584513, name: "圣泰坦" },
    { id: 584514, name: "蛞蝓丸子" },
    { id: 584515, name: "贝德维尔" },
    { id: 584516, name: "圣德维王" },
    { id: 584517, name: "努努儿" },
    { id: 584518, name: "噩梦使" },
    { id: 584519, name: "暗黑梦灵王" },
    { id: 584520, name: "命运强袭" },
    { id: 584521, name: "圣年兽" },
    { id: 584522, name: "圣吕布" },
    { id: 584523, name: "东遥" },
    { id: 584524, name: "东遥灵王 (无魔神)" },
    { id: 584525, name: "萧萧" },
    { id: 584526, name: "光明萧萧" },
    { id: 584527, name: "凌霄圣龙" },
    { id: 584528, name: "邪甲刀" },
    { id: 584529, name: "圣魔卫" },
    { id: 584530, name: "圣狄安娜" },
    { id: 584531, name: "功夫羊" },
    { id: 584532, name: "沙尔巴" },
    { id: 584533, name: "莉莉丝" },
    { id: 584534, name: "纪念版乔乔" },
    { id: 584535, name: "圣索伦" },
    { id: 584536, name: "东遥灵王" },
    { id: 584537, name: "格拉海德" },
    { id: 584538, name: "金枪骑士" },
    { id: 584539, name: "天玑" },
    { id: 584540, name: "暗黑圣天启" },
    { id: 584541, name: "大白" },
    { id: 584542, name: "星移·天玑" },
    { id: 584543, name: "斗转星移·天玑" },
    { id: 584544, name: "北霄" },
    { id: 584545, name: "邪洛基" },
    { id: 584546, name: "邪魔皇弑天" },
    { id: 584547, name: "万妖皇摩哥斯" },
    { id: 584548, name: "邪·暗黑夜夜" },
    { id: 584549, name: "破军" },
    { id: 584550, name: "决胜·破军" },
    { id: 584551, name: "决胜千军破军" },
    { id: 584552, name: "七杀" },
    { id: 584553, name: "制霸·七杀" },
    { id: 584554, name: "星河霸制七杀" },
    { id: 584555, name: "天权" },
    { id: 584556, name: "怒焰·天权" },
    { id: 584557, name: "苍穹怒焰天权" },
    { id: 584558, name: "北霄圣王 (无魔神)" },
    { id: 584559, name: "北霄圣王" },
    { id: 584560, name: "芙蕾雅" },
    { id: 584561, name: "萌神大白" },
    { id: 584562, name: "热血乔巴" },
    { id: 584563, name: "斗神芙蕾雅" },
    { id: 584564, name: "学习委员" },
    { id: 584565, name: "大黑" },
    { id: 584566, name: "圣辰牛晨" },
    { id: 584567, name: "南傲" },
    { id: 584568, name: "南傲神王 (无魔神)" },
    { id: 584569, name: "南傲神王" },
    { id: 584570, name: "小熊抱抱" },
    { id: 584571, name: "东方BB" },
    { id: 584572, name: "黑斯特" },
    { id: 584573, name: "圣暗萧萧" },
    { id: 584574, name: "雪诺" },
    { id: 584575, name: "邪白浅" },
    { id: 584576, name: "邓感超人" },
    { id: 584577, name: "热血索隆" },
    { id: 584578, name: "圣索拉熊" },
    { id: 584579, name: "龙尊" },
    { id: 584580, name: "圣艾希" },
    { id: 584581, name: "冥王欧西利斯特" },
    { id: 584582, name: "圣多络丝" },
    { id: 584583, name: "圣玛尔斯" },
    { id: 584584, name: "小冰皇" },
    { id: 584585, name: "天耀冰皇" },
    { id: 584586, name: "天耀龙皇" },
    { id: 584587, name: "雪宝宝" },
    { id: 584588, name: "圣克罗伊" },
    { id: 584589, name: "银甲冰罗王" },
    { id: 584590, name: "雪女小熙" },
    { id: 584591, name: "圣印第安" },
    { id: 584592, name: "热血山治" },
    { id: 584593, name: "刀妹" },
    { id: 584594, name: "艾瑞莉娅" },
    { id: 584595, name: "域天龙尊" },
    { id: 584596, name: "琥魄翼龙" },
    { id: 584597, name: "瑰魂胄龙" },
    { id: 584598, name: "青龙" },
    { id: 584599, name: "圣兽青龙" },
    { id: 584600, name: "娜姐" },
    { id: 584601, name: "圣炽天使" },
    { id: 584602, name: "落影·圣夜夜" },
    { id: 584603, name: "波圣" },
    { id: 584604, name: "圣波机" },
    { id: 584605, name: "赤炎魔龙" },
    { id: 584606, name: "罗罗刹" },
    { id: 584607, name: "杰伦" },
    { id: 584608, name: "热" },
    { id: 584609, name: "无血娜美" },
    { id: 584610, name: "圣阳阳" },
    { id: 584611, name: "神圣·阳阳" },
    { id: 584612, name: "无敌夜夜" },
    { id: 584613, name: "热血哆啦" },
    { id: 584614, name: "夜小夏" },
    { id: 584615, name: "夜小梦" },
    { id: 584616, name: "圣四九战神" },
    { id: 584617, name: "路西法" },
    { id: 584618, name: "金钻大使" },
    { id: 584619, name: "奥古斯特" },
    { id: 584620, name: "流光·圣乔乔" },
    { id: 584621, name: "流光·神乔乔" },
    { id: 584622, name: "朱雀" },
    { id: 584623, name: "圣兽朱雀" },
    { id: 584624, name: "夜小夏" },
    { id: 584625, name: "夜小梦" },
    { id: 584626, name: "终焉·夜小夏" },
    { id: 584627, name: "湮灭·夜小梦" },
    { id: 584628, name: "热血路飞" },
    { id: 584629, name: "摇滚汪" },
    { id: 584630, name: "吉小特" },
    { id: 584631, name: "吉斯特" },
    { id: 584632, name: "炽王吉斯特" },
    { id: 584633, name: "豆芽芽" },
    { id: 584634, name: "哈林" },
    { id: 584635, name: "雷茄" },
    { id: 584636, name: "热血乌索普" },
    { id: 584637, name: "黑小廷" },
    { id: 584638, name: "黑斯廷" },
    { id: 584639, name: "占位" },
    { id: 584640, name: "拉莫斯" },
    { id: 584641, name: "圣天马" },
    { id: 584642, name: "迷失" },
    { id: 584643, name: "小伊" },
    { id: 584644, name: "乔伊" },
    { id: 584645, name: "圣芒·乔伊" },
    { id: 584646, name: "雷娜斯" },
    { id: 584647, name: "包恩乔乔" },
    { id: 584648, name: "蓝波洛洛" },
    { id: 584649, name: "白虎" },
    { id: 584650, name: "圣兽白虎" },
    { id: 584651, name: "超音关关" },
    { id: 584652, name: "幻末夜夜" },
    { id: 584653, name: "圣·裁决者" },
    { id: 584654, name: "蝶蝶不休" },
    { id: 584655, name: "碎风" },
    { id: 584656, name: "小风·圣洛洛" },
    { id: 584657, name: "碎风·神洛洛" },
    { id: 584658, name: "热血弗兰克" },
    { id: 584659, name: "千骨萧萧" },
    { id: 584660, name: "子画阳阳" },
    { id: 584661, name: "冠军之刃" },
    { id: 584662, name: "心冷" },
    { id: 584663, name: "圣洛基" },
    { id: 584664, name: "邪幽冥" },
    { id: 584665, name: "神洛基" },
    { id: 584666, name: "雷伊" },
    { id: 584667, name: "小翼" },
    { id: 584668, name: "圣翼伽略亚" },
    { id: 584669, name: "暗黑阿琉克斯" },
    { id: 584670, name: "雷灵王雷亚" },
    { id: 584671, name: "神耀·圣者弗雷" },
    { id: 584672, name: "魔刹·圣者弗雷" },
    { id: 584673, name: "混沌·圣尊天玄" },
    { id: 584674, name: "热娜丽莎" },
    { id: 584675, name: "邪神阿波罗" },
    { id: 584676, name: "焱灭·火圣皇" },
    { id: 584677, name: "欧蓝德" },
    { id: 584678, name: "神圣·洛基" },
    { id: 584679, name: "珍藏版洛洛" },
    { id: 584680, name: "浩淼·水圣皇" },
    { id: 584681, name: "邪月影" },
    { id: 584682, name: "黯·噬魂魔龙" },
    { id: 584683, name: "罗兰" },
    { id: 584684, name: "叹歌罗兰" },
    { id: 584685, name: "森罗·草皇" },
    { id: 584686, name: "罗恩" },
    { id: 584687, name: "爆裂罗恩" },
    { id: 584688, name: "玄武" },
    { id: 584689, name: "圣兽玄武" },
    { id: 584690, name: "邪皇·帝兰特" },
    { id: 584691, name: "南瓜南" },
    { id: 584692, name: "混天魔君" },
    { id: 584693, name: "焱灭无双·火圣皇" },
    { id: 584694, name: "浩淼无垠·水圣皇" },
    { id: 584695, name: "森罗万象·草皇" },
    { id: 584696, name: "热血布鲁克" },
    { id: 584697, name: "圣域天龙尊" },
    { id: 584698, name: "魔魇·黑斯廷" },
    { id: 584699, name: "福尔康" },
    { id: 584700, name: "慈禧" },
    { id: 584701, name: "小金" },
    { id: 584702, name: "小黄金王" },
    { id: 584703, name: "龙傲天" },
    { id: 584704, name: "落影·神夜夜" },
    { id: 584705, name: "无" },
    { id: 584706, name: "叶良辰" },
    { id: 584707, name: "赵日天" },
    { id: 584708, name: "凌云" },
    { id: 584709, name: "星辰碎空·斗星" },
    { id: 584710, name: "邪灵帝亚斯" },
    { id: 584711, name: "修小罗" },
    { id: 584712, name: "暗翼修罗" },
    { id: 584713, name: "雪薇儿" },
    { id: 584714, name: "暴走路飞" },
    { id: 584715, name: "小冰王" },
    { id: 584716, name: "玄冰王" },
    { id: 584717, name: "小光·神王" },
    { id: 584718, name: "光耀·神王" },
    { id: 584719, name: "夜影" },
    { id: 584720, name: "圣耀帝尊" },
    { id: 584721, name: "守望者X-1" },
    { id: 584722, name: "小蔷薇" },
    { id: 584723, name: "血薇" },
    { id: 584724, name: "超零·圣关关" },
    { id: 584725, name: "亿关号" },
    { id: 584726, name: "圣诞奥兰" },
    { id: 584727, name: "魔·裁决者" },
    { id: 584728, name: "小奥兰" },
    { id: 584729, name: "奥兰" },
    { id: 584730, name: "契约菲欧娜" },
    { id: 584731, name: "暗黑水为之" },
    { id: 584732, name: "雷魂雷锆" },
    { id: 584733, name: "凯小恩" },
    { id: 584734, name: "诅咒之灵凯恩" },
    { id: 584735, name: "机甲战神" },
    { id: 584736, name: "神龍凯恩" },
    { id: 584737, name: "麒麟萧" },
    { id: 584738, name: "毁灭之炎罗格" },
    { id: 584739, name: "超零·神关关" },
    { id: 584740, name: "神圣·四九战神" },
    { id: 584741, name: "灵御·神阳阳" },
    { id: 584742, name: "麒麟" },
    { id: 584743, name: "圣兽·麒麟" },
    { id: 584744, name: "圣龙骑士" },
    { id: 584745, name: "神年兽" },
    { id: 584746, name: "新春乔乔" },
    { id: 584747, name: "新春洛洛" },
    { id: 584748, name: "新春关关" },
    { id: 584749, name: "新春夜夜" },
    { id: 584750, name: "新春阳阳" },
    { id: 584751, name: "新春萧萧" },
    { id: 584752, name: "新春冷冷" },
    { id: 584753, name: "新春冰冰" },
    { id: 584754, name: "光使者艾尔" },
    { id: 584755, name: "暗黑齐格" },
    { id: 584756, name: "恐惧之殇加尔" },
    { id: 584757, name: "暗黑蒙特" },
    { id: 584758, name: "紫微星帝" },
    { id: 584759, name: "天谕·伽略亚" },
    { id: 584760, name: "伊妹儿" },
    { id: 584761, name: "神·灭世龙皇" },
    { id: 584762, name: "怒天之黑斯廷萨" },
    { id: 584763, name: "燃煞·里斯特" },
    { id: 584764, name: "美人鱼" },
    { id: 584765, name: "苍穹·四九灵尊" },
    { id: 584766, name: "灭天邪皇·帝兰特" },
    { id: 584767, name: "凛世·天耀龙皇" },
    { id: 584768, name: "天照月风" },
    { id: 584769, name: "孤殇魔龙·玛里苟斯" },
    { id: 584770, name: "绯红之月·莉莉丝" },
    { id: 584771, name: "托托满" },
    { id: 584772, name: "暗黑狄安娜" },
    { id: 584773, name: "先知" },
    { id: 584774, name: "小灵仙" },
    { id: 584775, name: "开天·神迹西凌" },
    { id: 584776, name: "仙灵·西西" },
    { id: 584777, name: "暴风之拥希恩" },
    { id: 584778, name: "暗黑干机" },
    { id: 584779, name: "无心" },
    { id: 584780, name: "锁夜无心" },
    { id: 584781, name: "天斩·锁夜无心" },
    { id: 584782, name: "圣枪游神" },
    { id: 584783, name: "锁月" },
    { id: 584784, name: "米斯" },
    { id: 584785, name: "暗黑辰" },
    { id: 584786, name: "蝙蝠侠" },
    { id: 584787, name: "超人" },
    { id: 584788, name: "雷霆之怒弦" },
    { id: 584789, name: "冰冰（小）" },
    { id: 584790, name: "冰冰（大）" },
    { id: 584791, name: "神迹·冰冰" },
    { id: 584792, name: "噬天·神迹魔龙" },
    { id: 584793, name: "无双·神迹吕布" },
    { id: 584794, name: "闭月·貂蝉" },
    { id: 584795, name: "月明盈天·武皇" },
    { id: 584796, name: "梅菲斯特" },
    { id: 584797, name: "哈冷" },
    { id: 584798, name: "莫邪·冷冷" },
    { id: 584799, name: "神迹·冷冷" },
    { id: 584800, name: "提多斯" },
    { id: 584801, name: "萌萌喵" },
    { id: 584802, name: "美国队长" },
    { id: 584803, name: "小芙" },
    { id: 584804, name: "芙兰" },
    { id: 584805, name: "芙兰乌多斯" },
    { id: 584806, name: "莫德凯撒" },
    { id: 584807, name: "珍藏版小芙" },
    { id: 584808, name: "古拉加斯" },
    { id: 584809, name: "神迹·四九魔灵" },
    { id: 584810, name: "神迹·阿机" },
    { id: 584811, name: "圣耀帝渊" },
    { id: 584812, name: "派派" },
    { id: 584813, name: "神迹·关关" },
    { id: 584814, name: "魔王·彻" },
    { id: 584815, name: "神迹·奥兰" },
    { id: 584816, name: "神迹·乔乔" },
    { id: 584817, name: "神迹·乔伊" },
    { id: 584818, name: "小迪" },
    { id: 584819, name: "艾迪" },
    { id: 584820, name: "神迹·雷娜斯" },
    { id: 584821, name: "游戏达人" },
    { id: 584822, name: "神迹·火圣皇" },
    { id: 584823, name: "虚夜之圣" },
    { id: 584824, name: "暗霭之神" },
    { id: 584825, name: "神迹·水圣皇" },
    { id: 584826, name: "神迹·艾迪" },
    { id: 584827, name: "轮回·圣耀帝渊" },
    { id: 584828, name: "风语之神" },
    { id: 584829, name: "乔妹小乔" },
    { id: 584830, name: "赤殊小殊" },
    { id: 584831, name: "日曜之神" },
    { id: 584832, name: "神迹·草圣皇" },
    { id: 584833, name: "神迹·青龙" },
    { id: 584834, name: "生日乔乔" },
    { id: 584835, name: "生日洛洛" },
    { id: 584836, name: "妖月冰神" },
    { id: 584837, name: "白天·之神" },
    { id: 584838, name: "布兰登" },
    { id: 584839, name: "暗影魔皇·布兰登" },
    { id: 584840, name: "小风" },
    { id: 584841, name: "怒风·奥古欧加" },
    { id: 584842, name: "风神·奥古欧加" },
    { id: 584843, name: "永恒魔魇·黑斯廷" },
    { id: 584844, name: "堕天邪神·帝兰特" },
    { id: 584845, name: "噩梦半神" },
    { id: 584846, name: "神迹·流光乔乔" },
    { id: 584847, name: "神迹·圣尊天玄" },
    { id: 584848, name: "守护之灵·蓝兜星星" },
    { id: 584849, name: "圣灵守护·蓝兜星星" },
    { id: 584850, name: "神迹·洛洛" },
    { id: 584851, name: "妮维雅" },
    { id: 584852, name: "战争女神·妮维雅" },
    { id: 584853, name: "幽冥行者·布鲁斯" },
    { id: 584854, name: "死神·布鲁斯" },
    { id: 584855, name: "神迹·洛基" },
    { id: 584856, name: "鬼使黑" },
    { id: 584857, name: "鬼使白" },
    { id: 584858, name: "比特" },
    { id: 584859, name: "神迹·水为之" },
    { id: 584860, name: "神迹·阿克琉斯" },
    { id: 584861, name: "神迹·赛特" },
    { id: 584862, name: "神迹·齐格" },
    { id: 584863, name: "神迹·狄安娜" },
    { id: 584864, name: "神迹·干机" },
    { id: 584865, name: "神迹·辰" },
    { id: 584866, name: "御神·冰冰" },
    { id: 584867, name: "破坏神·伊祖尔" },
    { id: 584868, name: "宛魂使" },
    { id: 584869, name: "时之痕·永恩" },
    { id: 584870, name: "神迹·夏梦" },
    { id: 584871, name: "神迹·夜夜" },
    { id: 584872, name: "无" },
    { id: 584873, name: "时之刃·艾克" },
    { id: 584874, name: "小伯" },
    { id: 584875, name: "小隐" },
    { id: 584876, name: "亚伯" },
    { id: 584877, name: "该隐" },
    { id: 584878, name: "时之涡·摩罗" },
    { id: 584879, name: "神迹·亚伯" },
    { id: 584880, name: "神迹·该隐" },
    { id: 584881, name: "归元·四九灵尊" },
    { id: 584882, name: "迷糊先知" },
    { id: 584883, name: "法师学徒" },
    { id: 584884, name: "紫晶幼兽" },
    { id: 584885, name: "小丁" },
    { id: 584886, name: "小吉" },
    { id: 584887, name: "神迹·艾尔" },
    { id: 584888, name: "鸿蒙天帝" },
    { id: 584889, name: "无" },
    { id: 584890, name: "无" },
    { id: 584891, name: "神迹·玄龙幻天" },
    { id: 584892, name: "神迹·阳阳" },
    { id: 584893, name: "神迹·玄天" },
    { id: 584894, name: "维吉尔" },
    { id: 584895, name: "但丁" },
    { id: 584896, name: "神选·维吉尔" },
    { id: 584897, name: "神迹·但丁" },
    { id: 584898, name: "神迹·刑天" },
    { id: 584899, name: "神迹·麒麟" },
    { id: 584900, name: "骨翼瞳灵·冽" },
    { id: 584901, name: "骨翼瞳灵·奈落" },
    { id: 584902, name: "神迹·萧萧" },
    { id: 584903, name: "神薇" },
    { id: 584904, name: "神迹·桔梗" },
    { id: 584905, name: "神迹·轩辕" },
    { id: 584906, name: "小熊妹妹" },
    { id: 584907, name: "樱花怪" },
    { id: 584908, name: "神迹·伽略亚" },
    { id: 584909, name: "神迹·祝融" },
    { id: 584910, name: "神迹·祝触" },
    { id: 584911, name: "主宰者·凡相" },
    { id: 584912, name: "主宰者·地相" },
    { id: 584913, name: "主宰者·天相" },
    { id: 584914, name: "轮回之翼" },
    { id: 584915, name: "神迹·超零关关" },
    { id: 584916, name: "神迹·东遥" },
    { id: 584917, name: "神迹·后羿" },
    { id: 584918, name: "业祸使·异梦" },
    { id: 584919, name: "始源·四九圣尊" },
    { id: 584920, name: "神迹·玄武" },
    { id: 584921, name: "罪业主宰·地相" },
    { id: 584922, name: "罪业主宰·天相" },
    { id: 584923, name: "罪业主宰·潘多拉" },
    { id: 584924, name: "空空（小）" },
    { id: 584925, name: "空空（大）" },
    { id: 584926, name: "轮回六翼使" },
    { id: 584927, name: "神迹六翼使" },
    { id: 584928, name: "神龙东皇" },
    { id: 584929, name: "白龙吟天" },
    { id: 584930, name: "逆空·神空空" },
    { id: 584931, name: "涌动之风·维斯" },
    { id: 584932, name: "神迹·空空" },
    { id: 584933, name: "神迹·落影夜夜" },
    { id: 584934, name: "无" },
    { id: 584935, name: "自由之翼·瑞玛" },
    { id: 584936, name: "鸿蒙灵帝" },
    { id: 584937, name: "御神·空空" },
    { id: 584938, name: "神迹·伏羲" },
    { id: 584939, name: "自由主宰·地相" },
    { id: 584940, name: "自由主宰·弗洛伊" },
    { id: 584941, name: "御神·弗洛伊" },
    { id: 584942, name: "神迹·暗黑梦灵王" },
    { id: 584943, name: "御神·鸿蒙天帝" },
    { id: 584944, name: "无" },
    { id: 584945, name: "无" },
    { id: 584946, name: "无" },
    { id: 584947, name: "御神·南傲神王" },
    { id: 584948, name: "龙神·战神巴努" },
    { id: 584949, name: "神迹·路西法" },
    { id: 584950, name: "御神·乔乔" },
    { id: 584951, name: "生命主宰·地相" },
    { id: 584952, name: "生命主宰·塞拉斯" },
    { id: 584953, name: "御神·塞拉斯" },
    { id: 584954, name: "神迹·魔能凯恩" },
    { id: 584955, name: "御神·萧萧" },
    { id: 584956, name: "冥·神迹欧西利斯" },
    { id: 584957, name: "御神·阳阳" },
    { id: 584958, name: "恩赐主宰·天相" },
    { id: 584959, name: "御神·斐休斯" },
    { id: 584960, name: "御神·白虎" },
    { id: 584961, name: "神迹·炽王吉斯特" },
    { id: 584962, name: "御神·北霄圣王" },
    { id: 584963, name: "御神·神耀弗雷" },
    { id: 584964, name: "御神·混沌主宰" },
    { id: 584965, name: "御神·浩渺王" },
    { id: 584966, name: "御神·冰冰" },
    { id: 584967, name: "御神·青龙" },
    { id: 584968, name: "御神·魔刹弗雷" },
    { id: 584969, name: "御神·芙兰乌多斯" },
    { id: 584970, name: "御神·轮回主宰" },
    { id: 584971, name: "御神·鸿蒙主宰" },
    { id: 584972, name: "御神·玄武武皇" },
    { id: 584973, name: "御神·玄天" },
    { id: 584974, name: "御神·碎空斗皇" },
    { id: 584975, name: "御神·开天西凌" },
    { id: 584976, name: "御神·冷冷" },
    { id: 584977, name: "御神·龙尊" },
    { id: 584978, name: "御神·朱雀" },
    { id: 584979, name: "御神·麒麟" },
    { id: 584980, name: "御神魔魔·黑斯廷" },
    { id: 584981, name: "御神魔皇·布兰登" },
    { id: 584982, name: "御神邪魔·帝兰特" },
    { id: 584983, name: "御神·符魂使" },
    { id: 584984, name: "御神死灵·布鲁斯" },
    { id: 584985, name: "御神瞳灵·奈落" },
    { id: 584986, name: "御神·桔梗" },
    { id: 584987, name: "御神·暗黑梦灵王" },
    { id: 584988, name: "御神·暗皇" },
    { id: 584989, name: "御神·奥古欧加" },
    { id: 584990, name: "御神·洛洛" },

];

// 野怪数据（仅用于副本）
const dungeonCardData = [
    {
        id: 9001,
        name: "野怪",
        level: 1,
        attack: 1,
        defense: 1,
        health: 10,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    },
    {
        id: 9010,
        name: "野怪",
        level: 10,
        attack: 80,
        defense: 40,
        health: 600,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    },
    {
        id: 9020,
        name: "野怪",
        level: 20,
        attack: 160,
        defense: 80,
        health: 1200,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    },
    {
        id: 9030,
        name: "野怪",
        level: 30,
        attack: 240,
        defense: 120,
        health: 1800,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    },
    {
        id: 9040,
        name: "野怪",
        level: 40,
        attack: 320,
        defense: 160,
        health: 2400,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    },
    {
        id: 9050,
        name: "野怪",
        level: 50,
        attack: 400,
        defense: 200,
        health: 3000,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    },
    {
        id: 9060,
        name: "野怪",
        level: 60,
        attack: 480,
        defense: 240,
        health: 3600,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    },
    {
        id: 9070,
        name: "野怪",
        level: 70,
        attack: 560,
        defense: 280,
        health: 4200,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    },
    {
        id: 9080,
        name: "野怪",
        level: 80,
        attack: 640,
        defense: 320,
        health: 4800,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    },
    {
        id: 9090,
        name: "野怪",
        level: 90,
        attack: 720,
        defense: 360,
        health: 5400,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    },
    {
        id: 9100,
        name: "野怪",
        level: 100,
        attack: 800,
        defense: 400,
        health: 6000,
        origin: 0,
        maxOrigin: 99,
        skillDamage: 1.5,
        normalDamage: 1.0,
        dodgeRate: 0.05,
        hitRate: 0.05,
        blockRate: 0.05,
        breakRate: 0.05,
        criticalRate: 0.05, // 暴击率
        criticalDamage: 0.5 // 暴伤率
    }
];


