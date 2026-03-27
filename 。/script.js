// 引入角色数据
// 注意：characters.js 文件需要在 HTML 中通过 <script> 标签引入

// 账号系统状态
const accountState = {
    currentUser: null,
    accounts: JSON.parse(localStorage.getItem('gameAccounts')) || []
};

// 游戏状态
const gameState = {
    playerCards: [],
    enemyCards: [],
    battleLog: [],
    selectedCardId: null, // 当前选中的精灵ID
    isLoloChallenge: false, // 是否是洛洛挑战模式
    isGuanGuanChallenge: false, // 是否是关关挑战模式
    isYeyeChallenge: false, // 是否是夜夜挑战模式
    isKongKongChallenge: false, // 是否是空空挑战模式
    isXiaoyinChallenge: false, // 是否是小印挑战模式
    isDuoliChallenge: false, // 是否是多丽挑战模式
    isXiaokeChallenge: false, // 是否是小克挑战模式
    isAlaxiongChallenge: false, // 是否是阿拉熊挑战模式
    isLuoerChallenge: false, // 是否是洛尔挑战模式
    isLanjiaChallenge: false, // 是否是蓝甲挑战模式
    isTianyuanChallenge: false, // 是否是天元挑战模式
    isXiaolajiaoChallenge: false, // 是否是小辣椒挑战模式
    isLaishiChallenge: false, // 是否是莱斯挑战模式
    isQieqieChallenge: false, // 是否是怯怯挑战模式
    isXiaoxiaChallenge: false, // 是否是蟹小甲挑战模式
    isDptMode: false, // 是否是DPT模式
    isDungeonMode: false, // 是否是副本模式
    dungeonLevel: 0, // 副本等级
    isWild100Hard: false, // 是否是100级野怪强化挑战
    isGhostBattle: false, // 是否是幽冥之战模式
    ghostBattleMaxRounds: 10, // 幽冥之战最大回合数
    ghostBattleTotalDamage: 0, // 幽冥之战总伤害
    dptTotalDamage: 0, // DPT模式下的总伤害
    dptRoundDamage: [], // 每回合的伤害
    currentPage: 1, // 当前页码
    charactersPerPage: 8 // 每页显示的角色数量
};

// 金币奖励配置
const goldRewards = {
    1: 10,
    10: 20,
    20: 30,
    30: 50,
    40: 70,
    50: 100,
    60: 130,
    70: 160,
    80: 185,
    90: 200
};

// 初始化账号系统
function initAccountSystem() {
    // 绑定登录按钮
    document.getElementById('login-btn').addEventListener('click', login);
    
    // 绑定注册按钮
    document.getElementById('register-btn').addEventListener('click', register);
    
    // 绑定切换表单按钮
    document.getElementById('switch-to-register').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'block';
    });
    
    document.getElementById('switch-to-login').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('login-form').style.display = 'block';
    });
    
    // 绑定退出登录按钮
    document.getElementById('logout-btn').addEventListener('click', logout);
    
    // 检查是否已经登录
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        accountState.currentUser = JSON.parse(savedUser);
        showGameInterface();
        initGame();
    }
}

// 登录功能
function login() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    
    if (!username || !password) {
        alert('请输入用户名和密码');
        return;
    }
    
    const account = accountState.accounts.find(acc => acc.username === username && acc.password === password);
    if (account) {
        // 确保账号有ownedCharacters属性
        if (!account.ownedCharacters) {
            account.ownedCharacters = [584001]; // 初始只拥有辛克
        }
        
        // 确保账号有characterLevels属性
        if (!account.characterLevels) {
            account.characterLevels = {};
            // 为已拥有的角色设置默认等级1级
            account.ownedCharacters.forEach(charId => {
                account.characterLevels[charId] = 1;
            });
        }
        
        // 确保账号有unlockedCharacters属性
        if (!account.unlockedCharacters) {
            account.unlockedCharacters = [...account.ownedCharacters];
        }
        
        // 更新LocalStorage
        const accountIndex = accountState.accounts.findIndex(acc => acc.username === account.username);
        if (accountIndex !== -1) {
            accountState.accounts[accountIndex] = account;
            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
            localStorage.setItem('currentUser', JSON.stringify(account));
        }
        accountState.currentUser = account;
        localStorage.setItem('currentUser', JSON.stringify(account));
        showGameInterface();
        initGame();
    } else {
        alert('用户名或密码错误');
    }
}

// 注册功能
function register() {
    const username = document.getElementById('register-username').value.trim();
    const password = document.getElementById('register-password').value;
    
    if (!username || !password) {
        alert('请输入用户名和密码');
        return;
    }
    
    if (accountState.accounts.some(acc => acc.username === username)) {
        alert('用户名已存在');
        return;
    }
    
    // 创建新账号，初始只拥有辛克角色（ID为584001）
    const newAccount = {
        username: username,
        password: password,
        ownedCharacters: [584001], // 初始只拥有辛克
        unlockedCharacters: [584001], // 初始解锁的角色（包括已获得和已进化的）
        characterLevels: { 584001: 1 }, // 初始辛克等级为1级
        gold: 0 // 初始金币为0
    };
    
    accountState.accounts.push(newAccount);
    localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
    
    // 自动登录新账号
    accountState.currentUser = newAccount;
    localStorage.setItem('currentUser', JSON.stringify(newAccount));
    
    showGameInterface();
    initGame();
}

// 退出登录
function logout() {
    accountState.currentUser = null;
    localStorage.removeItem('currentUser');
    // 重置游戏状态
    gameState.playerCards = [];
    gameState.enemyCards = [];
    gameState.battleLog = [];
    gameState.selectedCardId = null;
    gameState.isLoloChallenge = false;
    gameState.isGuanGuanChallenge = false;
    gameState.isYeyeChallenge = false;
    gameState.isKongKongChallenge = false;

    gameState.isXiaoyinChallenge = false;
    gameState.isDuoliChallenge = false;
    gameState.isXiaokeChallenge = false;
    gameState.isAlaxiongChallenge = false;
    gameState.isLuoerChallenge = false;
    gameState.isDptMode = false;
    gameState.isDungeonMode = false;
    gameState.dungeonLevel = 0;
    gameState.isWild100Hard = false;
    gameState.dptTotalDamage = 0;
    gameState.dptRoundDamage = [];
    gameState.currentPage = 1;
    showAuthInterface();
}

// 显示登录/注册界面
function showAuthInterface() {
    document.getElementById('auth-container').style.display = 'block';
    document.getElementById('game-container').style.display = 'none';
}

// 显示游戏界面
function showGameInterface() {
    document.getElementById('auth-container').style.display = 'none';
    document.getElementById('game-container').style.display = 'block';
    document.getElementById('current-user').textContent = `用户: ${accountState.currentUser.username}`;
    document.getElementById('user-gold').textContent = `金币: ${accountState.currentUser.gold || 0}`;
}

// 初始化游戏
function initGame() {
    // 生成角色库
    generateCharacterCards();
    
    // 生成玩家九宫格
    generateGrid('player-grid', gameState.playerCards);
    
    // 生成敌人九宫格
    generateGrid('enemy-grid', gameState.enemyCards);
    
    // 随机分配卡牌到敌人九宫格
    assignEnemyCards();
    
    // 绑定开始战斗按钮
    document.getElementById('start-battle').addEventListener('click', startBattle);
    
    // 绑定导出战斗日志按钮
    document.getElementById('export-log').addEventListener('click', exportBattleLog);
    
    // 绑定退出挑战按钮
    document.getElementById('exit-challenge').addEventListener('click', function() {
        // 重置游戏状态
        gameState.isLoloChallenge = false;
        gameState.isGuanGuanChallenge = false;
        gameState.isYeyeChallenge = false;
        gameState.isKongKongChallenge = false;
        gameState.isXiaoyinChallenge = false;
        gameState.isDuoliChallenge = false;
        gameState.isXiaokeChallenge = false;
        gameState.isAlaxiongChallenge = false;
        gameState.isLuoerChallenge = false;
        gameState.isLanjiaChallenge = false;
        gameState.isTianyuanChallenge = false;
        gameState.isXiaolajiaoChallenge = false;
        gameState.isLaishiChallenge = false;
        gameState.isQieqieChallenge = false;
        gameState.isXiaoxiaChallenge = false;
        gameState.isDptMode = false;
        gameState.isDungeonMode = false;
        gameState.dungeonLevel = 0;
        gameState.isWild100Hard = false;
        gameState.isGhostBattle = false;
        
        // 清空敌方阵容
        gameState.enemyCards = [];
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 重新生成敌方阵容
        assignEnemyCards();
        
        // 显示挑战按钮、活动按钮和副本按钮
        document.getElementById('activity-button').style.display = 'block';
        document.getElementById('dungeon-button').style.display = 'block';
        document.getElementById('capture-button').style.display = 'block';
        document.getElementById('dpt-test-button').style.display = 'block';
        
        // 隐藏退出挑战按钮
        document.getElementById('exit-challenge').style.display = 'none';
        
        // 隐藏回合数显示
        document.getElementById('round-info').style.display = 'none';
    });
    
    // 绑定捕获按钮
    document.getElementById('capture-button').addEventListener('click', function() {
        // 隐藏活动按钮
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('capture-modal').style.display = 'flex';
        // 添加modal-open类到body，阻止背景滚动
        document.body.classList.add('modal-open');
    });
    
    // 绑定副本按钮
    document.getElementById('dungeon-button').addEventListener('click', function() {
        // 隐藏活动按钮
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-modal').style.display = 'flex';
        // 添加modal-open类到body，阻止背景滚动
        document.body.classList.add('modal-open');
    });
    
    // 绑定活动按钮
    document.getElementById('activity-button').addEventListener('click', function() {
        // 隐藏活动按钮
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('activity-modal').style.display = 'flex';
        // 添加modal-open类到body，阻止背景滚动
        document.body.classList.add('modal-open');
    });
    
    // 绑定奇迹之光按钮
    document.getElementById('activity-miracle-light').addEventListener('click', function() {
        // 关闭活动弹窗
        document.getElementById('activity-modal').style.display = 'none';
        // 打开奇迹之光选择界面弹窗
        document.getElementById('miracle-light-modal').style.display = 'flex';
    });
    
    // 绑定幽冥之战按钮
    document.getElementById('activity-ghost-battle').addEventListener('click', function() {
        // 关闭活动弹窗
        document.getElementById('activity-modal').style.display = 'none';
        // 打开幽冥之战弹窗
        document.getElementById('ghost-battle-modal').style.display = 'flex';
    });
    
    // 绑定水为之按钮
    document.getElementById('miracle-water').addEventListener('click', function() {
        // 关闭奇迹之光选择界面弹窗
        document.getElementById('miracle-light-modal').style.display = 'none';
        // 打开水为之详情弹窗
        document.getElementById('water-modal').style.display = 'flex';
    });
    
    // 绑定水印挑战按钮
    document.getElementById('watermark-button').addEventListener('click', function() {
        startXiaoxiaChallenge('xiaoxia');
    });
    
    // 绑定水为之挑战按钮
    document.getElementById('water-character-button').addEventListener('click', function() {
        startXiaoxiaChallenge('shuiweizhi');
    });
    
    // 绑定兑换按钮
    document.getElementById('exchange-button').addEventListener('click', function() {
        // 检查用户是否已登录
        if (!accountState.currentUser) {
            alert('请先登录账号！');
            return;
        }
        
        // 确保用户有挑战之证属性
        if (!accountState.currentUser.challengeTokens) {
            accountState.currentUser.challengeTokens = 0;
        }
        
        // 检查挑战之证数量
        if (accountState.currentUser.challengeTokens < 100) {
            alert(`挑战之证不足，需要100个，当前只有${accountState.currentUser.challengeTokens}个！`);
            return;
        }
        
        // 检查玩家是否已经拥有水印角色
        if (accountState.currentUser.ownedCharacters.includes(584023) || accountState.currentUser.unlockedCharacters.includes(584023)) {
            alert('您已经拥有水印角色了！');
            return;
        }
        
        // 确认兑换
        if (confirm('确定要使用100个挑战之证兑换水印角色吗？')) {
            // 扣除挑战之证
            accountState.currentUser.challengeTokens -= 100;
            
            // 将水印角色加入玩家的角色库
            accountState.currentUser.ownedCharacters.push(584023);
            // 将水印添加到已解锁角色列表
            accountState.currentUser.unlockedCharacters.push(584023);
            
            // 更新LocalStorage
            const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
            if (accountIndex !== -1) {
                accountState.accounts[accountIndex] = accountState.currentUser;
                localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
            }
            
            // 重新生成角色库
            generateCharacterCards();
            
            // 显示兑换成功消息
            alert('兑换成功！获得新角色：水印');
        }
    });
    
    // 开始蟹小甲挑战
    function startXiaoxiaChallenge(challengeType) {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 根据挑战类型设置不同的敌方阵容
        if (challengeType === 'xiaoxia') {
            // 蟹小甲挑战：只放置蟹小甲
            const xiaoxiaCard = cardData.find(card => card.id === 584025);
            
            if (xiaoxiaCard) {
                // 创建50级的蟹小甲
                const level50Xiaoxia = { 
                    ...xiaoxiaCard,
                    level: 50,
                    attack: Math.round(xiaoxiaCard.attack * 0.5), // 50级攻击力为100级的50%
                    defense: Math.round(xiaoxiaCard.defense * 0.5), // 50级防御力为100级的50%
                    health: Math.round(xiaoxiaCard.health * 0.5), // 50级生命值为100级的50%
                    maxHealth: Math.round(xiaoxiaCard.health * 0.5)
                };
                
                // 在5号位（索引为4）放置蟹小甲
                gameState.enemyCards[4] = level50Xiaoxia;
            }
            
            // 重新生成敌人九宫格
            generateGrid('enemy-grid', gameState.enemyCards);
            
            // 渲染蟹小甲卡牌
            if (xiaoxiaCard) {
                renderCard('enemy-grid', 4, gameState.enemyCards[4]);
            }
        } else if (challengeType === 'shuiweizhi') {
            // 水为之挑战：放置蟹横横、八达龟、水为之
            // 找到蟹横横、八达龟、水为之的角色数据
            const xiehenghengCard = cardData.find(card => card.id === 584026);
            const badaCard = cardData.find(card => card.id === 584028);
            const shuiweizhiCard = cardData.find(card => card.id === 584024);
            
            // 在不同位置放置三个角色（满级登场）
            if (xiehenghengCard) {
                // 创建满级的蟹横横
                const fullLevelXiehengheng = { 
                    ...xiehenghengCard,
                    level: 100, // 满级
                    health: xiehenghengCard.health,
                    maxHealth: xiehenghengCard.health
                };
                // 在1号位（索引为0）放置蟹横横
                gameState.enemyCards[0] = fullLevelXiehengheng;
            }
            
            if (badaCard) {
                // 创建满级的八达龟
                const fullLevelBada = { 
                    ...badaCard,
                    level: 100, // 满级
                    health: badaCard.health,
                    maxHealth: badaCard.health
                };
                // 在3号位（索引为6）放置八达龟
                gameState.enemyCards[6] = fullLevelBada;
            }
            
            if (shuiweizhiCard) {
                // 创建满级的水为之，提升秒杀概率至80%
                const fullLevelShuiweizhi = { 
                    ...shuiweizhiCard,
                    level: 100, // 满级
                    health: shuiweizhiCard.health,
                    maxHealth: shuiweizhiCard.health,
                    instantKillChance: 0.8 // 提升秒杀概率至80%
                };
                // 在5号位（索引为4）放置水为之
                gameState.enemyCards[4] = fullLevelShuiweizhi;
            }
            
            // 重新生成敌人九宫格
            generateGrid('enemy-grid', gameState.enemyCards);
            
            // 渲染卡牌
            if (xiehenghengCard) {
                renderCard('enemy-grid', 0, gameState.enemyCards[0]);
            }
            if (badaCard) {
                renderCard('enemy-grid', 6, gameState.enemyCards[6]);
            }
            if (shuiweizhiCard) {
                renderCard('enemy-grid', 4, gameState.enemyCards[4]);
            }
        }
        
        // 标记为蟹小甲挑战模式
        gameState.isXiaoxiaChallenge = true;
        
        // 显示退出挑战按钮，隐藏挑战按钮、活动按钮和副本按钮
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭水为之弹窗
        document.getElementById('water-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    }
    
    // 绑定DPT按钮
    document.getElementById('dpt-test-button').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 创建木桩卡牌
        const dummyCard = {
            id: 999,
            name: '木桩',
            level: 1,
            attack: 1,
            defense: 0,
            health: 1000000,
            maxHealth: 1000000,
            origin: 4,
            maxOrigin: 8,
            skillDamage: 1,
            normalDamage: 1,
            dodgeRate: 0,
            hitRate: 0,
            blockRate: 0,
            breakRate: 0
        };
        
        // 在5号位（索引为4）放置木桩
        gameState.enemyCards[4] = dummyCard;
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染木桩卡牌
        renderCard('enemy-grid', 4, dummyCard);
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 设置为DPT模式
        gameState.isDptMode = true;
        gameState.dptTotalDamage = 0;
        gameState.dptRoundDamage = [];
    });
    
    // 绑定捕获弹窗中的小印按钮
    document.getElementById('capture-xiaoyin').addEventListener('click', function() {
        console.log('捕获小印按钮被点击');
        // 清空敌方阵容
        gameState.enemyCards = [];
        console.log('清空敌方阵容后:', gameState.enemyCards);
        
        // 找到小印的角色数据（ID为584003）
        console.log('cardData:', cardData);
        const xiaoyinCard = cardData.find(card => card.id === 584003);
        console.log('找到小印卡牌:', xiaoyinCard);
        
        if (xiaoyinCard) {
            // 在5号位（索引为4）放置小印
            gameState.enemyCards[4] = { ...xiaoyinCard };
            console.log('小印卡牌数据:', gameState.enemyCards[4]);
            console.log('敌方阵容:', gameState.enemyCards);
        }
        
        // 重新生成敌人九宫格
        console.log('重新生成敌人九宫格');
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染小印卡牌
        if (xiaoyinCard) {
            console.log('渲染小印卡牌:', xiaoyinCard);
            console.log('渲染位置:', 4);
            console.log('渲染卡牌:', gameState.enemyCards[4]);
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 标记为小印挑战模式
        gameState.isXiaoyinChallenge = true;
        console.log('设置为小印挑战模式:', gameState.isXiaoyinChallenge);
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭捕获弹窗
        document.getElementById('capture-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
        console.log('捕获弹窗已关闭');
    });
    
    // 绑定捕获弹窗中的多丽按钮
    document.getElementById('capture-duoli').addEventListener('click', function() {
        console.log('捕获多丽按钮被点击');
        // 清空敌方阵容
        gameState.enemyCards = [];
        console.log('清空敌方阵容后:', gameState.enemyCards);
        
        // 找到多丽的角色数据（ID为584005）
        console.log('cardData:', cardData);
        const duoliCard = cardData.find(card => card.id === 584005);
        console.log('找到多丽卡牌:', duoliCard);
        
        if (duoliCard) {
            // 在5号位（索引为4）放置多丽
            gameState.enemyCards[4] = { ...duoliCard };
            console.log('多丽卡牌数据:', gameState.enemyCards[4]);
            console.log('敌方阵容:', gameState.enemyCards);
        }
        
        // 重新生成敌人九宫格
        console.log('重新生成敌人九宫格');
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染多丽卡牌
        if (duoliCard) {
            console.log('渲染多丽卡牌:', duoliCard);
            console.log('渲染位置:', 4);
            console.log('渲染卡牌:', gameState.enemyCards[4]);
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 标记为多丽挑战模式
        gameState.isDuoliChallenge = true;
        console.log('设置为多丽挑战模式:', gameState.isDuoliChallenge);
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭捕获弹窗
        document.getElementById('capture-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
        console.log('捕获弹窗已关闭');
    });
    
    // 绑定捕获弹窗中的小克按钮
    document.getElementById('capture-xiaoke').addEventListener('click', function() {
        console.log('捕获小克按钮被点击');
        // 清空敌方阵容
        gameState.enemyCards = [];
        console.log('清空敌方阵容后:', gameState.enemyCards);
        
        // 找到小克的角色数据（ID为584007）
        console.log('cardData:', cardData);
        const xiaokeCard = cardData.find(card => card.id === 584007);
        console.log('找到小克卡牌:', xiaokeCard);
        
        if (xiaokeCard) {
            // 在5号位（索引为4）放置小克
            gameState.enemyCards[4] = { ...xiaokeCard };
            console.log('小克卡牌数据:', gameState.enemyCards[4]);
            console.log('敌方阵容:', gameState.enemyCards);
        }
        
        // 重新生成敌人九宫格
        console.log('重新生成敌人九宫格');
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染小克卡牌
        if (xiaokeCard) {
            console.log('渲染小克卡牌:', xiaokeCard);
            console.log('渲染位置:', 4);
            console.log('渲染卡牌:', gameState.enemyCards[4]);
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 标记为小克挑战模式
        gameState.isXiaokeChallenge = true;
        console.log('设置为小克挑战模式:', gameState.isXiaokeChallenge);
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭捕获弹窗
        document.getElementById('capture-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
        console.log('捕获弹窗已关闭');
    });
    
    // 绑定捕获弹窗中的阿拉熊按钮
    document.getElementById('capture-alaxiong').addEventListener('click', function() {
        console.log('捕获阿拉熊按钮被点击');
        // 清空敌方阵容
        gameState.enemyCards = [];
        console.log('清空敌方阵容后:', gameState.enemyCards);
        
        // 找到阿拉熊的角色数据（ID为584009）
        console.log('cardData:', cardData);
        const alaxiongCard = cardData.find(card => card.id === 584009);
        console.log('找到阿拉熊卡牌:', alaxiongCard);
        
        if (alaxiongCard) {
            // 在5号位（索引为4）放置阿拉熊
            gameState.enemyCards[4] = { ...alaxiongCard };
            console.log('阿拉熊卡牌数据:', gameState.enemyCards[4]);
            console.log('敌方阵容:', gameState.enemyCards);
        }
        
        // 重新生成敌人九宫格
        console.log('重新生成敌人九宫格');
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染阿拉熊卡牌
        if (alaxiongCard) {
            console.log('渲染阿拉熊卡牌:', alaxiongCard);
            console.log('渲染位置:', 4);
            console.log('渲染卡牌:', gameState.enemyCards[4]);
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 标记为阿拉熊挑战模式
        gameState.isAlaxiongChallenge = true;
        console.log('设置为阿拉熊挑战模式:', gameState.isAlaxiongChallenge);
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭捕获弹窗
        document.getElementById('capture-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
        console.log('捕获弹窗已关闭');
    });
    
    // 绑定捕获弹窗中的洛尔按钮
    document.getElementById('capture-luoer').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到洛尔的角色数据（ID为584011）
        const luoerCard = cardData.find(card => card.id === 584011);
        
        if (luoerCard) {
            // 在5号位（索引为4）放置洛尔
            gameState.enemyCards[4] = { ...luoerCard };
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染洛尔卡牌
        if (luoerCard) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 标记为洛尔挑战模式
        gameState.isLuoerChallenge = true;
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭捕获弹窗
        document.getElementById('capture-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 绑定捕获弹窗中的蓝甲按钮
    document.getElementById('capture-lanjia').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到蓝甲的角色数据（ID为584013）
        const lanjiaCard = cardData.find(card => card.id === 584013);
        
        if (lanjiaCard) {
            // 在5号位（索引为4）放置蓝甲
            gameState.enemyCards[4] = { ...lanjiaCard };
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染蓝甲卡牌
        if (lanjiaCard) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 标记为蓝甲挑战模式
        gameState.isLanjiaChallenge = true;
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭捕获弹窗
        document.getElementById('capture-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 绑定捕获弹窗中的天元按钮
    document.getElementById('capture-tianyuan').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到天元的角色数据（ID为584015）
        const tianyuanCard = cardData.find(card => card.id === 584015);
        
        if (tianyuanCard) {
            // 在5号位（索引为4）放置天元
            gameState.enemyCards[4] = { ...tianyuanCard };
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染天元卡牌
        if (tianyuanCard) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 标记为天元挑战模式
        gameState.isTianyuanChallenge = true;
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭捕获弹窗
        document.getElementById('capture-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 绑定捕获弹窗中的小辣椒按钮
    document.getElementById('capture-xiaolajiao').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到小辣椒的角色数据（ID为584029）
        const xiaolajiaoCard = cardData.find(card => card.id === 584029);
        
        if (xiaolajiaoCard) {
            // 在5号位（索引为4）放置小辣椒
            gameState.enemyCards[4] = { ...xiaolajiaoCard };
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染小辣椒卡牌
        if (xiaolajiaoCard) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 标记为小辣椒挑战模式
        gameState.isXiaolajiaoChallenge = true;
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭捕获弹窗
        document.getElementById('capture-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 绑定捕获弹窗中的莱斯按钮
    document.getElementById('capture-laishi').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到莱斯的角色数据（ID为584031）
        const laishiCard = cardData.find(card => card.id === 584031);
        
        if (laishiCard) {
            // 在5号位（索引为4）放置莱斯
            gameState.enemyCards[4] = { ...laishiCard };
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染莱斯卡牌
        if (laishiCard) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 标记为莱斯挑战模式
        gameState.isLaishiChallenge = true;
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭捕获弹窗
        document.getElementById('capture-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 绑定捕获弹窗中的怯怯按钮
    document.getElementById('capture-qieqie').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到怯怯的角色数据（ID为584033）
        const qieqieCard = cardData.find(card => card.id === 584033);
        
        if (qieqieCard) {
            // 在5号位（索引为4）放置怯怯
            gameState.enemyCards[4] = { ...qieqieCard };
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染怯怯卡牌
        if (qieqieCard) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 标记为怯怯挑战模式
        gameState.isQieqieChallenge = true;
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭捕获弹窗
        document.getElementById('capture-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 点击捕获弹窗外部关闭弹窗
    document.getElementById('capture-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.style.display = 'none';
            // 恢复活动按钮的显示
            document.getElementById('activity-button').style.display = 'block';
            // 移除modal-open类，恢复背景滚动
            document.body.classList.remove('modal-open');
        }
    });
    
    // 绑定图鉴按钮
    document.getElementById('collection-button').addEventListener('click', function() {
        openCollectionModal();
    });
    
    // 绑定图鉴搜索框事件
    document.getElementById('collection-search').addEventListener('input', function(e) {
        renderCollectionCards(e.target.value);
    });
    
    // 绑定关闭图鉴按钮
    document.getElementById('close-collection').addEventListener('click', function() {
        document.getElementById('collection-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 绑定点击图鉴弹窗外部关闭
    document.getElementById('collection-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.style.display = 'none';
            // 移除modal-open类，恢复背景滚动
            document.body.classList.remove('modal-open');
        }
    });
    
    // 绑定关闭角色详情按钮
    document.getElementById('close-character-detail').addEventListener('click', function() {
        document.getElementById('character-detail-modal').style.display = 'none';
    });
    
    // 绑定点击角色详情弹窗外部关闭
    document.getElementById('character-detail-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.style.display = 'none';
        }
    });
    
    // 绑定副本弹窗的关闭事件
    document.getElementById('dungeon-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.style.display = 'none';
            // 恢复活动按钮的显示
            document.getElementById('activity-button').style.display = 'block';
            // 移除modal-open类，恢复背景滚动
            document.body.classList.remove('modal-open');
        }
    });
    
    // 绑定幽冥之战弹窗的关闭事件
    document.getElementById('ghost-battle-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.style.display = 'none';
            // 恢复活动按钮的显示
            document.getElementById('activity-button').style.display = 'block';
            // 移除modal-open类，恢复背景滚动
            document.body.classList.remove('modal-open');
        }
    });
    
    // 绑定幽冥领主挑战按钮
    document.getElementById('ghost-lord-button').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到幽冥领主的角色数据（ID为584036）
        const ghostLordCard = cardData.find(card => card.id === 584036);
        
        if (ghostLordCard) {
            // 在5号位（索引为4）放置幽冥领主
            gameState.enemyCards[4] = { ...ghostLordCard };
            // 调整生命值至100w
            gameState.enemyCards[4].health = 1000000;
            gameState.enemyCards[4].maxHealth = 1000000;
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染幽冥领主卡牌
        if (ghostLordCard) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭幽冥之战弹窗
        document.getElementById('ghost-battle-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
        
        // 设置幽冥之战模式
        gameState.isGhostBattle = true;
        gameState.ghostBattleMaxRounds = 10;
        gameState.ghostBattleTotalDamage = 0;
    });
    
    // 绑定幽冥之战兑换按钮
    document.getElementById('ghost-exchange-button').addEventListener('click', function() {
        // 检查用户是否已登录
        if (!accountState.currentUser) {
            alert('请先登录账号！');
            return;
        }
        
        // 确保用户有幽冥之证属性
        if (!accountState.currentUser.ghostTokens) {
            accountState.currentUser.ghostTokens = 0;
        }
        
        // 检查幽冥之证数量
        if (accountState.currentUser.ghostTokens < 5) {
            alert(`幽冥之证不足，需要5个，当前只有${accountState.currentUser.ghostTokens}个！`);
            return;
        }
        
        // 检查玩家是否已经拥有幽火角色
        if (accountState.currentUser.ownedCharacters.includes(584035) || accountState.currentUser.unlockedCharacters.includes(584035)) {
            alert('您已经拥有幽火角色了！');
            return;
        }
        
        // 确认兑换
        if (confirm('确定要使用5个幽冥之证兑换幽火角色吗？')) {
            // 扣除幽冥之证
            accountState.currentUser.ghostTokens -= 5;
            
            // 将幽火角色加入玩家的角色库
            accountState.currentUser.ownedCharacters.push(584035);
            // 将幽火添加到已解锁角色列表
            accountState.currentUser.unlockedCharacters.push(584035);
            
            // 更新LocalStorage
            const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
            if (accountIndex !== -1) {
                accountState.accounts[accountIndex] = accountState.currentUser;
                localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
            }
            
            // 重新生成角色库
            generateCharacterCards();
            
            // 显示兑换成功消息
            alert('兑换成功！获得新角色：幽火');
        }
    });
    
    // 绑定野怪按钮
    document.getElementById('dungeon-wild').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到野怪的角色数据（ID为9001）
        const wildCard = dungeonCardData.find(card => card.id === 9001);
        
        if (wildCard) {
            // 在5号位（索引为4）放置野怪
            gameState.enemyCards[4] = { ...wildCard };
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染野怪卡牌
        if (wildCard) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 设置副本模式和等级
        gameState.isDungeonMode = true;
        gameState.dungeonLevel = 1;
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭弹窗
        document.getElementById('dungeon-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 绑定10级野怪按钮
    document.getElementById('dungeon-wild-10').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到10级野怪的角色数据（ID为9010）
        const wildCard10 = dungeonCardData.find(card => card.id === 9010);
        
        if (wildCard10) {
            // 在5号位（索引为4）放置10级野怪
            gameState.enemyCards[4] = { ...wildCard10 };
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染10级野怪卡牌
        if (wildCard10) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 设置副本模式和等级
        gameState.isDungeonMode = true;
        gameState.dungeonLevel = 10;
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭弹窗
        document.getElementById('dungeon-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 绑定20级到90级野怪按钮
    for (let level = 20; level < 100; level += 10) {
        const buttonId = `dungeon-wild-${level}`;
        const cardId = 9000 + level;
        
        document.getElementById(buttonId).addEventListener('click', function() {
            // 清空敌方阵容
            gameState.enemyCards = [];
            
            // 找到对应等级野怪的角色数据
            const wildCard = dungeonCardData.find(card => card.id === cardId);
            
            if (wildCard) {
                // 在5号位（索引为4）放置野怪
                gameState.enemyCards[4] = { ...wildCard };
            }
            
            // 重新生成敌人九宫格
            generateGrid('enemy-grid', gameState.enemyCards);
            
            // 渲染野怪卡牌
            if (wildCard) {
                renderCard('enemy-grid', 4, gameState.enemyCards[4]);
            }
            
            // 设置副本模式和等级
            gameState.isDungeonMode = true;
            gameState.dungeonLevel = level;
            
            // 隐藏副本按钮
            document.getElementById('dungeon-button').style.display = 'none';
            
            // 关闭弹窗
            document.getElementById('dungeon-modal').style.display = 'none';
            // 移除modal-open类，恢复背景滚动
            document.body.classList.remove('modal-open');
        });
    }
    
    // 绑定100级野怪按钮
    document.getElementById('dungeon-wild-100').addEventListener('click', function() {
        // 关闭副本弹窗
        document.getElementById('dungeon-modal').style.display = 'none';
        // 打开100级野怪挑战模式选择弹窗
        document.getElementById('wild100-modal').style.display = 'flex';
        // 添加modal-open类到body，阻止背景滚动
        document.body.classList.add('modal-open');
    });
    
    // 绑定普通挑战按钮
    document.getElementById('wild100-normal').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到100级野怪的角色数据
        const wildCard = dungeonCardData.find(card => card.id === 9100);
        
        if (wildCard) {
            // 在5号位（索引为4）放置野怪
            gameState.enemyCards[4] = { ...wildCard };
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染野怪卡牌
        if (wildCard) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 设置副本模式和等级
        gameState.isDungeonMode = true;
        gameState.dungeonLevel = 100;
        gameState.isWild100Hard = false; // 普通挑战
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭弹窗
        document.getElementById('wild100-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 绑定强化挑战按钮
    document.getElementById('wild100-hard').addEventListener('click', function() {
        // 清空敌方阵容
        gameState.enemyCards = [];
        
        // 找到100级野怪的角色数据
        const wildCard = dungeonCardData.find(card => card.id === 9100);
        
        if (wildCard) {
            // 创建强化版野怪（属性翻倍）
            const hardWildCard = {
                ...wildCard,
                attack: wildCard.attack * 2,
                defense: wildCard.defense * 2,
                health: wildCard.health * 2,
                maxHealth: wildCard.health * 2
            };
            // 在5号位（索引为4）放置强化野怪
            gameState.enemyCards[4] = hardWildCard;
        }
        
        // 重新生成敌人九宫格
        generateGrid('enemy-grid', gameState.enemyCards);
        
        // 渲染野怪卡牌
        if (gameState.enemyCards[4]) {
            renderCard('enemy-grid', 4, gameState.enemyCards[4]);
        }
        
        // 设置副本模式和等级
        gameState.isDungeonMode = true;
        gameState.dungeonLevel = 100;
        gameState.isWild100Hard = true; // 强化挑战
        
        // 显示退出挑战按钮，隐藏其他按钮
        document.getElementById('activity-button').style.display = 'none';
        document.getElementById('dungeon-button').style.display = 'none';
        document.getElementById('capture-button').style.display = 'none';
        document.getElementById('dpt-test-button').style.display = 'none';
        document.getElementById('exit-challenge').style.display = 'block';
        
        // 关闭弹窗
        document.getElementById('wild100-modal').style.display = 'none';
        // 移除modal-open类，恢复背景滚动
        document.body.classList.remove('modal-open');
    });
    
    // 绑定100级野怪挑战模式选择弹窗的关闭事件
    document.getElementById('wild100-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.style.display = 'none';
            // 恢复活动按钮的显示
            document.getElementById('activity-button').style.display = 'block';
            // 移除modal-open类，恢复背景滚动
            document.body.classList.remove('modal-open');
        }
    });


}

// 打开图鉴弹窗
// 渲染图鉴卡牌（支持搜索）
function renderCollectionCards(searchQuery = '') {
    // 确保用户有unlockedCharacters属性
    if (!accountState.currentUser.unlockedCharacters) {
        accountState.currentUser.unlockedCharacters = [...(accountState.currentUser.ownedCharacters || [])];
    }
    
    const unlockedCharacterIds = accountState.currentUser.unlockedCharacters;
    
    // 生成角色卡牌
    const collectionCardsContainer = document.getElementById('collection-cards');
    collectionCardsContainer.innerHTML = '';
    
    // 过滤角色
    const filteredCards = cardData.filter(card => {
        if (!searchQuery) return true;
        return card.name.toLowerCase().includes(searchQuery.toLowerCase());
    });
    
    filteredCards.forEach(card => {
        const isUnlocked = unlockedCharacterIds.includes(card.id);
        
        const collectionCard = document.createElement('div');
        collectionCard.className = `collection-card ${isUnlocked ? 'unlocked' : 'locked'}`;
        
        // 检查是否为后添加的角色（ID >= 584037，排除幽火和幽冥）
        const isNewAdded = card.id >= 584037;
        
        collectionCard.innerHTML = `
            <div class="name">${card.name}</div>
            ${isUnlocked ? `
                ${isNewAdded ? `
                    <div class="level">敬请期待</div>
                    <div class="stats">
                        敬请期待
                    </div>
                ` : `
                    <div class="level">Lv.${card.level}</div>
                    <div class="stats">
                        攻击: ${card.attack}<br>
                        防御: ${card.defense}<br>
                        生命: ${card.health}
                    </div>
                `}
            ` : `
                <div class="level">未解锁</div>
                <div class="stats">
                    点击挑战解锁
                </div>
            `}
        `;
        
        // 添加点击事件，显示角色详情
        collectionCard.addEventListener('click', function() {
            showCharacterDetail(card, isUnlocked);
        });
        
        collectionCardsContainer.appendChild(collectionCard);
    });
}

function openCollectionModal() {
    // 检查用户是否已登录
    if (!accountState.currentUser) {
        alert('请先登录账号！');
        return;
    }
    
    // 确保用户有unlockedCharacters属性
    if (!accountState.currentUser.unlockedCharacters) {
        accountState.currentUser.unlockedCharacters = [...(accountState.currentUser.ownedCharacters || [])];
    }
    
    // 计算已解锁角色数量和总角色数量
    const totalCharacters = cardData.length;
    const unlockedCharacterIds = accountState.currentUser.unlockedCharacters;
    const unlockedCount = unlockedCharacterIds.length;
    
    // 更新进度条
    const progressBar = document.getElementById('collection-progress-bar');
    const progressText = document.getElementById('collection-progress-text');
    const progressPercentage = (unlockedCount / totalCharacters) * 100;
    
    progressBar.style.width = `${progressPercentage}%`;
    progressText.textContent = `${unlockedCount}/${totalCharacters}`;
    
    // 清空搜索框
    const searchInput = document.getElementById('collection-search');
    searchInput.value = '';
    
    // 渲染所有角色卡牌
    renderCollectionCards();
    
    // 显示图鉴弹窗
    document.getElementById('collection-modal').style.display = 'flex';
    // 添加modal-open类到body，阻止背景滚动
    document.body.classList.add('modal-open');
}

// 显示角色详情
function showCharacterDetail(card, isUnlocked) {
    // 检查是否为后添加的角色（ID >= 584037，排除幽火和幽冥）
    const isNewAdded = card.id >= 584037;
    
    // 更新角色详情标题
    if (isUnlocked) {
        document.getElementById('character-detail-name').innerHTML = `${card.name} 详情`;
    } else {
        document.getElementById('character-detail-name').innerHTML = `${card.name} 详情 <span style="color: #999; font-weight: normal;">未获得</span>`;
    }
    
    // 生成角色详情内容
    const detailContent = document.getElementById('character-detail-content');
    
    if (isNewAdded) {
        // 后添加的角色显示"敬请期待"
        detailContent.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <h4 style="font-size: 24px; color: #666;">敬请期待</h4>
                <p style="margin-top: 20px; color: #999;">该角色的详细信息正在整理中</p>
            </div>
        `;
    } else {
        // 原有的角色显示详细信息
        // 获取角色的实际等级
        const characterLevel = (accountState.currentUser.characterLevels && accountState.currentUser.characterLevels[card.id]) || 1;
        // 计算实际属性（根据等级）
        const levelFactor = characterLevel / 100;
        const actualAttack = Math.round(card.attack * levelFactor);
        const actualDefense = Math.round(card.defense * levelFactor);
        const actualHealth = Math.round(card.health * levelFactor);
        
        detailContent.innerHTML = `
            <h4>基本属性</h4>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
                <p>等级: Lv.${characterLevel}</p>
                <p>攻击: ${actualAttack}</p>
                <p>防御: ${actualDefense}</p>
                <p>生命: ${actualHealth}</p>
                <p>闪避率: ${Math.round((card.dodgeRate || 0) * 100)}%</p>
                <p>命中率: ${Math.round((card.hitRate || 0) * 100)}%</p>
                <p>格挡率: ${Math.round((card.blockRate || 0) * 100)}%</p>
                <p>破挡率: ${Math.round((card.breakRate || 0) * 100)}%</p>
                <p>暴击率: ${Math.round((card.criticalRate || 0) * 100)}%</p>
                <p>暴伤率: ${Math.round((card.criticalDamage || 0) * 100)}%</p>
            </div>
            
            <h4>普通攻击</h4>
            <div class="skill">
                <p>对敌方单体造成${Math.round((card.normalDamage || 1) * 100)}%的伤害${card.poisonChance ? `，${Math.round((card.poisonChance || 0) * 100)}%概率对目标造成【中毒】(持续${card.poisonDuration || 2}回合)` : ''}${card.burnChance ? `，${Math.round((card.burnChance || 0) * 100)}%概率对目标造成【灼烧】(持续${card.burnDuration || 1}回合)` : ''}${card.freezeChance ? `，${Math.round((card.freezeChance || 0) * 100)}%概率对目标造成【冰冻】(持续${card.freezeDuration || 1}回合)` : ''}${card.id === 584013 ? `，自身行动时提升自身防御力20，持续1回合` : ''}${card.id === 584014 ? `，自身行动时提升自身防御力25，持续1回合` : ''}${card.id === 584015 ? `，自身行动时提升自身攻击力30，持续1回合` : ''}${card.id === 584016 ? `，自身行动时提升自身攻击力40，持续1回合` : ''}${card.id === 584021 ? `，降低目标防御力20，持续1回合` : ''}${card.id === 584022 ? `，降低目标防御力25，持续1回合` : ''}${card.id === 584023 ? `，5%概率秒杀目标（秒杀：造成敌方当前生命值上限的伤害，该伤害不受任何影响）` : ''}${card.id === 584024 ? `，10%概率秒杀目标（秒杀：造成敌方当前生命值上限的伤害，该伤害不受任何影响）` : ''}${card.id === 584027 ? `，自身行动时提升15%格挡率（持续1回合）` : ''}${card.id === 584028 ? `，自身行动时提升25%格挡率（持续1回合）` : ''}${card.id === 584033 ? `，行动时提升自身攻击力20，持续1回合` : ''}${card.id === 584034 ? `，行动时提升自身攻击力25，持续1回合` : ''}${(card.id === 584035 || card.id === 584036) ? `，本次伤害必中` : ''}</p>
            </div>
            
            <h4>原点技</h4>
            <div class="skill">
                ${card.id === 584015 ? `<p>对敌方一列造成${Math.round((card.skillDamage || 0.85) * 100)}%的伤害，对于敌方后排角色伤害衰减10%</p>` : card.id === 584016 ? `<p>对敌方一列造成${Math.round((card.skillDamage || 0.85) * 100)}%的伤害，对于敌方后排角色伤害衰减5%</p>` : `<p>对敌方单体造成${Math.round((card.skillDamage || 1.5) * 100)}%的伤害，${getSkillEffect(card.id).replace('<p>效果: ', '').replace('</p>', '')}</p>`}
            </div>
            
            <h4>天赋</h4>
            <div class="skill">
                ${getTalentEffect(card.id)}
            </div>
        `;
    }
    
    // 显示角色详情弹窗
    document.getElementById('character-detail-modal').style.display = 'flex';
}

// 获取技能效果描述
function getSkillEffect(cardId) {
    switch(cardId) {
        case 583001: // 乔乔
            return '<p>效果: 提升自身攻击力5%（持续1回合）</p>';
        case 583002: // 洛洛
            return '<p>效果: 提升自身闪避率15%（持续1回合）</p>';
        case 583003: // 夜夜
            return '<p>效果: 恢复自身5%生命值上限</p>';
        case 583004: // 关关
            return '<p>效果: 提升自身格挡率10%（持续1回合）</p>';
        case 583005: // 空空
            return '<p>效果: 额外造成相当于本次伤害10%的伤害</p>';
        case 584001: // 辛克
            return '<p>效果: 提升自身攻击力50（不可叠加）</p>';
        case 584002: // 辛巴克
            return '<p>效果: 提升自身攻击力60（不可叠加）</p>';
        case 584003: // 小印
            return '<p>效果: 恢复自身75点生命</p>';
        case 584004: // 印第安
            return '<p>效果: 恢复自身110点生命</p>';
        case 584005: // 多丽
            return '<p>效果: 提升自身攻击力53（不可叠加）</p>';
        case 584006: // 多络丝
            return '<p>效果: 提升自身攻击力62（不可叠加）</p>';
        case 584007: // 小克
            return '<p>效果: 若目标处于【灼烧】，则本次攻击必定暴击</p>';
        case 584008: // 克罗伊
            return '<p>效果: 若目标处于【灼烧】，则本次攻击必定暴击</p>';
        case 584009: // 阿拉熊
            return '<p>效果: 提升自身50点防御力（不可叠加）</p>';
        case 584010: // 索拉熊
            return '<p>效果: 提升自身50点防御力（不可叠加）</p>';
        case 584011: // 洛尔
            return '<p>效果: 偷取目标15防御力加于自身，持续1回合</p>';
        case 584012: // 洛特
            return '<p>效果: 偷取目标25防御力加于自身，持续1回合</p>';
        case 584013: // 蓝甲
            return '<p>效果: 30%概率【眩晕】目标1回合</p>';
        case 584014: // 蓝甲兽
            return '<p>效果: 60%概率【眩晕】目标1回合</p>';
        case 584015: // 天元
            return '<p>效果: 对敌方一列造成伤害，对于敌方后排角色伤害衰减10%</p>';
        case 584016: // 天启
            return '<p>效果: 对敌方一列造成伤害，对于敌方后排角色伤害衰减5%</p>';
        case 584023: // 水印
            return '<p>效果: 自身行动时提升自身30点最终伤害（上限3层）</p>';
        case 584024: // 水为之
            return '<p>效果: 自身行动时提升自身50点最终伤害（上限3层）</p>';
        case 584025: // 蟹小甲
            return '<p>效果: 降低目标防御力20（持续1回合）</p>';
        case 584026: // 蟹横横
            return '<p>效果: 降低目标防御力30（持续1回合）</p>';
        case 584027: // 叮当龟
            return '<p>效果: 降低自身下一次受到的伤害20点</p>';
        case 584028: // 八达龟
            return '<p>效果: 降低自身下一次受到的伤害30点</p>';
        case 584029: // 小辣椒
            return '<p>效果: 行动时提升自身暴击率5%（持续1回合）</p>';
        case 584030: // 火爆椒
            return '<p>效果: 行动时提升自身暴击率10%（持续1回合）</p>';
        case 584035: // 幽火
            return '<p>效果: 扣除目标2点原点值</p>';
        case 584036: // 幽冥
            return '<p>效果: 扣除目标2点原点值</p>';
        default:
            return '<p>效果: 无特殊效果</p>';
    }
}

// 获取天赋描述
function getTalentEffect(cardId) {
    switch(cardId) {
        case 583001: // 乔乔
            return '<p>效果: 自身行动时造成的最终伤害提升10%（不可叠加）</p>';
        case 583002: // 洛洛
            return '<p>效果: 自身行动时额外提升自身10%闪避率（不可叠加）</p>';
        case 583003: // 夜夜
            return '<p>效果: 每次行动后额外恢复相当于30%攻击力的生命值，中毒伤害提升50%</p>';
        case 583004: // 关关
            return '<p>效果: 自身行动时额外提升自身25%格挡率（不可叠加）</p>';
        case 583005: // 空空
            return '<p>效果: 每次行动时提升7%暴伤率，10%暴击率（可叠加，上限5层）</p>';
        case 584001: // 辛克
            return '<p>效果: 无特殊效果</p>';
        case 584002: // 辛巴克
            return '<p>效果: 无特殊效果</p>';
        case 584003: // 小印
            return '<p>效果: 无特殊效果</p>';
        case 584004: // 印第安
            return '<p>效果: 无特殊效果</p>';
        case 584005: // 多丽
            return '<p>效果: 无特殊效果</p>';
        case 584006: // 多络丝
            return '<p>效果: 无特殊效果</p>';
        case 584007: // 小克
            return '<p>效果: 无特殊效果</p>';
        case 584008: // 克罗伊
            return '<p>效果: 无特殊效果</p>';
        case 584009: // 阿拉熊
            return '<p>效果: 无特殊效果</p>';
        case 584010: // 索拉熊
            return '<p>效果: 无特殊效果</p>';
        case 584011: // 洛尔
            return '<p>效果: 无特殊效果</p>';
        case 584012: // 洛特
            return '<p>效果: 无特殊效果</p>';
        case 584013: // 蓝甲
            return '<p>效果: 无特殊效果</p>';
        case 584014: // 蓝甲兽
            return '<p>效果: 无特殊效果</p>';
        case 584015: // 天元
            return '<p>效果: 无特殊效果</p>';
        case 584016: // 天启
            return '<p>效果: 无特殊效果</p>';
        case 584025: // 蟹小甲
            return '<p>效果: 无特殊效果</p>';
        case 584026: // 蟹横横
            return '<p>效果: 无特殊效果</p>';
        case 584027: // 叮当龟
            return '<p>效果: 无特殊效果</p>';
        case 584028: // 八达龟
            return '<p>效果: 无特殊效果</p>';
        case 584029: // 小辣椒
            return '<p>效果: 无特殊效果</p>';
        case 584030: // 火爆椒
            return '<p>效果: 无特殊效果</p>';
        default:
            return '<p>效果: 无特殊效果</p>';
    }
}

// 导出战斗日志到桌面txt文件
function exportBattleLog() {
    if (gameState.battleLog.length === 0) {
        alert('暂无战斗日志可导出！');
        return;
    }
    
    // 构建日志内容
    let logContent = '奥奇传说战斗日志\n';
    logContent += '=' .repeat(50) + '\n';
    
    gameState.battleLog.forEach((log, index) => {
        logContent += `${index + 1}. ${log.message}\n`;
    });
    
    logContent += '=' .repeat(50) + '\n';
    logContent += `导出时间: ${new Date().toLocaleString()}`;
    
    // 创建Blob对象
    const blob = new Blob([logContent], { type: 'text/plain' });
    
    // 创建下载链接
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `battle_log_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    
    // 触发下载
    a.click();
    
    // 清理
    setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, 100);
}

// 重置所有卡牌状态
function resetCardStates() {
    // 重置玩家卡牌状态
    for (let i = 0; i < gameState.playerCards.length; i++) {
        const card = gameState.playerCards[i];
        if (card) {
            // 恢复生命值到初始值
            const originalCard = cardData.find(c => c.id === card.id);
            if (originalCard) {
                // 获取角色的实际等级
                const characterLevel = (accountState.currentUser.characterLevels && accountState.currentUser.characterLevels[card.id]) || 1;
                // 计算实际属性（根据等级）
                const levelFactor = characterLevel / 100;
                const actualAttack = Math.round(originalCard.attack * levelFactor);
                const actualDefense = Math.round(originalCard.defense * levelFactor);
                const actualHealth = Math.round(originalCard.health * levelFactor);
                
                card.attack = actualAttack;
                card.defense = actualDefense;
                card.health = actualHealth;
                card.maxHealth = actualHealth;
                card.origin = 4; // 初始原点值
                card.maxOrigin = originalCard.maxOrigin;
                card.skillDamage = originalCard.skillDamage;
                // 重新渲染卡牌
                renderCard('player-grid', i, card);
            }
        }
    }
    
    // 重置敌人卡牌状态
    for (let i = 0; i < gameState.enemyCards.length; i++) {
        const card = gameState.enemyCards[i];
        if (card) {
            // 恢复生命值到初始值
            let originalCard = cardData.find(c => c.id === card.id);
            // 如果在cardData中找不到，从dungeonCardData中查找（副本模式的野怪）
            if (!originalCard) {
                originalCard = dungeonCardData.find(c => c.id === card.id);
            }
            if (originalCard) {
                // 检查是否是幽冥之战模式下的幽冥领主
                if (gameState.isGhostBattle && card.id === 584036) {
                    // 保持幽冥领主的生命值为100w
                    card.health = 1000000;
                    card.maxHealth = 1000000;
                } else {
                    // 其他敌人卡牌恢复到原始生命值
                    card.health = originalCard.health;
                    card.maxHealth = originalCard.health;
                }
                card.origin = 4; // 初始原点值
                card.maxOrigin = originalCard.maxOrigin;
                card.skillDamage = originalCard.skillDamage;
                // 重新渲染卡牌
                renderCard('enemy-grid', i, card);
            }
        }
    }
}

// 刷新所有卡牌的血条
function refreshAllCardHealth(playerCards, enemyCards) {
    // 刷新玩家卡牌的血条
    playerCards.forEach(card => {
        renderCard('player-grid', card.originalIndex, card);
    });
    
    // 刷新敌人卡牌的血条
    enemyCards.forEach(card => {
        renderCard('enemy-grid', card.originalIndex, card);
    });
}

// 生成角色库卡牌
function generateCharacterCards() {
    const container = document.getElementById('characters-container');
    container.innerHTML = '';
    
    // 过滤出账号拥有的角色
    const ownedCards = cardData.filter(card => {
        return accountState.currentUser && accountState.currentUser.ownedCharacters.includes(card.id);
    });
    
    // 计算分页信息
    const totalPages = Math.ceil(ownedCards.length / gameState.charactersPerPage);
    const startIndex = (gameState.currentPage - 1) * gameState.charactersPerPage;
    const endIndex = startIndex + gameState.charactersPerPage;
    const currentPageCards = ownedCards.slice(startIndex, endIndex);
    
    // 创建滚动容器
    const scrollContainer = document.createElement('div');
    scrollContainer.className = 'characters-scroll';
    
    // 添加角色卡牌
    currentPageCards.forEach(card => {
        const characterCard = document.createElement('div');
        characterCard.className = 'character-card';
        characterCard.draggable = true;
        characterCard.dataset.cardId = card.id;
        
        // 获取角色的实际等级
        const characterLevel = (accountState.currentUser.characterLevels && accountState.currentUser.characterLevels[card.id]) || 1;
        // 计算实际属性（根据等级）
        const levelFactor = characterLevel / 100;
        const actualAttack = Math.round(card.attack * levelFactor);
        const actualDefense = Math.round(card.defense * levelFactor);
        const actualHealth = Math.round(card.health * levelFactor);
        
        // 计算最大可升级等级
        const maxUpgradeLevel = calculateMaxUpgradeLevel(card.id);
        
        // 构建升级按钮HTML
        let upgradeButtonsHTML = `
            <div class="upgrade-buttons">
        `;
        
        // 只有当角色未达到100级时才显示提升按钮
        if (characterLevel < 100) {
            upgradeButtonsHTML += `
                <button class="upgrade-btn" data-card-id="${card.id}">提升</button>
            `;
            
            // 只有当角色未达到100级且有可升级空间时才显示批量升级按钮
            if (maxUpgradeLevel > 0) {
                upgradeButtonsHTML += `
                    <button class="upgrade-multi-btn" data-card-id="${card.id}">升（${maxUpgradeLevel}）级</button>
                `;
            }
        } else if (card.hasEvolution && !card.evolved) {
            // 当角色达到100级、有进化形态且未进化时显示进化按钮
            upgradeButtonsHTML += `
                <button class="evolve-btn" data-card-id="${card.id}" style="padding: 8px 16px; background-color: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 14px; font-weight: bold; transition: all 0.3s; box-shadow: 0 2px 4px rgba(0,0,0,0.2);">进化</button>
            `;
        }
        
        upgradeButtonsHTML += `
            </div>
        `;
        
        characterCard.innerHTML = `
            <div class="name">${card.name}</div>
            <div class="level">Lv.${characterLevel}</div>
            <div class="stats">
                攻击: ${actualAttack}<br>
                防御: ${actualDefense}<br>
                生命: ${actualHealth}
            </div>
            ${upgradeButtonsHTML}
        `;
        
        // 添加拖拽事件
        characterCard.addEventListener('dragstart', handleDragStart);
        characterCard.addEventListener('dragend', handleDragEnd);
        
        // 添加点击事件，用于选择精灵
        characterCard.addEventListener('click', () => selectCharacter(card.id));
        
        // 添加提升按钮点击事件
        const upgradeBtn = characterCard.querySelector('.upgrade-btn');
        if (upgradeBtn) {
            upgradeBtn.addEventListener('click', function(e) {
                e.stopPropagation(); // 阻止事件冒泡，避免触发卡牌选择
                upgradeCharacter(card.id, 1);
            });
        }
        
        // 添加批量升级按钮点击事件
        const upgradeMultiBtn = characterCard.querySelector('.upgrade-multi-btn');
        if (upgradeMultiBtn) {
            upgradeMultiBtn.addEventListener('click', function(e) {
                e.stopPropagation(); // 阻止事件冒泡，避免触发卡牌选择
                const maxLevel = calculateMaxUpgradeLevel(card.id);
                if (maxLevel > 0) {
                    upgradeCharacter(card.id, maxLevel);
                }
            });
        }
        
        // 添加进化按钮点击事件
        const evolveBtn = characterCard.querySelector('.evolve-btn');
        if (evolveBtn) {
            evolveBtn.addEventListener('click', function(e) {
                e.stopPropagation(); // 阻止事件冒泡，避免触发卡牌选择
                
                if (card.evolutionId) {
                    // 检查水印进化水为之的特殊限制
                    if (card.id === 584023 && card.evolutionId === 584024) {
                        // 确保用户有waterChallengeCompleted属性
                        if (!accountState.currentUser.waterChallengeCompleted) {
                            alert('水印进化为水为之需要先通过奇迹之光-水为之界面的水为之挑战！');
                            return;
                        }
                    }
                    
                    // 从用户的角色库中移除当前角色
                    const currentIndex = accountState.currentUser.ownedCharacters.indexOf(card.id);
                    if (currentIndex !== -1) {
                        accountState.currentUser.ownedCharacters.splice(currentIndex, 1);
                    }
                    
                    // 将进化后的角色添加到用户的角色库中
                    if (!accountState.currentUser.ownedCharacters.includes(card.evolutionId)) {
                        accountState.currentUser.ownedCharacters.push(card.evolutionId);
                        // 设置进化后角色的等级为100级
                        accountState.currentUser.characterLevels = accountState.currentUser.characterLevels || {};
                        accountState.currentUser.characterLevels[card.evolutionId] = 100;
                    }
                    
                    // 将进化后的角色添加到已解锁角色列表
                    if (!accountState.currentUser.unlockedCharacters.includes(card.evolutionId)) {
                        accountState.currentUser.unlockedCharacters.push(card.evolutionId);
                    }
                    
                    // 更新LocalStorage
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                    }
                    
                    // 显示进化成功的消息
                    const evolutionCard = cardData.find(c => c.id === card.evolutionId);
                    if (evolutionCard) {
                        alert('进化成功！' + card.name + ' 进化为 ' + evolutionCard.name + '！');
                    }
                    
                    // 重新生成角色库
                    generateCharacterCards();
                }
            });
        }
        
        scrollContainer.appendChild(characterCard);
    });
    
    // 添加分页控制
    const paginationContainer = document.createElement('div');
    paginationContainer.style.display = 'flex';
    paginationContainer.style.justifyContent = 'center';
    paginationContainer.style.marginTop = '20px';
    paginationContainer.style.gap = '10px';
    
    // 上一页按钮
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '上一页';
    prevBtn.disabled = gameState.currentPage === 1;
    prevBtn.addEventListener('click', () => {
        if (gameState.currentPage > 1) {
            gameState.currentPage--;
            generateCharacterCards();
        }
    });
    
    // 页码显示
    const pageInfo = document.createElement('span');
    pageInfo.textContent = `第 ${gameState.currentPage} 页，共 ${totalPages} 页`;
    
    // 下一页按钮
    const nextBtn = document.createElement('button');
    nextBtn.textContent = '下一页';
    nextBtn.disabled = gameState.currentPage === totalPages || totalPages === 0;
    nextBtn.addEventListener('click', () => {
        if (gameState.currentPage < totalPages) {
            gameState.currentPage++;
            generateCharacterCards();
        }
    });
    
    paginationContainer.appendChild(prevBtn);
    paginationContainer.appendChild(pageInfo);
    paginationContainer.appendChild(nextBtn);
    
    // 组装容器
    container.appendChild(scrollContainer);
    container.appendChild(paginationContainer);
}

// 滚动角色库
let scrollPosition = 0;
const cardWidth = 135; // 卡牌宽度 + 间距

function scrollCharacters(direction) {
    const scrollContainer = document.querySelector('.characters-scroll');
    const maxScroll = (cardData.length - 5) * cardWidth; // 假设一行显示5张卡牌
    
    scrollPosition += direction * cardWidth * 2; // 每次滚动2张卡牌
    
    // 限制滚动范围
    scrollPosition = Math.max(0, Math.min(scrollPosition, maxScroll));
    
    // 应用滚动
    scrollContainer.style.transform = `translateX(-${scrollPosition}px)`;
}

// 计算升级所需金币
function calculateUpgradeCost(level) {
    if (level >= 1 && level < 10) {
        return 1;
    } else if (level >= 10 && level < 20) {
        return 3;
    } else if (level >= 20 && level < 30) {
        return 5;
    } else if (level >= 30 && level < 40) {
        return 9;
    } else if (level >= 40 && level < 50) {
        return 13;
    } else if (level >= 50 && level < 60) {
        return 17;
    } else if (level >= 60 && level < 70) {
        return 23;
    } else if (level >= 70 && level < 80) {
        return 29;
    } else if (level >= 80 && level < 90) {
        return 35;
    } else if (level >= 90 && level < 100) {
        return 40;
    }
    return 0;
}

// 计算最大可升级等级
function calculateMaxUpgradeLevel(cardId) {
    if (!accountState.currentUser) return 0;
    
    const currentLevel = (accountState.currentUser.characterLevels && accountState.currentUser.characterLevels[cardId]) || 1;
    const currentGold = accountState.currentUser.gold || 0;
    
    let maxUpgrade = 0;
    let totalCost = 0;
    
    // 最多升级10级
    for (let i = 0; i < 10; i++) {
        const nextLevel = currentLevel + i;
        if (nextLevel >= 100) break;
        
        const cost = calculateUpgradeCost(nextLevel);
        totalCost += cost;
        
        if (totalCost <= currentGold) {
            maxUpgrade = i + 1;
        } else {
            break;
        }
    }
    
    return maxUpgrade;
}

// 升级角色
function upgradeCharacter(cardId, levels) {
    if (!accountState.currentUser) {
        alert('请先登录账号');
        return;
    }
    
    const currentLevel = (accountState.currentUser.characterLevels && accountState.currentUser.characterLevels[cardId]) || 1;
    
    // 检查角色是否已经达到100级
    if (currentLevel >= 100) {
        return;
    }
    
    const targetLevel = currentLevel + levels;
    
    if (targetLevel > 100) {
        alert('角色等级不能超过100级');
        return;
    }
    
    // 计算总升级成本
    let totalCost = 0;
    for (let i = 0; i < levels; i++) {
        const levelToUpgrade = currentLevel + i;
        totalCost += calculateUpgradeCost(levelToUpgrade);
    }
    
    // 检查金币是否足够
    if (accountState.currentUser.gold < totalCost) {
        alert('金币不足');
        return;
    }
    
    // 扣除金币
    accountState.currentUser.gold -= totalCost;
    
    // 更新角色等级
    accountState.currentUser.characterLevels = accountState.currentUser.characterLevels || {};
    accountState.currentUser.characterLevels[cardId] = targetLevel;
    
    // 更新LocalStorage
    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
    if (accountIndex !== -1) {
        accountState.accounts[accountIndex] = accountState.currentUser;
        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
    }
    
    // 更新界面
    document.getElementById('user-gold').textContent = `金币: ${accountState.currentUser.gold}`;
    generateCharacterCards();
    
    // 显示升级成功消息
    const card = cardData.find(c => c.id === cardId);
    if (card) {
        // 创建自定义弹窗
        const popup = document.createElement('div');
        popup.style.position = 'fixed';
        popup.style.top = '50%';
        popup.style.left = '50%';
        popup.style.transform = 'translate(-50%, -50%)';
        popup.style.padding = '20px';
        popup.style.backgroundColor = 'white';
        popup.style.border = '2px solid #4CAF50';
        popup.style.borderRadius = '10px';
        popup.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        popup.style.zIndex = '1000';
        popup.style.textAlign = 'center';
        popup.style.fontSize = '16px';
        popup.style.fontWeight = 'bold';
        popup.style.color = '#4CAF50';
        popup.textContent = `${card.name} 升级成功！等级提升至 Lv.${targetLevel}`;
        
        // 添加到页面
        document.body.appendChild(popup);
        
        // 0.5秒后自动关闭
        setTimeout(() => {
            document.body.removeChild(popup);
        }, 500);
    }
}

// 处理拖拽开始
function handleDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.cardId);
    e.target.style.opacity = '0.5';
}

// 处理拖拽结束
function handleDragEnd(e) {
    e.target.style.opacity = '1';
}

// 选择精灵
function selectCharacter(cardId) {
    gameState.selectedCardId = cardId;
    
    // 高亮显示选中的精灵
    const characterCards = document.querySelectorAll('.character-card');
    characterCards.forEach(card => {
        if (parseInt(card.dataset.cardId) === cardId) {
            card.style.border = '2px solid #2196f3';
            card.style.boxShadow = '0 0 10px rgba(33, 150, 243, 0.5)';
        } else {
            card.style.border = 'none';
            card.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        }
    });
}

// 处理单元格点击
function handleCellClick(index) {
    const cell = document.querySelector(`#player-grid .cell[data-index="${index}"]`);
    
    // 如果已经有精灵在该位置，直接下阵
    if (gameState.playerCards[index]) {
        const removedCard = gameState.playerCards[index];
        gameState.playerCards[index] = null;
        cell.innerHTML = '';
        cell.className = 'cell';
        
        // 清除选中状态
        clearSelection();
        return;
    }
    
    // 如果有选中的精灵，放置到该位置
    if (gameState.selectedCardId) {
        const cardId = gameState.selectedCardId;
        const card = cardData.find(c => c.id === cardId);
        
        if (card) {
            // 检查是否已经有相同角色在阵容中
            const isDuplicate = gameState.playerCards.some(c => c && c.id === cardId);
            
            if (isDuplicate) {
                // 显示弹窗提示
                alert(`角色 ${card.name} 已经在阵容中了！`);
                return;
            }
            
            // 检查玩家阵容中已经有多少角色
            const currentCharacterCount = gameState.playerCards.filter(c => c).length;
            if (currentCharacterCount >= 5) {
                // 显示弹窗提示
                alert('玩家阵容最多只能上场5个角色！');
                return;
            }
            
            // 放置卡牌到指定位置，使用实际等级的属性
            const characterLevel = (accountState.currentUser.characterLevels && accountState.currentUser.characterLevels[card.id]) || 1;
            const levelFactor = characterLevel / 100;
            const actualAttack = Math.round(card.attack * levelFactor);
            const actualDefense = Math.round(card.defense * levelFactor);
            const actualHealth = Math.round(card.health * levelFactor);
            
            gameState.playerCards[index] = {
                ...card,
                attack: actualAttack,
                defense: actualDefense,
                health: actualHealth,
                maxHealth: actualHealth
            };
            renderCard('player-grid', index, gameState.playerCards[index]);
            
            // 清除选中状态
            clearSelection();
        }
    }
}

// 清除选中状态
function clearSelection() {
    gameState.selectedCardId = null;
    
    // 清除所有精灵的高亮状态
    const characterCards = document.querySelectorAll('.character-card');
    characterCards.forEach(card => {
        card.style.border = 'none';
        card.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    });
}

// 生成九宫格
function generateGrid(gridId, cardsArray) {
    const grid = document.getElementById(gridId);
    grid.innerHTML = '';
    
    // 奥奇传说阵型编号顺序
    let positionOrder;
    if (gridId === 'player-grid') {
        // 玩家阵容：标准奥奇传说阵型
        positionOrder = [7, 4, 1, 8, 5, 2, 9, 6, 3];
    } else {
        // 敌方阵容：镜像对称的奥奇传说阵型
        positionOrder = [1, 4, 7, 2, 5, 8, 3, 6, 9];
    }
    
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.index = i;
        
        // 添加位置编号（使用奥奇传说的阵型顺序）
        const positionNumber = document.createElement('div');
        positionNumber.className = 'position-number';
        positionNumber.textContent = positionOrder[i];
        cell.appendChild(positionNumber);
        
        // 为玩家格子添加拖拽事件和点击事件
        if (gridId === 'player-grid') {
            // 添加拖拽事件
            cell.addEventListener('dragover', handleDragOver);
            cell.addEventListener('dragenter', handleDragEnter);
            cell.addEventListener('dragleave', handleDragLeave);
            cell.addEventListener('drop', (e) => handleDrop(e, i));
            
            // 添加点击事件，用于放置或下阵精灵
            cell.addEventListener('click', () => handleCellClick(i));
        }
        
        grid.appendChild(cell);
    }
    
    // 渲染已有的卡牌
    if (cardsArray) {
        for (let i = 0; i < cardsArray.length; i++) {
            const card = cardsArray[i];
            if (card) {
                renderCard(gridId, i, card);
            }
        }
    }
}

// 处理拖拽经过
function handleDragOver(e) {
    e.preventDefault();
}

// 处理拖拽进入
function handleDragEnter(e) {
    e.preventDefault();
    e.target.classList.add('drag-over');
}

// 处理拖拽离开
function handleDragLeave(e) {
    e.target.classList.remove('drag-over');
}

// 处理拖拽放置
function handleDrop(e, index) {
    e.preventDefault();
    e.target.classList.remove('drag-over');
    
    const cardId = parseInt(e.dataTransfer.getData('text/plain'));
    const card = cardData.find(c => c.id === cardId);
    
    if (card) {
        // 检查是否已经有相同角色在阵容中
        const isDuplicate = gameState.playerCards.some(c => c && c.id === cardId);
        
        if (isDuplicate) {
            // 显示弹窗提示
            alert(`角色 ${card.name} 已经在阵容中了！`);
            return;
        }
        
        // 检查玩家阵容中已经有多少角色
        const currentCharacterCount = gameState.playerCards.filter(c => c).length;
        if (currentCharacterCount >= 5) {
            // 显示弹窗提示
            alert('玩家阵容最多只能上场5个角色！');
            return;
        }
        
        // 放置卡牌到指定位置，使用实际等级的属性
        const characterLevel = (accountState.currentUser.characterLevels && accountState.currentUser.characterLevels[card.id]) || 1;
        const levelFactor = characterLevel / 100;
        const actualAttack = Math.round(card.attack * levelFactor);
        const actualDefense = Math.round(card.defense * levelFactor);
        const actualHealth = Math.round(card.health * levelFactor);
        
        gameState.playerCards[index] = {
            ...card,
            attack: actualAttack,
            defense: actualDefense,
            health: actualHealth,
            maxHealth: actualHealth
        };
        renderCard('player-grid', index, gameState.playerCards[index]);
    }
}

// 随机分配敌人卡牌
function assignEnemyCards() {
    // 从cardData中筛选出ID在584001-584020之间的角色
    const eligibleCards = cardData.filter(card => card.id >= 584001 && card.id <= 584020);
    const shuffledCards = [...eligibleCards].sort(() => Math.random() - 0.5);
    for (let i = 0; i < 9; i++) {
        if (Math.random() > 0.3 && shuffledCards[i]) { // 70% 概率放置卡牌，确保卡牌存在
            const card = { 
                ...shuffledCards[i],
                origin: shuffledCards[i].origin || 0, // 确保origin属性存在
                maxOrigin: shuffledCards[i].maxOrigin || 99 // 确保maxOrigin属性存在
            };
            gameState.enemyCards[i] = card;
            renderCard('enemy-grid', i, card);
        }
    }
}

// 渲染卡牌
function renderCard(gridId, index, card) {
    const cell = document.querySelector(`#${gridId} .cell[data-index="${index}"]`);
    if (cell && card) {
        // 保存最大生命值（如果还没有）
        if (!card.maxHealth) {
            card.maxHealth = card.health;
        }
        
        // 计算生命值百分比
        const healthPercent = Math.max(0, Math.min(100, (card.health / card.maxHealth) * 100));
        
        // 计算原点百分比
        const originPercent = Math.min(100, (card.origin / 8) * 100);
        
        cell.className = 'cell occupied';
        // 检查是否有最终伤害提升buff
        const hasFinalDamageBoost = card.damageBoostApplied || false;
        
        cell.innerHTML = `
            <div class="card">
                <div class="name">${card.name || '未知'}</div>
                ${hasFinalDamageBoost ? `
                    <div class="buff-status">
                        <div class="buff-icon final-damage-boost"></div>
                    </div>
                ` : ''}
                <div class="health-bar-container">
                    <div class="health-bar" style="width: ${healthPercent}%"></div>
                    <div class="health-text">${Math.round(card.health || 0)}/${card.maxHealth || 0}</div>
                </div>
                <div class="origin-bar-container">
                    <div class="origin-bar" style="width: ${originPercent}%"></div>
                    <div class="origin-text">${card.origin || 0}/8</div>
                </div>
            </div>
        `;
    } else if (cell) {
        // 如果没有卡牌，清空单元格
        cell.className = 'cell';
        cell.innerHTML = '';
        // 添加位置编号
        const positionOrder = gridId === 'player-grid' ? [7, 4, 1, 8, 5, 2, 9, 6, 3] : [1, 4, 7, 2, 5, 8, 3, 6, 9];
        const positionNumber = document.createElement('div');
        positionNumber.className = 'position-number';
        positionNumber.textContent = positionOrder[index];
        cell.appendChild(positionNumber);
    }
}

// 开始战斗
function startBattle() {
    // 清空战斗日志
    gameState.battleLog = [];
    document.getElementById('battle-log').innerHTML = '';
    
    // 检查是否有卡牌参战
    const playerHasCards = gameState.playerCards.some(card => card);
    const enemyHasCards = gameState.enemyCards.some(card => card);
    
    if (!playerHasCards) {
        addBattleMessage('玩家未放置任何卡牌！', 'system');
        return;
    }
    
    if (!enemyHasCards) {
        addBattleMessage('敌人未放置任何卡牌！', 'system');
        return;
    }
    
    // 检查敌方阵容中是否有野怪卡牌，如果有则设置为副本模式
    for (let i = 0; i < gameState.enemyCards.length; i++) {
        const card = gameState.enemyCards[i];
        if (card) {
            const wildCard = dungeonCardData.find(c => c.id === card.id);
            if (wildCard) {
                gameState.isDungeonMode = true;
                // 根据野怪ID确定等级
                if (card.id === 9001) {
                    gameState.dungeonLevel = 1;
                } else if (card.id === 9010) {
                    gameState.dungeonLevel = 10;
                } else if (card.id === 9020) {
                    gameState.dungeonLevel = 20;
                } else if (card.id === 9030) {
                    gameState.dungeonLevel = 30;
                } else if (card.id === 9040) {
                    gameState.dungeonLevel = 40;
                } else if (card.id === 9050) {
                    gameState.dungeonLevel = 50;
                } else if (card.id === 9060) {
                    gameState.dungeonLevel = 60;
                } else if (card.id === 9070) {
                    gameState.dungeonLevel = 70;
                } else if (card.id === 9080) {
                    gameState.dungeonLevel = 80;
                } else if (card.id === 9090) {
                    gameState.dungeonLevel = 90;
                } else if (card.id === 9100) {
                    gameState.dungeonLevel = 100;
                }
                break;
            }
        }
    }
    
    // 重置所有卡牌状态
    resetCardStates();
    
    // 收集所有参战卡牌
    const playerCards = gameState.playerCards
        .map((card, index) => {
            if (card) {
                // 获取角色的实际等级
                const characterLevel = (accountState.currentUser.characterLevels && accountState.currentUser.characterLevels[card.id]) || 1;
                // 获取原始卡牌数据
                const originalCard = cardData.find(c => c.id === card.id);
                if (originalCard) {
                    // 计算实际属性（根据等级）
                    const levelFactor = characterLevel / 100;
                    const actualAttack = Math.round(originalCard.attack * levelFactor);
                    const actualDefense = Math.round(originalCard.defense * levelFactor);
                    const actualHealth = Math.round(originalCard.health * levelFactor);
                    // 调试信息
                    console.log(`角色: ${card.name}, 等级: ${characterLevel}, 基础攻击: ${originalCard.attack}, 实际攻击: ${actualAttack}`);
                    // 返回带有实际属性的卡牌
                    return {
                        ...card,
                        attack: actualAttack,
                        defense: actualDefense,
                        health: actualHealth,
                        maxHealth: actualHealth,
                        team: 'player',
                        originalIndex: index,
                        isPlayer: true
                    };
                }
            }
            return null;
        })
        .filter(card => card); // 过滤空位置
    
    const enemyCards = gameState.enemyCards
        .map((card, index) => {
            // 调试信息
            console.log(`敌方角色: ${card.name}, 攻击: ${card.attack}, 防御: ${card.defense}, 生命值: ${card.health}`);
            return { ...card, team: 'enemy', originalIndex: index, isPlayer: false };
        })
        .filter(card => card); // 过滤空位置
    
    // 计算战斗力并决定先后手
    let currentTurn = 'player'; // 默认我方先手
    let firstTurn = 'player'; // 保存第一回合的先后手
    
    // 只有挑战模式默认玩家先手，副本模式和捕获模式需要计算先后手
    if (!gameState.isLoloChallenge && !gameState.isGuanGuanChallenge && !gameState.isYeyeChallenge && !gameState.isKongKongChallenge) {
        // 计算玩家总战斗力
        const playerPower = playerCards.reduce((total, card) => {
            const power = card.attack + (card.defense * 0.05) + (card.health * 0.1);
            return total + power;
        }, 0);
        
        // 计算敌方总战斗力
        const enemyPower = enemyCards.reduce((total, card) => {
            const power = card.attack + (card.defense * 0.05) + (card.health * 0.1);
            return total + power;
        }, 0);
        
        console.log('玩家总战斗力:', playerPower);
        console.log('敌方总战斗力:', enemyPower);
        
        // 根据战斗力决定先后手
        if (enemyPower > playerPower) {
            currentTurn = 'enemy';
        } else if (enemyPower === playerPower) {
            // 战斗力相等，随机先手
            currentTurn = Math.random() > 0.5 ? 'player' : 'enemy';
        }
        
        firstTurn = currentTurn; // 保存第一回合的先后手
        console.log('先手方:', currentTurn);
    }
    
    // 按站位号从小到大排序
    playerCards.sort((a, b) => {
        const posA = getPositionInfo(a);
        const posB = getPositionInfo(b);
        return (posA ? posA.position : 99) - (posB ? posB.position : 99);
    });
    
    enemyCards.sort((a, b) => {
        const posA = getPositionInfo(a);
        const posB = getPositionInfo(b);
        return (posA ? posA.position : 99) - (posB ? posB.position : 99);
    });
    
    // 调试：打印所有卡牌的位置信息
    console.log('玩家卡牌顺序：');
    playerCards.forEach(card => {
        const posInfo = getPositionInfo(card);
        console.log(`${card.name} - 位置: ${posInfo ? posInfo.position : '未知'}`);
    });
    
    console.log('敌人卡牌顺序：');
    enemyCards.forEach(card => {
        const posInfo = getPositionInfo(card);
        console.log(`${card.name} - 位置: ${posInfo ? posInfo.position : '未知'}`);
    });
    
    // 战斗回合
    let battleRound = 1;
    let battleActive = true;
    
    // DPT模式下的每回合伤害记录
    if (gameState.isDptMode) {
        gameState.dptRoundDamage = [];
        gameState.dptTotalDamage = 0;
    }
    
    // 显示回合数
    document.getElementById('current-round').textContent = battleRound;
    document.getElementById('round-info').style.display = 'block';
    
    // 战斗消息队列，用于控制输出速度
    const battleMessages = [];
    let messageIndex = 0;
    
    // 添加回合开始消息
    battleMessages.push({ message: `第 ${battleRound} 回合开始！`, team: 'system' });
    
    // 双方轮流行动
    let playerIndex = 0;
    let enemyIndex = 0;
    
    // 收集所有战斗消息
    while (playerIndex < playerCards.length || enemyIndex < enemyCards.length) {
        if (currentTurn === 'player' && playerIndex < playerCards.length) {
            const card = playerCards[playerIndex];
            if (card.health > 0) {
                // 处理中毒效果
                if (card.poison) {
                                    const poisonDamage = Math.round(card.poison.sourceAttack * card.poison.damageRate);
                                    if (poisonDamage > 0) {
                                        card.health -= poisonDamage;
                                        battleMessages.push({
                                            message: `${card.name} 中毒发作，受到 ${poisonDamage} 点伤害！`, 
                                            team: card.team, 
                                            target: card, 
                                            isPlayer: card.isPlayer, 
                                            originalIndex: card.originalIndex
                                        });
                                    }
                    // 减少中毒持续时间
                    card.poison.duration--;
                    if (card.poison.duration <= 0) {
                        delete card.poison;
                        battleMessages.push({
                            message: `${card.name} 的中毒效果消失了！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                }
                
                // 检查是否被冰冻或眩晕
                if (card.freeze || card.stun) {
                    const effectName = card.freeze ? '冰冻' : '眩晕';
                    battleMessages.push({
                        message: `${card.name} 被${effectName}了，无法行动！`, 
                        team: card.team, 
                        target: card, 
                        isPlayer: card.isPlayer, 
                        originalIndex: card.originalIndex
                    });
                    
                    // 减少持续时间
                    if (card.freeze) {
                        card.freeze.duration--;
                        if (card.freeze.duration <= 0) {
                            delete card.freeze;
                            battleMessages.push({
                                message: `${card.name} 的冰冻效果消失了！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                    }
                    if (card.stun) {
                        card.stun.duration--;
                        if (card.stun.duration <= 0) {
                            delete card.stun;
                            battleMessages.push({
                                message: `${card.name} 的眩晕效果消失了！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                    }
                    
                    // 跳过当前角色的行动
                    playerIndex++;
                    currentTurn = 'enemy';
                    continue;
                }
                
                // 寻找目标
                const allAliveCards = [...playerCards.filter(c => c.health > 0), ...enemyCards.filter(c => c.health > 0)];
                const target = findTarget(card, allAliveCards);
                if (target) {
                    // 检查目标是否闪避
                    const targetDodgeRate = target.dodgeRate || 0.05;
                    const attackerHitRate = card.hitRate || 0.05;
                    const finalDodgeRate = Math.max(0, targetDodgeRate - attackerHitRate);
                    
                    if (Math.random() < finalDodgeRate) {
                        battleMessages.push({
                            message: `${target.name} 闪避了攻击！`, 
                            team: target.team, 
                            target: target, 
                            isPlayer: target.isPlayer, 
                            originalIndex: target.originalIndex
                        });
                    } else {
                        let damage = 0;
                        // 检查是否可以释放原点技
                        if (card.origin >= 8) {
                            // 释放原点技
                                const skillMultiplier = card.skillDamage || 1.5;
                                // 调试信息
                                console.log(`原点技伤害计算: 攻击=${card.attack}, 倍率=${skillMultiplier}, 目标防御=${target.defense}`);
                                const calculatedDamage = Math.max(0, (card.attack * skillMultiplier) - target.defense / 2);
                                console.log(`计算伤害: ${calculatedDamage}`);
                                damage = Math.max(1, Math.round(calculatedDamage));
                                console.log(`最终伤害: ${damage}`);
                            
                            // 乔乔的原点技效果：提升自身攻击力5%（持续1回合）
                            if (card.id === 583001) {
                                const attackBoost = card.attackBoost || 0.05;
                                const originalAttack = card.attack;
                                card.attack *= (1 + attackBoost);
                                battleMessages.push({
                                    message: `${card.name} 的攻击力提升了5%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始攻击力，以便下一回合结束时恢复
                                card.originalAttack = originalAttack;
                            }
                            
                            // 洛洛的原点技效果：提升自身闪避率15%（持续1回合）
                            if (card.id === 583002) {
                                const dodgeBoost = card.dodgeBoost || 0.15;
                                const originalDodgeRate = card.dodgeRate;
                                card.dodgeRate += dodgeBoost;
                                battleMessages.push({
                                    message: `${card.name} 的闪避率提升了15%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始闪避率，以便下一回合结束时恢复
                                card.originalDodgeRate = originalDodgeRate;
                            }
                            
                            // 关关的原点技效果：提升自身格挡率10%（持续1回合）
                            if (card.id === 583004) {
                                const blockBoost = card.blockBoost || 0.1;
                                const originalBlockRate = card.blockRate;
                                card.blockRate += blockBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了10%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始格挡率，以便下一回合结束时恢复
                                card.originalBlockRate = originalBlockRate;
                            }
                            
                            // 夜夜的原点技效果：恢复自身5%生命值上限
                            if (card.id === 583003) {
                                const healAmount = Math.round(card.maxHealth * 0.05);
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 空空的原点技效果：额外造成相当于本次伤害10%的伤害
                            if (card.id === 583005) {
                                const extraDamage = Math.max(1, Math.round(damage * 0.1));
                                target.health -= extraDamage;
                                damage += extraDamage;
                                battleMessages.push({
                                    message: `${card.name} 的原点技造成了额外 ${extraDamage} 点伤害！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 辛克的原点技效果：提升自身攻击力50（不可叠加）
                            if (card.id === 584001 && !card.attackBoostApplied) {
                                card.attack += 50;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力50！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 小印的原点技效果：恢复自身75点生命
                            if (card.id === 584003) {
                                const healAmount = 75;
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 印第安的原点技效果：恢复自身110点生命
                            if (card.id === 584004) {
                                const healAmount = 110;
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 多丽的原点技效果：提升自身攻击力53（不可叠加）
                            if (card.id === 584005 && !card.attackBoostApplied) {
                                card.attack += 53;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力53！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 多络丝的原点技效果：提升自身攻击力62（不可叠加）
                            if (card.id === 584006 && !card.attackBoostApplied) {
                                card.attack += 62;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力62！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 小克和克罗伊的原点技效果：若目标处于【灼烧】，则本次攻击必定暴击
                            if (card.id === 584007 || card.id === 584008) {
                                if (target.burn) {
                                    // 标记为必定暴击
                                    card.forceCritical = true;
                                    battleMessages.push({
                                        message: `${card.name} 发现目标处于灼烧状态，本次攻击必定暴击！`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            }
                            
                            // 阿拉熊和索拉熊的原点技效果：提升自身50点防御力（不可叠加）
                            if ((card.id === 584009 || card.id === 584010) && !card.defenseBoostApplied) {
                                card.defense += 50;
                                card.defenseBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身防御力50！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 洛尔和洛特的原点技效果：偷取目标防御力加于自身，持续1回合
                            if (card.id === 584011) {
                                // 洛尔偷取15点防御力
                                const stealDefense = 15;
                                target.defense = Math.max(0, target.defense - stealDefense);
                                card.defense += stealDefense;
                                card.stolenDefense = stealDefense;
                                battleMessages.push({
                                    message: `${card.name} 的原点技偷取了 ${target.name} ${stealDefense} 点防御力！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                battleMessages.push({
                                    message: `${card.name} 的防御力提升了 ${stealDefense} 点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584012) {
                                // 洛特偷取25点防御力
                                const stealDefense = 25;
                                target.defense = Math.max(0, target.defense - stealDefense);
                                card.defense += stealDefense;
                                card.stolenDefense = stealDefense;
                                battleMessages.push({
                                    message: `${card.name} 的原点技偷取了 ${target.name} ${stealDefense} 点防御力！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                battleMessages.push({
                                    message: `${card.name} 的防御力提升了 ${stealDefense} 点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584013) {
                                // 蓝甲的原点技效果：30%概率眩晕目标1回合
                                const stunChance = 0.3;
                                if (Math.random() < stunChance) {
                                    target.stun = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被眩晕了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584014) {
                                // 蓝甲兽的原点技效果：60%概率眩晕目标1回合
                                const stunChance = 0.6;
                                if (Math.random() < stunChance) {
                                    target.stun = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被眩晕了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584017) {
                                // 冰砖的原点技效果：10%概率冰冻目标1回合
                                const freezeChance = 0.1;
                                if (Math.random() < freezeChance) {
                                    target.freeze = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被冰冻了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584023) {
                                // 水印的原点技效果：对敌方单体造成85%的伤害，自身行动时提升自身30点最终伤害（上限3层）
                                const currentStacks = card.finalDamageStacks || 0;
                                const maxStacks = 3;
                                if (currentStacks < maxStacks) {
                                    card.finalDamageStacks = currentStacks + 1;
                                    card.finalDamageBoost = (card.finalDamageBoost || 0) + 30;
                                    battleMessages.push({
                                        message: `${card.name} 激活了原点技效果，最终伤害提升30点！当前层数: ${card.finalDamageStacks}/${maxStacks}`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            } else if (card.id === 584024) {
                                // 水为之的原点技效果：对敌方单体造成85%的伤害，自身行动时提升自身50点最终伤害（上限3层）
                                const currentStacks = card.finalDamageStacks || 0;
                                const maxStacks = 3;
                                if (currentStacks < maxStacks) {
                                    card.finalDamageStacks = currentStacks + 1;
                                    card.finalDamageBoost = (card.finalDamageBoost || 0) + 50;
                                    battleMessages.push({
                                        message: `${card.name} 激活了原点技效果，最终伤害提升50点！当前层数: ${card.finalDamageStacks}/${maxStacks}`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            } else if (card.id === 584025) {
                                // 蟹小甲的原点技效果：对敌方单体造成70%的伤害，降低目标防御力20（持续1回合）
                                if (!target.defenseReduction) {
                                    const defenseReduction = 20;
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584026) {
                                // 蟹横横的原点技效果：对敌方单体造成70%的伤害，降低目标防御力30（持续1回合）
                                if (!target.defenseReduction) {
                                    const defenseReduction = 30;
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584027) {
                                // 叮当龟的原点技效果：降低自身下一次受到的伤害20点
                                card.damageReduction = {
                                    amount: 20
                                };
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，下一次受到的伤害减少20点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584028) {
                                // 八达龟的原点技效果：降低自身下一次受到的伤害30点
                                card.damageReduction = {
                                    amount: 30
                                };
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，下一次受到的伤害减少30点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584035 || card.id === 584036) {
                                // 幽火和幽冥的原点技效果：扣除目标2点原点值
                                target.origin = Math.max(0, target.origin - 2);
                                battleMessages.push({
                                    message: `${card.name} 的原点技扣除了 ${target.name} 2点原点值！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584029) {
                                // 小辣椒的原点技效果：行动时提升自身暴击率5%（持续1回合）
                                const criticalRateBoost = 0.05;
                                const originalCriticalRate = card.criticalRate;
                                card.criticalRate += criticalRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，暴击率提升了5%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始暴击率，以便下一回合结束时恢复
                                card.originalCriticalRate = originalCriticalRate;
                            } else if (card.id === 584030) {
                                // 火爆椒的原点技效果：行动时提升自身暴击率10%（持续1回合）
                                const criticalRateBoost = 0.1;
                                const originalCriticalRate = card.criticalRate;
                                card.criticalRate += criticalRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，暴击率提升了10%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始暴击率，以便下一回合结束时恢复
                                card.originalCriticalRate = originalCriticalRate;
                            } else if (card.id === 584015) {
                                // 天元的原点技效果：对敌方一列造成85%的伤害，对于敌方后排角色伤害衰减10%
                                // 找到与目标同一列的所有敌方角色
                                const targetColumn = getPositionInfo(target).column;
                                const columnTargets = enemyCards.filter(enemy => {
                                    const enemyPos = getPositionInfo(enemy);
                                    return enemyPos && enemyPos.column === targetColumn && enemy.health > 0;
                                });
                                
                                // 对列中每个目标造成伤害
                                columnTargets.forEach(enemy => {
                                    let damageMultiplier = 0.85; // 基础伤害倍率
                                    const enemyPos = getPositionInfo(enemy);
                                    
                                    // 检查是否是后排角色（7、8、9号位）
                                    if (enemyPos && [7, 8, 9].includes(enemyPos.position)) {
                                        damageMultiplier *= 0.9; // 伤害衰减10%
                                    }
                                    
                                    // 计算伤害
                                    const calculatedDamage = Math.max(0, (card.attack * damageMultiplier) - enemy.defense / 2);
                                    const damage = Math.max(1, Math.round(calculatedDamage));
                                    
                                    // 应用伤害
                                    enemy.health -= damage;
                                    battleMessages.push({
                                        message: `${card.name} 对 ${enemy.name} 造成 ${damage} 点伤害！`, 
                                        team: card.team, 
                                        target: enemy, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: enemy.originalIndex
                                    });
                                    
                                    // 检查目标是否死亡
                                    if (enemy.health <= 0) {
                                        battleMessages.push({
                                            message: `${enemy.name} 被击败了！`, 
                                            team: enemy.team, 
                                            target: enemy, 
                                            isPlayer: enemy.isPlayer, 
                                            originalIndex: enemy.originalIndex
                                        });
                                    }
                                });
                            } else if (card.id === 584016) {
                                // 天启的原点技效果：对敌方一列造成85%的伤害，对于敌方后排角色伤害衰减5%
                                // 找到与目标同一列的所有敌方角色
                                const targetColumn = getPositionInfo(target).column;
                                const columnTargets = enemyCards.filter(enemy => {
                                    const enemyPos = getPositionInfo(enemy);
                                    return enemyPos && enemyPos.column === targetColumn && enemy.health > 0;
                                });
                                
                                // 对列中每个目标造成伤害
                                columnTargets.forEach(enemy => {
                                    let damageMultiplier = 0.85; // 基础伤害倍率
                                    const enemyPos = getPositionInfo(enemy);
                                    
                                    // 检查是否是后排角色（7、8、9号位）
                                    if (enemyPos && [7, 8, 9].includes(enemyPos.position)) {
                                        damageMultiplier *= 0.95; // 伤害衰减5%
                                    }
                                    
                                    // 计算伤害
                                    const calculatedDamage = Math.max(0, (card.attack * damageMultiplier) - enemy.defense / 2);
                                    const damage = Math.max(1, Math.round(calculatedDamage));
                                    
                                    // 应用伤害
                                    enemy.health -= damage;
                                    battleMessages.push({
                                        message: `${card.name} 对 ${enemy.name} 造成 ${damage} 点伤害！`, 
                                        team: card.team, 
                                        target: enemy, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: enemy.originalIndex
                                    });
                                    
                                    // 检查目标是否死亡
                                    if (enemy.health <= 0) {
                                        battleMessages.push({
                                            message: `${enemy.name} 被击败了！`, 
                                            team: enemy.team, 
                                            target: enemy, 
                                            isPlayer: enemy.isPlayer, 
                                            originalIndex: enemy.originalIndex
                                        });
                                    }
                                });
                            }
                            
                            card.origin -= 8;
                            battleMessages.push({
                                message: `${card.name} 释放了原点技！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        } else {
                            // 普通攻击
                            const normalMultiplier = card.normalDamage || 1;
                            // 调试信息
                            console.log(`普通攻击伤害计算: 攻击=${card.attack}, 倍率=${normalMultiplier}, 目标防御=${target.defense}`);
                            const calculatedDamage = Math.max(0, (card.attack * normalMultiplier) - target.defense / 2);
                            console.log(`计算伤害: ${calculatedDamage}`);
                            damage = Math.max(1, Math.round(calculatedDamage));
                            console.log(`最终伤害: ${damage}`);
                            
                            // 小克和克罗伊的普攻效果：概率对目标造成灼烧（持续1回合）
                            if (card.id === 584007 || card.id === 584008) {
                                const burnChance = card.burnChance || 0.2;
                                if (Math.random() < burnChance) {
                                    if (!target.burn) {
                                        target.burn = {
                                            duration: card.burnDuration || 1,
                                            damageRate: card.burnDamageRate || 0.15,
                                            sourceAttack: card.attack
                                        };
                                        battleMessages.push({
                                            message: `${target.name} 被灼烧了！持续 ${target.burn.duration} 回合，每次行动将受到 ${Math.round(target.burn.damageRate * 100)}% 攻击力的伤害！`, 
                                            team: target.team, 
                                            target: target, 
                                            isPlayer: target.isPlayer, 
                                            originalIndex: target.originalIndex
                                        });
                                    }
                                }
                            }
                            
                            // 阿拉熊和索拉熊的普攻效果：概率对目标造成冰冻（持续1回合）
                            if (card.id === 584009 || card.id === 584010) {
                                const freezeChance = card.freezeChance || 0.2;
                                if (Math.random() < freezeChance) {
                                    if (!target.freeze) {
                                        target.freeze = {
                                            duration: card.freezeDuration || 1
                                        };
                                        battleMessages.push({
                                            message: `${target.name} 被冰冻了！持续 ${target.freeze.duration} 回合，无法行动！`, 
                                            team: target.team, 
                                            target: target, 
                                            isPlayer: target.isPlayer, 
                                            originalIndex: target.originalIndex
                                        });
                                    }
                                }
                            }
                            
                            // 蘑菇蟹和巨菇蟹的普攻效果：降低目标防御力，持续1回合
                            if (card.id === 584021 || card.id === 584022) {
                                if (!target.defenseReduction) {
                                    const defenseReduction = card.id === 584021 ? 20 : 25; // 蘑菇蟹降低20，巨菇蟹降低25
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // 水印和水为之的普攻效果：概率秒杀目标
                            if (card.id === 584023 || card.id === 584024) {
                                const instantKillChance = card.instantKillChance || (card.id === 584023 ? 0.05 : 0.1); // 使用设置的概率或默认值
                                if (Math.random() < instantKillChance) {
                                    // 秒杀：造成敌方当前生命值上限的伤害
                                    const killDamage = target.maxHealth;
                                    target.health = 0;
                                    battleMessages.push({
                                        message: `${card.name} 发动了秒杀！${target.name} 被直接击败！`, 
                                        team: card.team, 
                                        target: target, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                    damage = killDamage; // 设置伤害为秒杀伤害
                                }
                            } else if (card.id === 584027) {
                                // 叮当龟的普攻效果：自身行动时提升15%格挡率（持续1回合）
                                const blockRateBoost = 0.15;
                                card.blockRate += blockRateBoost;
                                card.blockRateBoostApplied = true;
                                card.originalBlockRate = card.originalBlockRate || card.blockRate - blockRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了15%！持续1回合！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584028) {
                                // 八达龟的普攻效果：自身行动时提升25%格挡率（持续1回合）
                                const blockRateBoost = 0.25;
                                card.blockRate += blockRateBoost;
                                card.blockRateBoostApplied = true;
                                card.originalBlockRate = card.originalBlockRate || card.blockRate - blockRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了25%！持续1回合！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                        }
                        
                        // 检查是否触发暴击（在计算最终伤害提升之前）
                        const criticalRate = card.criticalRate || 0.05;
                        const criticalDamage = card.criticalDamage || 0.5;
                        if (card.forceCritical || Math.random() < criticalRate) {
                            // 触发暴击
                            const criticalDamageMultiplier = 1 + criticalDamage;
                            const originalDamage = damage;
                            damage = Math.round(damage * criticalDamageMultiplier);
                            battleMessages.push({
                                message: `${card.name} 触发了暴击！伤害提升至 ${damage}！`, 
                                team: card.team, 
                                target: target, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 乔乔的天赋效果：自身行动时造成的最终伤害提升10%（不可叠加）
        if (card.id === 583001 && !card.damageBoostApplied) {
                            const damageBoost = card.damageBoost || 0.1;
                            damage *= (1 + damageBoost);
                            damage = Math.round(damage);
                            card.damageBoostApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，最终伤害提升10%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 水印的最终伤害提升效果
                        if (card.id === 584023 && card.finalDamageBoost) {
                            const damageBoost = card.finalDamageBoost;
                            damage += damageBoost;
                            damage = Math.round(damage);
                        }
                        
                        // 洛洛的天赋效果：自身行动时额外提升自身10%闪避率（不可叠加）
        if (card.id === 583002 && !card.talentDodgeApplied) {
                            const talentDodgeBoost = card.talentDodgeBoost || 0.1;
                            card.dodgeRate += talentDodgeBoost;
                            card.talentDodgeApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，闪避率提升10%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 关关的天赋效果：自身行动时额外提升自身25%格挡率（不可叠加）
                        if (card.id === 583004 && !card.talentBlockApplied) {
                            const talentBlockBoost = card.talentBlockBoost || 0.25;
                            card.blockRate += talentBlockBoost;
                            card.talentBlockApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，格挡率提升25%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 空空的天赋效果：每次行动时提升7%暴伤率，10%暴击率（可叠加，上限5层）
                        if (card.id === 583005) {
                            const currentStacks = card.currentTalentStacks || 0;
                            const maxStacks = card.maxTalentStacks || 5;
                            if (currentStacks < maxStacks) {
                                const criticalRateBoost = card.talentCriticalRateBoost || 0.1;
                                const criticalDamageBoost = card.talentCriticalDamageBoost || 0.07;
                                card.criticalRate += criticalRateBoost;
                                card.criticalDamage += criticalDamageBoost;
                                card.currentTalentStacks = currentStacks + 1;
                                battleMessages.push({
                                    message: `${card.name} 激活了天赋效果，暴击率提升10%，暴伤率提升7%！当前层数: ${card.currentTalentStacks}/5`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                        }
                        
                        // 夜夜的天赋效果：每次行动后额外恢复相当于30%攻击力的生命值
                        if (card.id === 583003) {
                            const healAmount = Math.round(card.attack * (card.talentHealRate || 0.3));
                            card.health = Math.min(card.health + healAmount, card.maxHealth);
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，恢复了 ${healAmount} 点生命值！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 检查目标是否有伤害减免效果（叮当龟的原点技）
                        let finalDamage = damage;
                        if (target.damageReduction) {
                            finalDamage = Math.max(1, finalDamage - target.damageReduction.amount);
                            battleMessages.push({
                                message: `${target.name} 受到的伤害减少了 ${target.damageReduction.amount} 点！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            // 移除伤害减免效果
                            delete target.damageReduction;
                        }
                        
                        // 检查目标是否格挡
                        const targetBlockRate = target.blockRate || 0.05;
                        const attackerBreakRate = card.breakRate || 0.05;
                        const finalBlockRate = Math.max(0, targetBlockRate - attackerBreakRate);
                        
                        if (Math.random() < finalBlockRate) {
                            // 格挡成功，伤害减少20%
                            const blockedDamage = Math.max(1, Math.round(finalDamage * 0.8));
                            target.health -= blockedDamage;
                            battleMessages.push({
                                message: `${target.name} 格挡了 ${card.name} 的攻击，只受到 ${blockedDamage} 点伤害！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            
                            // 夜夜的技能效果：给受击目标添加中毒效果
                            if (card.id === 583003) {
                                // 添加中毒效果
                                if (!target.poison) {
                                    target.poison = {
                                        duration: card.poisonDuration || 2,
                                        damageRate: card.poisonDamageRate || 0.2,
                                        sourceAttack: card.attack
                                    };
                                    // 夜夜的天赋：中毒伤害提升50%
                                    if (card.id === 583003) {
                                        target.poison.damageRate *= (1 + (card.poisonDamageBoost || 0.5));
                                    }
                                    battleMessages.push({
                                        message: `${target.name} 被中毒了！持续 ${target.poison.duration} 回合，每次行动将受到 ${Math.round(target.poison.damageRate * 100)}% 攻击力的伤害！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // DPT模式下记录玩家造成的伤害
                            if (gameState.isDptMode && card.team === 'player') {
                                if (!gameState.dptRoundDamage[battleRound - 1]) {
                                    gameState.dptRoundDamage[battleRound - 1] = 0;
                                }
                                gameState.dptRoundDamage[battleRound - 1] += blockedDamage;
                                gameState.dptTotalDamage += blockedDamage;
                            }
                            // 幽冥之战模式下记录玩家造成的伤害
                            if (gameState.isGhostBattle && card.team === 'player') {
                                gameState.ghostBattleTotalDamage += blockedDamage;
                            }
                        } else {
                            // 未格挡，全额伤害
                            target.health -= finalDamage;
                            battleMessages.push({
                                message: `${card.name} 对 ${target.name} 造成 ${finalDamage} 点伤害！`, 
                                team: card.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            
                            // 夜夜的技能效果：给受击目标添加中毒效果
                            if (card.id === 583003) {
                                // 添加中毒效果
                                if (!target.poison) {
                                    target.poison = {
                                        duration: card.poisonDuration || 2,
                                        damageRate: card.poisonDamageRate || 0.2,
                                        sourceAttack: card.attack
                                    };
                                    // 夜夜的天赋：中毒伤害提升50%
                                    if (card.id === 583003) {
                                        target.poison.damageRate *= (1 + (card.poisonDamageBoost || 0.5));
                                    }
                                    battleMessages.push({
                                        message: `${target.name} 被中毒了！持续 ${target.poison.duration} 回合，每次行动将受到 ${Math.round(target.poison.damageRate * 100)}% 攻击力的伤害！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // DPT模式下记录玩家造成的伤害
                            if (gameState.isDptMode && card.team === 'player') {
                                if (!gameState.dptRoundDamage[battleRound - 1]) {
                                    gameState.dptRoundDamage[battleRound - 1] = 0;
                                }
                                gameState.dptRoundDamage[battleRound - 1] += finalDamage;
                                gameState.dptTotalDamage += finalDamage;
                            }
                            // 幽冥之战模式下记录玩家造成的伤害
                            if (gameState.isGhostBattle && card.team === 'player') {
                                gameState.ghostBattleTotalDamage += finalDamage;
                            }
                        }
                        
                        // 检查目标是否死亡
                        if (target.health <= 0) {
                            battleMessages.push({
                                message: `${target.name} 被击败了！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                        }
                    }
                    
                    // 行动后获得2点原点
                    card.origin = Math.min(card.origin + 2, card.maxOrigin);
                    battleMessages.push({
                        message: `${card.name} 获得了2点原点！当前原点: ${card.origin}/8`, 
                        team: card.team, 
                        target: card, 
                        isPlayer: card.isPlayer, 
                        originalIndex: card.originalIndex
                    });
                    
                    // 小印的普攻效果：提升自身10%暴击率（不可叠加）
                    if (card.id === 584003 && !card.criticalRateBoostApplied) {
                        const criticalRateBoost = 0.1;
                        card.criticalRate += criticalRateBoost;
                        card.criticalRateBoostApplied = true;
                        battleMessages.push({
                            message: `${card.name} 的暴击率提升了10%！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                    
                    // 印第安的普攻效果：提升自身15%暴击率（不可叠加）
                    if (card.id === 584004 && !card.criticalRateBoostApplied) {
                        const criticalRateBoost = 0.15;
                        card.criticalRate += criticalRateBoost;
                        card.criticalRateBoostApplied = true;
                        battleMessages.push({
                            message: `${card.name} 的暴击率提升了15%！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                    
                    // 蓝甲的普攻效果：提升自身防御力20，持续1回合
                    if (card.id === 584013) {
                        const defenseBoost = 20;
                        card.defense += defenseBoost;
                        card.defenseBoostApplied = true;
                        card.originalDefense = card.originalDefense || card.defense - defenseBoost;
                        battleMessages.push({
                            message: `${card.name} 的防御力提升了20点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584014) {
                        // 蓝甲兽的普攻效果：提升自身防御力25，持续1回合
                        const defenseBoost = 25;
                        card.defense += defenseBoost;
                        card.defenseBoostApplied = true;
                        card.originalDefense = card.originalDefense || card.defense - defenseBoost;
                        battleMessages.push({
                            message: `${card.name} 的防御力提升了25点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584015) {
                        // 天元的普攻效果：提升自身攻击力30，持续1回合
                        const attackBoost = 30;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了30点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584016) {
                        // 天启的普攻效果：提升自身攻击力40，持续1回合
                        const attackBoost = 40;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了40点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584033) {
                        // 怯怯的普攻效果：提升自身攻击力20，持续1回合
                        const attackBoost = 20;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了20点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584034) {
                        // 果果的普攻效果：提升自身攻击力25，持续1回合
                        const attackBoost = 25;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了25点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                }
            }
            playerIndex++;
            currentTurn = 'enemy';
        } else if (currentTurn === 'enemy' && enemyIndex < enemyCards.length) {
            const card = enemyCards[enemyIndex];
            if (card.health > 0) {
                // 检查是否被冰冻或眩晕
                if (card.freeze || card.stun) {
                    const effectName = card.freeze ? '冰冻' : '眩晕';
                    battleMessages.push({
                        message: `${card.name} 被${effectName}了，无法行动！`, 
                        team: card.team, 
                        target: card, 
                        isPlayer: card.isPlayer, 
                        originalIndex: card.originalIndex
                    });
                    
                    // 减少持续时间
                    if (card.freeze) {
                        card.freeze.duration--;
                        if (card.freeze.duration <= 0) {
                            delete card.freeze;
                            battleMessages.push({
                                message: `${card.name} 的冰冻效果消失了！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                    }
                    if (card.stun) {
                        card.stun.duration--;
                        if (card.stun.duration <= 0) {
                            delete card.stun;
                            battleMessages.push({
                                message: `${card.name} 的眩晕效果消失了！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                    }
                    
                    // 跳过当前角色的行动
                    enemyIndex++;
                    currentTurn = 'player';
                    continue;
                }
                
                // 检查是否有灼烧效果
                if (card.burn) {
                    const burnDamage = Math.round(card.burn.sourceAttack * card.burn.damageRate);
                    card.health -= burnDamage;
                    battleMessages.push({
                        message: `${card.name} 受到灼烧伤害 ${burnDamage} 点！`, 
                        team: card.team, 
                        target: card, 
                        isPlayer: card.isPlayer, 
                        originalIndex: card.originalIndex
                    });
                    
                    // 减少灼烧持续时间
                    card.burn.duration--;
                    if (card.burn.duration <= 0) {
                        delete card.burn;
                        battleMessages.push({
                            message: `${card.name} 的灼烧效果消失了！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                }
                
                // 寻找目标
                const allAliveCards = [...playerCards.filter(c => c.health > 0), ...enemyCards.filter(c => c.health > 0)];
                const target = findTarget(card, allAliveCards);
                if (target) {
                    // 检查目标是否闪避
                    const targetDodgeRate = target.dodgeRate || 0.05;
                    const attackerHitRate = card.hitRate || 0.05;
                    const finalDodgeRate = Math.max(0, targetDodgeRate - attackerHitRate);
                    
                    if (Math.random() < finalDodgeRate) {
                        battleMessages.push({
                            message: `${target.name} 闪避了攻击！`, 
                            team: target.team, 
                            target: target, 
                            isPlayer: target.isPlayer, 
                            originalIndex: target.originalIndex
                        });
                    } else {
                        let damage = 0;
                        // 检查是否可以释放原点技
                        if (card.origin >= 8) {
                            // 释放原点技
                                const skillMultiplier = card.skillDamage || 1.5;
                                // 调试信息
                                console.log(`原点技伤害计算: 攻击=${card.attack}, 倍率=${skillMultiplier}, 目标防御=${target.defense}`);
                                const calculatedDamage = Math.max(0, (card.attack * skillMultiplier) - target.defense / 2);
                                console.log(`计算伤害: ${calculatedDamage}`);
                                damage = Math.max(1, Math.round(calculatedDamage));
                                console.log(`最终伤害: ${damage}`);
                            
                            // 乔乔的原点技效果：提升自身攻击力5%（持续1回合）
                            if (card.id === 583001) {
                                const attackBoost = card.attackBoost || 0.05;
                                const originalAttack = card.attack;
                                card.attack *= (1 + attackBoost);
                                battleMessages.push({
                                    message: `${card.name} 的攻击力提升了5%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始攻击力，以便下一回合结束时恢复
                                card.originalAttack = originalAttack;
                            }
                            
                            // 洛洛的原点技效果：提升自身闪避率15%（持续1回合）
                            if (card.id === 583002) {
                                const dodgeBoost = card.dodgeBoost || 0.15;
                                const originalDodgeRate = card.dodgeRate;
                                card.dodgeRate += dodgeBoost;
                                battleMessages.push({
                                    message: `${card.name} 的闪避率提升了15%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始闪避率，以便下一回合结束时恢复
                                card.originalDodgeRate = originalDodgeRate;
                            }
                            
                            // 关关的原点技效果：提升自身格挡率10%（持续1回合）
                            if (card.id === 583004) {
                                const blockBoost = card.blockBoost || 0.1;
                                const originalBlockRate = card.blockRate;
                                card.blockRate += blockBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了10%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始格挡率，以便下一回合结束时恢复
                                card.originalBlockRate = originalBlockRate;
                            }
                            
                            // 夜夜的原点技效果：恢复自身5%生命值上限
                            if (card.id === 583003) {
                                const healAmount = Math.round(card.maxHealth * 0.05);
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 空空的原点技效果：额外造成相当于本次伤害10%的伤害
                            if (card.id === 583005) {
                                const extraDamage = Math.max(1, Math.round(damage * 0.1));
                                target.health -= extraDamage;
                                damage += extraDamage;
                                battleMessages.push({
                                    message: `${card.name} 的原点技造成了额外 ${extraDamage} 点伤害！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 辛克的原点技效果：提升自身攻击力50（不可叠加）
                            if (card.id === 584001 && !card.attackBoostApplied) {
                                card.attack += 50;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力50！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 小印的原点技效果：恢复自身75点生命
                            if (card.id === 584003) {
                                const healAmount = 75;
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 印第安的原点技效果：恢复自身110点生命
                            if (card.id === 584004) {
                                const healAmount = 110;
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 多丽的原点技效果：提升自身攻击力53（不可叠加）
                            if (card.id === 584005 && !card.attackBoostApplied) {
                                card.attack += 53;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力53！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 多络丝的原点技效果：提升自身攻击力62（不可叠加）
                            if (card.id === 584006 && !card.attackBoostApplied) {
                                card.attack += 62;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力62！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 小克和克罗伊的原点技效果：若目标处于【灼烧】，则本次攻击必定暴击
                            if (card.id === 584007 || card.id === 584008) {
                                if (target.burn) {
                                    // 标记为必定暴击
                                    card.forceCritical = true;
                                    battleMessages.push({
                                        message: `${card.name} 发现目标处于灼烧状态，本次攻击必定暴击！`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            }
                            
                            // 阿拉熊和索拉熊的原点技效果：提升自身50点防御力（不可叠加）
                            if ((card.id === 584009 || card.id === 584010) && !card.defenseBoostApplied) {
                                card.defense += 50;
                                card.defenseBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身防御力50！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 洛尔和洛特的原点技效果：偷取目标防御力加于自身，持续1回合
                            if (card.id === 584011) {
                                // 洛尔偷取15点防御力
                                const stealDefense = 15;
                                target.defense = Math.max(0, target.defense - stealDefense);
                                card.defense += stealDefense;
                                card.stolenDefense = stealDefense;
                                battleMessages.push({
                                    message: `${card.name} 的原点技偷取了 ${target.name} ${stealDefense} 点防御力！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                battleMessages.push({
                                    message: `${card.name} 的防御力提升了 ${stealDefense} 点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584012) {
                                // 洛特偷取25点防御力
                                const stealDefense = 25;
                                target.defense = Math.max(0, target.defense - stealDefense);
                                card.defense += stealDefense;
                                card.stolenDefense = stealDefense;
                                battleMessages.push({
                                    message: `${card.name} 的原点技偷取了 ${target.name} ${stealDefense} 点防御力！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                battleMessages.push({
                                    message: `${card.name} 的防御力提升了 ${stealDefense} 点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584013) {
                                // 蓝甲的原点技效果：30%概率眩晕目标1回合
                                const stunChance = 0.3;
                                if (Math.random() < stunChance) {
                                    target.stun = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被眩晕了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584014) {
                                // 蓝甲兽的原点技效果：60%概率眩晕目标1回合
                                const stunChance = 0.6;
                                if (Math.random() < stunChance) {
                                    target.stun = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被眩晕了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584017) {
                                // 冰砖的原点技效果：10%概率冰冻目标1回合
                                const freezeChance = 0.1;
                                if (Math.random() < freezeChance) {
                                    target.freeze = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被冰冻了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584023) {
                                // 水印的原点技效果：对敌方单体造成85%的伤害，自身行动时提升自身30点最终伤害（上限3层）
                                const currentStacks = card.finalDamageStacks || 0;
                                const maxStacks = 3;
                                if (currentStacks < maxStacks) {
                                    card.finalDamageStacks = currentStacks + 1;
                                    card.finalDamageBoost = (card.finalDamageBoost || 0) + 30;
                                    battleMessages.push({
                                        message: `${card.name} 激活了原点技效果，最终伤害提升30点！当前层数: ${card.finalDamageStacks}/${maxStacks}`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            } else if (card.id === 584024) {
                                // 水为之的原点技效果：对敌方单体造成85%的伤害，自身行动时提升自身50点最终伤害（上限3层）
                                const currentStacks = card.finalDamageStacks || 0;
                                const maxStacks = 3;
                                if (currentStacks < maxStacks) {
                                    card.finalDamageStacks = currentStacks + 1;
                                    card.finalDamageBoost = (card.finalDamageBoost || 0) + 50;
                                    battleMessages.push({
                                        message: `${card.name} 激活了原点技效果，最终伤害提升50点！当前层数: ${card.finalDamageStacks}/${maxStacks}`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            } else if (card.id === 584025) {
                                // 蟹小甲的原点技效果：对敌方单体造成70%的伤害，降低目标防御力20（持续1回合）
                                if (!target.defenseReduction) {
                                    const defenseReduction = 20;
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584026) {
                                // 蟹横横的原点技效果：对敌方单体造成70%的伤害，降低目标防御力30（持续1回合）
                                if (!target.defenseReduction) {
                                    const defenseReduction = 30;
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584027) {
                                // 叮当龟的原点技效果：降低自身下一次受到的伤害20点
                                card.damageReduction = {
                                    amount: 20
                                };
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，下一次受到的伤害减少20点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584028) {
                                // 八达龟的原点技效果：降低自身下一次受到的伤害30点
                                card.damageReduction = {
                                    amount: 30
                                };
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，下一次受到的伤害减少30点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584035 || card.id === 584036) {
                                // 幽火和幽冥的原点技效果：扣除目标2点原点值
                                target.origin = Math.max(0, target.origin - 2);
                                battleMessages.push({
                                    message: `${card.name} 的原点技扣除了 ${target.name} 2点原点值！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584029) {
                                // 小辣椒的原点技效果：行动时提升自身暴击率5%（持续1回合）
                                const criticalRateBoost = 0.05;
                                const originalCriticalRate = card.criticalRate;
                                card.criticalRate += criticalRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，暴击率提升了5%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始暴击率，以便下一回合结束时恢复
                                card.originalCriticalRate = originalCriticalRate;
                            } else if (card.id === 584030) {
                                // 火爆椒的原点技效果：行动时提升自身暴击率10%（持续1回合）
                                const criticalRateBoost = 0.1;
                                const originalCriticalRate = card.criticalRate;
                                card.criticalRate += criticalRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，暴击率提升了10%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始暴击率，以便下一回合结束时恢复
                                card.originalCriticalRate = originalCriticalRate;
                            } else if (card.id === 584015) {
                                // 天元的原点技效果：对敌方一列造成85%的伤害，对于敌方后排角色伤害衰减10%
                                // 找到与目标同一列的所有敌方角色
                                const targetColumn = getPositionInfo(target).column;
                                const columnTargets = enemyCards.filter(enemy => {
                                    const enemyPos = getPositionInfo(enemy);
                                    return enemyPos && enemyPos.column === targetColumn && enemy.health > 0;
                                });
                                
                                // 对列中每个目标造成伤害
                                columnTargets.forEach(enemy => {
                                    let damageMultiplier = 0.85; // 基础伤害倍率
                                    const enemyPos = getPositionInfo(enemy);
                                    
                                    // 检查是否是后排角色（7、8、9号位）
                                    if (enemyPos && [7, 8, 9].includes(enemyPos.position)) {
                                        damageMultiplier *= 0.9; // 伤害衰减10%
                                    }
                                    
                                    // 计算伤害
                                    const calculatedDamage = Math.max(0, (card.attack * damageMultiplier) - enemy.defense / 2);
                                    const damage = Math.max(1, Math.round(calculatedDamage));
                                    
                                    // 应用伤害
                                    enemy.health -= damage;
                                    battleMessages.push({
                                        message: `${card.name} 对 ${enemy.name} 造成 ${damage} 点伤害！`, 
                                        team: card.team, 
                                        target: enemy, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: enemy.originalIndex
                                    });
                                    
                                    // 检查目标是否死亡
                                    if (enemy.health <= 0) {
                                        battleMessages.push({
                                            message: `${enemy.name} 被击败了！`, 
                                            team: enemy.team, 
                                            target: enemy, 
                                            isPlayer: enemy.isPlayer, 
                                            originalIndex: enemy.originalIndex
                                        });
                                    }
                                });
                            } else if (card.id === 584016) {
                                // 天启的原点技效果：对敌方一列造成85%的伤害，对于敌方后排角色伤害衰减5%
                                // 找到与目标同一列的所有敌方角色
                                const targetColumn = getPositionInfo(target).column;
                                const columnTargets = enemyCards.filter(enemy => {
                                    const enemyPos = getPositionInfo(enemy);
                                    return enemyPos && enemyPos.column === targetColumn && enemy.health > 0;
                                });
                                
                                // 对列中每个目标造成伤害
                                columnTargets.forEach(enemy => {
                                    let damageMultiplier = 0.85; // 基础伤害倍率
                                    const enemyPos = getPositionInfo(enemy);
                                    
                                    // 检查是否是后排角色（7、8、9号位）
                                    if (enemyPos && [7, 8, 9].includes(enemyPos.position)) {
                                        damageMultiplier *= 0.95; // 伤害衰减5%
                                    }
                                    
                                    // 计算伤害
                                    const calculatedDamage = Math.max(0, (card.attack * damageMultiplier) - enemy.defense / 2);
                                    const damage = Math.max(1, Math.round(calculatedDamage));
                                    
                                    // 应用伤害
                                    enemy.health -= damage;
                                    battleMessages.push({
                                        message: `${card.name} 对 ${enemy.name} 造成 ${damage} 点伤害！`, 
                                        team: card.team, 
                                        target: enemy, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: enemy.originalIndex
                                    });
                                    
                                    // 检查目标是否死亡
                                    if (enemy.health <= 0) {
                                        battleMessages.push({
                                            message: `${enemy.name} 被击败了！`, 
                                            team: enemy.team, 
                                            target: enemy, 
                                            isPlayer: enemy.isPlayer, 
                                            originalIndex: enemy.originalIndex
                                        });
                                    }
                                });
                            }
                            
                            card.origin -= 8;
                            battleMessages.push({
                                message: `${card.name} 释放了原点技！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        } else {
                            // 普通攻击
                            const normalMultiplier = card.normalDamage || 1;
                            // 调试信息
                            console.log(`普通攻击伤害计算: 攻击=${card.attack}, 倍率=${normalMultiplier}, 目标防御=${target.defense}`);
                            const calculatedDamage = Math.max(0, (card.attack * normalMultiplier) - target.defense / 2);
                            console.log(`计算伤害: ${calculatedDamage}`);
                            damage = Math.max(1, Math.round(calculatedDamage));
                            console.log(`最终伤害: ${damage}`);
                            
                            // 小克和克罗伊的普攻效果：概率对目标造成灼烧（持续1回合）
                            if (card.id === 584007 || card.id === 584008) {
                                const burnChance = card.burnChance || 0.2;
                                if (Math.random() < burnChance) {
                                    if (!target.burn) {
                                        target.burn = {
                                            duration: card.burnDuration || 1,
                                            damageRate: card.burnDamageRate || 0.15,
                                            sourceAttack: card.attack
                                        };
                                        battleMessages.push({
                                            message: `${target.name} 被灼烧了！持续 ${target.burn.duration} 回合，每次行动将受到 ${Math.round(target.burn.damageRate * 100)}% 攻击力的伤害！`, 
                                            team: target.team, 
                                            target: target, 
                                            isPlayer: target.isPlayer, 
                                            originalIndex: target.originalIndex
                                        });
                                    }
                                }
                            }
                            
                            // 阿拉熊和索拉熊的普攻效果：概率对目标造成冰冻（持续1回合）
                            if (card.id === 584009 || card.id === 584010) {
                                const freezeChance = card.freezeChance || 0.2;
                                if (Math.random() < freezeChance) {
                                    if (!target.freeze) {
                                        target.freeze = {
                                            duration: card.freezeDuration || 1
                                        };
                                        battleMessages.push({
                                            message: `${target.name} 被冰冻了！持续 ${target.freeze.duration} 回合，无法行动！`, 
                                            team: target.team, 
                                            target: target, 
                                            isPlayer: target.isPlayer, 
                                            originalIndex: target.originalIndex
                                        });
                                    }
                                }
                            }
                            
                            // 蘑菇蟹和巨菇蟹的普攻效果：降低目标防御力，持续1回合
                            if (card.id === 584021 || card.id === 584022) {
                                if (!target.defenseReduction) {
                                    const defenseReduction = card.id === 584021 ? 20 : 25; // 蘑菇蟹降低20，巨菇蟹降低25
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // 水印和水为之的普攻效果：概率秒杀目标
                            if (card.id === 584023 || card.id === 584024) {
                                const instantKillChance = card.instantKillChance || (card.id === 584023 ? 0.05 : 0.1); // 使用设置的概率或默认值
                                if (Math.random() < instantKillChance) {
                                    // 秒杀：造成敌方当前生命值上限的伤害
                                    const killDamage = target.maxHealth;
                                    target.health = 0;
                                    battleMessages.push({
                                        message: `${card.name} 发动了秒杀！${target.name} 被直接击败！`, 
                                        team: card.team, 
                                        target: target, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                    damage = killDamage; // 设置伤害为秒杀伤害
                                }
                            } else if (card.id === 584027) {
                                // 叮当龟的普攻效果：自身行动时提升15%格挡率（持续1回合）
                                const blockRateBoost = 0.15;
                                card.blockRate += blockRateBoost;
                                card.blockRateBoostApplied = true;
                                card.originalBlockRate = card.originalBlockRate || card.blockRate - blockRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了15%！持续1回合！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584028) {
                                // 八达龟的普攻效果：自身行动时提升25%格挡率（持续1回合）
                                const blockRateBoost = 0.25;
                                card.blockRate += blockRateBoost;
                                card.blockRateBoostApplied = true;
                                card.originalBlockRate = card.originalBlockRate || card.blockRate - blockRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了25%！持续1回合！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                        }
                        
                        // 检查是否触发暴击（在计算最终伤害提升之前）
                        const criticalRate = card.criticalRate || 0.05;
                        const criticalDamage = card.criticalDamage || 0.5;
                        if (card.forceCritical || Math.random() < criticalRate) {
                            // 触发暴击
                            const criticalDamageMultiplier = 1 + criticalDamage;
                            const originalDamage = damage;
                            damage = Math.round(damage * criticalDamageMultiplier);
                            battleMessages.push({
                                message: `${card.name} 触发了暴击！伤害提升至 ${damage}！`, 
                                team: card.team, 
                                target: target, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 乔乔的天赋效果：自身行动时造成的最终伤害提升10%（不可叠加）
        if (card.id === 583001 && !card.damageBoostApplied) {
                            const damageBoost = card.damageBoost || 0.1;
                            damage *= (1 + damageBoost);
                            damage = Math.round(damage);
                            card.damageBoostApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，最终伤害提升10%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 水印的最终伤害提升效果
                        if (card.id === 584023 && card.finalDamageBoost) {
                            const damageBoost = card.finalDamageBoost;
                            damage += damageBoost;
                            damage = Math.round(damage);
                        }
                        
                        // 洛洛的天赋效果：自身行动时额外提升自身10%闪避率（不可叠加）
        if (card.id === 583002 && !card.talentDodgeApplied) {
                            const talentDodgeBoost = card.talentDodgeBoost || 0.1;
                            card.dodgeRate += talentDodgeBoost;
                            card.talentDodgeApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，闪避率提升10%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 关关的天赋效果：自身行动时额外提升自身25%格挡率（不可叠加）
                        if (card.id === 583004 && !card.talentBlockApplied) {
                            const talentBlockBoost = card.talentBlockBoost || 0.25;
                            card.blockRate += talentBlockBoost;
                            card.talentBlockApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，格挡率提升25%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 空空的天赋效果：每次行动时提升7%暴伤率，10%暴击率（可叠加，上限5层）
                        if (card.id === 583005) {
                            const currentStacks = card.currentTalentStacks || 0;
                            const maxStacks = card.maxTalentStacks || 5;
                            if (currentStacks < maxStacks) {
                                const criticalRateBoost = card.talentCriticalRateBoost || 0.1;
                                const criticalDamageBoost = card.talentCriticalDamageBoost || 0.07;
                                card.criticalRate += criticalRateBoost;
                                card.criticalDamage += criticalDamageBoost;
                                card.currentTalentStacks = currentStacks + 1;
                                battleMessages.push({
                                    message: `${card.name} 激活了天赋效果，暴击率提升10%，暴伤率提升7%！当前层数: ${card.currentTalentStacks}/5`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                        }
                        
                        // 夜夜的天赋效果：每次行动后额外恢复相当于30%攻击力的生命值
                        if (card.id === 583003) {
                            const healAmount = Math.round(card.attack * (card.talentHealRate || 0.3));
                            card.health = Math.min(card.health + healAmount, card.maxHealth);
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，恢复了 ${healAmount} 点生命值！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 检查目标是否有伤害减免效果（叮当龟的原点技）
                        let finalDamage = damage;
                        if (target.damageReduction) {
                            finalDamage = Math.max(1, finalDamage - target.damageReduction.amount);
                            battleMessages.push({
                                message: `${target.name} 受到的伤害减少了 ${target.damageReduction.amount} 点！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            // 移除伤害减免效果
                            delete target.damageReduction;
                        }
                        
                        // 检查目标是否格挡
                        const targetBlockRate = target.blockRate || 0.05;
                        const attackerBreakRate = card.breakRate || 0.05;
                        const finalBlockRate = Math.max(0, targetBlockRate - attackerBreakRate);
                        
                        if (Math.random() < finalBlockRate) {
                            // 格挡成功，伤害减少20%
                            const blockedDamage = Math.max(1, Math.round(finalDamage * 0.8));
                            target.health -= blockedDamage;
                            battleMessages.push({
                                message: `${target.name} 格挡了 ${card.name} 的攻击，只受到 ${blockedDamage} 点伤害！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            
                            // 夜夜的技能效果：给受击目标添加中毒效果
                            if (card.id === 583003) {
                                // 添加中毒效果
                                if (!target.poison) {
                                    target.poison = {
                                        duration: card.poisonDuration || 2,
                                        damageRate: card.poisonDamageRate || 0.2,
                                        sourceAttack: card.attack
                                    };
                                    // 夜夜的天赋：中毒伤害提升50%
                                    if (card.id === 583003) {
                                        target.poison.damageRate *= (1 + (card.poisonDamageBoost || 0.5));
                                    }
                                    battleMessages.push({
                                        message: `${target.name} 被中毒了！持续 ${target.poison.duration} 回合，每次行动将受到 ${Math.round(target.poison.damageRate * 100)}% 攻击力的伤害！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // DPT模式下记录玩家造成的伤害
                            if (gameState.isDptMode && card.team === 'player') {
                                if (!gameState.dptRoundDamage[battleRound - 1]) {
                                    gameState.dptRoundDamage[battleRound - 1] = 0;
                                }
                                gameState.dptRoundDamage[battleRound - 1] += blockedDamage;
                                gameState.dptTotalDamage += blockedDamage;
                            }
                            // 幽冥之战模式下记录玩家造成的伤害
                            if (gameState.isGhostBattle && card.team === 'player') {
                                gameState.ghostBattleTotalDamage += blockedDamage;
                            }
                        } else {
                            // 未格挡，全额伤害
                            target.health -= finalDamage;
                            battleMessages.push({
                                message: `${card.name} 对 ${target.name} 造成 ${finalDamage} 点伤害！`, 
                                team: card.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            
                            // 夜夜的技能效果：给受击目标添加中毒效果
                            if (card.id === 583003) {
                                // 添加中毒效果
                                if (!target.poison) {
                                    target.poison = {
                                        duration: card.poisonDuration || 2,
                                        damageRate: card.poisonDamageRate || 0.2,
                                        sourceAttack: card.attack
                                    };
                                    // 夜夜的天赋：中毒伤害提升50%
                                    if (card.id === 583003) {
                                        target.poison.damageRate *= (1 + (card.poisonDamageBoost || 0.5));
                                    }
                                    battleMessages.push({
                                        message: `${target.name} 被中毒了！持续 ${target.poison.duration} 回合，每次行动将受到 ${Math.round(target.poison.damageRate * 100)}% 攻击力的伤害！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // DPT模式下记录玩家造成的伤害
                            if (gameState.isDptMode && card.team === 'player') {
                                if (!gameState.dptRoundDamage[battleRound - 1]) {
                                    gameState.dptRoundDamage[battleRound - 1] = 0;
                                }
                                gameState.dptRoundDamage[battleRound - 1] += finalDamage;
                                gameState.dptTotalDamage += finalDamage;
                            }
                            // 幽冥之战模式下记录玩家造成的伤害
                            if (gameState.isGhostBattle && card.team === 'player') {
                                gameState.ghostBattleTotalDamage += finalDamage;
                            }
                        }
                        
                        // 检查目标是否死亡
                        if (target.health <= 0) {
                            battleMessages.push({
                                message: `${target.name} 被击败了！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                        }
                    }
                    
                    // 行动后获得2点原点
                    card.origin = Math.min(card.origin + 2, card.maxOrigin);
                    battleMessages.push({
                        message: `${card.name} 获得了2点原点！当前原点: ${card.origin}/8`, 
                        team: card.team, 
                        target: card, 
                        isPlayer: card.isPlayer, 
                        originalIndex: card.originalIndex
                    });
                    
                    // 小印的普攻效果：提升自身10%暴击率（不可叠加）
                    if (card.id === 584003 && !card.criticalRateBoostApplied) {
                        const criticalRateBoost = 0.1;
                        card.criticalRate += criticalRateBoost;
                        card.criticalRateBoostApplied = true;
                        battleMessages.push({
                            message: `${card.name} 的暴击率提升了10%！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                    
                    // 印第安的普攻效果：提升自身15%暴击率（不可叠加）
                    if (card.id === 584004 && !card.criticalRateBoostApplied) {
                        const criticalRateBoost = 0.15;
                        card.criticalRate += criticalRateBoost;
                        card.criticalRateBoostApplied = true;
                        battleMessages.push({
                            message: `${card.name} 的暴击率提升了15%！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                    
                    // 蓝甲的普攻效果：提升自身防御力20，持续1回合
                    if (card.id === 584013) {
                        const defenseBoost = 20;
                        card.defense += defenseBoost;
                        card.defenseBoostApplied = true;
                        card.originalDefense = card.originalDefense || card.defense - defenseBoost;
                        battleMessages.push({
                            message: `${card.name} 的防御力提升了20点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584014) {
                        // 蓝甲兽的普攻效果：提升自身防御力25，持续1回合
                        const defenseBoost = 25;
                        card.defense += defenseBoost;
                        card.defenseBoostApplied = true;
                        card.originalDefense = card.originalDefense || card.defense - defenseBoost;
                        battleMessages.push({
                            message: `${card.name} 的防御力提升了25点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584015) {
                        // 天元的普攻效果：提升自身攻击力30，持续1回合
                        const attackBoost = 30;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了30点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584016) {
                        // 天启的普攻效果：提升自身攻击力40，持续1回合
                        const attackBoost = 40;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了40点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584033) {
                        // 怯怯的普攻效果：提升自身攻击力20，持续1回合
                        const attackBoost = 20;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了20点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584034) {
                        // 果果的普攻效果：提升自身攻击力25，持续1回合
                        const attackBoost = 25;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了25点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                }
            }
            enemyIndex++;
            currentTurn = 'player';
        } else {
            // 如果一方已经没有单位可以行动，切换到另一方
            if (playerIndex >= playerCards.length) {
                currentTurn = 'enemy';
            } else {
                currentTurn = 'player';
            }
        }
    }
    
    // 更新游戏状态中的卡牌状态
    for (const card of playerCards) {
        gameState.playerCards[card.originalIndex] = card;
    }
    
    for (const card of enemyCards) {
        gameState.enemyCards[card.originalIndex] = card;
    }
    
    // 检查战斗是否结束
    const playerAlive = playerCards.some(card => card.health > 0);
    const enemyAlive = enemyCards.some(card => card.health > 0);
    
    // DPT模式下强制3回合结束战斗
    if (gameState.isDptMode && battleRound >= 3) {
        battleMessages.push({ message: 'DPT测试结束！', team: 'system' });
        battleActive = false;
    } else if (gameState.isGhostBattle && battleRound >= gameState.ghostBattleMaxRounds) {
        battleMessages.push({ message: '幽冥之战结束！', team: 'system' });
        battleActive = false;
    } else if (!playerAlive || !enemyAlive) {
        console.log('检查战斗是否结束:', playerAlive, enemyAlive);
        
        if (playerAlive) {
            battleMessages.push({ message: '玩家胜利！', team: 'player' });
        } else {
            battleMessages.push({ message: '敌人胜利！', team: 'enemy' });
        }
    }
    
    // 按顺序输出战斗消息，每1秒一条
    const messageInterval = setInterval(() => {
        if (messageIndex < battleMessages.length) {
            const msg = battleMessages[messageIndex];
            addBattleMessage(msg.message, msg.team);
            
            // 如果角色死亡，立即刷新血条
            if (msg.target && msg.message.includes('被击败了')) {
                if (msg.isPlayer) {
                    renderCard('player-grid', msg.originalIndex, msg.target);
                } else {
                    renderCard('enemy-grid', msg.originalIndex, msg.target);
                }
            }
            
            messageIndex++;
        } else {
            clearInterval(messageInterval);
            
            // 回合结束后刷新所有卡牌的血条
            refreshAllCardHealth(playerCards, enemyCards);
            
            // 重置回合结束时的状态
            resetTurnEndStates(playerCards, enemyCards);
            
            // 检查战斗是否结束
            if (!playerAlive || !enemyAlive) {
                battleActive = false;
                
                // 如果玩家胜利且是洛洛挑战模式，发放奖励
                if (playerAlive && gameState.isLoloChallenge) {
                    // 检查玩家是否已经拥有洛洛，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(583002) && !accountState.currentUser.unlockedCharacters.includes(583002)) {
                        // 将洛洛加入玩家的角色库
                    accountState.currentUser.ownedCharacters.push(583002);
                    // 将洛洛添加到已解锁角色列表
                    accountState.currentUser.unlockedCharacters.push(583002);
                    console.log('添加洛洛后拥有的角色:', accountState.currentUser.ownedCharacters);
                    // 更新 localStorage 中的账号数据
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    console.log('账号索引:', accountIndex);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                        console.log('LocalStorage 已更新');
                    }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得洛洛的消息
                        addBattleMessage('恭喜获得新角色：洛洛！', 'system');
                    }
                    // 重置洛洛挑战模式标记
                    gameState.isLoloChallenge = false;
                    console.log('重置洛洛挑战模式标记:', gameState.isLoloChallenge);
                } else if (playerAlive && gameState.isGuanGuanChallenge) {
                    // 如果玩家胜利且是关关挑战模式，发放奖励
                    // 检查玩家是否已经拥有关关，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(583004) && !accountState.currentUser.unlockedCharacters.includes(583004)) {
                        // 将关关加入玩家的角色库
                    accountState.currentUser.ownedCharacters.push(583004);
                    // 将关关添加到已解锁角色列表
                    accountState.currentUser.unlockedCharacters.push(583004);
                    console.log('添加关关后拥有的角色:', accountState.currentUser.ownedCharacters);
                    // 更新 localStorage 中的账号数据
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    console.log('账号索引:', accountIndex);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                        console.log('LocalStorage 已更新');
                    }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得关关的消息
                        addBattleMessage('恭喜获得新角色：关关！', 'system');
                    }
                    // 重置关关挑战模式标记
                    gameState.isGuanGuanChallenge = false;
                    console.log('重置关关挑战模式标记:', gameState.isGuanGuanChallenge);
                } else if (playerAlive && gameState.isYeyeChallenge) {
                    // 如果玩家胜利且是夜夜挑战模式，发放奖励
                    // 检查玩家是否已经拥有夜夜，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(583003) && !accountState.currentUser.unlockedCharacters.includes(583003)) {
                        // 将夜夜加入玩家的角色库
                    accountState.currentUser.ownedCharacters.push(583003);
                    // 将夜夜添加到已解锁角色列表
                    accountState.currentUser.unlockedCharacters.push(583003);
                    console.log('添加夜夜后拥有的角色:', accountState.currentUser.ownedCharacters);
                    // 更新 localStorage 中的账号数据
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    console.log('账号索引:', accountIndex);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                        console.log('LocalStorage 已更新');
                    }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得夜夜的消息
                        addBattleMessage('恭喜获得新角色：夜夜！', 'system');
                    }
                    // 重置夜夜挑战模式标记
                    gameState.isYeyeChallenge = false;
                    console.log('重置夜夜挑战模式标记:', gameState.isYeyeChallenge);
                } else if (playerAlive && gameState.isKongKongChallenge) {
                    // 如果玩家胜利且是空空挑战模式，发放奖励
                    // 检查玩家是否已经拥有空空，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(583005) && !accountState.currentUser.unlockedCharacters.includes(583005)) {
                        // 将空空加入玩家的角色库
                    accountState.currentUser.ownedCharacters.push(583005);
                    // 将空空添加到已解锁角色列表
                    accountState.currentUser.unlockedCharacters.push(583005);
                    console.log('添加空空后拥有的角色:', accountState.currentUser.ownedCharacters);
                    // 更新 localStorage 中的账号数据
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    console.log('账号索引:', accountIndex);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                        console.log('LocalStorage 已更新');
                    }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得空空的消息
                        addBattleMessage('恭喜获得新角色：空空！', 'system');
                    }
                    // 重置空空挑战模式标记
                    gameState.isKongKongChallenge = false;
                    console.log('重置空空挑战模式标记:', gameState.isKongKongChallenge);
                } else if (playerAlive && gameState.isXiaoyinChallenge) {
                    // 如果玩家胜利且是小印挑战模式，发放奖励
                    // 检查玩家是否已经拥有小印，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584003) && !accountState.currentUser.unlockedCharacters.includes(584003)) {
                        // 将小印加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584003);
                        // 将小印添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584003);
                        console.log('添加小印后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得小印的消息
                        addBattleMessage('恭喜获得新角色：小印！', 'system');
                    }
                    // 重置小印挑战模式标记
                    gameState.isXiaoyinChallenge = false;
                    console.log('重置小印挑战模式标记:', gameState.isXiaoyinChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isDuoliChallenge) {
                    // 如果玩家胜利且是多丽挑战模式，发放奖励
                    // 检查玩家是否已经拥有多丽
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584005)) {
                        // 将多丽加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584005);
                        // 将多丽添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584005);
                        console.log('添加多丽后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得多丽的消息
                        addBattleMessage('恭喜获得新角色：多丽！', 'system');
                    }
                    // 重置多丽挑战模式标记
                    gameState.isDuoliChallenge = false;
                    console.log('重置多丽挑战模式标记:', gameState.isDuoliChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isXiaokeChallenge) {
                    // 如果玩家胜利且是小克挑战模式，发放奖励
                    // 检查玩家是否已经拥有小克，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584007) && !accountState.currentUser.unlockedCharacters.includes(584007)) {
                        // 将小克加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584007);
                        // 将小克添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584007);
                        console.log('添加小克后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得小克的消息
                        addBattleMessage('恭喜获得新角色：小克！', 'system');
                    }
                    // 重置小克挑战模式标记
                    gameState.isXiaokeChallenge = false;
                    console.log('重置小克挑战模式标记:', gameState.isXiaokeChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isAlaxiongChallenge) {
                    // 如果玩家胜利且是阿拉熊挑战模式，发放奖励
                    // 检查玩家是否已经拥有阿拉熊，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584009) && !accountState.currentUser.unlockedCharacters.includes(584009)) {
                        // 将阿拉熊加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584009);
                        // 将阿拉熊添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584009);
                        console.log('添加阿拉熊后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得阿拉熊的消息
                        addBattleMessage('恭喜获得新角色：阿拉熊！', 'system');
                    }
                    // 重置阿拉熊挑战模式标记
                    gameState.isAlaxiongChallenge = false;
                    console.log('重置阿拉熊挑战模式标记:', gameState.isAlaxiongChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isLuoerChallenge) {
                    // 如果玩家胜利且是洛尔挑战模式，发放奖励
                    // 检查玩家是否已经拥有洛尔且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584011) && !accountState.currentUser.unlockedCharacters.includes(584011)) {
                        // 将洛尔加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584011);
                        // 将洛尔添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584011);
                        console.log('添加洛尔后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得洛尔的消息
                        addBattleMessage('恭喜获得新角色：洛尔！', 'system');
                    }
                    // 重置洛尔挑战模式标记
                    gameState.isLuoerChallenge = false;
                    console.log('重置洛尔挑战模式标记:', gameState.isLuoerChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isLanjiaChallenge) {
                    // 如果玩家胜利且是蓝甲挑战模式，发放奖励
                    // 检查玩家是否已经拥有蓝甲且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584013) && !accountState.currentUser.unlockedCharacters.includes(584013)) {
                        // 将蓝甲加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584013);
                        // 将蓝甲添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584013);
                        console.log('添加蓝甲后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得蓝甲的消息
                        addBattleMessage('恭喜获得新角色：蓝甲！', 'system');
                    }
                    // 重置蓝甲挑战模式标记
                    gameState.isLanjiaChallenge = false;
                    console.log('重置蓝甲挑战模式标记:', gameState.isLanjiaChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isTianyuanChallenge) {
                    // 如果玩家胜利且是天元挑战模式，发放奖励
                    // 检查玩家是否已经拥有天元且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584015) && !accountState.currentUser.unlockedCharacters.includes(584015)) {
                        // 将天元加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584015);
                        // 将天元添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584015);
                        console.log('添加天元后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得天元的消息
                        addBattleMessage('恭喜获得新角色：天元！', 'system');
                    }
                    // 重置天元挑战模式标记
                    gameState.isTianyuanChallenge = false;
                    console.log('重置天元挑战模式标记:', gameState.isTianyuanChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isXiaolajiaoChallenge) {
                    // 如果玩家胜利且是小辣椒挑战模式，发放奖励
                    // 检查玩家是否已经拥有小辣椒且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584029) && !accountState.currentUser.unlockedCharacters.includes(584029)) {
                        // 将小辣椒加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584029);
                        // 将小辣椒添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584029);
                        console.log('添加小辣椒后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得小辣椒的消息
                        addBattleMessage('恭喜获得新角色：小辣椒！', 'system');
                    }
                    // 重置小辣椒挑战模式标记
                    gameState.isXiaolajiaoChallenge = false;
                    console.log('重置小辣椒挑战模式标记:', gameState.isXiaolajiaoChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isLaishiChallenge) {
                    // 如果玩家胜利且是莱斯挑战模式，发放奖励
                    // 检查玩家是否已经拥有莱斯且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584031) && !accountState.currentUser.unlockedCharacters.includes(584031)) {
                        // 将莱斯加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584031);
                        // 将莱斯添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584031);
                        console.log('添加莱斯后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得莱斯的消息
                        addBattleMessage('恭喜获得新角色：莱斯！', 'system');
                    }
                    // 重置莱斯挑战模式标记
                    gameState.isLaishiChallenge = false;
                    console.log('重置莱斯挑战模式标记:', gameState.isLaishiChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isQieqieChallenge) {
                    // 如果玩家胜利且是怯怯挑战模式，发放奖励
                    // 检查玩家是否已经拥有怯怯且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584033) && !accountState.currentUser.unlockedCharacters.includes(584033)) {
                        // 将怯怯加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584033);
                        // 将怯怯添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584033);
                        console.log('添加怯怯后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得怯怯的消息
                        addBattleMessage('恭喜获得新角色：怯怯！', 'system');
                    }
                    // 重置怯怯挑战模式标记
                    gameState.isQieqieChallenge = false;
                    console.log('重置怯怯挑战模式标记:', gameState.isQieqieChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive) {
                    // 如果玩家胜利且是辛克挑战模式，发放奖励
                    // 检查玩家是否已经拥有辛克，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584001) && !accountState.currentUser.unlockedCharacters.includes(584001)) {
                        // 将辛克加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584001);
                        // 将辛克添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584001);
                        console.log('添加辛克后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得辛克的消息
                        addBattleMessage('恭喜获得新角色：辛克！', 'system');
                    }
                    // 重置辛克挑战模式标记
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (!playerAlive) {
                    // 敌人胜利，重置挑战模式标记
                    gameState.isLoloChallenge = false;
                    gameState.isGuanGuanChallenge = false;
                    gameState.isYeyeChallenge = false;
                    gameState.isKongKongChallenge = false;
            
                    gameState.isXiaoyinChallenge = false;
                    gameState.isDuoliChallenge = false;
                    gameState.isXiaokeChallenge = false;
                    gameState.isAlaxiongChallenge = false;
                    gameState.isLuoerChallenge = false;
                    gameState.isLanjiaChallenge = false;
                    gameState.isTianyuanChallenge = false;
                    console.log('重置挑战模式标记:', gameState.isLoloChallenge, gameState.isGuanGuanChallenge, gameState.isYeyeChallenge, gameState.isKongKongChallenge, gameState.isXiaoyinChallenge, gameState.isDuoliChallenge, gameState.isXiaokeChallenge, gameState.isAlaxiongChallenge, gameState.isLuoerChallenge, gameState.isLanjiaChallenge);
                } else if (gameState.isDptMode) {
                    // DPT模式结束，显示伤害统计
                    let damageMessage = 'DPT测试结果：\n';
                    for (let i = 0; i < gameState.dptRoundDamage.length; i++) {
                        damageMessage += `第 ${i + 1} 回合伤害：${gameState.dptRoundDamage[i]}\n`;
                    }
                    damageMessage += `总伤害：${gameState.dptTotalDamage}`;
                    alert(damageMessage);
                    
                    // 重置DPT模式标记
                    gameState.isDptMode = false;
                    console.log('重置DPT模式标记:', gameState.isDptMode);
                } else if (playerAlive && gameState.isDungeonMode) {
                    // 如果玩家胜利且是副本模式，发放金币奖励
                    let goldReward = 0;
                    const level = gameState.dungeonLevel;
                    
                    // 特殊处理100级野怪的奖励
                    if (level === 100) {
                        if (gameState.isWild100Hard) {
                            goldReward = 1000; // 强化挑战奖励1000金币
                        } else {
                            goldReward = 400; // 普通挑战奖励400金币
                        }
                    } else {
                        goldReward = goldRewards[level] || 0;
                    }
                    
                    if (goldReward > 0 && accountState.currentUser) {
                        // 增加金币
                        accountState.currentUser.gold = (accountState.currentUser.gold || 0) + goldReward;
                        // 更新LocalStorage
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                        }
                        // 更新界面上的金币显示
                        document.getElementById('user-gold').textContent = `金币: ${accountState.currentUser.gold}`;
                        // 显示获得金币的消息
                        addBattleMessage(`恭喜获得 ${goldReward} 金币！`, 'system');
                    }
                    // 重置副本模式标记
                    gameState.isDungeonMode = false;
                    gameState.dungeonLevel = 0;
                    gameState.isWild100Hard = false;
                } else if (playerAlive && gameState.isXiaoxiaChallenge) {
                    // 检查是否是蟹小甲挑战（通过阵容判断）
                    const isXiaoxiaChallenge = gameState.enemyCards.some(card => card && card.id === 584025);
                    
                    if (isXiaoxiaChallenge) {
                        // 如果是蟹小甲挑战，发放挑战之证
                        if (accountState.currentUser) {
                            // 确保用户有挑战之证属性
                            if (!accountState.currentUser.challengeTokens) {
                                accountState.currentUser.challengeTokens = 0;
                            }
                            
                            // 计算掉落的挑战之证数量
                            let tokens;
                            if (Math.random() < 0.7) {
                                // 70%概率掉落10-15个
                                tokens = Math.floor(Math.random() * 6) + 10;
                            } else {
                                // 30%概率掉落16-20个
                                tokens = Math.floor(Math.random() * 5) + 16;
                            }
                            
                            // 增加挑战之证
                            accountState.currentUser.challengeTokens += tokens;
                            
                            // 更新LocalStorage
                            const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                            if (accountIndex !== -1) {
                                accountState.accounts[accountIndex] = accountState.currentUser;
                                localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                                localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            }
                            
                            // 显示获得挑战之证的消息
                            addBattleMessage(`恭喜获得 ${tokens} 个挑战之证！当前持有：${accountState.currentUser.challengeTokens} 个`, 'system');
                        }
                    } else {
                        // 如果是水为之挑战，只标记完成挑战，不发放挑战之证
                        if (accountState.currentUser) {
                            // 标记用户已完成水为之挑战（用于水印进化）
                            accountState.currentUser.waterChallengeCompleted = true;
                            
                            // 更新LocalStorage
                            const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                            if (accountIndex !== -1) {
                                accountState.accounts[accountIndex] = accountState.currentUser;
                                localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                                localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            }
                        }
                    }
                    // 不重置蟹小甲挑战模式标记，保留挑战状态以便重复挑战
                    // gameState.isXiaoxiaChallenge = false;
                }
            } else if (gameState.isDptMode && battleRound >= 3) {
                // DPT模式下强制3回合结束战斗
                addBattleMessage('DPT测试结束！', 'system');
                
                // 显示伤害统计
                let damageMessage = 'DPT测试结果：\n';
                for (let i = 0; i < gameState.dptRoundDamage.length; i++) {
                    damageMessage += `第 ${i + 1} 回合伤害：${gameState.dptRoundDamage[i]}\n`;
                }
                damageMessage += `总伤害：${gameState.dptTotalDamage}`;
                alert(damageMessage);
                
                // 重置DPT模式标记
                gameState.isDptMode = false;
                console.log('重置DPT模式标记:', gameState.isDptMode);
            } else if (gameState.isGhostBattle && battleRound >= gameState.ghostBattleMaxRounds) {
                // 幽冥之战结束，计算伤害并发放幽冥之证
                if (accountState.currentUser) {
                    // 确保用户有幽冥之证属性
                    if (!accountState.currentUser.ghostTokens) {
                        accountState.currentUser.ghostTokens = 0;
                    }
                    
                    // 计算获得的幽冥之证数量（每1w伤害1个）
                    const damage = gameState.ghostBattleTotalDamage;
                    const tokens = Math.floor(damage / 10000);
                    
                    // 增加幽冥之证
                    accountState.currentUser.ghostTokens += tokens;
                    
                    // 更新LocalStorage
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                    }
                    
                    // 显示获得幽冥之证的消息
                    addBattleMessage(`幽冥之战结束！总伤害：${damage}，获得 ${tokens} 个幽冥之证！当前持有：${accountState.currentUser.ghostTokens} 个`, 'system');
                }
                // 重置幽冥之战模式标记
                gameState.isGhostBattle = false;
            } else {
                // 进入下一回合，在挑战模式下强制玩家先手
                battleRound++;
                let nextTurn = 'player'; // 默认玩家先手
                // 在非挑战模式、副本模式和捕获模式下，每回合的先后手必须和第一回合完全一致
                if (!gameState.isLoloChallenge && !gameState.isGuanGuanChallenge && !gameState.isYeyeChallenge && !gameState.isKongKongChallenge) {
                    nextTurn = firstTurn; // 使用第一回合的先后手
                }
                startTurn(playerCards, enemyCards, battleRound, nextTurn, firstTurn);
            }
        }
    }, 1000);
}

// 开始新回合
function startTurn(playerCards, enemyCards, battleRound, currentTurn, firstTurn) {
    // 只有挑战模式下强制玩家每回合先出手
    if (gameState.isLoloChallenge || gameState.isGuanGuanChallenge || gameState.isYeyeChallenge || gameState.isKongKongChallenge) {
        currentTurn = 'player';
    }
    // 在副本模式和捕获模式下，每回合的先后手必须和第一回合完全一致
    if (gameState.isDungeonMode || gameState.isXiaoyinChallenge || gameState.isDuoliChallenge || gameState.isXiaokeChallenge || gameState.isAlaxiongChallenge || gameState.isLuoerChallenge || gameState.isTianyuanChallenge || gameState.isXiaoxiaChallenge) {
        currentTurn = firstTurn;
    }
    
    // 更新回合数显示
    document.getElementById('current-round').textContent = battleRound;
    
    // 战斗消息队列，用于控制输出速度
    const battleMessages = [];
    let messageIndex = 0;
    
    // 添加回合开始消息
    battleMessages.push({ message: `第 ${battleRound} 回合开始！`, team: 'system' });
    
    // 双方轮流行动
    let playerIndex = 0;
    let enemyIndex = 0;
    
    // 收集所有战斗消息
    while (playerIndex < playerCards.length || enemyIndex < enemyCards.length) {
        if (currentTurn === 'player' && playerIndex < playerCards.length) {
            const card = playerCards[playerIndex];
            if (card.health > 0) {
                // 处理中毒效果
                if (card.poison) {
                                    const poisonDamage = Math.round(card.poison.sourceAttack * card.poison.damageRate);
                                    if (poisonDamage > 0) {
                                        card.health -= poisonDamage;
                                        battleMessages.push({
                                            message: `${card.name} 中毒发作，受到 ${poisonDamage} 点伤害！`, 
                                            team: card.team, 
                                            target: card, 
                                            isPlayer: card.isPlayer, 
                                            originalIndex: card.originalIndex
                                        });
                                    }
                    // 减少中毒持续时间
                    card.poison.duration--;
                    if (card.poison.duration <= 0) {
                        delete card.poison;
                        battleMessages.push({
                            message: `${card.name} 的中毒效果消失了！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                }
                
                // 检查是否被冰冻或眩晕
                if (card.freeze || card.stun) {
                    const effectName = card.freeze ? '冰冻' : '眩晕';
                    battleMessages.push({
                        message: `${card.name} 被${effectName}了，无法行动！`, 
                        team: card.team, 
                        target: card, 
                        isPlayer: card.isPlayer, 
                        originalIndex: card.originalIndex
                    });
                    
                    // 减少持续时间
                    if (card.freeze) {
                        card.freeze.duration--;
                        if (card.freeze.duration <= 0) {
                            delete card.freeze;
                            battleMessages.push({
                                message: `${card.name} 的冰冻效果消失了！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                    }
                    if (card.stun) {
                        card.stun.duration--;
                        if (card.stun.duration <= 0) {
                            delete card.stun;
                            battleMessages.push({
                                message: `${card.name} 的眩晕效果消失了！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                    }
                    
                    // 跳过当前角色的行动
                    playerIndex++;
                    currentTurn = 'enemy';
                    continue;
                }
                
                // 寻找目标
                const allAliveCards = [...playerCards.filter(c => c.health > 0), ...enemyCards.filter(c => c.health > 0)];
                const target = findTarget(card, allAliveCards);
                if (target) {
                    // 检查目标是否闪避
                    const targetDodgeRate = target.dodgeRate || 0.05;
                    const attackerHitRate = card.hitRate || 0.05;
                    const finalDodgeRate = Math.max(0, targetDodgeRate - attackerHitRate);
                    
                    if (Math.random() < finalDodgeRate) {
                        battleMessages.push({
                            message: `${target.name} 闪避了攻击！`, 
                            team: target.team, 
                            target: target, 
                            isPlayer: target.isPlayer, 
                            originalIndex: target.originalIndex
                        });
                    } else {
                        let damage = 0;
                        // 检查是否可以释放原点技
                        if (card.origin >= 8) {
                            // 释放原点技
                                const skillMultiplier = card.skillDamage || 1.5;
                                // 调试信息
                                console.log(`原点技伤害计算: 攻击=${card.attack}, 倍率=${skillMultiplier}, 目标防御=${target.defense}`);
                                const calculatedDamage = Math.max(0, (card.attack * skillMultiplier) - target.defense / 2);
                                console.log(`计算伤害: ${calculatedDamage}`);
                                damage = Math.max(1, Math.round(calculatedDamage));
                                console.log(`最终伤害: ${damage}`);
                            
                            // 乔乔的原点技效果：提升自身攻击力5%（持续1回合）
                            if (card.id === 583001) {
                                const attackBoost = card.attackBoost || 0.05;
                                const originalAttack = card.attack;
                                card.attack *= (1 + attackBoost);
                                battleMessages.push({
                                    message: `${card.name} 的攻击力提升了5%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始攻击力，以便下一回合结束时恢复
                                card.originalAttack = originalAttack;
                            }
                            
                            // 洛洛的原点技效果：提升自身闪避率15%（持续1回合）
                            if (card.id === 583002) {
                                const dodgeBoost = card.dodgeBoost || 0.15;
                                const originalDodgeRate = card.dodgeRate;
                                card.dodgeRate += dodgeBoost;
                                battleMessages.push({
                                    message: `${card.name} 的闪避率提升了15%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始闪避率，以便下一回合结束时恢复
                                card.originalDodgeRate = originalDodgeRate;
                            }
                            
                            // 关关的原点技效果：提升自身格挡率10%（持续1回合）
                            if (card.id === 583004) {
                                const blockBoost = card.blockBoost || 0.1;
                                const originalBlockRate = card.blockRate;
                                card.blockRate += blockBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了10%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始格挡率，以便下一回合结束时恢复
                                card.originalBlockRate = originalBlockRate;
                            }
                            
                            // 夜夜的原点技效果：恢复自身5%生命值上限
                            if (card.id === 583003) {
                                const healAmount = Math.round(card.maxHealth * 0.05);
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 空空的原点技效果：额外造成相当于本次伤害10%的伤害
                            if (card.id === 583005) {
                                const extraDamage = Math.max(1, Math.round(damage * 0.1));
                                target.health -= extraDamage;
                                damage += extraDamage;
                                battleMessages.push({
                                    message: `${card.name} 的原点技造成了额外 ${extraDamage} 点伤害！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 辛克的原点技效果：提升自身攻击力50（不可叠加）
                            if (card.id === 584001 && !card.attackBoostApplied) {
                                card.attack += 50;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力50！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 小印的原点技效果：恢复自身75点生命
                            if (card.id === 584003) {
                                const healAmount = 75;
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 印第安的原点技效果：恢复自身110点生命
                            if (card.id === 584004) {
                                const healAmount = 110;
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 多丽的原点技效果：提升自身攻击力53（不可叠加）
                            if (card.id === 584005 && !card.attackBoostApplied) {
                                card.attack += 53;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力53！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 多络丝的原点技效果：提升自身攻击力62（不可叠加）
                            if (card.id === 584006 && !card.attackBoostApplied) {
                                card.attack += 62;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力62！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 小克和克罗伊的原点技效果：若目标处于【灼烧】，则本次攻击必定暴击
                            if (card.id === 584007 || card.id === 584008) {
                                if (target.burn) {
                                    // 标记为必定暴击
                                    card.forceCritical = true;
                                    battleMessages.push({
                                        message: `${card.name} 发现目标处于灼烧状态，本次攻击必定暴击！`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            }
                            
                            // 阿拉熊和索拉熊的原点技效果：提升自身50点防御力（不可叠加）
                            if ((card.id === 584009 || card.id === 584010) && !card.defenseBoostApplied) {
                                card.defense += 50;
                                card.defenseBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身防御力50！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 洛尔和洛特的原点技效果：偷取目标防御力加于自身，持续1回合
                            if (card.id === 584011) {
                                // 洛尔偷取15点防御力
                                const stealDefense = 15;
                                target.defense = Math.max(0, target.defense - stealDefense);
                                card.defense += stealDefense;
                                card.stolenDefense = stealDefense;
                                battleMessages.push({
                                    message: `${card.name} 的原点技偷取了 ${target.name} ${stealDefense} 点防御力！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                battleMessages.push({
                                    message: `${card.name} 的防御力提升了 ${stealDefense} 点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584012) {
                                // 洛特偷取25点防御力
                                const stealDefense = 25;
                                target.defense = Math.max(0, target.defense - stealDefense);
                                card.defense += stealDefense;
                                card.stolenDefense = stealDefense;
                                battleMessages.push({
                                    message: `${card.name} 的原点技偷取了 ${target.name} ${stealDefense} 点防御力！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                battleMessages.push({
                                    message: `${card.name} 的防御力提升了 ${stealDefense} 点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584013) {
                                // 蓝甲的原点技效果：30%概率眩晕目标1回合
                                const stunChance = 0.3;
                                if (Math.random() < stunChance) {
                                    target.stun = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被眩晕了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584014) {
                                // 蓝甲兽的原点技效果：60%概率眩晕目标1回合
                                const stunChance = 0.6;
                                if (Math.random() < stunChance) {
                                    target.stun = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被眩晕了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584017) {
                                // 冰砖的原点技效果：10%概率冰冻目标1回合
                                const freezeChance = 0.1;
                                if (Math.random() < freezeChance) {
                                    target.freeze = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被冰冻了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584023) {
                                // 水印的原点技效果：对敌方单体造成85%的伤害，自身行动时提升自身30点最终伤害（上限3层）
                                const currentStacks = card.finalDamageStacks || 0;
                                const maxStacks = 3;
                                if (currentStacks < maxStacks) {
                                    card.finalDamageStacks = currentStacks + 1;
                                    card.finalDamageBoost = (card.finalDamageBoost || 0) + 30;
                                    battleMessages.push({
                                        message: `${card.name} 激活了原点技效果，最终伤害提升30点！当前层数: ${card.finalDamageStacks}/${maxStacks}`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            } else if (card.id === 584024) {
                                // 水为之的原点技效果：对敌方单体造成85%的伤害，自身行动时提升自身50点最终伤害（上限3层）
                                const currentStacks = card.finalDamageStacks || 0;
                                const maxStacks = 3;
                                if (currentStacks < maxStacks) {
                                    card.finalDamageStacks = currentStacks + 1;
                                    card.finalDamageBoost = (card.finalDamageBoost || 0) + 50;
                                    battleMessages.push({
                                        message: `${card.name} 激活了原点技效果，最终伤害提升50点！当前层数: ${card.finalDamageStacks}/${maxStacks}`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            } else if (card.id === 584025) {
                                // 蟹小甲的原点技效果：对敌方单体造成70%的伤害，降低目标防御力20（持续1回合）
                                if (!target.defenseReduction) {
                                    const defenseReduction = 20;
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584026) {
                                // 蟹横横的原点技效果：对敌方单体造成70%的伤害，降低目标防御力30（持续1回合）
                                if (!target.defenseReduction) {
                                    const defenseReduction = 30;
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584027) {
                                // 叮当龟的原点技效果：降低自身下一次受到的伤害20点
                                card.damageReduction = {
                                    amount: 20
                                };
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，下一次受到的伤害减少20点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584028) {
                                // 八达龟的原点技效果：降低自身下一次受到的伤害30点
                                card.damageReduction = {
                                    amount: 30
                                };
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，下一次受到的伤害减少30点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584035 || card.id === 584036) {
                                // 幽火和幽冥的原点技效果：扣除目标2点原点值
                                target.origin = Math.max(0, target.origin - 2);
                                battleMessages.push({
                                    message: `${card.name} 的原点技扣除了 ${target.name} 2点原点值！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584029) {
                                // 小辣椒的原点技效果：行动时提升自身暴击率5%（持续1回合）
                                const criticalRateBoost = 0.05;
                                const originalCriticalRate = card.criticalRate;
                                card.criticalRate += criticalRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，暴击率提升了5%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始暴击率，以便下一回合结束时恢复
                                card.originalCriticalRate = originalCriticalRate;
                            } else if (card.id === 584030) {
                                // 火爆椒的原点技效果：行动时提升自身暴击率10%（持续1回合）
                                const criticalRateBoost = 0.1;
                                const originalCriticalRate = card.criticalRate;
                                card.criticalRate += criticalRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，暴击率提升了10%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始暴击率，以便下一回合结束时恢复
                                card.originalCriticalRate = originalCriticalRate;
                            } else if (card.id === 584015) {
                                // 天元的原点技效果：对敌方一列造成85%的伤害，对于敌方后排角色伤害衰减10%
                                // 找到与目标同一列的所有敌方角色
                                const targetColumn = getPositionInfo(target).column;
                                const columnTargets = enemyCards.filter(enemy => {
                                    const enemyPos = getPositionInfo(enemy);
                                    return enemyPos && enemyPos.column === targetColumn && enemy.health > 0;
                                });
                                
                                // 对列中每个目标造成伤害
                                columnTargets.forEach(enemy => {
                                    let damageMultiplier = 0.85; // 基础伤害倍率
                                    const enemyPos = getPositionInfo(enemy);
                                    
                                    // 检查是否是后排角色（7、8、9号位）
                                    if (enemyPos && [7, 8, 9].includes(enemyPos.position)) {
                                        damageMultiplier *= 0.9; // 伤害衰减10%
                                    }
                                    
                                    // 计算伤害
                                    const calculatedDamage = Math.max(0, (card.attack * damageMultiplier) - enemy.defense / 2);
                                    const damage = Math.max(1, Math.round(calculatedDamage));
                                    
                                    // 应用伤害
                                    enemy.health -= damage;
                                    battleMessages.push({
                                        message: `${card.name} 对 ${enemy.name} 造成 ${damage} 点伤害！`, 
                                        team: card.team, 
                                        target: enemy, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: enemy.originalIndex
                                    });
                                    
                                    // 检查目标是否死亡
                                    if (enemy.health <= 0) {
                                        battleMessages.push({
                                            message: `${enemy.name} 被击败了！`, 
                                            team: enemy.team, 
                                            target: enemy, 
                                            isPlayer: enemy.isPlayer, 
                                            originalIndex: enemy.originalIndex
                                        });
                                    }
                                });
                            } else if (card.id === 584016) {
                                // 天启的原点技效果：对敌方一列造成85%的伤害，对于敌方后排角色伤害衰减5%
                                // 找到与目标同一列的所有敌方角色
                                const targetColumn = getPositionInfo(target).column;
                                const columnTargets = enemyCards.filter(enemy => {
                                    const enemyPos = getPositionInfo(enemy);
                                    return enemyPos && enemyPos.column === targetColumn && enemy.health > 0;
                                });
                                
                                // 对列中每个目标造成伤害
                                columnTargets.forEach(enemy => {
                                    let damageMultiplier = 0.85; // 基础伤害倍率
                                    const enemyPos = getPositionInfo(enemy);
                                    
                                    // 检查是否是后排角色（7、8、9号位）
                                    if (enemyPos && [7, 8, 9].includes(enemyPos.position)) {
                                        damageMultiplier *= 0.95; // 伤害衰减5%
                                    }
                                    
                                    // 计算伤害
                                    const calculatedDamage = Math.max(0, (card.attack * damageMultiplier) - enemy.defense / 2);
                                    const damage = Math.max(1, Math.round(calculatedDamage));
                                    
                                    // 应用伤害
                                    enemy.health -= damage;
                                    battleMessages.push({
                                        message: `${card.name} 对 ${enemy.name} 造成 ${damage} 点伤害！`, 
                                        team: card.team, 
                                        target: enemy, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: enemy.originalIndex
                                    });
                                    
                                    // 检查目标是否死亡
                                    if (enemy.health <= 0) {
                                        battleMessages.push({
                                            message: `${enemy.name} 被击败了！`, 
                                            team: enemy.team, 
                                            target: enemy, 
                                            isPlayer: enemy.isPlayer, 
                                            originalIndex: enemy.originalIndex
                                        });
                                    }
                                });
                            }
                            
                            card.origin -= 8;
                            battleMessages.push({
                                message: `${card.name} 释放了原点技！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        } else {
                            // 普通攻击
                            const normalMultiplier = card.normalDamage || 1;
                            // 调试信息
                            console.log(`普通攻击伤害计算: 攻击=${card.attack}, 倍率=${normalMultiplier}, 目标防御=${target.defense}`);
                            const calculatedDamage = Math.max(0, (card.attack * normalMultiplier) - target.defense / 2);
                            console.log(`计算伤害: ${calculatedDamage}`);
                            damage = Math.max(1, Math.round(calculatedDamage));
                            console.log(`最终伤害: ${damage}`);
                            
                            // 小克和克罗伊的普攻效果：概率对目标造成灼烧（持续1回合）
                            if (card.id === 584007 || card.id === 584008) {
                                const burnChance = card.burnChance || 0.2;
                                if (Math.random() < burnChance) {
                                    if (!target.burn) {
                                        target.burn = {
                                            duration: card.burnDuration || 1,
                                            damageRate: card.burnDamageRate || 0.15,
                                            sourceAttack: card.attack
                                        };
                                        battleMessages.push({
                                            message: `${target.name} 被灼烧了！持续 ${target.burn.duration} 回合，每次行动将受到 ${Math.round(target.burn.damageRate * 100)}% 攻击力的伤害！`, 
                                            team: target.team, 
                                            target: target, 
                                            isPlayer: target.isPlayer, 
                                            originalIndex: target.originalIndex
                                        });
                                    }
                                }
                            }
                            
                            // 阿拉熊和索拉熊的普攻效果：概率对目标造成冰冻（持续1回合）
                            if (card.id === 584009 || card.id === 584010) {
                                const freezeChance = card.freezeChance || 0.2;
                                if (Math.random() < freezeChance) {
                                    if (!target.freeze) {
                                        target.freeze = {
                                            duration: card.freezeDuration || 1
                                        };
                                        battleMessages.push({
                                            message: `${target.name} 被冰冻了！持续 ${target.freeze.duration} 回合，无法行动！`, 
                                            team: target.team, 
                                            target: target, 
                                            isPlayer: target.isPlayer, 
                                            originalIndex: target.originalIndex
                                        });
                                    }
                                }
                            }
                            
                            // 蘑菇蟹和巨菇蟹的普攻效果：降低目标防御力，持续1回合
                            if (card.id === 584021 || card.id === 584022) {
                                if (!target.defenseReduction) {
                                    const defenseReduction = card.id === 584021 ? 20 : 25; // 蘑菇蟹降低20，巨菇蟹降低25
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // 水印和水为之的普攻效果：概率秒杀目标
                            if (card.id === 584023 || card.id === 584024) {
                                const instantKillChance = card.instantKillChance || (card.id === 584023 ? 0.05 : 0.1); // 使用设置的概率或默认值
                                if (Math.random() < instantKillChance) {
                                    // 秒杀：造成敌方当前生命值上限的伤害
                                    const killDamage = target.maxHealth;
                                    target.health = 0;
                                    battleMessages.push({
                                        message: `${card.name} 发动了秒杀！${target.name} 被直接击败！`, 
                                        team: card.team, 
                                        target: target, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                    damage = killDamage; // 设置伤害为秒杀伤害
                                }
                            } else if (card.id === 584027) {
                                // 叮当龟的普攻效果：自身行动时提升15%格挡率（持续1回合）
                                const blockRateBoost = 0.15;
                                card.blockRate += blockRateBoost;
                                card.blockRateBoostApplied = true;
                                card.originalBlockRate = card.originalBlockRate || card.blockRate - blockRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了15%！持续1回合！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584028) {
                                // 八达龟的普攻效果：自身行动时提升25%格挡率（持续1回合）
                                const blockRateBoost = 0.25;
                                card.blockRate += blockRateBoost;
                                card.blockRateBoostApplied = true;
                                card.originalBlockRate = card.originalBlockRate || card.blockRate - blockRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了25%！持续1回合！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                        }
                        
                        // 检查是否触发暴击（在计算最终伤害提升之前）
                        const criticalRate = card.criticalRate || 0.05;
                        const criticalDamage = card.criticalDamage || 0.5;
                        if (card.forceCritical || Math.random() < criticalRate) {
                            // 触发暴击
                            const criticalDamageMultiplier = 1 + criticalDamage;
                            const originalDamage = damage;
                            damage = Math.round(damage * criticalDamageMultiplier);
                            battleMessages.push({
                                message: `${card.name} 触发了暴击！伤害提升至 ${damage}！`, 
                                team: card.team, 
                                target: target, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 乔乔的天赋效果：自身行动时造成的最终伤害提升10%（不可叠加）
        if (card.id === 583001 && !card.damageBoostApplied) {
                            const damageBoost = card.damageBoost || 0.1;
                            damage *= (1 + damageBoost);
                            damage = Math.round(damage);
                            card.damageBoostApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，最终伤害提升10%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 水印的最终伤害提升效果
                        if (card.id === 584023 && card.finalDamageBoost) {
                            const damageBoost = card.finalDamageBoost;
                            damage += damageBoost;
                            damage = Math.round(damage);
                        }
                        
                        // 洛洛的天赋效果：自身行动时额外提升自身10%闪避率（不可叠加）
        if (card.id === 583002 && !card.talentDodgeApplied) {
                            const talentDodgeBoost = card.talentDodgeBoost || 0.1;
                            card.dodgeRate += talentDodgeBoost;
                            card.talentDodgeApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，闪避率提升10%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 关关的天赋效果：自身行动时额外提升自身25%格挡率（不可叠加）
                        if (card.id === 583004 && !card.talentBlockApplied) {
                            const talentBlockBoost = card.talentBlockBoost || 0.25;
                            card.blockRate += talentBlockBoost;
                            card.talentBlockApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，格挡率提升25%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 空空的天赋效果：每次行动时提升7%暴伤率，10%暴击率（可叠加，上限5层）
                        if (card.id === 583005) {
                            const currentStacks = card.currentTalentStacks || 0;
                            const maxStacks = card.maxTalentStacks || 5;
                            if (currentStacks < maxStacks) {
                                const criticalRateBoost = card.talentCriticalRateBoost || 0.1;
                                const criticalDamageBoost = card.talentCriticalDamageBoost || 0.07;
                                card.criticalRate += criticalRateBoost;
                                card.criticalDamage += criticalDamageBoost;
                                card.currentTalentStacks = currentStacks + 1;
                                battleMessages.push({
                                    message: `${card.name} 激活了天赋效果，暴击率提升10%，暴伤率提升7%！当前层数: ${card.currentTalentStacks}/5`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                        }
                        
                        // 夜夜的天赋效果：每次行动后额外恢复相当于30%攻击力的生命值
                        if (card.id === 583003) {
                            const healAmount = Math.round(card.attack * (card.talentHealRate || 0.3));
                            card.health = Math.min(card.health + healAmount, card.maxHealth);
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，恢复了 ${healAmount} 点生命值！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 检查目标是否有伤害减免效果（叮当龟的原点技）
                        let finalDamage = damage;
                        if (target.damageReduction) {
                            finalDamage = Math.max(1, finalDamage - target.damageReduction.amount);
                            battleMessages.push({
                                message: `${target.name} 受到的伤害减少了 ${target.damageReduction.amount} 点！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            // 移除伤害减免效果
                            delete target.damageReduction;
                        }
                        
                        // 检查目标是否格挡
                        const targetBlockRate = target.blockRate || 0.05;
                        const attackerBreakRate = card.breakRate || 0.05;
                        const finalBlockRate = Math.max(0, targetBlockRate - attackerBreakRate);
                        
                        if (Math.random() < finalBlockRate) {
                            // 格挡成功，伤害减少20%
                            const blockedDamage = Math.max(1, Math.round(finalDamage * 0.8));
                            target.health -= blockedDamage;
                            battleMessages.push({
                                message: `${target.name} 格挡了 ${card.name} 的攻击，只受到 ${blockedDamage} 点伤害！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            
                            // 夜夜的技能效果：给受击目标添加中毒效果
                            if (card.id === 583003) {
                                // 添加中毒效果
                                if (!target.poison) {
                                    target.poison = {
                                        duration: card.poisonDuration || 2,
                                        damageRate: card.poisonDamageRate || 0.2,
                                        sourceAttack: card.attack
                                    };
                                    // 夜夜的天赋：中毒伤害提升50%
                                    if (card.id === 583003) {
                                        target.poison.damageRate *= (1 + (card.poisonDamageBoost || 0.5));
                                    }
                                    battleMessages.push({
                                        message: `${target.name} 被中毒了！持续 ${target.poison.duration} 回合，每次行动将受到 ${Math.round(target.poison.damageRate * 100)}% 攻击力的伤害！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // DPT模式下记录玩家造成的伤害
                            if (gameState.isDptMode && card.team === 'player') {
                                if (!gameState.dptRoundDamage[battleRound - 1]) {
                                    gameState.dptRoundDamage[battleRound - 1] = 0;
                                }
                                gameState.dptRoundDamage[battleRound - 1] += blockedDamage;
                                gameState.dptTotalDamage += blockedDamage;
                            }
                            // 幽冥之战模式下记录玩家造成的伤害
                            if (gameState.isGhostBattle && card.team === 'player') {
                                gameState.ghostBattleTotalDamage += blockedDamage;
                            }
                        } else {
                            // 未格挡，全额伤害
                            target.health -= finalDamage;
                            battleMessages.push({
                                message: `${card.name} 对 ${target.name} 造成 ${finalDamage} 点伤害！`, 
                                team: card.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            
                            // 夜夜的技能效果：给受击目标添加中毒效果
                            if (card.id === 583003) {
                                // 添加中毒效果
                                if (!target.poison) {
                                    target.poison = {
                                        duration: card.poisonDuration || 2,
                                        damageRate: card.poisonDamageRate || 0.2,
                                        sourceAttack: card.attack
                                    };
                                    // 夜夜的天赋：中毒伤害提升50%
                                    if (card.id === 583003) {
                                        target.poison.damageRate *= (1 + (card.poisonDamageBoost || 0.5));
                                    }
                                    battleMessages.push({
                                        message: `${target.name} 被中毒了！持续 ${target.poison.duration} 回合，每次行动将受到 ${Math.round(target.poison.damageRate * 100)}% 攻击力的伤害！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // DPT模式下记录玩家造成的伤害
                            if (gameState.isDptMode && card.team === 'player') {
                                if (!gameState.dptRoundDamage[battleRound - 1]) {
                                    gameState.dptRoundDamage[battleRound - 1] = 0;
                                }
                                gameState.dptRoundDamage[battleRound - 1] += finalDamage;
                                gameState.dptTotalDamage += finalDamage;
                            }
                            // 幽冥之战模式下记录玩家造成的伤害
                            if (gameState.isGhostBattle && card.team === 'player') {
                                gameState.ghostBattleTotalDamage += finalDamage;
                            }
                        }
                        
                        // 检查目标是否死亡
                        if (target.health <= 0) {
                            battleMessages.push({
                                message: `${target.name} 被击败了！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                        }
                    }
                    
                    // 行动后获得2点原点
                    card.origin = Math.min(card.origin + 2, card.maxOrigin);
                    battleMessages.push({
                        message: `${card.name} 获得了2点原点！当前原点: ${card.origin}/8`, 
                        team: card.team, 
                        target: card, 
                        isPlayer: card.isPlayer, 
                        originalIndex: card.originalIndex
                    });
                    
                    // 小印的普攻效果：提升自身10%暴击率（不可叠加）
                    if (card.id === 584003 && !card.criticalRateBoostApplied) {
                        const criticalRateBoost = 0.1;
                        card.criticalRate += criticalRateBoost;
                        card.criticalRateBoostApplied = true;
                        battleMessages.push({
                            message: `${card.name} 的暴击率提升了10%！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                    
                    // 印第安的普攻效果：提升自身15%暴击率（不可叠加）
                    if (card.id === 584004 && !card.criticalRateBoostApplied) {
                        const criticalRateBoost = 0.15;
                        card.criticalRate += criticalRateBoost;
                        card.criticalRateBoostApplied = true;
                        battleMessages.push({
                            message: `${card.name} 的暴击率提升了15%！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                    
                    // 蓝甲的普攻效果：提升自身防御力20，持续1回合
                    if (card.id === 584013) {
                        const defenseBoost = 20;
                        card.defense += defenseBoost;
                        card.defenseBoostApplied = true;
                        card.originalDefense = card.originalDefense || card.defense - defenseBoost;
                        battleMessages.push({
                            message: `${card.name} 的防御力提升了20点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584014) {
                        // 蓝甲兽的普攻效果：提升自身防御力25，持续1回合
                        const defenseBoost = 25;
                        card.defense += defenseBoost;
                        card.defenseBoostApplied = true;
                        card.originalDefense = card.originalDefense || card.defense - defenseBoost;
                        battleMessages.push({
                            message: `${card.name} 的防御力提升了25点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584015) {
                        // 天元的普攻效果：提升自身攻击力30，持续1回合
                        const attackBoost = 30;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了30点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584016) {
                        // 天启的普攻效果：提升自身攻击力40，持续1回合
                        const attackBoost = 40;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了40点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584033) {
                        // 怯怯的普攻效果：提升自身攻击力20，持续1回合
                        const attackBoost = 20;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了20点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584034) {
                        // 果果的普攻效果：提升自身攻击力25，持续1回合
                        const attackBoost = 25;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了25点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                }
            }
            playerIndex++;
            currentTurn = 'enemy';
        } else if (currentTurn === 'enemy' && enemyIndex < enemyCards.length) {
            const card = enemyCards[enemyIndex];
            if (card.health > 0) {
                // 检查是否被冰冻或眩晕
                if (card.freeze || card.stun) {
                    const effectName = card.freeze ? '冰冻' : '眩晕';
                    battleMessages.push({
                        message: `${card.name} 被${effectName}了，无法行动！`, 
                        team: card.team, 
                        target: card, 
                        isPlayer: card.isPlayer, 
                        originalIndex: card.originalIndex
                    });
                    
                    // 减少持续时间
                    if (card.freeze) {
                        card.freeze.duration--;
                        if (card.freeze.duration <= 0) {
                            delete card.freeze;
                            battleMessages.push({
                                message: `${card.name} 的冰冻效果消失了！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                    }
                    if (card.stun) {
                        card.stun.duration--;
                        if (card.stun.duration <= 0) {
                            delete card.stun;
                            battleMessages.push({
                                message: `${card.name} 的眩晕效果消失了！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                    }
                    
                    // 跳过当前角色的行动
                    enemyIndex++;
                    currentTurn = 'player';
                    continue;
                }
                
                // 检查是否有灼烧效果
                if (card.burn) {
                    const burnDamage = Math.round(card.burn.sourceAttack * card.burn.damageRate);
                    card.health -= burnDamage;
                    battleMessages.push({
                        message: `${card.name} 受到灼烧伤害 ${burnDamage} 点！`, 
                        team: card.team, 
                        target: card, 
                        isPlayer: card.isPlayer, 
                        originalIndex: card.originalIndex
                    });
                    
                    // 减少灼烧持续时间
                    card.burn.duration--;
                    if (card.burn.duration <= 0) {
                        delete card.burn;
                        battleMessages.push({
                            message: `${card.name} 的灼烧效果消失了！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                }
                
                // 寻找目标
                const allAliveCards = [...playerCards.filter(c => c.health > 0), ...enemyCards.filter(c => c.health > 0)];
                const target = findTarget(card, allAliveCards);
                if (target) {
                    // 检查目标是否闪避
                    const targetDodgeRate = target.dodgeRate || 0.05;
                    const attackerHitRate = card.hitRate || 0.05;
                    const finalDodgeRate = Math.max(0, targetDodgeRate - attackerHitRate);
                    
                    if (Math.random() < finalDodgeRate) {
                        battleMessages.push({
                            message: `${target.name} 闪避了攻击！`, 
                            team: target.team, 
                            target: target, 
                            isPlayer: target.isPlayer, 
                            originalIndex: target.originalIndex
                        });
                    } else {
                        let damage = 0;
                        // 检查是否可以释放原点技
                        if (card.origin >= 8) {
                            // 释放原点技
                                const skillMultiplier = card.skillDamage || 1.5;
                                // 调试信息
                                console.log(`原点技伤害计算: 攻击=${card.attack}, 倍率=${skillMultiplier}, 目标防御=${target.defense}`);
                                const calculatedDamage = Math.max(0, (card.attack * skillMultiplier) - target.defense / 2);
                                console.log(`计算伤害: ${calculatedDamage}`);
                                damage = Math.max(1, Math.round(calculatedDamage));
                                console.log(`最终伤害: ${damage}`);
                            
                            // 乔乔的原点技效果：提升自身攻击力5%（持续1回合）
                            if (card.id === 583001) {
                                const attackBoost = card.attackBoost || 0.05;
                                const originalAttack = card.attack;
                                card.attack *= (1 + attackBoost);
                                battleMessages.push({
                                    message: `${card.name} 的攻击力提升了5%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始攻击力，以便下一回合结束时恢复
                                card.originalAttack = originalAttack;
                            }
                            
                            // 洛洛的原点技效果：提升自身闪避率15%（持续1回合）
                            if (card.id === 583002) {
                                const dodgeBoost = card.dodgeBoost || 0.15;
                                const originalDodgeRate = card.dodgeRate;
                                card.dodgeRate += dodgeBoost;
                                battleMessages.push({
                                    message: `${card.name} 的闪避率提升了15%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始闪避率，以便下一回合结束时恢复
                                card.originalDodgeRate = originalDodgeRate;
                            }
                            
                            // 关关的原点技效果：提升自身格挡率10%（持续1回合）
                            if (card.id === 583004) {
                                const blockBoost = card.blockBoost || 0.1;
                                const originalBlockRate = card.blockRate;
                                card.blockRate += blockBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了10%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始格挡率，以便下一回合结束时恢复
                                card.originalBlockRate = originalBlockRate;
                            }
                            
                            // 夜夜的原点技效果：恢复自身5%生命值上限
                            if (card.id === 583003) {
                                const healAmount = Math.round(card.maxHealth * 0.05);
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 空空的原点技效果：额外造成相当于本次伤害10%的伤害
                            if (card.id === 583005) {
                                const extraDamage = Math.max(1, Math.round(damage * 0.1));
                                target.health -= extraDamage;
                                damage += extraDamage;
                                battleMessages.push({
                                    message: `${card.name} 的原点技造成了额外 ${extraDamage} 点伤害！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 辛克的原点技效果：提升自身攻击力50（不可叠加）
                            if (card.id === 584001 && !card.attackBoostApplied) {
                                card.attack += 50;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力50！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 小印的原点技效果：恢复自身75点生命
                            if (card.id === 584003) {
                                const healAmount = 75;
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 印第安的原点技效果：恢复自身110点生命
                            if (card.id === 584004) {
                                const healAmount = 110;
                                card.health = Math.min(card.health + healAmount, card.maxHealth);
                                battleMessages.push({
                                    message: `${card.name} 的原点技恢复了 ${healAmount} 点生命值！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 多丽的原点技效果：提升自身攻击力53（不可叠加）
                            if (card.id === 584005 && !card.attackBoostApplied) {
                                card.attack += 53;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力53！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 多络丝的原点技效果：提升自身攻击力62（不可叠加）
                            if (card.id === 584006 && !card.attackBoostApplied) {
                                card.attack += 62;
                                card.attackBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身攻击力62！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 小克和克罗伊的原点技效果：若目标处于【灼烧】，则本次攻击必定暴击
                            if (card.id === 584007 || card.id === 584008) {
                                if (target.burn) {
                                    // 标记为必定暴击
                                    card.forceCritical = true;
                                    battleMessages.push({
                                        message: `${card.name} 发现目标处于灼烧状态，本次攻击必定暴击！`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            }
                            
                            // 阿拉熊和索拉熊的原点技效果：提升自身50点防御力（不可叠加）
                            if ((card.id === 584009 || card.id === 584010) && !card.defenseBoostApplied) {
                                card.defense += 50;
                                card.defenseBoostApplied = true;
                                battleMessages.push({
                                    message: `${card.name} 的原点技提升了自身防御力50！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                            
                            // 洛尔和洛特的原点技效果：偷取目标防御力加于自身，持续1回合
                            if (card.id === 584011) {
                                // 洛尔偷取15点防御力
                                const stealDefense = 15;
                                target.defense = Math.max(0, target.defense - stealDefense);
                                card.defense += stealDefense;
                                card.stolenDefense = stealDefense;
                                battleMessages.push({
                                    message: `${card.name} 的原点技偷取了 ${target.name} ${stealDefense} 点防御力！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                battleMessages.push({
                                    message: `${card.name} 的防御力提升了 ${stealDefense} 点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584012) {
                                // 洛特偷取25点防御力
                                const stealDefense = 25;
                                target.defense = Math.max(0, target.defense - stealDefense);
                                card.defense += stealDefense;
                                card.stolenDefense = stealDefense;
                                battleMessages.push({
                                    message: `${card.name} 的原点技偷取了 ${target.name} ${stealDefense} 点防御力！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                battleMessages.push({
                                    message: `${card.name} 的防御力提升了 ${stealDefense} 点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584013) {
                                // 蓝甲的原点技效果：30%概率眩晕目标1回合
                                const stunChance = 0.3;
                                if (Math.random() < stunChance) {
                                    target.stun = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被眩晕了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584014) {
                                // 蓝甲兽的原点技效果：60%概率眩晕目标1回合
                                const stunChance = 0.6;
                                if (Math.random() < stunChance) {
                                    target.stun = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被眩晕了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584017) {
                                // 冰砖的原点技效果：10%概率冰冻目标1回合
                                const freezeChance = 0.1;
                                if (Math.random() < freezeChance) {
                                    target.freeze = {
                                        duration: 1
                                    };
                                    battleMessages.push({
                                        message: `${target.name} 被冰冻了！持续1回合，无法行动！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584023) {
                                // 水印的原点技效果：对敌方单体造成85%的伤害，自身行动时提升自身30点最终伤害（上限3层）
                                const currentStacks = card.finalDamageStacks || 0;
                                const maxStacks = 3;
                                if (currentStacks < maxStacks) {
                                    card.finalDamageStacks = currentStacks + 1;
                                    card.finalDamageBoost = (card.finalDamageBoost || 0) + 30;
                                    battleMessages.push({
                                        message: `${card.name} 激活了原点技效果，最终伤害提升30点！当前层数: ${card.finalDamageStacks}/${maxStacks}`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            } else if (card.id === 584024) {
                                // 水为之的原点技效果：对敌方单体造成85%的伤害，自身行动时提升自身50点最终伤害（上限3层）
                                const currentStacks = card.finalDamageStacks || 0;
                                const maxStacks = 3;
                                if (currentStacks < maxStacks) {
                                    card.finalDamageStacks = currentStacks + 1;
                                    card.finalDamageBoost = (card.finalDamageBoost || 0) + 50;
                                    battleMessages.push({
                                        message: `${card.name} 激活了原点技效果，最终伤害提升50点！当前层数: ${card.finalDamageStacks}/${maxStacks}`, 
                                        team: card.team, 
                                        target: card, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: card.originalIndex
                                    });
                                }
                            } else if (card.id === 584025) {
                                // 蟹小甲的原点技效果：对敌方单体造成70%的伤害，降低目标防御力20（持续1回合）
                                if (!target.defenseReduction) {
                                    const defenseReduction = 20;
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584026) {
                                // 蟹横横的原点技效果：对敌方单体造成70%的伤害，降低目标防御力30（持续1回合）
                                if (!target.defenseReduction) {
                                    const defenseReduction = 30;
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            } else if (card.id === 584027) {
                                // 叮当龟的原点技效果：降低自身下一次受到的伤害20点
                                card.damageReduction = {
                                    amount: 20
                                };
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，下一次受到的伤害减少20点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584028) {
                                // 八达龟的原点技效果：降低自身下一次受到的伤害30点
                                card.damageReduction = {
                                    amount: 30
                                };
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，下一次受到的伤害减少30点！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584035 || card.id === 584036) {
                                // 幽火和幽冥的原点技效果：扣除目标2点原点值
                                target.origin = Math.max(0, target.origin - 2);
                                battleMessages.push({
                                    message: `${card.name} 的原点技扣除了 ${target.name} 2点原点值！`, 
                                    team: card.team, 
                                    target: target, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584029) {
                                // 小辣椒的原点技效果：行动时提升自身暴击率5%（持续1回合）
                                const criticalRateBoost = 0.05;
                                const originalCriticalRate = card.criticalRate;
                                card.criticalRate += criticalRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，暴击率提升了5%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始暴击率，以便下一回合结束时恢复
                                card.originalCriticalRate = originalCriticalRate;
                            } else if (card.id === 584030) {
                                // 火爆椒的原点技效果：行动时提升自身暴击率10%（持续1回合）
                                const criticalRateBoost = 0.1;
                                const originalCriticalRate = card.criticalRate;
                                card.criticalRate += criticalRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 激活了原点技效果，暴击率提升了10%！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                                // 记录原始暴击率，以便下一回合结束时恢复
                                card.originalCriticalRate = originalCriticalRate;
                            } else if (card.id === 584015) {
                                // 天元的原点技效果：对敌方一列造成85%的伤害，对于敌方后排角色伤害衰减10%
                                // 找到与目标同一列的所有敌方角色
                                const targetColumn = getPositionInfo(target).column;
                                const columnTargets = enemyCards.filter(enemy => {
                                    const enemyPos = getPositionInfo(enemy);
                                    return enemyPos && enemyPos.column === targetColumn && enemy.health > 0;
                                });
                                
                                // 对列中每个目标造成伤害
                                columnTargets.forEach(enemy => {
                                    let damageMultiplier = 0.85; // 基础伤害倍率
                                    const enemyPos = getPositionInfo(enemy);
                                    
                                    // 检查是否是后排角色（7、8、9号位）
                                    if (enemyPos && [7, 8, 9].includes(enemyPos.position)) {
                                        damageMultiplier *= 0.9; // 伤害衰减10%
                                    }
                                    
                                    // 计算伤害
                                    const calculatedDamage = Math.max(0, (card.attack * damageMultiplier) - enemy.defense / 2);
                                    const damage = Math.max(1, Math.round(calculatedDamage));
                                    
                                    // 应用伤害
                                    enemy.health -= damage;
                                    battleMessages.push({
                                        message: `${card.name} 对 ${enemy.name} 造成 ${damage} 点伤害！`, 
                                        team: card.team, 
                                        target: enemy, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: enemy.originalIndex
                                    });
                                    
                                    // 检查目标是否死亡
                                    if (enemy.health <= 0) {
                                        battleMessages.push({
                                            message: `${enemy.name} 被击败了！`, 
                                            team: enemy.team, 
                                            target: enemy, 
                                            isPlayer: enemy.isPlayer, 
                                            originalIndex: enemy.originalIndex
                                        });
                                    }
                                });
                            } else if (card.id === 584016) {
                                // 天启的原点技效果：对敌方一列造成85%的伤害，对于敌方后排角色伤害衰减5%
                                // 找到与目标同一列的所有敌方角色
                                const targetColumn = getPositionInfo(target).column;
                                const columnTargets = enemyCards.filter(enemy => {
                                    const enemyPos = getPositionInfo(enemy);
                                    return enemyPos && enemyPos.column === targetColumn && enemy.health > 0;
                                });
                                
                                // 对列中每个目标造成伤害
                                columnTargets.forEach(enemy => {
                                    let damageMultiplier = 0.85; // 基础伤害倍率
                                    const enemyPos = getPositionInfo(enemy);
                                    
                                    // 检查是否是后排角色（7、8、9号位）
                                    if (enemyPos && [7, 8, 9].includes(enemyPos.position)) {
                                        damageMultiplier *= 0.95; // 伤害衰减5%
                                    }
                                    
                                    // 计算伤害
                                    const calculatedDamage = Math.max(0, (card.attack * damageMultiplier) - enemy.defense / 2);
                                    const damage = Math.max(1, Math.round(calculatedDamage));
                                    
                                    // 应用伤害
                                    enemy.health -= damage;
                                    battleMessages.push({
                                        message: `${card.name} 对 ${enemy.name} 造成 ${damage} 点伤害！`, 
                                        team: card.team, 
                                        target: enemy, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: enemy.originalIndex
                                    });
                                    
                                    // 检查目标是否死亡
                                    if (enemy.health <= 0) {
                                        battleMessages.push({
                                            message: `${enemy.name} 被击败了！`, 
                                            team: enemy.team, 
                                            target: enemy, 
                                            isPlayer: enemy.isPlayer, 
                                            originalIndex: enemy.originalIndex
                                        });
                                    }
                                });
                            }
                            
                            card.origin -= 8;
                            battleMessages.push({
                                message: `${card.name} 释放了原点技！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        } else {
                            // 普通攻击
                            const normalMultiplier = card.normalDamage || 1;
                            // 调试信息
                            console.log(`普通攻击伤害计算: 攻击=${card.attack}, 倍率=${normalMultiplier}, 目标防御=${target.defense}`);
                            const calculatedDamage = Math.max(0, (card.attack * normalMultiplier) - target.defense / 2);
                            console.log(`计算伤害: ${calculatedDamage}`);
                            damage = Math.max(1, Math.round(calculatedDamage));
                            console.log(`最终伤害: ${damage}`);
                            
                            // 小克和克罗伊的普攻效果：概率对目标造成灼烧（持续1回合）
                            if (card.id === 584007 || card.id === 584008) {
                                const burnChance = card.burnChance || 0.2;
                                if (Math.random() < burnChance) {
                                    if (!target.burn) {
                                        target.burn = {
                                            duration: card.burnDuration || 1,
                                            damageRate: card.burnDamageRate || 0.15,
                                            sourceAttack: card.attack
                                        };
                                        battleMessages.push({
                                            message: `${target.name} 被灼烧了！持续 ${target.burn.duration} 回合，每次行动将受到 ${Math.round(target.burn.damageRate * 100)}% 攻击力的伤害！`, 
                                            team: target.team, 
                                            target: target, 
                                            isPlayer: target.isPlayer, 
                                            originalIndex: target.originalIndex
                                        });
                                    }
                                }
                            }
                            
                            // 阿拉熊和索拉熊的普攻效果：概率对目标造成冰冻（持续1回合）
                            if (card.id === 584009 || card.id === 584010) {
                                const freezeChance = card.freezeChance || 0.2;
                                if (Math.random() < freezeChance) {
                                    if (!target.freeze) {
                                        target.freeze = {
                                            duration: card.freezeDuration || 1
                                        };
                                        battleMessages.push({
                                            message: `${target.name} 被冰冻了！持续 ${target.freeze.duration} 回合，无法行动！`, 
                                            team: target.team, 
                                            target: target, 
                                            isPlayer: target.isPlayer, 
                                            originalIndex: target.originalIndex
                                        });
                                    }
                                }
                            }
                            
                            // 蘑菇蟹和巨菇蟹的普攻效果：降低目标防御力，持续1回合
                            if (card.id === 584021 || card.id === 584022) {
                                if (!target.defenseReduction) {
                                    const defenseReduction = card.id === 584021 ? 20 : 25; // 蘑菇蟹降低20，巨菇蟹降低25
                                    target.defenseReduction = {
                                        duration: 1,
                                        amount: defenseReduction,
                                        originalDefense: target.defense
                                    };
                                    target.defense -= defenseReduction;
                                    battleMessages.push({
                                        message: `${target.name} 的防御力降低了 ${defenseReduction} 点！持续1回合！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // 水印和水为之的普攻效果：概率秒杀目标
                            if (card.id === 584023 || card.id === 584024) {
                                const instantKillChance = card.instantKillChance || (card.id === 584023 ? 0.05 : 0.1); // 使用设置的概率或默认值
                                if (Math.random() < instantKillChance) {
                                    // 秒杀：造成敌方当前生命值上限的伤害
                                    const killDamage = target.maxHealth;
                                    target.health = 0;
                                    battleMessages.push({
                                        message: `${card.name} 发动了秒杀！${target.name} 被直接击败！`, 
                                        team: card.team, 
                                        target: target, 
                                        isPlayer: card.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                    damage = killDamage; // 设置伤害为秒杀伤害
                                }
                            } else if (card.id === 584027) {
                                // 叮当龟的普攻效果：自身行动时提升15%格挡率（持续1回合）
                                const blockRateBoost = 0.15;
                                card.blockRate += blockRateBoost;
                                card.blockRateBoostApplied = true;
                                card.originalBlockRate = card.originalBlockRate || card.blockRate - blockRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了15%！持续1回合！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            } else if (card.id === 584028) {
                                // 八达龟的普攻效果：自身行动时提升25%格挡率（持续1回合）
                                const blockRateBoost = 0.25;
                                card.blockRate += blockRateBoost;
                                card.blockRateBoostApplied = true;
                                card.originalBlockRate = card.originalBlockRate || card.blockRate - blockRateBoost;
                                battleMessages.push({
                                    message: `${card.name} 的格挡率提升了25%！持续1回合！`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                        }
                        
                        // 检查是否触发暴击（在计算最终伤害提升之前）
                        const criticalRate = card.criticalRate || 0.05;
                        const criticalDamage = card.criticalDamage || 0.5;
                        if (card.forceCritical || Math.random() < criticalRate) {
                            // 触发暴击
                            const criticalDamageMultiplier = 1 + criticalDamage;
                            const originalDamage = damage;
                            damage = Math.round(damage * criticalDamageMultiplier);
                            battleMessages.push({
                                message: `${card.name} 触发了暴击！伤害提升至 ${damage}！`, 
                                team: card.team, 
                                target: target, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 乔乔的天赋效果：自身行动时造成的最终伤害提升10%（不可叠加）
        if (card.id === 583001 && !card.damageBoostApplied) {
                            const damageBoost = card.damageBoost || 0.1;
                            damage *= (1 + damageBoost);
                            damage = Math.round(damage);
                            card.damageBoostApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，最终伤害提升10%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 水印的最终伤害提升效果
                        if (card.id === 584023 && card.finalDamageBoost) {
                            const damageBoost = card.finalDamageBoost;
                            damage += damageBoost;
                            damage = Math.round(damage);
                        }
                        
                        // 洛洛的天赋效果：自身行动时额外提升自身10%闪避率（不可叠加）
        if (card.id === 583002 && !card.talentDodgeApplied) {
                            const talentDodgeBoost = card.talentDodgeBoost || 0.1;
                            card.dodgeRate += talentDodgeBoost;
                            card.talentDodgeApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，闪避率提升10%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 关关的天赋效果：自身行动时额外提升自身25%格挡率（不可叠加）
                        if (card.id === 583004 && !card.talentBlockApplied) {
                            const talentBlockBoost = card.talentBlockBoost || 0.25;
                            card.blockRate += talentBlockBoost;
                            card.talentBlockApplied = true;
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，格挡率提升25%！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 空空的天赋效果：每次行动时提升7%暴伤率，10%暴击率（可叠加，上限5层）
                        if (card.id === 583005) {
                            const currentStacks = card.currentTalentStacks || 0;
                            const maxStacks = card.maxTalentStacks || 5;
                            if (currentStacks < maxStacks) {
                                const criticalRateBoost = card.talentCriticalRateBoost || 0.1;
                                const criticalDamageBoost = card.talentCriticalDamageBoost || 0.07;
                                card.criticalRate += criticalRateBoost;
                                card.criticalDamage += criticalDamageBoost;
                                card.currentTalentStacks = currentStacks + 1;
                                battleMessages.push({
                                    message: `${card.name} 激活了天赋效果，暴击率提升10%，暴伤率提升7%！当前层数: ${card.currentTalentStacks}/5`, 
                                    team: card.team, 
                                    target: card, 
                                    isPlayer: card.isPlayer, 
                                    originalIndex: card.originalIndex
                                });
                            }
                        }
                        
                        // 夜夜的天赋效果：每次行动后额外恢复相当于30%攻击力的生命值
                        if (card.id === 583003) {
                            const healAmount = Math.round(card.attack * (card.talentHealRate || 0.3));
                            card.health = Math.min(card.health + healAmount, card.maxHealth);
                            battleMessages.push({
                                message: `${card.name} 激活了天赋效果，恢复了 ${healAmount} 点生命值！`, 
                                team: card.team, 
                                target: card, 
                                isPlayer: card.isPlayer, 
                                originalIndex: card.originalIndex
                            });
                        }
                        
                        // 检查目标是否有伤害减免效果（叮当龟的原点技）
                        let finalDamage = damage;
                        if (target.damageReduction) {
                            finalDamage = Math.max(1, finalDamage - target.damageReduction.amount);
                            battleMessages.push({
                                message: `${target.name} 受到的伤害减少了 ${target.damageReduction.amount} 点！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            // 移除伤害减免效果
                            delete target.damageReduction;
                        }
                        
                        // 检查目标是否格挡
                        const targetBlockRate = target.blockRate || 0.05;
                        const attackerBreakRate = card.breakRate || 0.05;
                        const finalBlockRate = Math.max(0, targetBlockRate - attackerBreakRate);
                        
                        if (Math.random() < finalBlockRate) {
                            // 格挡成功，伤害减少20%
                            const blockedDamage = Math.max(1, Math.round(finalDamage * 0.8));
                            target.health -= blockedDamage;
                            battleMessages.push({
                                message: `${target.name} 格挡了 ${card.name} 的攻击，只受到 ${blockedDamage} 点伤害！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            
                            // 夜夜的技能效果：给受击目标添加中毒效果
                            if (card.id === 583003) {
                                // 添加中毒效果
                                if (!target.poison) {
                                    target.poison = {
                                        duration: card.poisonDuration || 2,
                                        damageRate: card.poisonDamageRate || 0.2,
                                        sourceAttack: card.attack
                                    };
                                    // 夜夜的天赋：中毒伤害提升50%
                                    if (card.id === 583003) {
                                        target.poison.damageRate *= (1 + (card.poisonDamageBoost || 0.5));
                                    }
                                    battleMessages.push({
                                        message: `${target.name} 被中毒了！持续 ${target.poison.duration} 回合，每次行动将受到 ${Math.round(target.poison.damageRate * 100)}% 攻击力的伤害！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // DPT模式下记录玩家造成的伤害
                            if (gameState.isDptMode && card.team === 'player') {
                                if (!gameState.dptRoundDamage[battleRound - 1]) {
                                    gameState.dptRoundDamage[battleRound - 1] = 0;
                                }
                                gameState.dptRoundDamage[battleRound - 1] += blockedDamage;
                                gameState.dptTotalDamage += blockedDamage;
                            }
                            // 幽冥之战模式下记录玩家造成的伤害
                            if (gameState.isGhostBattle && card.team === 'player') {
                                gameState.ghostBattleTotalDamage += blockedDamage;
                            }
                        } else {
                            // 未格挡，全额伤害
                            target.health -= finalDamage;
                            battleMessages.push({
                                message: `${card.name} 对 ${target.name} 造成 ${finalDamage} 点伤害！`, 
                                team: card.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                            
                            // 夜夜的技能效果：给受击目标添加中毒效果
                            if (card.id === 583003) {
                                // 添加中毒效果
                                if (!target.poison) {
                                    target.poison = {
                                        duration: card.poisonDuration || 2,
                                        damageRate: card.poisonDamageRate || 0.2,
                                        sourceAttack: card.attack
                                    };
                                    // 夜夜的天赋：中毒伤害提升50%
                                    if (card.id === 583003) {
                                        target.poison.damageRate *= (1 + (card.poisonDamageBoost || 0.5));
                                    }
                                    battleMessages.push({
                                        message: `${target.name} 被中毒了！持续 ${target.poison.duration} 回合，每次行动将受到 ${Math.round(target.poison.damageRate * 100)}% 攻击力的伤害！`, 
                                        team: target.team, 
                                        target: target, 
                                        isPlayer: target.isPlayer, 
                                        originalIndex: target.originalIndex
                                    });
                                }
                            }
                            
                            // DPT模式下记录玩家造成的伤害
                            if (gameState.isDptMode && card.team === 'player') {
                                if (!gameState.dptRoundDamage[battleRound - 1]) {
                                    gameState.dptRoundDamage[battleRound - 1] = 0;
                                }
                                gameState.dptRoundDamage[battleRound - 1] += finalDamage;
                                gameState.dptTotalDamage += finalDamage;
                            }
                            // 幽冥之战模式下记录玩家造成的伤害
                            if (gameState.isGhostBattle && card.team === 'player') {
                                gameState.ghostBattleTotalDamage += finalDamage;
                            }
                        }
                        
                        // 检查目标是否死亡
                        if (target.health <= 0) {
                            battleMessages.push({
                                message: `${target.name} 被击败了！`, 
                                team: target.team, 
                                target: target, 
                                isPlayer: target.isPlayer, 
                                originalIndex: target.originalIndex
                            });
                        }
                    }
                    
                    // 行动后获得2点原点
                    card.origin = Math.min(card.origin + 2, card.maxOrigin);
                    battleMessages.push({
                        message: `${card.name} 获得了2点原点！当前原点: ${card.origin}/8`, 
                        team: card.team, 
                        target: card, 
                        isPlayer: card.isPlayer, 
                        originalIndex: card.originalIndex
                    });
                    
                    // 小印的普攻效果：提升自身10%暴击率（不可叠加）
                    if (card.id === 584003 && !card.criticalRateBoostApplied) {
                        const criticalRateBoost = 0.1;
                        card.criticalRate += criticalRateBoost;
                        card.criticalRateBoostApplied = true;
                        battleMessages.push({
                            message: `${card.name} 的暴击率提升了10%！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                    
                    // 印第安的普攻效果：提升自身15%暴击率（不可叠加）
                    if (card.id === 584004 && !card.criticalRateBoostApplied) {
                        const criticalRateBoost = 0.15;
                        card.criticalRate += criticalRateBoost;
                        card.criticalRateBoostApplied = true;
                        battleMessages.push({
                            message: `${card.name} 的暴击率提升了15%！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                    
                    // 蓝甲的普攻效果：提升自身防御力20，持续1回合
                    if (card.id === 584013) {
                        const defenseBoost = 20;
                        card.defense += defenseBoost;
                        card.defenseBoostApplied = true;
                        card.originalDefense = card.originalDefense || card.defense - defenseBoost;
                        battleMessages.push({
                            message: `${card.name} 的防御力提升了20点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584014) {
                        // 蓝甲兽的普攻效果：提升自身防御力25，持续1回合
                        const defenseBoost = 25;
                        card.defense += defenseBoost;
                        card.defenseBoostApplied = true;
                        card.originalDefense = card.originalDefense || card.defense - defenseBoost;
                        battleMessages.push({
                            message: `${card.name} 的防御力提升了25点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584015) {
                        // 天元的普攻效果：提升自身攻击力30，持续1回合
                        const attackBoost = 30;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了30点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584016) {
                        // 天启的普攻效果：提升自身攻击力40，持续1回合
                        const attackBoost = 40;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了40点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584033) {
                        // 怯怯的普攻效果：提升自身攻击力20，持续1回合
                        const attackBoost = 20;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了20点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    } else if (card.id === 584034) {
                        // 果果的普攻效果：提升自身攻击力25，持续1回合
                        const attackBoost = 25;
                        card.attack += attackBoost;
                        card.attackBoostApplied = true;
                        card.originalAttack = card.originalAttack || card.attack - attackBoost;
                        battleMessages.push({
                            message: `${card.name} 的攻击力提升了25点！`, 
                            team: card.team, 
                            target: card, 
                            isPlayer: card.isPlayer, 
                            originalIndex: card.originalIndex
                        });
                    }
                }
            }
            enemyIndex++;
            currentTurn = 'player';
        } else {
            // 如果一方已经没有单位可以行动，切换到另一方
            if (playerIndex >= playerCards.length) {
                currentTurn = 'enemy';
            } else {
                currentTurn = 'player';
            }
        }
    }
    
    // 更新游戏状态中的卡牌状态
    for (const card of playerCards) {
        gameState.playerCards[card.originalIndex] = card;
    }
    
    for (const card of enemyCards) {
        gameState.enemyCards[card.originalIndex] = card;
    }
    
    // 检查战斗是否结束
    const playerAlive = playerCards.some(card => card.health > 0);
    const enemyAlive = enemyCards.some(card => card.health > 0);
    
    if (!playerAlive || !enemyAlive) {
        if (playerAlive) {
            battleMessages.push({ message: '玩家胜利！', team: 'player' });
        } else {
            battleMessages.push({ message: '敌人胜利！', team: 'enemy' });
        }
    }
    
    // 按顺序输出战斗消息，每1秒一条
    const messageInterval = setInterval(() => {
        if (messageIndex < battleMessages.length) {
            const msg = battleMessages[messageIndex];
            addBattleMessage(msg.message, msg.team);
            
            // 如果角色死亡，立即刷新血条
            if (msg.target && msg.message.includes('被击败了')) {
                if (msg.isPlayer) {
                    renderCard('player-grid', msg.originalIndex, msg.target);
                } else {
                    renderCard('enemy-grid', msg.originalIndex, msg.target);
                }
            }
            
            messageIndex++;
        } else {
            clearInterval(messageInterval);
            
            // 回合结束后刷新所有卡牌的血条
            refreshAllCardHealth(playerCards, enemyCards);
            
            // 重置回合结束时的状态
            resetTurnEndStates(playerCards, enemyCards);
            
            // 检查战斗是否结束
            if (!playerAlive || !enemyAlive) {
                battleActive = false;
                
                // 如果玩家胜利且是洛洛挑战模式，发放奖励
                if (playerAlive && gameState.isLoloChallenge) {
                    // 检查玩家是否已经拥有洛洛，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(583002) && !accountState.currentUser.unlockedCharacters.includes(583002)) {
                        // 将洛洛加入玩家的角色库
                    accountState.currentUser.ownedCharacters.push(583002);
                    // 将洛洛添加到已解锁角色列表
                    accountState.currentUser.unlockedCharacters.push(583002);
                    console.log('添加洛洛后拥有的角色:', accountState.currentUser.ownedCharacters);
                    // 更新 localStorage 中的账号数据
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    console.log('账号索引:', accountIndex);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                        console.log('LocalStorage 已更新');
                    }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得洛洛的消息
                        addBattleMessage('恭喜获得新角色：洛洛！', 'system');
                    }
                    // 重置洛洛挑战模式标记
                    gameState.isLoloChallenge = false;
                    console.log('重置洛洛挑战模式标记:', gameState.isLoloChallenge);
                } else if (playerAlive && gameState.isGuanGuanChallenge) {
                    // 如果玩家胜利且是关关挑战模式，发放奖励
                    // 检查玩家是否已经拥有关关，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(583004) && !accountState.currentUser.unlockedCharacters.includes(583004)) {
                        // 将关关加入玩家的角色库
                    accountState.currentUser.ownedCharacters.push(583004);
                    // 将关关添加到已解锁角色列表
                    accountState.currentUser.unlockedCharacters.push(583004);
                    console.log('添加关关后拥有的角色:', accountState.currentUser.ownedCharacters);
                    // 更新 localStorage 中的账号数据
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    console.log('账号索引:', accountIndex);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                        console.log('LocalStorage 已更新');
                    }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得关关的消息
                        addBattleMessage('恭喜获得新角色：关关！', 'system');
                    }
                    // 重置关关挑战模式标记
                    gameState.isGuanGuanChallenge = false;
                    console.log('重置关关挑战模式标记:', gameState.isGuanGuanChallenge);
                } else if (playerAlive && gameState.isYeyeChallenge) {
                    // 如果玩家胜利且是夜夜挑战模式，发放奖励
                    // 检查玩家是否已经拥有夜夜，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(583003) && !accountState.currentUser.unlockedCharacters.includes(583003)) {
                        // 将夜夜加入玩家的角色库
                    accountState.currentUser.ownedCharacters.push(583003);
                    // 将夜夜添加到已解锁角色列表
                    accountState.currentUser.unlockedCharacters.push(583003);
                    console.log('添加夜夜后拥有的角色:', accountState.currentUser.ownedCharacters);
                    // 更新 localStorage 中的账号数据
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    console.log('账号索引:', accountIndex);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                        console.log('LocalStorage 已更新');
                    }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得夜夜的消息
                        addBattleMessage('恭喜获得新角色：夜夜！', 'system');
                    }
                    // 重置夜夜挑战模式标记
                    gameState.isYeyeChallenge = false;
                    console.log('重置夜夜挑战模式标记:', gameState.isYeyeChallenge);
                } else if (playerAlive && gameState.isKongKongChallenge) {
                    // 如果玩家胜利且是空空挑战模式，发放奖励
                    // 检查玩家是否已经拥有空空，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(583005) && !accountState.currentUser.unlockedCharacters.includes(583005)) {
                        // 将空空加入玩家的角色库
                    accountState.currentUser.ownedCharacters.push(583005);
                    // 将空空添加到已解锁角色列表
                    accountState.currentUser.unlockedCharacters.push(583005);
                    console.log('添加空空后拥有的角色:', accountState.currentUser.ownedCharacters);
                    // 更新 localStorage 中的账号数据
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    console.log('账号索引:', accountIndex);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                        console.log('LocalStorage 已更新');
                    }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得空空的消息
                        addBattleMessage('恭喜获得新角色：空空！', 'system');
                    }
                    // 重置空空挑战模式标记
                    gameState.isKongKongChallenge = false;
                    console.log('重置空空挑战模式标记:', gameState.isKongKongChallenge);
                } else if (playerAlive && gameState.isXiaoyinChallenge) {
                    // 如果玩家胜利且是小印挑战模式，发放奖励
                    // 检查玩家是否已经拥有小印，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584003) && !accountState.currentUser.unlockedCharacters.includes(584003)) {
                        // 将小印加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584003);
                        // 将小印添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584003);
                        console.log('添加小印后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得小印的消息
                        addBattleMessage('恭喜获得新角色：小印！', 'system');
                    }
                    // 重置小印挑战模式标记
                    gameState.isXiaoyinChallenge = false;
                    console.log('重置小印挑战模式标记:', gameState.isXiaoyinChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isDuoliChallenge) {
                    // 如果玩家胜利且是多丽挑战模式，发放奖励
                    // 检查玩家是否已经拥有多丽
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584005)) {
                        // 将多丽加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584005);
                        // 将多丽添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584005);
                        console.log('添加多丽后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得多丽的消息
                        addBattleMessage('恭喜获得新角色：多丽！', 'system');
                    }
                    // 重置多丽挑战模式标记
                    gameState.isDuoliChallenge = false;
                    console.log('重置多丽挑战模式标记:', gameState.isDuoliChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isXiaokeChallenge) {
                    // 如果玩家胜利且是小克挑战模式，发放奖励
                    // 检查玩家是否已经拥有小克，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584007) && !accountState.currentUser.unlockedCharacters.includes(584007)) {
                        // 将小克加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584007);
                        // 将小克添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584007);
                        console.log('添加小克后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得小克的消息
                        addBattleMessage('恭喜获得新角色：小克！', 'system');
                    }
                    // 重置小克挑战模式标记
                    gameState.isXiaokeChallenge = false;
                    console.log('重置小克挑战模式标记:', gameState.isXiaokeChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isAlaxiongChallenge) {
                    // 如果玩家胜利且是阿拉熊挑战模式，发放奖励
                    // 检查玩家是否已经拥有阿拉熊，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584009) && !accountState.currentUser.unlockedCharacters.includes(584009)) {
                        // 将阿拉熊加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584009);
                        // 将阿拉熊添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584009);
                        console.log('添加阿拉熊后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得阿拉熊的消息
                        addBattleMessage('恭喜获得新角色：阿拉熊！', 'system');
                    }
                    // 重置阿拉熊挑战模式标记
                    gameState.isAlaxiongChallenge = false;
                    console.log('重置阿拉熊挑战模式标记:', gameState.isAlaxiongChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isLuoerChallenge) {
                    // 如果玩家胜利且是洛尔挑战模式，发放奖励
                    // 检查玩家是否已经拥有洛尔且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584011) && !accountState.currentUser.unlockedCharacters.includes(584011)) {
                        // 将洛尔加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584011);
                        // 将洛尔添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584011);
                        console.log('添加洛尔后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得洛尔的消息
                        addBattleMessage('恭喜获得新角色：洛尔！', 'system');
                    }
                    // 重置洛尔挑战模式标记
                    gameState.isLuoerChallenge = false;
                    console.log('重置洛尔挑战模式标记:', gameState.isLuoerChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isLanjiaChallenge) {
                    // 如果玩家胜利且是蓝甲挑战模式，发放奖励
                    // 检查玩家是否已经拥有蓝甲且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584013) && !accountState.currentUser.unlockedCharacters.includes(584013)) {
                        // 将蓝甲加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584013);
                        // 将蓝甲添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584013);
                        console.log('添加蓝甲后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得蓝甲的消息
                        addBattleMessage('恭喜获得新角色：蓝甲！', 'system');
                    }
                    // 重置蓝甲挑战模式标记
                    gameState.isLanjiaChallenge = false;
                    console.log('重置蓝甲挑战模式标记:', gameState.isLanjiaChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isTianyuanChallenge) {
                    // 如果玩家胜利且是天元挑战模式，发放奖励
                    // 检查玩家是否已经拥有天元且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584015) && !accountState.currentUser.unlockedCharacters.includes(584015)) {
                        // 将天元加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584015);
                        // 将天元添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584015);
                        console.log('添加天元后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得天元的消息
                        addBattleMessage('恭喜获得新角色：天元！', 'system');
                    }
                    // 重置天元挑战模式标记
                    gameState.isTianyuanChallenge = false;
                    console.log('重置天元挑战模式标记:', gameState.isTianyuanChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isXiaolajiaoChallenge) {
                    // 如果玩家胜利且是小辣椒挑战模式，发放奖励
                    // 检查玩家是否已经拥有小辣椒且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584029) && !accountState.currentUser.unlockedCharacters.includes(584029)) {
                        // 将小辣椒加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584029);
                        // 将小辣椒添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584029);
                        console.log('添加小辣椒后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得小辣椒的消息
                        addBattleMessage('恭喜获得新角色：小辣椒！', 'system');
                    }
                    // 重置小辣椒挑战模式标记
                    gameState.isXiaolajiaoChallenge = false;
                    console.log('重置小辣椒挑战模式标记:', gameState.isXiaolajiaoChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isLaishiChallenge) {
                    // 如果玩家胜利且是莱斯挑战模式，发放奖励
                    // 检查玩家是否已经拥有莱斯且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584031) && !accountState.currentUser.unlockedCharacters.includes(584031)) {
                        // 将莱斯加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584031);
                        // 将莱斯添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584031);
                        console.log('添加莱斯后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得莱斯的消息
                        addBattleMessage('恭喜获得新角色：莱斯！', 'system');
                    }
                    // 重置莱斯挑战模式标记
                    gameState.isLaishiChallenge = false;
                    console.log('重置莱斯挑战模式标记:', gameState.isLaishiChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive && gameState.isQieqieChallenge) {
                    // 如果玩家胜利且是怯怯挑战模式，发放奖励
                    // 检查玩家是否已经拥有怯怯且角色未解锁
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584033) && !accountState.currentUser.unlockedCharacters.includes(584033)) {
                        // 将怯怯加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584033);
                        // 将怯怯添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584033);
                        console.log('添加怯怯后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得怯怯的消息
                        addBattleMessage('恭喜获得新角色：怯怯！', 'system');
                    }
                    // 重置怯怯挑战模式标记
                    gameState.isQieqieChallenge = false;
                    console.log('重置怯怯挑战模式标记:', gameState.isQieqieChallenge);
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (playerAlive) {
                    // 如果玩家胜利且是辛克挑战模式，发放奖励
                    // 检查玩家是否已经拥有辛克，并且该角色在图鉴中未激活
                    if (accountState.currentUser && !accountState.currentUser.ownedCharacters.includes(584001) && !accountState.currentUser.unlockedCharacters.includes(584001)) {
                        // 将辛克加入玩家的角色库
                        accountState.currentUser.ownedCharacters.push(584001);
                        // 将辛克添加到已解锁角色列表
                        accountState.currentUser.unlockedCharacters.push(584001);
                        console.log('添加辛克后拥有的角色:', accountState.currentUser.ownedCharacters);
                        // 更新 localStorage 中的账号数据
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        console.log('账号索引:', accountIndex);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            console.log('LocalStorage 已更新');
                        }
                        // 重新生成角色库
                        generateCharacterCards();
                        console.log('角色库已重新生成');
                        // 显示获得辛克的消息
                        addBattleMessage('恭喜获得新角色：辛克！', 'system');
                    }
                    // 重置辛克挑战模式标记
                    
                    // 处理捕获挑战胜利后的掉落物
                    handleCaptureChallengeReward();
                } else if (!playerAlive) {
                    // 敌人胜利，重置挑战模式标记
                    gameState.isLoloChallenge = false;
                    gameState.isGuanGuanChallenge = false;
                    gameState.isYeyeChallenge = false;
                    gameState.isKongKongChallenge = false;
            
                    gameState.isXiaoyinChallenge = false;
                    gameState.isDuoliChallenge = false;
                    gameState.isXiaokeChallenge = false;
                    gameState.isAlaxiongChallenge = false;
                    gameState.isLuoerChallenge = false;
                    gameState.isLanjiaChallenge = false;
                    gameState.isTianyuanChallenge = false;
                    console.log('重置挑战模式标记:', gameState.isLoloChallenge, gameState.isGuanGuanChallenge, gameState.isYeyeChallenge, gameState.isKongKongChallenge, gameState.isXiaoyinChallenge, gameState.isDuoliChallenge, gameState.isXiaokeChallenge, gameState.isAlaxiongChallenge, gameState.isLuoerChallenge, gameState.isLanjiaChallenge);
                } else if (gameState.isDptMode) {
                    // DPT模式结束，显示伤害统计
                    let damageMessage = 'DPT测试结果：\n';
                    for (let i = 0; i < gameState.dptRoundDamage.length; i++) {
                        damageMessage += `第 ${i + 1} 回合伤害：${gameState.dptRoundDamage[i]}\n`;
                    }
                    damageMessage += `总伤害：${gameState.dptTotalDamage}`;
                    alert(damageMessage);
                    
                    // 重置DPT模式标记
                    gameState.isDptMode = false;
                    console.log('重置DPT模式标记:', gameState.isDptMode);
                } else if (playerAlive && gameState.isDungeonMode) {
                    // 如果玩家胜利且是副本模式，发放金币奖励
                    let goldReward = 0;
                    const level = gameState.dungeonLevel;
                    
                    // 特殊处理100级野怪的奖励
                    if (level === 100) {
                        if (gameState.isWild100Hard) {
                            goldReward = 1000; // 强化挑战奖励1000金币
                        } else {
                            goldReward = 400; // 普通挑战奖励400金币
                        }
                    } else {
                        goldReward = goldRewards[level] || 0;
                    }
                    
                    if (goldReward > 0 && accountState.currentUser) {
                        // 增加金币
                        accountState.currentUser.gold = (accountState.currentUser.gold || 0) + goldReward;
                        // 更新LocalStorage
                        const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                        if (accountIndex !== -1) {
                            accountState.accounts[accountIndex] = accountState.currentUser;
                            localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                            localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                        }
                        // 更新界面上的金币显示
                        document.getElementById('user-gold').textContent = `金币: ${accountState.currentUser.gold}`;
                        // 显示获得金币的消息
                        addBattleMessage(`恭喜获得 ${goldReward} 金币！`, 'system');
                    }
                    // 重置副本模式标记
                    gameState.isDungeonMode = false;
                    gameState.dungeonLevel = 0;
                    gameState.isWild100Hard = false;
                } else if (playerAlive && gameState.isXiaoxiaChallenge) {
                    // 检查是否是蟹小甲挑战（通过阵容判断）
                    const isXiaoxiaChallenge = gameState.enemyCards.some(card => card && card.id === 584025);
                    
                    if (isXiaoxiaChallenge) {
                        // 如果是蟹小甲挑战，发放挑战之证
                        if (accountState.currentUser) {
                            // 确保用户有挑战之证属性
                            if (!accountState.currentUser.challengeTokens) {
                                accountState.currentUser.challengeTokens = 0;
                            }
                            
                            // 计算掉落的挑战之证数量
                            let tokens;
                            if (Math.random() < 0.7) {
                                // 70%概率掉落10-15个
                                tokens = Math.floor(Math.random() * 6) + 10;
                            } else {
                                // 30%概率掉落16-20个
                                tokens = Math.floor(Math.random() * 5) + 16;
                            }
                            
                            // 增加挑战之证
                            accountState.currentUser.challengeTokens += tokens;
                            
                            // 更新LocalStorage
                            const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                            if (accountIndex !== -1) {
                                accountState.accounts[accountIndex] = accountState.currentUser;
                                localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                                localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            }
                            
                            // 显示获得挑战之证的消息
                            addBattleMessage(`恭喜获得 ${tokens} 个挑战之证！当前持有：${accountState.currentUser.challengeTokens} 个`, 'system');
                        }
                    } else {
                        // 如果是水为之挑战，只标记完成挑战，不发放挑战之证
                        if (accountState.currentUser) {
                            // 标记用户已完成水为之挑战（用于水印进化）
                            accountState.currentUser.waterChallengeCompleted = true;
                            
                            // 更新LocalStorage
                            const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                            if (accountIndex !== -1) {
                                accountState.accounts[accountIndex] = accountState.currentUser;
                                localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                                localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                            }
                        }
                    }
                    // 不重置蟹小甲挑战模式标记，保留挑战状态以便重复挑战
                    // gameState.isXiaoxiaChallenge = false;
                }
            } else if (gameState.isDptMode && battleRound >= 3) {
                // DPT模式下强制3回合结束战斗
                addBattleMessage('DPT测试结束！', 'system');
                
                // 显示伤害统计
                let damageMessage = 'DPT测试结果：\n';
                for (let i = 0; i < gameState.dptRoundDamage.length; i++) {
                    damageMessage += `第 ${i + 1} 回合伤害：${gameState.dptRoundDamage[i]}\n`;
                }
                damageMessage += `总伤害：${gameState.dptTotalDamage}`;
                alert(damageMessage);
                
                // 重置DPT模式标记
                gameState.isDptMode = false;
                console.log('重置DPT模式标记:', gameState.isDptMode);
            } else if (gameState.isGhostBattle && battleRound >= gameState.ghostBattleMaxRounds) {
                // 幽冥之战结束，计算伤害并发放幽冥之证
                if (accountState.currentUser) {
                    // 确保用户有幽冥之证属性
                    if (!accountState.currentUser.ghostTokens) {
                        accountState.currentUser.ghostTokens = 0;
                    }
                    
                    // 计算获得的幽冥之证数量（每1w伤害1个）
                    const damage = gameState.ghostBattleTotalDamage;
                    const tokens = Math.floor(damage / 10000);
                    
                    // 增加幽冥之证
                    accountState.currentUser.ghostTokens += tokens;
                    
                    // 更新LocalStorage
                    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
                    if (accountIndex !== -1) {
                        accountState.accounts[accountIndex] = accountState.currentUser;
                        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
                        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
                    }
                    
                    // 显示获得幽冥之证的消息
                    addBattleMessage(`幽冥之战结束！总伤害：${damage}，获得 ${tokens} 个幽冥之证！当前持有：${accountState.currentUser.ghostTokens} 个`, 'system');
                }
                // 重置幽冥之战模式标记
                gameState.isGhostBattle = false;
            } else {
                // 进入下一回合，在挑战模式下强制玩家先手
                battleRound++;
                let nextTurn = 'player'; // 默认玩家先手
                // 在非挑战模式、副本模式和捕获模式下，每回合的先后手必须和第一回合完全一致
                if (!gameState.isLoloChallenge && !gameState.isGuanGuanChallenge && !gameState.isYeyeChallenge && !gameState.isKongKongChallenge) {
                    nextTurn = firstTurn; // 使用第一回合的先后手
                }
                startTurn(playerCards, enemyCards, battleRound, nextTurn, firstTurn);
            }
        }
    }, 1000);
}

// 寻找目标
function findTarget(card, allCards) {
    // 寻找对方队伍的卡牌
    const enemyCards = allCards.filter(c => c.team !== card.team && c.health > 0);
    if (enemyCards.length === 0) return null;
    
    // 确定当前卡牌的位置信息
    const positionInfo = getPositionInfo(card);
    if (!positionInfo) {
        // 如果无法获取位置信息，按1~9顺序选择
        return getTargetByOrder(enemyCards);
    }
    
    // 1. 优先攻击同一行的敌人
    const sameRowEnemies = enemyCards.filter(enemy => {
        const enemyPosition = getPositionInfo(enemy);
        return enemyPosition && enemyPosition.row === positionInfo.row;
    });
    
    if (sameRowEnemies.length > 0) {
        // 2. 同一行有多个敌人，优先攻击列号较小的（离自己更近的前排）
        sameRowEnemies.sort((a, b) => {
            const posA = getPositionInfo(a);
            const posB = getPositionInfo(b);
            return (posA ? posA.col : 9) - (posB ? posB.col : 9);
        });
        return sameRowEnemies[0];
    }
    
    // 3. 同一行没有敌人，按1~9顺序选择目标
    return getTargetByOrder(enemyCards);
}

// 获取卡牌的位置信息（行号和列号）
function getPositionInfo(card) {
    // 找到卡牌在阵型中的位置
    const positionIndex = card.originalIndex;
    if (positionIndex === undefined) return null;
    
    // 计算行号和列号（使用1-based索引）
    const row = Math.floor(positionIndex / 3);
    let col = (positionIndex % 3) + 1;
    
    // 确定阵型顺序和位置编号
    let position;
    if (card.isPlayer) {
        // 玩家阵容：标准奥奇传说阵型
        const positionOrder = [7, 4, 1, 8, 5, 2, 9, 6, 3];
        position = positionOrder[positionIndex];
        
        // 对调玩家的列号1和3，以实现视觉的正确性
        if (col === 1) {
            col = 3;
        } else if (col === 3) {
            col = 1;
        }
    } else {
        // 敌方阵容：镜像对称的奥奇传说阵型
        const positionOrder = [1, 4, 7, 2, 5, 8, 3, 6, 9];
        position = positionOrder[positionIndex];
    }
    
    return { row, col, position };
}

// 按1~9顺序选择目标
function getTargetByOrder(enemyCards) {
    // 为每个敌人获取位置编号
    enemyCards.sort((a, b) => {
        const posA = getPositionInfo(a);
        const posB = getPositionInfo(b);
        return (posA ? posA.position : 99) - (posB ? posB.position : 99);
    });
    return enemyCards[0];
}

// 添加战斗消息
function addBattleMessage(message, team) {
    gameState.battleLog.push({ message, team });
    
    const battleLogElement = document.getElementById('battle-log');
    const messageElement = document.createElement('div');
    messageElement.className = `battle-message ${team}`;
    messageElement.textContent = message;
    battleLogElement.appendChild(messageElement);
    
    // 滚动到底部
    battleLogElement.scrollTop = battleLogElement.scrollHeight;
}

// 重置回合结束时的状态
function resetTurnEndStates(playerCards, enemyCards) {
    // 重置所有卡牌的临时状态
    [...playerCards, ...enemyCards].forEach(card => {
        // 恢复原始攻击力（如果有）
        if (card.originalAttack) {
            card.attack = card.originalAttack;
            delete card.originalAttack;
        }
        
        // 恢复原始闪避率（如果有）
        if (card.originalDodgeRate) {
            card.dodgeRate = card.originalDodgeRate;
            delete card.originalDodgeRate;
        }
        
        // 恢复原始格挡率（如果有）
        if (card.originalBlockRate) {
            card.blockRate = card.originalBlockRate;
            delete card.originalBlockRate;
        }
        
        // 恢复原始暴击率（如果有）
        if (card.originalCriticalRate) {
            card.criticalRate = card.originalCriticalRate;
            delete card.originalCriticalRate;
        }
        
        // 恢复原始防御力（如果有）
        if (card.originalDefense) {
            card.defense = card.originalDefense;
            delete card.originalDefense;
        }
        
        // 恢复蘑菇蟹造成的防御力降低效果
        if (card.defenseReduction) {
            card.defense = card.defenseReduction.originalDefense;
            delete card.defenseReduction;
        }
        
        // 重置天赋效果标记
        card.damageBoostApplied = false;
        card.talentDodgeApplied = false;
        card.talentBlockApplied = false;
        card.criticalRateBoostApplied = false;
        card.defenseBoostApplied = false;
        card.attackBoostApplied = false;
        
        // 重置洛尔偷取的防御力
        if (card.stolenDefense) {
            card.defense -= card.stolenDefense;
            delete card.stolenDefense;
        }
        
        // 重置眩晕效果
        if (card.stun) {
            delete card.stun;
        }
    });
}

// 生成野怪卡
function generateWildCard() {
    // 从cardData中筛选出野怪角色（冰砖、小飞蛾和蘑菇蟹）
    const wildCardsFromCardData = cardData.filter(card => card.id === 584017 || card.id === 584019 || card.id === 584021 || card.id === 584025 || card.id === 584027);
    
    // 过滤掉玩家已经拥有或已解锁的特殊野怪角色
    const availableSpecialWildCards = wildCardsFromCardData.filter(card => {
        return !accountState.currentUser.ownedCharacters.includes(card.id) && !accountState.currentUser.unlockedCharacters.includes(card.id);
    });
    
    // 如果有可用的特殊野怪角色，只返回这些角色
    if (availableSpecialWildCards.length > 0) {
        return availableSpecialWildCards;
    }
    
    // 如果没有可用的特殊野怪角色，返回空数组（避免返回副本角色）
    return [];
}

// 获得野怪卡中的角色
function obtainWildCardCharacters(wildCards) {
    if (wildCards.length === 0 || !accountState.currentUser) return;
    
    // 随机选择一张野怪卡
    const selectedCard = wildCards[Math.floor(Math.random() * wildCards.length)];
    
    // 将野怪角色加入玩家的角色库
    accountState.currentUser.ownedCharacters.push(selectedCard.id);
    
    // 将野怪角色添加到已解锁角色列表
    if (!accountState.currentUser.unlockedCharacters.includes(selectedCard.id)) {
        accountState.currentUser.unlockedCharacters.push(selectedCard.id);
    }
    
    // 更新 localStorage 中的账号数据
    const accountIndex = accountState.accounts.findIndex(acc => acc.username === accountState.currentUser.username);
    if (accountIndex !== -1) {
        accountState.accounts[accountIndex] = accountState.currentUser;
        localStorage.setItem('gameAccounts', JSON.stringify(accountState.accounts));
        localStorage.setItem('currentUser', JSON.stringify(accountState.currentUser));
    }
    
    // 重新生成角色库
    generateCharacterCards();
    
    // 显示获得野怪卡的消息
    addBattleMessage(`恭喜获得野怪卡：${selectedCard.name}！`, 'system');
}

// 处理捕获挑战胜利后的掉落物
function handleCaptureChallengeReward() {
    // 捕获挑战胜利后，有95%概率掉落野怪卡
    if (Math.random() < 0.95) {
        // 生成野怪卡
        const wildCards = generateWildCard();
        if (wildCards.length > 0) {
            // 获得野怪卡中的角色
            obtainWildCardCharacters(wildCards);
        }
    }
}

// 初始化账号系统
window.onload = initAccountSystem;