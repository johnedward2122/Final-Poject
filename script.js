// ==========================================
// LOADING SCREEN / INTRO ANIMATION
// ==========================================

window.addEventListener('load', () => {
    loadSettings();
    refreshAllUI();
    showIntro();
});

function refreshAllUI() {
    updateCoinDisplays();
    renderAchievementsScreen();
    renderPfpShop();
    renderGoldNameShop();
    renderBorderShop();
    renderFlexVault();
    updateShopUI();
    updateProfileVisuals();
    renderRankScreen();
    updateMenuBestScore();
}

function showIntro() {
    const loadingScreen = document.getElementById('loadingScreen');
    const introTitle = document.getElementById('introTitle');
    const introDeveloper = document.getElementById('introDeveloper');
    const introLoading = document.getElementById('introLoading');

    const loadingProgress = document.getElementById('loadingProgress');
    const loadingPercent = document.getElementById('loadingPercent');
    const terminalStatus = document.getElementById('terminalStatus');

    if (!loadingScreen || !introTitle || !introDeveloper || !introLoading) {
        showScreen('menuScreen');
        refreshAllUI();
        return;
    }

    introTitle.classList.remove('hidden-intro');

    setTimeout(() => {
        introTitle.classList.add('hidden-intro');
        introDeveloper.classList.remove('hidden-intro');
    }, 2000);

    setTimeout(() => {
        introDeveloper.classList.add('hidden-intro');
        introLoading.classList.remove('hidden-intro');

        let progress = 0;

        const messages = [
            '> Initializing Type the Code...',
            '> Loading code exercises...',
            '> Preparing typing challenge...',
            '> Starting interface...',
            '> Game ready!'
        ];

        const loadingTimer = setInterval(() => {
            progress += 2;

            loadingProgress.style.width = progress + '%';
            loadingPercent.textContent = progress + '%';

            const messageIndex = Math.min(
                Math.floor(progress / 25),
                messages.length - 1
            );

            terminalStatus.textContent = messages[messageIndex];

            if (progress >= 100) {
                clearInterval(loadingTimer);

                setTimeout(() => {
                    loadingScreen.style.display = 'none';

                    showScreen('menuScreen');
                    refreshAllUI();
                }, 500);
            }
        }, 40);

    }, 4000);
}


// ==========================================
// SCREEN NAVIGATION
// ==========================================

const screenIds = [
    'menuScreen',
    'rankScreen',
    'playerNameScreen',
    'gameScreen',
    'highScoreScreen',
    'achievementsScreen',
    'shopScreen',
    'settingsScreen',
    'resultScreen',
    'linksScreen'
];

function showScreen(id) {
    screenIds.forEach(screen => {
        const sec = document.getElementById(screen);
        if (sec) sec.style.display = 'none';
    });

    const el = document.getElementById(id);
    if (!el) return;

    el.style.display = 'block';
    el.style.animation = 'none';

    void el.offsetWidth;

    el.style.animation = 'appear .3s ease';
}


// ==========================================
// CODE EXERCISES (EASY -> GRANDMASTER)
// ==========================================

const VALID_DIFFICULTIES = ['easy', 'medium', 'hard', 'expert', 'master', 'grandmaster'];

const exercises = {
    easy: [
        'print("Hello World")',
        'name = input("Enter name: ")',
        'age = 18',
        'x = 10\ny = 20\nprint(x + y)',
        'for i in range(5):\n    print(i)',
        'def greet():\n    print("Hello")',
        'fruits = ["apple", "banana"]',
        'if age >= 18:\n    print("Adult")',
        'is_ready = True',
        'score = 0\nscore += 10\nprint(score)',
        'city = "Surigao"\nprint(city.upper())',
        'a = 7\nb = 3\nprint(a - b)',
        'items = [1, 2, 3]\nprint(len(items))',
        'temp = 32\nif temp > 30:\n    print("Hot")',
        'def say_hi(user):\n    print("Hi " + user)',
        'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1',
        '<h1>Hello World</h1>',
        '<p class="intro">Start typing code.</p>',
        '<button id="startBtn">Play</button>',
        '<a href="#menu">Back to Menu</a>',
        'body {\n    margin: 0;\n}',
        '.box {\n    color: #00ff9d;\n}',
        'h1 {\n    font-size: 24px;\n}',
        'let score = 0;',
        'const appName = "TTC";',
        'console.log("Ready");',
        'let isPaused = false;'
    ],

    medium: [
        'numbers = [10, 20, 30, 40]\nfor number in numbers:\n    print(number)',
        'def add(a, b):\n    return a + b\n\nprint(add(5, 3))',
        'total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)',
        'name = input("Enter name: ")\nprint("Welcome", name)',
        'student = {"name": "Alex", "age": 20}\nprint(student["name"])',
        'for i in range(10):\n    if i % 2 == 0:\n        print(i)',
        'def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(4))',
        'grades = [85, 90, 78, 92]\navg = sum(grades) / len(grades)\nprint(avg)',
        'word = "python"\nfor ch in word:\n    print(ch.upper())',
        'prices = [100, 250, 80]\ndiscounted = [p * 0.9 for p in prices]\nprint(discounted)',
        'def max_of_two(a, b):\n    if a > b:\n        return a\n    return b',
        'data = {"x": 5, "y": 10}\nfor k, v in data.items():\n    print(k, v)',
        'nums = [4, 2, 9, 1]\nnums.sort()\nprint(nums)',
        'def repeat_text(text, times):\n    return (text + " ") * times',
        '<div class="card">\n    <h2>Title</h2>\n    <p>Description</p>\n</div>',
        '<input type="text" id="playerName" placeholder="Enter name">',
        '<ul>\n    <li>Easy</li>\n    <li>Medium</li>\n</ul>',
        '.card {\n    padding: 16px;\n    border-radius: 10px;\n    background: #111827;\n}',
        '.btn:hover {\n    transform: scale(1.05);\n    cursor: pointer;\n}',
        '.grid {\n    display: flex;\n    gap: 12px;\n}',
        'function add(a, b) {\n    return a + b;\n}',
        'const nums = [1, 2, 3, 4];\nnums.forEach(n => console.log(n));',
        'const el = document.getElementById("status");\nel.textContent = "Active";'
    ],

    hard: [
        'def binary_search(arr, target):\n    low = 0\n    high = len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1',

        'def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n    return arr',

        'def factorial(n):\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n\nprint(factorial(5))',

        'def selection_sort(arr):\n    for i in range(len(arr)):\n        min_index = i\n        for j in range(i + 1, len(arr)):\n            if arr[j] < arr[min_index]:\n                min_index = j\n        arr[i], arr[min_index] = arr[min_index], arr[i]\n    return arr',

        'def is_palindrome(s):\n    cleaned = s.replace(" ", "").lower()\n    return cleaned == cleaned[::-1]\n\nprint(is_palindrome("racecar"))',

        'def fibonacci(n):\n    seq = [0, 1]\n    while len(seq) < n:\n        seq.append(seq[-1] + seq[-2])\n    return seq[:n]\n\nprint(fibonacci(7))',

        'def count_vowels(text):\n    vowels = set("aeiouAEIOU")\n    total = 0\n    for char in text:\n        if char in vowels:\n            total += 1\n    return total',

        'def linear_search(items, target):\n    for idx, val in enumerate(items):\n        if val == target:\n            return idx\n    return -1\n\nprint(linear_search([12, 45, 78], 45))',

        'def merge_dicts(d1, d2):\n    merged = d1.copy()\n    for key, value in d2.items():\n        merged[key] = value\n    return merged',

        'def second_largest(nums):\n    unique = sorted(set(nums))\n    if len(unique) < 2:\n        return None\n    return unique[-2]',

        '<form id="loginForm">\n    <label for="user">Username</label>\n    <input id="user" type="text" required>\n    <button type="submit">Submit</button>\n</form>',

        '<nav class="navbar">\n    <a href="#home">Home</a>\n    <a href="#scores">Scores</a>\n</nav>',

        '@keyframes pulse {\n    0% { opacity: 0.6; }\n    50% { opacity: 1; }\n    100% { opacity: 0.6; }\n}',

        '.layout {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 16px;\n}',

        'const evens = [1, 2, 3, 4, 5, 6]\n    .filter(n => n % 2 === 0)\n    .map(n => n * 10);',

        'function clamp(val, min, max) {\n    return Math.min(Math.max(val, min), max);\n}'
    ],

    expert: [
        'def quicksort(arr):\n    if len(arr) <= 1:\n        return arr\n    pivot = arr[len(arr) // 2]\n    left = [x for x in arr if x < pivot]\n    mid = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quicksort(left) + mid + quicksort(right)',

        'def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nprint([n for n in range(20) if is_prime(n)])',

        'def word_frequency(sentence):\n    counts = {}\n    for word in sentence.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts',

        'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.balance += amount\n        return self.balance',

        'def gcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return abs(a)\n\nprint(gcd(48, 18))',

        'def flatten(nested):\n    result = []\n    for item in nested:\n        if isinstance(item, list):\n            result.extend(flatten(item))\n        else:\n            result.append(item)\n    return result',

        '<section class="panel" data-mode="endless">\n    <header><h2>Round <span id="roundNum">1</span></h2></header>\n    <div id="codeBox" tabindex="0"></div>\n</section>',

        ':root {\n    --bg: #080d1b;\n    --cyan: #00eaff;\n    --green: #00ff9d;\n}\n.glow {\n    box-shadow: 0 0 18px rgba(0, 234, 255, 0.35);\n}',

        'async function fetchJson(url) {\n    const response = await fetch(url);\n    if (!response.ok) {\n        throw new Error(`HTTP ${response.status}`);\n    }\n    return await response.json();\n}',

        'function debounce(fn, delay = 200) {\n    let id;\n    return (...args) => {\n        clearTimeout(id);\n        id = setTimeout(() => fn(...args), delay);\n    };\n}'
    ],

    master: [
        'def insertion_sort(items):\n    for i in range(1, len(items)):\n        key = items[i]\n        j = i - 1\n        while j >= 0 and items[j] > key:\n            items[j + 1] = items[j]\n            j -= 1\n        items[j + 1] = key\n    return items',

        'def two_sum(nums, target):\n    seen = {}\n    for idx, val in enumerate(nums):\n        need = target - val\n        if need in seen:\n            return [seen[need], idx]\n        seen[val] = idx\n    return []',

        'class Node:\n    def __init__(self, value, nxt=None):\n        self.value = value\n        self.next = nxt\n\n    def __repr__(self):\n        return f"Node({self.value})"',

        'def chunk_list(data, size):\n    if size <= 0:\n        raise ValueError("Size must be positive")\n    return [data[i:i + size] for i in range(0, len(data), size)]',

        'const memoizedFib = (() => {\n    const cache = { 0: 0, 1: 1 };\n    return function fib(n) {\n        if (n in cache) return cache[n];\n        cache[n] = fib(n - 1) + fib(n - 2);\n        return cache[n];\n    };\n})();',

        '.modal-backdrop {\n    position: fixed;\n    inset: 0;\n    background: rgba(8, 13, 27, 0.82);\n    backdrop-filter: blur(6px);\n}'
    ],

    grandmaster: [
        'def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    merged = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            merged.append(left[i])\n            i += 1\n        else:\n            merged.append(right[j])\n            j += 1\n    merged.extend(left[i:])\n    merged.extend(right[j:])\n    return merged',

        'def sliding_window_max(nums, k):\n    from collections import deque\n    dq = deque()\n    out = []\n    for i, val in enumerate(nums):\n        while dq and dq[0] <= i - k:\n            dq.popleft()\n        while dq and nums[dq[-1]] <= val:\n            dq.pop()\n        dq.append(i)\n        if i >= k - 1:\n            out.append(nums[dq[0]])\n    return out',

        'class LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.store = {}\n\n    def get(self, key):\n        if key not in self.store:\n            return -1\n        val = self.store.pop(key)\n        self.store[key] = val\n        return val',

        'async function retryTask(fn, retries = 3, delayMs = 250) {\n    let lastErr;\n    for (let attempt = 1; attempt <= retries; attempt++) {\n        try {\n            return await fn();\n        } catch (err) {\n            lastErr = err;\n            await new Promise(res => setTimeout(res, delayMs * attempt));\n        }\n    }\n    throw lastErr;\n}',

        'def dfs_paths(graph, start, goal, path=None, visited=None):\n    if path is None:\n        path = [start]\n    if visited is None:\n        visited = {start}\n    if start == goal:\n        return [list(path)]\n    routes = []\n    for nxt in graph.get(start, []):\n        if nxt not in visited:\n            visited.add(nxt)\n            path.append(nxt)\n            routes.extend(dfs_paths(graph, nxt, goal, path, visited))\n            path.pop()\n            visited.remove(nxt)\n    return routes'
    ]
};


// ==========================================
// RANK SYSTEM, 9-3*TIER HEARTS & STARS
// ==========================================

const RANK_TIERS = [
    { name: 'Bronze', badge: '🥉 BRONZE', minStars: 0, difficulty: 'easy' },
    { name: 'Silver', badge: '🥈 SILVER', minStars: 5, difficulty: 'medium' },
    { name: 'Gold', badge: '🥇 GOLD', minStars: 12, difficulty: 'hard' },
    { name: 'Platinum', badge: '💠 PLATINUM', minStars: 22, difficulty: 'expert' },
    { name: 'Diamond', badge: '💎 DIAMOND', minStars: 35, difficulty: 'master' },
    { name: 'Pytho Master', badge: '👑 PYTHO MASTER', minStars: 50, difficulty: 'grandmaster' }
];

function getRankStars() {
    const raw = Number(localStorage.getItem('tacRankStars'));
    return Number.isFinite(raw) ? Math.max(0, Math.floor(raw)) : 0;
}

function setRankStars(stars) {
    const clean = Math.max(0, Math.floor(Number(stars) || 0));
    localStorage.setItem('tacRankStars', String(clean));
    if (clean >= 15) {
        unlockAchievement('star_climber');
    }
    if (clean >= 50) {
        unlockAchievement('pytho_master');
    }
    renderRankScreen();
    updateProfileVisuals();
}

function getRankTierIndex(stars = getRankStars()) {
    let idx = 0;
    for (let i = 0; i < RANK_TIERS.length; i++) {
        if (stars >= RANK_TIERS[i].minStars) {
            idx = i;
        }
    }
    return idx;
}

function getCurrentRankInfo(stars = getRankStars()) {
    const tierIndex = getRankTierIndex(stars);
    const current = RANK_TIERS[tierIndex] || RANK_TIERS[0];
    const next = RANK_TIERS[tierIndex + 1] || null;
    const rankHearts = Math.max(0, 9 - tierIndex * 3);

    return { current, next, stars, tierIndex, rankHearts };
}

function getRankDifficulty(stars = getRankStars()) {
    const { current } = getCurrentRankInfo(stars);
    return VALID_DIFFICULTIES.includes(current.difficulty) ? current.difficulty : 'easy';
}

function getRankMaxHearts(stars = getRankStars()) {
    return getCurrentRankInfo(stars).rankHearts;
}

function calculateRankSnippetCountdown(code) {
    const len = String(code || '').length;
    return Math.max(12, Math.ceil(len * 0.45));
}

function showRankSystem() {
    renderRankScreen();
    updateProfileVisuals();
    showScreen('rankScreen');
}

function renderRankScreen() {
    const { current, next, stars, rankHearts } = getCurrentRankInfo();
    const titleEl = document.getElementById('rankScreenTitle');
    const starsEl = document.getElementById('rankScreenStars');
    const hintEl = document.getElementById('rankScreenNextHint');
    const listEl = document.getElementById('rankTiersList');

    if (titleEl) titleEl.textContent = current.badge;
    if (starsEl) starsEl.textContent = `⭐ ${stars} STARS`;
    if (hintEl) {
        hintEl.textContent = next
            ? `Next Rank: ${next.name} (${next.minStars} ⭐) • ${formatDifficultyLabel(current.difficulty)} • ${rankHearts} ❤️ (0 ❤️ = error loses round)`
            : `👑 Highest Rank Achieved! • ${formatDifficultyLabel(current.difficulty)} • ${rankHearts} ❤️ (0 ❤️ = error loses round)`;
    }

    if (!listEl) return;
    listEl.innerHTML = '';

    RANK_TIERS.forEach((tier, idx) => {
        const tierHearts = Math.max(0, 9 - idx * 3);
        const row = document.createElement('div');
        const isCurrent = tier.name === current.name;
        const isUnlocked = stars >= tier.minStars;

        row.className = 'rank-tier-row' +
            (isCurrent ? ' current-tier' : '') +
            (isUnlocked ? ' unlocked-tier' : '');

        const left = document.createElement('span');
        left.className = 'rank-tier-name';
        left.textContent = `${tier.badge} [${formatDifficultyLabel(tier.difficulty)} • ${tierHearts} ❤️]${isCurrent ? ' • CURRENT' : ''}`;

        const right = document.createElement('span');
        right.className = 'rank-tier-req';
        right.textContent = `${tier.minStars} ⭐`;

        row.appendChild(left);
        row.appendChild(right);
        listEl.appendChild(row);
    });
}


// ==========================================
// PROFILE PICTURES (PFP), GOLD NAME, BORDERS & FLEX VAULT
// ==========================================

const PFP_ITEMS = [
    { id: 'logo', name: 'TAC Core Logo', img: 'tac_logo.png', cost: 0, desc: 'Default Type the Code emblem.' },
    { id: 'pytho', name: 'Pytho Mascot PFP', img: 'pytho.png', cost: 75, desc: 'Rock Pytho as your profile picture.' },
    { id: 'pytho_talk', name: 'Pytho Hype PFP', img: 'pytho_talk.png', cost: 140, desc: 'Expressive Pytho talking badge.' }
];

const BORDER_ITEMS = [
    { id: 'border-none', name: 'Cyan Starter Border', cssClass: 'border-none', cost: 0, desc: 'Classic cyan ring around your profile.' },
    { id: 'border-neon', name: 'Emerald Neon Border', cssClass: 'border-neon', cost: 120, desc: 'Glowing green & cyan flex border.' },
    { id: 'border-royal', name: 'Royal Gold Border', cssClass: 'border-royal', cost: 250, desc: 'Shining gold flex border for rich players.' },
    { id: 'border-inferno', name: 'Crimson Inferno Border', cssClass: 'border-inferno', cost: 400, desc: 'Fiery red-orange border flex.' }
];

const FLEX_ITEMS = [
    { id: 'diamond_flex', name: '💎 Diamond Flex Badge', cost: 150, desc: 'Shows you can afford 150 PY COIN just to flex.' },
    { id: 'crown_flex', name: '👑 Golden Crown Flex', cost: 400, desc: 'Pure royalty flex in the shop vault.' },
    { id: 'billion_flex', name: '🚀 Billionaire Flex Trophy', cost: 1000, desc: 'Ultimate wealth flex for serious coin grinders.' }
];

const GOLD_NAME_COST = 1000;

function getPyCoin() {
    const raw = Number(localStorage.getItem('tacPyCoin'));
    return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : 0;
}

function setPyCoin(amount) {
    const clean = Math.max(0, Math.floor(Number(amount) || 0));
    localStorage.setItem('tacPyCoin', String(clean));
    if (clean >= 500) {
        unlockAchievement('rich_vault_500');
    }
    updateCoinDisplays();
}

function addPyCoin(amount) {
    setPyCoin(getPyCoin() + Math.max(0, Math.floor(Number(amount) || 0)));
}

function getOwnedPfPs() {
    try {
        const parsed = JSON.parse(localStorage.getItem('tacOwnedPfPs') || '["logo"]');
        return Array.isArray(parsed) && parsed.length ? parsed : ['logo'];
    } catch (e) {
        return ['logo'];
    }
}

function getEquippedPfpId() {
    return localStorage.getItem('tacEquippedPfp') || 'logo';
}

function getEquippedPfpObj() {
    const id = getEquippedPfpId();
    return PFP_ITEMS.find(p => p.id === id) || PFP_ITEMS[0];
}

function buyOrEquipPfp(id) {
    const item = PFP_ITEMS.find(p => p.id === id);
    if (!item) return;

    const msgEl = document.getElementById('shopMessage');
    const owned = getOwnedPfPs();

    if (owned.includes(id)) {
        localStorage.setItem('tacEquippedPfp', id);
        updateProfileVisuals();
        renderPfpShop();
        if (msgEl) msgEl.textContent = `Equipped PFP: ${item.name}!`;
        return;
    }

    const coins = getPyCoin();
    if (coins < item.cost) {
        if (msgEl) msgEl.textContent = `Need ${item.cost} 🪙 for ${item.name} (you have ${coins} 🪙).`;
        return;
    }

    setPyCoin(coins - item.cost);
    owned.push(id);
    localStorage.setItem('tacOwnedPfPs', JSON.stringify(owned));
    localStorage.setItem('tacEquippedPfp', id);
    refreshAllUI();

    if (msgEl) msgEl.textContent = `Bought & equipped ${item.name}!`;
}

function renderPfpShop() {
    const container = document.getElementById('pfpItemsList');
    if (!container) return;

    const owned = getOwnedPfPs();
    const equipped = getEquippedPfpId();
    const coins = getPyCoin();
    container.innerHTML = '';

    PFP_ITEMS.forEach(item => {
        const isOwned = owned.includes(item.id);
        const isEquipped = equipped === item.id;

        const card = document.createElement('div');
        card.className = 'shop-card' + (isOwned ? ' flex-owned' : '');

        const info = document.createElement('div');
        info.className = 'shop-card-info';

        const h3 = document.createElement('h3');
        h3.textContent = `🖼️ ${item.name}`;

        const p = document.createElement('p');
        p.textContent = item.desc;

        info.appendChild(h3);
        info.appendChild(p);
        card.appendChild(info);

        if (isEquipped) {
            const badge = document.createElement('span');
            badge.className = 'flex-owned-badge';
            badge.textContent = '✓ EQUIPPED';
            card.appendChild(badge);
        } else if (isOwned) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'equip-btn';
            btn.textContent = 'EQUIP PFP';
            btn.onclick = () => buyOrEquipPfp(item.id);
            card.appendChild(btn);
        } else {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'shop-buy-btn';
            btn.disabled = coins < item.cost;
            btn.textContent = `BUY • ${item.cost} 🪙`;
            btn.onclick = () => buyOrEquipPfp(item.id);
            card.appendChild(btn);
        }

        container.appendChild(card);
    });
}

function hasGoldNameUnlocked() {
    return localStorage.getItem('tacGoldNameUnlocked') === 'true';
}

function isGoldNameActive() {
    return hasGoldNameUnlocked() && localStorage.getItem('tacGoldNameEnabled') !== 'false';
}

function buyOrToggleGoldName() {
    const msgEl = document.getElementById('shopMessage');
    if (!hasGoldNameUnlocked()) {
        const coins = getPyCoin();
        if (coins < GOLD_NAME_COST) {
            if (msgEl) msgEl.textContent = `Need ${GOLD_NAME_COST} 🪙 to unlock Gold Name!`;
            return;
        }
        setPyCoin(coins - GOLD_NAME_COST);
        localStorage.setItem('tacGoldNameUnlocked', 'true');
        localStorage.setItem('tacGoldNameEnabled', 'true');
        refreshAllUI();
        if (msgEl) msgEl.textContent = '✨ Gold Name unlocked & turned ON!';
        return;
    }

    const nextState = !isGoldNameActive();
    localStorage.setItem('tacGoldNameEnabled', nextState ? 'true' : 'false');
    updateProfileVisuals();
    renderGoldNameShop();
    if (msgEl) {
        msgEl.textContent = nextState ? '✨ Gold Name turned ON!' : 'Gold Name turned OFF.';
    }
}

function renderGoldNameShop() {
    const container = document.getElementById('goldNameShopCard');
    if (!container) return;

    const unlocked = hasGoldNameUnlocked();
    const active = isGoldNameActive();
    const coins = getPyCoin();
    container.innerHTML = '';

    const card = document.createElement('div');
    card.className = 'shop-card' + (unlocked ? ' flex-owned' : '');

    const info = document.createElement('div');
    info.className = 'shop-card-info';

    const h3 = document.createElement('h3');
    h3.textContent = '✨ Gold Name Glow';

    const p = document.createElement('p');
    p.textContent = 'Makes your player name shine in glowing gold across menus & rank.';

    info.appendChild(h3);
    info.appendChild(p);
    card.appendChild(info);

    if (!unlocked) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'shop-buy-btn';
        btn.disabled = coins < GOLD_NAME_COST;
        btn.textContent = `BUY • ${GOLD_NAME_COST} 🪙`;
        btn.onclick = () => buyOrToggleGoldName();
        card.appendChild(btn);
    } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'equip-btn';
        btn.textContent = active ? '✨ GOLD: ON' : 'GOLD: OFF';
        btn.onclick = () => buyOrToggleGoldName();
        card.appendChild(btn);
    }

    container.appendChild(card);
}

function getOwnedBorders() {
    try {
        const parsed = JSON.parse(localStorage.getItem('tacOwnedBorders') || '["border-none"]');
        return Array.isArray(parsed) && parsed.length ? parsed : ['border-none'];
    } catch (e) {
        return ['border-none'];
    }
}

function getEquippedBorderId() {
    return localStorage.getItem('tacEquippedBorder') || 'border-none';
}

function getEquippedBorderObj() {
    const id = getEquippedBorderId();
    return BORDER_ITEMS.find(b => b.id === id) || BORDER_ITEMS[0];
}

function buyOrEquipBorder(id) {
    const item = BORDER_ITEMS.find(b => b.id === id);
    if (!item) return;

    const msgEl = document.getElementById('shopMessage');
    const owned = getOwnedBorders();

    if (owned.includes(id)) {
        localStorage.setItem('tacEquippedBorder', id);
        updateProfileVisuals();
        renderBorderShop();
        if (msgEl) msgEl.textContent = `Equipped flex border: ${item.name}!`;
        return;
    }

    const coins = getPyCoin();
    if (coins < item.cost) {
        if (msgEl) msgEl.textContent = `Need ${item.cost} 🪙 for ${item.name}!`;
        return;
    }

    setPyCoin(coins - item.cost);
    owned.push(id);
    localStorage.setItem('tacOwnedBorders', JSON.stringify(owned));
    localStorage.setItem('tacEquippedBorder', id);
    refreshAllUI();

    if (msgEl) msgEl.textContent = `Bought & equipped ${item.name}!`;
}

function renderBorderShop() {
    const container = document.getElementById('borderItemsList');
    if (!container) return;

    const owned = getOwnedBorders();
    const equipped = getEquippedBorderId();
    const coins = getPyCoin();
    container.innerHTML = '';

    BORDER_ITEMS.forEach(item => {
        const isOwned = owned.includes(item.id);
        const isEquipped = equipped === item.id;

        const card = document.createElement('div');
        card.className = 'shop-card' + (isOwned ? ' flex-owned' : '');

        const info = document.createElement('div');
        info.className = 'shop-card-info';

        const h3 = document.createElement('h3');
        h3.textContent = `🖼️ ${item.name}`;

        const p = document.createElement('p');
        p.textContent = item.desc;

        info.appendChild(h3);
        info.appendChild(p);
        card.appendChild(info);

        if (isEquipped) {
            const badge = document.createElement('span');
            badge.className = 'flex-owned-badge';
            badge.textContent = '👑 FLEXING';
            card.appendChild(badge);
        } else if (isOwned) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'equip-btn';
            btn.textContent = 'EQUIP BORDER';
            btn.onclick = () => buyOrEquipBorder(item.id);
            card.appendChild(btn);
        } else {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'shop-buy-btn';
            btn.disabled = coins < item.cost;
            btn.textContent = `BUY • ${item.cost} 🪙`;
            btn.onclick = () => buyOrEquipBorder(item.id);
            card.appendChild(btn);
        }

        container.appendChild(card);
    });
}

function getDisplayPlayerName() {
    if (currentPlayer && currentPlayer.trim()) return currentPlayer.trim();
    const scores = getScores();
    if (scores.length && scores[0].name) return scores[0].name;
    return 'PLAYER';
}

function updateProfileVisuals() {
    const profilePfp = document.getElementById('menuPfpImg');
    const rankPfp = document.getElementById('rankScreenPfp');

    const playerName = localStorage.getItem('playerName') || 'PLAYER';
    const selectedPfp = localStorage.getItem('selectedPfp') || 'tac_logo.png';

    if (profilePfp) {
        profilePfp.src = selectedPfp;
        profilePfp.alt = playerName + "'s Profile Picture";
    }

    if (rankPfp) {
        rankPfp.src = selectedPfp;
        rankPfp.alt = playerName + "'s Profile Picture";
    }

    const menuName = document.getElementById('menuPlayerName');
    const rankName = document.getElementById('rankPlayerName');

    if (menuName) {
        menuName.textContent = playerName;
    }

    if (rankName) {
        rankName.textContent = playerName;
    }
}

function getPowerUpInventory() {
    try {
        const parsed = JSON.parse(localStorage.getItem('tacPowerUps') || '{}');
        return {
            freeze: Math.max(0, Number(parsed.freeze) || 0),
            heart: Math.max(0, Number(parsed.heart) || 0),
            surge: Math.max(0, Number(parsed.surge) || 0),
            slow: Math.max(0, Number(parsed.slow) || 0),
            skip: Math.max(0, Number(parsed.skip) || 0)
        };
    } catch (e) {
        return { freeze: 0, heart: 0, surge: 0, slow: 0, skip: 0 };
    }
}

function savePowerUpInventory(inv) {
    localStorage.setItem('tacPowerUps', JSON.stringify({
        freeze: Math.max(0, Math.floor(Number(inv.freeze) || 0)),
        heart: Math.max(0, Math.floor(Number(inv.heart) || 0)),
        surge: Math.max(0, Math.floor(Number(inv.surge) || 0)),
        slow: Math.max(0, Math.floor(Number(inv.slow) || 0)),
        skip: Math.max(0, Math.floor(Number(inv.skip) || 0))
    }));
    updatePowerUpsUI();
    updateShopUI();
}

function getOwnedFlexItems() {
    try {
        const parsed = JSON.parse(localStorage.getItem('tacFlexOwned') || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function buyFlexItem(id, cost) {
    const msgEl = document.getElementById('shopMessage');
    const owned = getOwnedFlexItems();
    if (owned.includes(id)) return;

    const coins = getPyCoin();
    if (coins < cost) {
        if (msgEl) {
            msgEl.textContent = `Not enough PY COIN to flex! Need ${cost} 🪙 (you have ${coins} 🪙).`;
        }
        return;
    }

    const item = FLEX_ITEMS.find(f => f.id === id);
    if (!item) return;

    setPyCoin(coins - cost);
    owned.push(id);
    localStorage.setItem('tacFlexOwned', JSON.stringify(owned));
    unlockAchievement('rich_flexer');
    renderFlexVault();
    updateShopUI();

    if (msgEl) {
        msgEl.textContent = `Flex unlocked: ${item.name}!`;
    }
}

function renderFlexVault() {
    const container = document.getElementById('flexItemsList');
    if (!container) return;

    const owned = getOwnedFlexItems();
    const coins = getPyCoin();
    container.innerHTML = '';

    FLEX_ITEMS.forEach(item => {
        const isOwned = owned.includes(item.id);
        const card = document.createElement('div');
        card.className = 'shop-card flex-card' + (isOwned ? ' flex-owned' : '');

        const info = document.createElement('div');
        info.className = 'shop-card-info';

        const h3 = document.createElement('h3');
        h3.textContent = item.name;

        const p = document.createElement('p');
        p.textContent = item.desc;

        info.appendChild(h3);
        info.appendChild(p);
        card.appendChild(info);

        if (isOwned) {
            const badge = document.createElement('span');
            badge.className = 'flex-owned-badge';
            badge.textContent = '👑 FLEXING';
            card.appendChild(badge);
        } else {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'shop-buy-btn';
            btn.disabled = coins < item.cost;
            btn.textContent = `FLEX • ${item.cost} 🪙`;
            btn.onclick = () => buyFlexItem(item.id, item.cost);
            card.appendChild(btn);
        }

        container.appendChild(card);
    });
}

function updateCoinDisplays() {
    const coins = getPyCoin();
    const nameBoxEl = document.getElementById('nameBoxPyCoin');
    const gameEl = document.getElementById('gamePyCoin');
    const shopEl = document.getElementById('shopPyCoin');

    if (nameBoxEl) nameBoxEl.textContent = coins;
    if (gameEl) gameEl.textContent = coins;
    if (shopEl) shopEl.textContent = coins;
}

function calculateCoinsEarned(wpm, accuracy) {
    const base = isRankMode ? 25 : (isQuizMode ? 18 : (isEndlessMode ? 15 : 20));
    const roundBonus = Math.max(0, (round - 1) * 5);
    const pointsBonus = Math.floor(points / 100) * 5;
    const accBonus = accuracy >= 95 ? 10 : 0;
    const wpmBonus = wpm >= 40 ? 10 : 0;
    return base + roundBonus + pointsBonus + accBonus + wpmBonus;
}


// ==========================================
// ACHIEVEMENTS (30 BADGES - NO PEEK SYSTEM)
// ==========================================

const ACHIEVEMENTS_CATALOG = [
    // ===== STARTER ACHIEVEMENTS =====
    { id: 'first_char', title: 'First Keystroke', desc: 'Type your first character or answer in any mode.' },
    { id: 'first_game', title: 'Getting Started', desc: 'Complete your first game.' },
    { id: 'round_5', title: 'Round 5 Runner', desc: 'Reach Round 5 in a single run.' },
    { id: 'round_10', title: 'Round 10 Legend', desc: 'Reach Round 10 in a single run.' },
    { id: 'round_15', title: 'Round 15 Survivor', desc: 'Reach Round 15 in a single run.' },
    { id: 'round_20', title: 'Round 20 Champion', desc: 'Reach Round 20 in a single run.' },

    // ===== COMBO ACHIEVEMENTS =====
    { id: 'combo_x3', title: 'Combo Streak', desc: 'Reach a x3 combo multiplier.' },
    { id: 'combo_x5', title: 'Combo Master', desc: 'Reach a x5 combo multiplier.' },
    { id: 'combo_x10', title: 'Unstoppable Typist', desc: 'Reach a x10 combo multiplier.' },
    { id: 'perfect_streak', title: 'Perfect Rhythm', desc: 'Complete 10 correct answers in a row.' },

    // ===== ACCURACY ACHIEVEMENTS =====
    { id: 'sharp_95', title: 'Sharp Shooter', desc: 'Finish Play Game with 95%+ accuracy.' },
    { id: 'accuracy_98', title: 'Precision Expert', desc: 'Finish a run with 98%+ accuracy.' },
    { id: 'accuracy_100', title: 'Flawless Typist', desc: 'Finish a run with 100% accuracy.' },
    { id: 'flawless_hard', title: 'Hardcore Perfectionist', desc: 'Finish a Hard+ run with 99%+ accuracy and 250+ points.' },

    // ===== SPEED ACHIEVEMENTS =====
    { id: 'speed_30', title: 'Quick Fingers', desc: 'Reach 30+ WPM in a game.' },
    { id: 'speed_50', title: 'Speed Demon', desc: 'Reach 50+ WPM in a game.' },
    { id: 'speed_75', title: 'Lightning Typist', desc: 'Reach 75+ WPM in a game.' },
    { id: 'speed_100', title: 'Keyboard Legend', desc: 'Reach 100+ WPM in a game.' },

    // ===== QUIZ ACHIEVEMENTS =====
    { id: 'quiz_whiz', title: 'Quiz Whiz', desc: 'Solve 3+ blanks in Quiz Mode.' },
    { id: 'quiz_10', title: 'Quiz Specialist', desc: 'Solve 10 blanks in one Quiz Mode run.' },
    { id: 'quiz_perfect', title: 'Quiz Perfectionist', desc: 'Complete a Quiz Mode run with all correct answers.' },

    // ===== POWER-UP ACHIEVEMENTS =====
    { id: 'power_user', title: 'Power User', desc: 'Activate a power-up from your inventory.' },
    { id: 'power_collector', title: 'Power Collector', desc: 'Collect 5 different power-ups.' },
    { id: 'power_master', title: 'Power Master', desc: 'Activate 25 power-ups in total.' },

    // ===== SHOP ACHIEVEMENTS =====
    { id: 'big_spender', title: 'Big Spender', desc: 'Buy any power-up from the PY COIN Shop.' },
    { id: 'rich_flexer', title: 'Rich Flexer', desc: 'Buy a Rich Flex Vault item in the Shop.' },
    { id: 'rich_vault_500', title: 'Rich Vault Tycoon', desc: 'Reach 500+ PY COIN in your wallet.' },
    { id: 'coin_1000', title: 'PY COIN Millionaire', desc: 'Reach 1,000+ PY COIN in your wallet.' },

    // ===== RANK ACHIEVEMENTS =====
    { id: 'star_climber', title: 'Star Climber', desc: 'Earn at least 15 ⭐ in Rank Mode.' },
    { id: 'star_30', title: 'Star Collector', desc: 'Earn at least 30 ⭐ in Rank Mode.' },
    { id: 'pytho_master', title: 'Pytho Master Legend', desc: 'Reach 50 ⭐ to achieve Pytho Master rank.' }
];

// ==========================================
// LOAD UNLOCKED ACHIEVEMENTS
// ==========================================

function getUnlockedAchievements() {
    try {
        const parsed = JSON.parse(localStorage.getItem('tacAchievements') || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

// ==========================================
// UNLOCK ACHIEVEMENT
// ==========================================

function unlockAchievement(id) {
    const unlocked = getUnlockedAchievements();

    if (unlocked.includes(id)) return;

    const meta = ACHIEVEMENTS_CATALOG.find(a => a.id === id);
    if (!meta) return;

    unlocked.push(id);

    localStorage.setItem('tacAchievements', JSON.stringify(unlocked));

    renderAchievementsScreen();

    const msgEl = document.getElementById('gameMessage');

    if (msgEl) {
        msgEl.textContent = `🏅 Achievement Unlocked: ${meta.title}!`;
    }
}

// ==========================================
// RENDER ACHIEVEMENTS
// ==========================================


function renderAchievementsScreen() {
    const unlocked = getUnlockedAchievements();

    const menuCountEl = document.getElementById('menuAchCount');

    if (menuCountEl) {
        menuCountEl.textContent =
            `${unlocked.length}/${ACHIEVEMENTS_CATALOG.length}`;
    }

    const listEl = document.getElementById('achievementsScreenList');

    if (!listEl) return;

    listEl.innerHTML = '';

    ACHIEVEMENTS_CATALOG.forEach(ach => {

        const isUnlocked = unlocked.includes(ach.id);

        const card = document.createElement('div');
        card.className = 'ach-card ' +
            (isUnlocked ? 'unlocked' : 'locked');

        const left = document.createElement('div');
        left.className = 'ach-card-text';

        const title = document.createElement('h3');
        title.textContent = (isUnlocked ? '🏆 ' : '🔒 ') + ach.title;

        const desc = document.createElement('p');
        desc.textContent = ach.desc;

        left.appendChild(title);
        left.appendChild(desc);

        card.appendChild(left);

        const badge = document.createElement('span');

        badge.className = isUnlocked
            ? 'ach-status-unlocked'
            : 'ach-status-locked';

        badge.textContent = isUnlocked
            ? '✓ UNLOCKED'
            : '🔒 LOCKED';

        card.appendChild(badge);

        listEl.appendChild(card);
    });
}


// ==========================================
// SHOW ACHIEVEMENTS SCREEN
// ==========================================

function showAchievements() {
    renderAchievementsScreen();
    showScreen('achievementsScreen');
}



// ==========================================
// SHOP & POWER-UPS
// ==========================================

let freezeSecondsLeft = 0;
let surgeSecondsLeft = 0;
let slowSecondsLeft = 0;
let tickAccumulator = 0;

function updateShopUI() {
    const inv = getPowerUpInventory();
    const coins = getPyCoin();

    const shopCoinEl = document.getElementById('shopPyCoin');
    if (shopCoinEl) shopCoinEl.textContent = coins;

    const ownedFreeze = document.getElementById('shopOwnedFreeze');
    const ownedHeart = document.getElementById('shopOwnedHeart');
    const ownedSurge = document.getElementById('shopOwnedSurge');
    const ownedSlow = document.getElementById('shopOwnedSlow');
    const ownedSkip = document.getElementById('shopOwnedSkip');

    if (ownedFreeze) ownedFreeze.textContent = inv.freeze;
    if (ownedHeart) ownedHeart.textContent = inv.heart;
    if (ownedSurge) ownedSurge.textContent = inv.surge;
    if (ownedSlow) ownedSlow.textContent = inv.slow;
    if (ownedSkip) ownedSkip.textContent = inv.skip;

    renderPfpShop();
    renderGoldNameShop();
    renderBorderShop();
    renderFlexVault();
}

function buyPowerUp(type, cost) {
    const msgEl = document.getElementById('shopMessage');
    const coins = getPyCoin();

    if (coins < cost) {
        if (msgEl) {
            msgEl.textContent = `Not enough PY COIN! Need ${cost} 🪙 (you have ${coins} 🪙).`;
        }
        return;
    }

    const inv = getPowerUpInventory();
    if (!['freeze', 'heart', 'surge', 'slow', 'skip'].includes(type)) return;

    setPyCoin(coins - cost);
    inv[type] = (inv[type] || 0) + 1;
    savePowerUpInventory(inv);
    unlockAchievement('big_spender');

    const labels = {
        freeze: '❄️ Freeze Time',
        heart: '❤️ +1 Heart',
        surge: '⚡ 2x Surge',
        slow: '🐢 Slow Mo',
        skip: '⏭️ Skip Round'
    };

    if (msgEl) {
        msgEl.textContent = `Purchased ${labels[type]}! Added to your power-up inventory.`;
    }
}

function showShop() {
    const msgEl = document.getElementById('shopMessage');
    if (msgEl) msgEl.textContent = '';
    refreshAllUI();
    showScreen('shopScreen');
}

function updatePowerUpsUI() {
    const bar = document.getElementById('powerupsBar');
    if (bar) {
        bar.classList.toggle('powerups-disabled', isRankMode);
    }

    const inv = getPowerUpInventory();
    const powerUpsAllowed = gameStarted && !isRankMode;

    const btnFreeze = document.getElementById('btnFreeze');
    const btnHeart = document.getElementById('btnHeart');
    const btnSurge = document.getElementById('btnSurge');
    const btnSlow = document.getElementById('btnSlow');
    const btnSkip = document.getElementById('btnSkip');

    if (btnFreeze) {
        btnFreeze.disabled = !powerUpsAllowed || inv.freeze <= 0 || freezeSecondsLeft > 0;
        btnFreeze.classList.toggle('active-powerup', freezeSecondsLeft > 0);
        btnFreeze.innerHTML = freezeSecondsLeft > 0
            ? `❄️ Frozen (${freezeSecondsLeft}s)`
            : `❄️ Freeze (<span id="invFreeze">${inv.freeze}</span>)`;
    }

    if (btnHeart) {
        const canUseHeart = powerUpsAllowed && inv.heart > 0 && (
            (isEndlessMode && hearts < maxHearts) || (!isEndlessMode && totalErrors > 0)
        );
        btnHeart.disabled = !canUseHeart;
        btnHeart.innerHTML = isEndlessMode
            ? `❤️ +1 Heart (<span id="invHeart">${inv.heart}</span>)`
            : `🩺 Fix 2 Err (<span id="invHeart">${inv.heart}</span>)`;
    }

    if (btnSurge) {
        btnSurge.disabled = !powerUpsAllowed || inv.surge <= 0 || surgeSecondsLeft > 0;
        btnSurge.classList.toggle('active-powerup', surgeSecondsLeft > 0);
        btnSurge.innerHTML = surgeSecondsLeft > 0
            ? `⚡ 2x Surge (${surgeSecondsLeft}s)`
            : `⚡ 2x Surge (<span id="invSurge">${inv.surge}</span>)`;
    }

    if (btnSlow) {
        btnSlow.disabled = !powerUpsAllowed || inv.slow <= 0 || slowSecondsLeft > 0;
        btnSlow.classList.toggle('active-powerup', slowSecondsLeft > 0);
        btnSlow.innerHTML = slowSecondsLeft > 0
            ? `🐢 Slow (${slowSecondsLeft}s)`
            : `🐢 Slow Mo (<span id="invSlow">${inv.slow}</span>)`;
    }

    if (btnSkip) {
        btnSkip.disabled = !powerUpsAllowed || inv.skip <= 0;
        btnSkip.innerHTML = `⏭️ Skip (<span id="invSkip">${inv.skip}</span>)`;
    }
}

function usePowerUp(type) {
    if (!gameStarted || isRankMode) return;

    const inv = getPowerUpInventory();
    const msgEl = document.getElementById('gameMessage');

    if (type === 'freeze' && inv.freeze > 0 && freezeSecondsLeft <= 0) {
        inv.freeze--;
        freezeSecondsLeft = 10;
        savePowerUpInventory(inv);
        unlockAchievement('power_user');
        if (msgEl) msgEl.textContent = '❄️ Timer & combo decay frozen for 10 seconds!';
    } else if (type === 'heart' && inv.heart > 0) {
        if (isEndlessMode && hearts < maxHearts) {
            inv.heart--;
            hearts = Math.min(maxHearts, hearts + 1);
            updateHeartsDisplay();
            savePowerUpInventory(inv);
            unlockAchievement('power_user');
            if (msgEl) msgEl.textContent = '❤️ Restored +1 heart!';
        } else if (!isEndlessMode && totalErrors > 0) {
            inv.heart--;
            const cleared = Math.min(2, totalErrors);
            totalErrors = Math.max(0, totalErrors - cleared);
            completedErrors = Math.max(0, completedErrors - cleared);
            updateStats();
            savePowerUpInventory(inv);
            unlockAchievement('power_user');
            if (msgEl) msgEl.textContent = `🩺 Cleared ${cleared} error(s)!`;
        }
    } else if (type === 'surge' && inv.surge > 0 && surgeSecondsLeft <= 0) {
        inv.surge--;
        surgeSecondsLeft = 12;
        savePowerUpInventory(inv);
        unlockAchievement('power_user');
        if (msgEl) msgEl.textContent = '⚡ 2x Score Surge active for 12 seconds!';
    } else if (type === 'slow' && inv.slow > 0 && slowSecondsLeft <= 0) {
        inv.slow--;
        slowSecondsLeft = 10;
        savePowerUpInventory(inv);
        unlockAchievement('power_user');
        if (msgEl) msgEl.textContent = '🐢 Slow Mo active for 10 seconds!';
    } else if (type === 'skip' && inv.skip > 0) {
        inv.skip--;
        savePowerUpInventory(inv);
        unlockAchievement('power_user');
        completeCurrentRound(true);
    }
}


// ==========================================
// GAME STATE, RANK MODE & QUIZ MODE
// ==========================================

let currentCode = '';
let timer = null;

let timeElapsed = 0;
let timeLimit = 60;
let rankSnippetTimeLeft = 0;

let preferredGameStyle = 'normal'; // 'normal' | 'quiz'
let isEndlessMode = false;
let isQuizMode = false;
let isRankMode = false;
const RANK_TARGET_ROUNDS = 3;
let rankMatchLives = 3;

let quizSolvedCount = 0;
let quizBlankStart = 0;
let quizBlankLength = 1;
let quizAnswer = '';
let quizRevealed = false;

let maxHearts = 9;
let hearts = maxHearts;
let previousSnippetErrors = 0;

let gameStarted = false;

let totalErrors = 0;
let totalTyped = 0;
let totalCorrect = 0;

let round = 1;
let currentDifficulty = 'easy';

let completedCharacters = 0;
let completedErrors = 0;

let currentPlayer = '';

let points = 0;
let combo = 0;
let lastCorrectTime = 0;
let comboMultiplier = 1;

let previousTyped = '';
let scoredPositions = new Set();

const typingInput = document.getElementById('typingInput');
const quizBlankInput = document.getElementById('quizBlankInput');


// ==========================================
// SETTINGS SAVE, LOAD & HIGH SCORE RESET
// ==========================================

function formatDifficultyLabel(diff) {
    return String(diff || 'easy').replace(/_/g, ' ').toUpperCase();
}

function parseDurationSelection(rawVal) {
    if (String(rawVal).toUpperCase() === 'ENDLESS') {
        return { duration: 'ENDLESS', seconds: 60, endless: true };
    }
    const num = Number(rawVal);
    const validSecs = [30, 60, 90, 120].includes(num) ? num : 60;
    return { duration: validSecs, seconds: validSecs, endless: false };
}

function getSelectedDifficulty() {
    const diffSelect = document.getElementById('difficultySelect');
    const val = diffSelect ? diffSelect.value : 'easy';
    return VALID_DIFFICULTIES.includes(val) ? val : 'easy';
}

function getSelectedGameStyle() {
    const styleSelect = document.getElementById('quizModeSettingSelect');
    const val = styleSelect ? styleSelect.value : 'normal';
    return val === 'quiz' ? 'quiz' : 'normal';
}

function loadSettings() {
    let savedSettings = {};
    try {
        savedSettings = JSON.parse(
            localStorage.getItem('typingSettings') || '{}'
        );
    } catch (e) {
        savedSettings = {};
    }

    const diff = VALID_DIFFICULTIES.includes(savedSettings.difficulty)
        ? savedSettings.difficulty
        : 'easy';
    const durInfo = parseDurationSelection(savedSettings.duration);
    const style = savedSettings.gameStyle === 'quiz' ? 'quiz' : 'normal';

    preferredGameStyle = style;
    timeLimit = durInfo.seconds;

    const diffSelect = document.getElementById('difficultySelect');
    const nameDurSelect = document.getElementById('nameDurationSelect');
    const styleSelect = document.getElementById('quizModeSettingSelect');
    const goldSelect = document.getElementById('goldNameToggleSelect');

    if (diffSelect) diffSelect.value = diff;
    if (nameDurSelect) {
        const hasEndlessOption = Array.from(nameDurSelect.options || []).some(
            opt => String(opt.value).toUpperCase() === 'ENDLESS'
        );
        if (!hasEndlessOption) {
            const opt = document.createElement('option');
            opt.value = 'ENDLESS';
            opt.textContent = 'Endless (∞)';
            nameDurSelect.appendChild(opt);
        }
        nameDurSelect.value = durInfo.endless ? 'ENDLESS' : String(durInfo.seconds);
    }
    if (styleSelect) styleSelect.value = style;
    if (goldSelect) {
        goldSelect.value = isGoldNameActive() ? 'on' : 'off';
        goldSelect.disabled = !hasGoldNameUnlocked();
    }
}

function saveSettings() {
    const difficulty = getSelectedDifficulty();
    preferredGameStyle = getSelectedGameStyle();

    const nameDurSelect = document.getElementById('nameDurationSelect');
    const durInfo = parseDurationSelection(nameDurSelect ? nameDurSelect.value : timeLimit);
    timeLimit = durInfo.seconds;

    const goldSelect = document.getElementById('goldNameToggleSelect');
    if (goldSelect && hasGoldNameUnlocked()) {
        localStorage.setItem('tacGoldNameEnabled', goldSelect.value === 'on' ? 'true' : 'false');
    }

    localStorage.setItem('typingSettings', JSON.stringify({
        difficulty: difficulty,
        duration: durInfo.endless ? 'ENDLESS' : durInfo.seconds,
        gameStyle: preferredGameStyle
    }));

    updateProfileVisuals();
    alert('Settings saved successfully!');
    backToMenu();
}

function resetHighScoresFromSettings() {
    if (confirm('Reset all High Scores? This cannot be undone.')) {
        localStorage.removeItem('typingScores');
        updateMenuBestScore();
        alert('High scores have been reset.');
    }
}


// ==========================================
// SAVED SCORES (PLAY GAME, ENDLESS, RANK & QUIZ)
// ==========================================

function getScores() {
    try {
        const parsed = JSON.parse(
            localStorage.getItem('typingScores') || '[]'
        );
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function getTimedScores() {
    return getScores().filter(s => s && s.mode !== 'endless' && s.mode !== 'quiz' && s.mode !== 'rank');
}

function getEndlessScores() {
    return getScores().filter(s => s && (s.mode === 'endless' || s.duration === 'ENDLESS'));
}

function getBestScore() {
    const timed = getTimedScores();
    return timed.length
        ? Math.max(...timed.map(s => Number(s.wpm) || 0))
        : 0;
}

function getTopTimedEntry() {
    const timed = getTimedScores();
    if (!timed.length) return null;

    return timed.reduce((best, curr) => {
        const bestPts = Number(best.points) || 0;
        const currPts = Number(curr.points) || 0;
        return currPts > bestPts ? curr : best;
    }, timed[0]);
}

function getTopEndlessEntry() {
    const endlessList = getEndlessScores();
    if (!endlessList.length) return null;

    return endlessList.reduce((best, curr) => {
        const bestPts = Number(best.points) || 0;
        const currPts = Number(curr.points) || 0;
        return currPts > bestPts ? curr : best;
    }, endlessList[0]);
}

function updateMenuBestScore() {
    const bestEl = document.getElementById('menuBestScore');
    const detailEl = document.getElementById('menuTopScoreDetail');
    const endlessDetailEl = document.getElementById('menuEndlessScoreDetail');
    const boardEl = document.getElementById('menuScoreBoard');

    const scores = getScores();
    const topTimed = getTopTimedEntry();
    const topEndless = getTopEndlessEntry();
    const bestWpm = getBestScore();

    if (bestEl) {
        bestEl.textContent = bestWpm + ' WPM';
    }

    if (detailEl) {
        detailEl.textContent = topTimed
            ? `Play Game: ${topTimed.name || 'Player'} • ${Number(topTimed.points) || 0} PTS`
            : 'No play game score yet';
    }

    if (endlessDetailEl) {
        endlessDetailEl.textContent = topEndless
            ? `♾ Endless Best: ${Number(topEndless.points) || 0} PTS • ${Number(topEndless.wpm) || 0} WPM`
            : '♾ Endless Best: 0 PTS • 0 WPM';
    }

    if (!boardEl) return;
    boardEl.innerHTML = '';

    if (!scores.length) {
        const empty = document.createElement('p');
        empty.className = 'menu-hs-empty';
        empty.textContent = 'No scores yet. Play a game to set a record!';
        boardEl.appendChild(empty);
        return;
    }

    const sortedScores = [...scores].sort((a, b) =>
        (Number(b.points) || 0) - (Number(a.points) || 0)
    );

    const medals = ['🥇', '🥈', '🥉'];
    sortedScores.slice(0, 3).forEach((entry, idx) => {
        const row = document.createElement('div');
        row.className = 'menu-hs-row';

        const rankSpan = document.createElement('span');
        rankSpan.className = 'menu-hs-rank';
        rankSpan.textContent = medals[idx] || `#${idx + 1}`;

        const nameSpan = document.createElement('span');
        nameSpan.className = 'menu-hs-name';
        const isEndlessEntry = entry.mode === 'endless' || entry.duration === 'ENDLESS';
        const modeTag = isEndlessEntry
            ? ' (ENDLESS)'
            : entry.mode === 'quiz'
                ? ' (QUIZ)'
                : entry.mode === 'rank'
                    ? ' (RANK)'
                    : '';
        nameSpan.textContent = (entry.name || 'Player') + modeTag;

        const statSpan = document.createElement('span');
        statSpan.className = 'menu-hs-stat';
        statSpan.textContent = `${Number(entry.points) || 0} PTS • ${Number(entry.wpm) || 0} WPM`;

        row.appendChild(rankSpan);
        row.appendChild(nameSpan);
        row.appendChild(statSpan);
        boardEl.appendChild(row);
    });
}

function updateGameBestScore() {
    const el = document.getElementById('gameBestScore');
    if (!el) return;

    if (isRankMode) {
        el.textContent = getRankStars() + ' ⭐';
    } else if (isEndlessMode) {
        const topEndless = getTopEndlessEntry();
        el.textContent = topEndless
            ? (Number(topEndless.points) || 0) + ' PTS'
            : '0 PTS';
    } else {
        el.textContent = getBestScore() + ' WPM';
    }
}


// ==========================================
// MODE SELECTION & PLAYER NAME
// ==========================================

function startRankMode() {
    clearInterval(timer);
    isRankMode = true;
    isEndlessMode = false;
    isQuizMode = false;
    gameStarted = false;
    currentPlayer = getDisplayPlayerName();

    prepareGame();
}

function startGame() {
    clearInterval(timer);
    isRankMode = false;
    isEndlessMode = false;
    isQuizMode = preferredGameStyle === 'quiz';
    gameStarted = false;

    const nameInput = document.getElementById('playerNameInput');
    const nameDurSelect = document.getElementById('nameDurationSelect');

    if (nameInput) nameInput.value = '';
    if (nameDurSelect) {
        const hasEndlessOption = Array.from(nameDurSelect.options || []).some(
            opt => String(opt.value).toUpperCase() === 'ENDLESS'
        );
        if (!hasEndlessOption) {
            const opt = document.createElement('option');
            opt.value = 'ENDLESS';
            opt.textContent = 'Endless (∞)';
            nameDurSelect.appendChild(opt);
        }
        nameDurSelect.value = String(timeLimit || 60);
    }

    showScreen('playerNameScreen');

    setTimeout(() => {
        if (nameInput) nameInput.focus();
    }, 100);
}

function playAgain() {
    if (isRankMode) {
        startRankMode();
    } else {
        startGame();
    }
}

function confirmPlayerName() {
    const input = document.getElementById("playerNameInput");
    const name = input ? input.value.trim() : "";

    if (!name) {
        alert("Please enter your player name first.");
        if (input) input.focus();
        return;
    }

    const nameDurSelect = document.getElementById("nameDurationSelect");
    const durInfo = parseDurationSelection(
        nameDurSelect ? nameDurSelect.value : timeLimit
    );

    // Get selected typing type
    const typingInput = document.getElementById("typingContentType");
    const selectedType = typingInput?.value === "sentence"
        ? "sentence"
        : "code";

    selectedTypingType = selectedType;

    window.TAC_STATE = window.TAC_STATE || {};
    window.TAC_STATE.typingType = selectedType;

    // Set game information
    isRankMode = false;
    isEndlessMode = durInfo.endless;
    timeLimit = durInfo.seconds;
    isQuizMode = false;
    currentPlayer = name.slice(0, 20);

    // Update interface
    updateProfileVisuals();

    if (typeof syncModeBadges === "function") {
        syncModeBadges();
    }

    // Start game
    prepareGame();
}

const playerNameInputEl = document.getElementById('playerNameInput');
if (playerNameInputEl) {
    playerNameInputEl.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            confirmPlayerName();
        }
    });
}


// ==========================================
// SYNTAX & KEYWORD BLANK GENERATOR (QUIZ MODE)
// ==========================================

const QUIZ_SYMBOLS = [
    '")"', '","', '"{"', '"["', '"("', '"}"', '"]"', '";"', '":"', '"="', '"<"', '">"',
    ')', ',', '{', '[', '(', '}', ']', ';', ':', '=', '<', '>'
];

const QUIZ_KEYWORDS = [
    'def', 'return', 'for', 'in', 'if', 'elif', 'else', 'while', 'class',
    'int', 'len', 'print', 'sum', 'set', 'sorted', 'abs', 'range',
    'let', 'const', 'function', 'async', 'await', 'True', 'False', 'None'
];

function isWordBoundaryChar(ch) {
    return !ch || !/[A-Za-z0-9_]/.test(ch);
}

function findCodeSyntaxCandidates(code) {
    const candidates = [];

    for (const kw of QUIZ_KEYWORDS) {
        let searchFrom = 0;
        while (searchFrom <= code.length - kw.length) {
            const idx = code.indexOf(kw, searchFrom);
            if (idx === -1) break;
            const before = idx > 0 ? code[idx - 1] : '';
            const after = idx + kw.length < code.length ? code[idx + kw.length] : '';
            if (isWordBoundaryChar(before) && isWordBoundaryChar(after)) {
                candidates.push({ start: idx, length: kw.length, value: kw });
            }
            searchFrom = idx + 1;
        }
    }

    for (const sym of QUIZ_SYMBOLS) {
        let searchFrom = 0;
        while (searchFrom <= code.length - sym.length) {
            const idx = code.indexOf(sym, searchFrom);
            if (idx === -1) break;
            candidates.push({ start: idx, length: sym.length, value: sym });
            searchFrom = idx + 1;
        }
    }

    return candidates;
}

function getRandomExercise() {
    // Rank Mode always uses code snippets.
    if (isRankMode) {
        const codePool = exercises[currentDifficulty] || exercises.easy;
        return codePool[Math.floor(Math.random() * codePool.length)];
    }

    // Normal Sentences mode.
    if (selectedTypingType === "sentence") {
        const sentencePool =
            normalSentences[currentDifficulty] || normalSentences.easy;

        return sentencePool[
            Math.floor(Math.random() * sentencePool.length)
        ];
    }

    // Code mode.
    const codePool = exercises[currentDifficulty] || exercises.easy;

    return codePool[Math.floor(Math.random() * codePool.length)];
}

function setupRandomQuizBlank(code) {
    let candidates = findCodeSyntaxCandidates(code);

    if (!candidates.length) {
        const pool = exercises[currentDifficulty] || exercises.easy;
        for (const fallbackCode of pool) {
            const found = findCodeSyntaxCandidates(fallbackCode);
            if (found.length) {
                currentCode = fallbackCode;
                code = fallbackCode;
                candidates = found;
                break;
            }
        }
    }

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    quizBlankStart = chosen.start;
    quizBlankLength = chosen.length;
    quizAnswer = chosen.value;
    quizRevealed = false;

    const lenEl = document.getElementById('quizBlankLength');
    if (lenEl) lenEl.textContent = String(quizBlankLength);

    const revealBox = document.getElementById('quizRevealBox');
    if (revealBox) {
        revealBox.style.display = 'none';
        revealBox.textContent = '';
    }

    if (quizBlankInput) {
        quizBlankInput.value = '';
        quizBlankInput.maxLength = Math.max(quizBlankLength + 2, 6);
    }
}

function revealQuizBlank() {
    if (!isQuizMode || !gameStarted) return;
    quizRevealed = true;
    const revealBox = document.getElementById('quizRevealBox');
    if (revealBox) {
        revealBox.textContent = `Revealed blank: ${quizAnswer}`;
        revealBox.style.display = 'block';
    }
}

function skipQuizQuestion() {
    if (!isQuizMode || !gameStarted) return;
    totalTyped += quizBlankLength;
    totalErrors++;
    combo = 0;
    comboMultiplier = 1;
    loadExercise(true);
    updateStats();
}


// ==========================================
// PREPARE A NEW GAME
// ==========================================

function updateHeartsDisplay() {
    const heartsEl = document.getElementById('heartsDisplay');
    if (!heartsEl) return;

    const active = Math.max(0, hearts);
    if (isRankMode) {
        heartsEl.textContent = active > 0
            ? `${active}/${maxHearts} ❤️ (🛡️ ${rankMatchLives})`
            : `0/${maxHearts} 💔 (🛡️ ${rankMatchLives} • 1 ERR = LOSE ROUND)`;
        return;
    }

    const lost = Math.max(0, maxHearts - active);
    heartsEl.textContent = '❤️'.repeat(active) + '🖤'.repeat(lost);
}

function loadExercise(keepEnabled = false) {
    currentCode = getRandomExercise();

    if (isRankMode) {
        rankSnippetTimeLeft = calculateRankSnippetCountdown(currentCode);
    }

    typingInput.value = '';
    typingInput.disabled = !keepEnabled;

    previousTyped = '';
    previousSnippetErrors = 0;
    scoredPositions = new Set();

    if (isQuizMode) {
        setupRandomQuizBlank(currentCode);
        if (quizBlankInput) {
            quizBlankInput.disabled = !keepEnabled;
            if (keepEnabled) quizBlankInput.focus();
        }
        const revBtn = document.getElementById('revealBlankBtn');
        const skipBtn = document.getElementById('skipQuizBtn');
        if (revBtn) revBtn.disabled = !keepEnabled;
        if (skipBtn) skipBtn.disabled = !keepEnabled;
    }

    const btn = document.getElementById('beginButton');
    if (!keepEnabled) {
        btn.disabled = false;
        btn.textContent = 'START GAME';
    }

    const { current } = getCurrentRankInfo();
    document.getElementById('gameMessage').textContent = isRankMode
        ? `${current.badge} (${formatDifficultyLabel(currentDifficulty)}) • ${maxHearts} ❤️ • ${rankSnippetTimeLeft}s timer • ${maxHearts === 0 ? '0 ❤️: any error loses the round!' : `Complete ${RANK_TARGET_ROUNDS} rounds for +3 ⭐`}`
        : isQuizMode
            ? `Quiz Mode • Fill the missing syntax/keyword (${formatDifficultyLabel(currentDifficulty)}) or use REVEAL / SKIP.`
            : isEndlessMode
                ? `Endless Mode • 6 hearts (full restore per code) • ${formatDifficultyLabel(currentDifficulty)}`
                : 'Press START GAME to begin typing.';

    updateCodeDisplay();
    updateProgress();
    updatePowerUpsUI();
    updateTimerDisplay();
}

function prepareGame() {
    currentDifficulty = isRankMode ? getRankDifficulty() : getSelectedDifficulty();

    clearInterval(timer);

    timeElapsed = 0;
    tickAccumulator = 0;
    rankSnippetTimeLeft = 0;
    quizSolvedCount = 0;
    rankMatchLives = 3;

    maxHearts = isRankMode ? getRankMaxHearts() : 6;
    hearts = maxHearts;
    previousSnippetErrors = 0;

    totalErrors = 0;
    totalTyped = 0;
    totalCorrect = 0;

    completedCharacters = 0;
    completedErrors = 0;

    points = 0;
    combo = 0;
    lastCorrectTime = 0;
    comboMultiplier = 1;

    freezeSecondsLeft = 0;
    surgeSecondsLeft = 0;
    slowSecondsLeft = 0;

    round = 1;
    gameStarted = false;

    const headingEl = document.getElementById('gameHeading');
    const subtitleEl = document.getElementById('gameSubtitle');
    const quizBox = document.getElementById('quizControls');
    const { current } = getCurrentRankInfo();

    if (headingEl) {
        headingEl.textContent = isRankMode
            ? `Ranked Match • ${current.badge}`
            : isQuizMode
                ? 'Code Syntax Quiz'
                : isEndlessMode
                    ? 'Endless Challenge'
                    : 'Typing Challenge';
    }
    if (subtitleEl) {
        subtitleEl.textContent = isRankMode
            ? `Level: ${formatDifficultyLabel(currentDifficulty)} • ${maxHearts} ❤️ • Beat each code's countdown for +3 ⭐!`
            : isQuizMode
                ? 'Type the missing syntax symbol or keyword!'
                : 'Type the code correctly!';
    }
    if (quizBox) {
        quizBox.style.display = isQuizMode ? 'block' : 'none';
    }
    typingInput.style.display = isQuizMode ? 'none' : 'block';

    const heartsBox = document.getElementById('heartsStatBox');
    const heartsLabel = document.getElementById('heartsLabel');
    const errorsBox = document.getElementById('errorsStatBox');
    const showHearts = isEndlessMode || isRankMode;

    if (heartsBox) {
        heartsBox.style.display = showHearts ? 'block' : 'none';
    }
    if (heartsLabel) {
        heartsLabel.textContent = isRankMode ? `❤️ Rank Hearts (${maxHearts})` : '❤️ Lives';
    }
    if (errorsBox) {
        errorsBox.style.display = showHearts ? 'none' : 'block';
    }
    updateHeartsDisplay();
    updateCoinDisplays();

    document.getElementById('currentDifficulty').textContent =
        formatDifficultyLabel(currentDifficulty);

    document.getElementById('roundNumber').textContent = round;

    document.getElementById('timeLimitDisplay').textContent = isRankMode
        ? 'PER-CODE COUNTDOWN'
        : (isEndlessMode || isQuizMode)
            ? 'NO LIMIT (∞)'
            : timeLimit + ' SECONDS';

    document.getElementById('activePlayerDisplay').textContent =
        'PLAYER: ' + currentPlayer;

    updateGameBestScore();
    updateStats();
    loadExercise(false);

    showScreen('gameScreen');
}


// ==========================================
// START TIMER
// ==========================================

function beginTyping() {
    if (gameStarted) return;

    gameStarted = true;

    const btn = document.getElementById('beginButton');
    btn.disabled = true;
    btn.textContent = 'GAME STARTED';

    updatePowerUpsUI();
    updateTimerDisplay();

    clearInterval(timer);
    tickAccumulator = 0;

    timer = setInterval(() => {
        if (freezeSecondsLeft > 0) {
            freezeSecondsLeft--;
        } else if (slowSecondsLeft > 0) {
            slowSecondsLeft--;
            tickAccumulator += 0.5;
            if (tickAccumulator >= 1) {
                timeElapsed += Math.floor(tickAccumulator);
                tickAccumulator -= Math.floor(tickAccumulator);
            }
        } else {
            timeElapsed++;
            if (isRankMode) {
                rankSnippetTimeLeft = Math.max(0, rankSnippetTimeLeft - 1);
            }
        }

        if (surgeSecondsLeft > 0) {
            surgeSecondsLeft--;
        }

        const decayWindow = slowSecondsLeft > 0 ? 3200 : 1800;
        if (combo > 0 && freezeSecondsLeft <= 0 && Date.now() - lastCorrectTime > decayWindow) {
            combo = 0;
            comboMultiplier = 1;
            updatePointsAndCombo();
        }

        updatePowerUpsUI();
        updateStats();

        if (isRankMode && rankSnippetTimeLeft <= 0) {
            rankMatchLives = Math.max(0, rankMatchLives - 1);
            updateHeartsDisplay();

            if (rankMatchLives <= 0) {
                finishGame(false);
                return;
            }

            combo = 0;
            comboMultiplier = 1;
            loadExercise(true);
            document.getElementById('gameMessage').textContent =
                `⏰ Time's up! Lost Round ${round} (${rankMatchLives} match life left). New code loaded!`;
            updateStats();
            return;
        }

        if (!isEndlessMode && !isQuizMode && !isRankMode && timeElapsed >= timeLimit) {
            finishGame();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const secs = isRankMode ? Math.max(0, rankSnippetTimeLeft) : timeElapsed;
    const m = Math.floor(secs / 60);
    const s = secs % 60;

    document.getElementById('timeDisplay').textContent =
        String(m).padStart(2, '0') + ':' +
        String(s).padStart(2, '0');
}


// ==========================================
// QUIZ BLANK SUBMISSION
// ==========================================

function handleQuizAttempt(isEnterSubmit = false) {
    if (!isQuizMode || !gameStarted || !quizBlankInput) return;

    const guess = quizBlankInput.value;
    if (!guess.length) return;

    unlockAchievement('first_char');

    if (guess === quizAnswer) {
        totalTyped += quizAnswer.length;
        totalCorrect += quizAnswer.length;
        quizSolvedCount++;

        if (quizSolvedCount >= 3) {
            unlockAchievement('quiz_whiz');
        }

        const now = Date.now();
        if (combo > 0 && freezeSecondsLeft <= 0 && now - lastCorrectTime > 2200) {
            combo = 0;
        }
        combo++;
        lastCorrectTime = now;
        comboMultiplier = Math.min(5, 1 + Math.floor((combo - 1) / 5));
        if (comboMultiplier >= 3) {
            unlockAchievement('combo_x3');
        }

        const surgeMult = (!isRankMode && surgeSecondsLeft > 0) ? 2 : 1;
        points += (quizRevealed ? 15 : 35) * comboMultiplier * surgeMult;
        round++;
        if (round >= 5) {
            unlockAchievement('round_5');
        }
        if (round >= 10) {
            unlockAchievement('round_10');
        }

        document.getElementById('roundNumber').textContent = round;
        document.getElementById('gameMessage').textContent = quizRevealed
            ? 'Blank solved after reveal! +15 pts. Next code!'
            : 'Spot on! Blank solved! Next code!';

        loadExercise(true);
        updateStats();
    } else if (isEnterSubmit) {
        totalTyped += guess.length;
        totalErrors++;
        combo = 0;
        comboMultiplier = 1;
        quizBlankInput.value = '';
        document.getElementById('gameMessage').textContent = 'Not quite! Try again, REVEAL, or SKIP.';
        updateStats();
    }
}

if (quizBlankInput) {
    quizBlankInput.addEventListener('input', () => {
        if (quizBlankInput.value.length >= quizAnswer.length) {
            handleQuizAttempt(false);
        }
    });

    quizBlankInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleQuizAttempt(true);
        }
    });
}


// ==========================================
// TYPING, HEARTS, PERFECT RANK ROUNDS, POINTS & COMBO
// ==========================================

function completeCurrentRound(usedSkip = false, snippetErrors = 0) {
    const isPerfectRound = !usedSkip && snippetErrors === 0;

    if (isRankMode) {
        if (!isPerfectRound) {
            rankSnippetTimeLeft = calculateRankSnippetCountdown(currentCode);
            typingInput.value = '';
            previousTyped = '';
            previousSnippetErrors = 0;
            scoredPositions = new Set();
            document.getElementById('gameMessage').textContent =
                `Round ${round} needed 0 errors to score! Timer reset to ${rankSnippetTimeLeft}s — retry Round ${round} cleanly.`;
            updateCodeDisplay();
            updateProgress();
            updateStats();
            return;
        }

        points += 75;
        round++;

        if (round > RANK_TARGET_ROUNDS) {
            document.getElementById('roundNumber').textContent = RANK_TARGET_ROUNDS;
            finishGame(true);
            return;
        }

        document.getElementById('roundNumber').textContent = round;
        currentCode = getRandomExercise();
        rankSnippetTimeLeft = calculateRankSnippetCountdown(currentCode);
        typingInput.value = '';
        previousTyped = '';
        previousSnippetErrors = 0;
        scoredPositions = new Set();

        document.getElementById('gameMessage').textContent =
            `✨ Perfect Round ${round - 1} scored! (${round - 1}/${RANK_TARGET_ROUNDS} done • ${rankSnippetTimeLeft}s for Round ${round})`;

        updateCodeDisplay();
        updateProgress();
        updateStats();
        return;
    }

    points += usedSkip ? 20 : 50;
    round++;

    if (round >= 5) {
        unlockAchievement('round_5');
    }
    if (round >= 10) {
        unlockAchievement('round_10');
    }

    let restoredFullHearts = false;
    if (isEndlessMode && hearts < maxHearts) {
        hearts = maxHearts;
        updateHeartsDisplay();
        restoredFullHearts = true;
    }

    document.getElementById('roundNumber').textContent = round;

    currentCode = getRandomExercise();

    typingInput.value = '';
    previousTyped = '';
    previousSnippetErrors = 0;
    scoredPositions = new Set();

    document.getElementById('gameMessage').textContent = usedSkip
        ? '⏭️ Skipped to next exercise!'
        : restoredFullHearts
            ? 'Correct! +50 bonus points and full ❤️❤️❤️❤️❤️❤️ hearts restored!'
            : 'Correct! +50 bonus points! Next exercise!';

    updateCodeDisplay();
    updateProgress();
    updateStats();
}

typingInput.addEventListener('input', () => {
    if (!gameStarted || isQuizMode) return;

    const typed = typingInput.value;

    let errors = 0;
    let correct = 0;

    if (
        typed.startsWith(previousTyped) &&
        typed.length > previousTyped.length
    ) {
        for (let i = previousTyped.length; i < typed.length; i++) {
            if (typed[i] === currentCode[i]) {
                const now = Date.now();

                if (combo > 0 && freezeSecondsLeft <= 0 && now - lastCorrectTime > 1800) {
                    combo = 0;
                }

                combo++;
                lastCorrectTime = now;

                comboMultiplier = Math.min(
                    5,
                    1 + Math.floor((combo - 1) / 5)
                );

                if (comboMultiplier >= 3) {
                    unlockAchievement('combo_x3');
                }

                if (!scoredPositions.has(i)) {
                    const surgeMult = (!isRankMode && surgeSecondsLeft > 0) ? 2 : 1;
                    points += 10 * comboMultiplier * surgeMult;
                    scoredPositions.add(i);
                }
            } else {
                combo = 0;
                comboMultiplier = 1;
            }
        }
    } else if (
        typed.length < previousTyped.length ||
        !typed.startsWith(previousTyped)
    ) {
        combo = 0;
        comboMultiplier = 1;
    }

    previousTyped = typed;

    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === currentCode[i]) {
            correct++;
        } else {
            errors++;
        }
    }

    if (isEndlessMode && errors > previousSnippetErrors) {
        const lostHearts = errors - previousSnippetErrors;
        hearts = Math.max(0, hearts - lostHearts);
        updateHeartsDisplay();

        if (hearts <= 0) {
            totalTyped = completedCharacters + typed.length;
            totalErrors = completedErrors + errors;
            totalCorrect = completedCharacters - completedErrors + correct;
            if (totalTyped >= 1) unlockAchievement('first_char');
            updateCodeDisplay();
            updateProgress();
            updateStats();
            finishGame(false);
            return;
        }
    } else if (isRankMode && errors > previousSnippetErrors) {
        if (hearts > 0) {
            const lostHearts = Math.min(hearts, errors - previousSnippetErrors);
            hearts = Math.max(0, hearts - lostHearts);
            updateHeartsDisplay();
        } else {
            // 0 hearts left: any error loses the entire round!
            rankMatchLives = Math.max(0, rankMatchLives - 1);
            updateHeartsDisplay();

            totalTyped = completedCharacters + typed.length;
            totalErrors = completedErrors + errors;
            totalCorrect = completedCharacters - completedErrors + correct;
            if (totalTyped >= 1) unlockAchievement('first_char');

            if (rankMatchLives <= 0) {
                finishGame(false);
                return;
            }

            typingInput.value = '';
            previousTyped = '';
            previousSnippetErrors = 0;
            scoredPositions = new Set();
            rankSnippetTimeLeft = calculateRankSnippetCountdown(currentCode);
            combo = 0;
            comboMultiplier = 1;

            document.getElementById('gameMessage').textContent =
                `💀 0 ❤️ left — error lost Round ${round}! (${rankMatchLives} match life left)`;
            updateCodeDisplay();
            updateProgress();
            updateStats();
            return;
        }
    }
    previousSnippetErrors = errors;

    totalTyped = completedCharacters + typed.length;
    totalErrors = completedErrors + errors;
    totalCorrect = completedCharacters - completedErrors + correct;

    if (totalTyped >= 1) {
        unlockAchievement('first_char');
    }

    const minutesNow = Math.max(timeElapsed / 60, 1 / 60);
    const liveWpm = Math.round((totalCorrect / 5) / minutesNow);
    if (liveWpm >= 50) {
        unlockAchievement('speed_50');
    }

    updateCodeDisplay();
    updateProgress();
    updateStats();

    if (typed === currentCode) {
        completedCharacters += typed.length;
        completedErrors += errors;

        totalTyped = completedCharacters;
        totalErrors = completedErrors;
        totalCorrect = completedCharacters - completedErrors;

        completeCurrentRound(false, errors);
    }
});


// ==========================================
// DISPLAY TARGET CODE (NORMAL & QUIZ BLANK)
// ==========================================

function escapeHtmlChar(ch) {
    if (ch === ' ') return '&nbsp;';
    if (ch === '\n') return '<br>';
    if (ch === '<') return '&lt;';
    if (ch === '>') return '&gt;';
    if (ch === '&') return '&amp;';
    return ch;
}

function updateCodeDisplay() {
    if (isQuizMode) {
        let html = '';
        let i = 0;
        while (i < currentCode.length) {
            if (i === quizBlankStart) {
                const blankPlaceholder = '_'.repeat(quizBlankLength);
                html += `<span class="quiz-blank">${blankPlaceholder}</span>`;
                i += quizBlankLength;
            } else {
                html += `<span>${escapeHtmlChar(currentCode[i])}</span>`;
                i++;
            }
        }
        document.getElementById('codeDisplay').innerHTML = html;
        return;
    }

    const typed = typingInput.value;
    let html = '';

    for (let i = 0; i < currentCode.length; i++) {
        const ch = currentCode[i];
        let cls = '';

        if (i < typed.length) {
            cls = typed[i] === ch ? 'correct' : 'wrong';
        } else if (i === typed.length) {
            cls = 'current';
        }

        html += `<span class="${cls}">${escapeHtmlChar(ch)}</span>`;
    }

    document.getElementById('codeDisplay').innerHTML = html;
}

function updateProgress() {
    if (isRankMode) {
        const cleared = Math.max(0, round - 1);
        const percent = Math.min(100, Math.floor((cleared / RANK_TARGET_ROUNDS) * 100));
        document.getElementById('progressBar').style.width = percent + '%';
        document.getElementById('progressText').textContent = percent + '%';
        return;
    }

    if (isQuizMode) {
        const solvedCount = Math.max(0, round - 1);
        const percent = Math.min(100, solvedCount * 20);
        document.getElementById('progressBar').style.width = percent + '%';
        document.getElementById('progressText').textContent = percent + '%';
        return;
    }

    const percent = currentCode.length
        ? Math.min(
            100,
            Math.floor(
                typingInput.value.length / currentCode.length * 100
            )
        )
        : 0;

    document.getElementById('progressBar').style.width = percent + '%';
    document.getElementById('progressText').textContent = percent + '%';
}


// ==========================================
// POINTS AND COMBO DISPLAY
// ==========================================

function updatePointsAndCombo() {
    document.getElementById('pointsDisplay').textContent = points;

    const el = document.getElementById('comboDisplay');

    el.textContent = combo > 0
        ? 'x' + comboMultiplier + '  (' + combo + ')'
        : 'x0';

    el.classList.remove('combo-pop');

    void el.offsetWidth;

    if (combo > 0) {
        el.classList.add('combo-pop');
    }
}


// ==========================================
// UPDATE GAME STATS
// ==========================================

function updateStats() {
    const minutes = Math.max(timeElapsed / 60, 1 / 60);

    const wpm = Math.round((totalCorrect / 5) / minutes);

    const accuracy = totalTyped
        ? Math.round(totalCorrect / totalTyped * 100)
        : 100;

    document.getElementById('wpmDisplay').textContent = wpm;
    document.getElementById('accuracyDisplay').textContent = accuracy + '%';
    document.getElementById('errorDisplay').textContent = totalErrors;

    updatePointsAndCombo();
    updateTimerDisplay();
}


// ==========================================
// FINISH GAME AND SAVE SCORE + STARS + PY COIN
// ==========================================

function finishGame(rankWon = false) {
    if (!gameStarted) return;

    clearInterval(timer);

    gameStarted = false;
    rankSnippetTimeLeft = 0;
    freezeSecondsLeft = 0;
    surgeSecondsLeft = 0;
    slowSecondsLeft = 0;

    typingInput.disabled = true;
    if (quizBlankInput) quizBlankInput.disabled = true;
    const revBtn = document.getElementById('revealBlankBtn');
    const skipBtn = document.getElementById('skipQuizBtn');
    if (revBtn) revBtn.disabled = true;
    if (skipBtn) skipBtn.disabled = true;

    updatePowerUpsUI();

    const minutes = Math.max(timeElapsed / 60, 1 / 60);

    const wpm = Math.round((totalCorrect / 5) / minutes);

    const accuracy = totalTyped
        ? Math.round(totalCorrect / totalTyped * 100)
        : 100;

    if (wpm >= 50) {
        unlockAchievement('speed_50');
    }
    if (!isEndlessMode && !isQuizMode && !isRankMode && accuracy >= 95) {
        unlockAchievement('sharp_95');
    }
    if (
        ['hard', 'expert', 'master', 'grandmaster'].includes(currentDifficulty) &&
        accuracy >= 99 &&
        points >= 250
    ) {
        unlockAchievement('flawless_hard');
    }

    const rankBanner = document.getElementById('rankOutcomeBanner');
    if (rankBanner) {
        if (isRankMode) {
            const delta = rankWon ? 3 : -1;
            const updatedStars = Math.max(0, getRankStars() + delta);
            setRankStars(updatedStars);
            const { current } = getCurrentRankInfo(updatedStars);

            rankBanner.style.display = 'block';
            rankBanner.className = 'rank-outcome-banner ' + (rankWon ? 'win' : 'lose');
            rankBanner.textContent = rankWon
                ? `🎉 RANK WIN! +3 ⭐ (Total: ${updatedStars} ⭐ • ${current.badge})`
                : `💔 RANK LOSS! -1 ⭐ (Total: ${updatedStars} ⭐ • ${current.badge})`;
        } else {
            rankBanner.style.display = 'none';
            rankBanner.textContent = '';
        }
    }

    const coinsEarned = calculateCoinsEarned(wpm, accuracy);
    addPyCoin(coinsEarned);

    const topEndless = getTopEndlessEntry();
    const isNew = isEndlessMode
        ? points > (topEndless ? Number(topEndless.points) || 0 : 0)
        : !isQuizMode && !isRankMode && wpm > getBestScore();

    const finalErrorsBox = document.getElementById('finalErrorsBox');

    document.getElementById('finalWpm').textContent = wpm;
    document.getElementById('finalAccuracy').textContent = accuracy + '%';
    document.getElementById('finalErrors').textContent = totalErrors;
    if (finalErrorsBox) {
        finalErrorsBox.style.display = (isEndlessMode || isRankMode) ? 'none' : 'block';
    }
    document.getElementById('finalCharacters').textContent = totalTyped;
    document.getElementById('finalPoints').textContent = points;

    const earnedEl = document.getElementById('finalCoinsEarned');
    const totalCoinsEl = document.getElementById('finalTotalCoins');
    if (earnedEl) earnedEl.textContent = `+${coinsEarned} 🪙`;
    if (totalCoinsEl) totalCoinsEl.textContent = `Total: ${getPyCoin()} 🪙`;

    document.getElementById('finalDuration').textContent = isRankMode
        ? 'RANK'
        : isEndlessMode
            ? 'ENDLESS'
            : isQuizMode
                ? 'QUIZ'
                : timeLimit + ' SEC';

    const modeName = isRankMode
        ? 'RANK'
        : isEndlessMode
            ? 'ENDLESS'
            : isQuizMode
                ? 'QUIZ'
                : 'PLAY GAME';

    document.getElementById('resultPlayer').textContent =
        'PLAYER: ' + currentPlayer +
        ' | MODE: ' + modeName + ' (' + formatDifficultyLabel(currentDifficulty) + ')';

    document.getElementById('newRecordMessage').style.display =
        isNew ? 'block' : 'none';

    saveScore(wpm, accuracy);
    refreshAllUI();

    showScreen('resultScreen');
}


// ==========================================
// SAVE PLAYER SCORE
// ==========================================

function saveScore(wpm, accuracy) {
    const scores = getScores();

    scores.push({
        name: currentPlayer,
        mode: isRankMode ? 'rank' : isEndlessMode ? 'endless' : isQuizMode ? 'quiz' : 'timed',
        points: points,
        wpm: wpm,
        difficulty: currentDifficulty,
        accuracy: accuracy,
        duration: isRankMode ? 'RANK' : isEndlessMode ? 'ENDLESS' : isQuizMode ? 'QUIZ' : timeLimit,
        date: new Date().toISOString()
    });

    scores.sort((a, b) =>
        (Number(b.points) || 0) - (Number(a.points) || 0)
    );

    localStorage.setItem(
        'typingScores',
        JSON.stringify(scores)
    );
}


// ==========================================
// HIGH SCORES / LEADERBOARD
// ==========================================

function showHighScores() {
    const scores = [...getScores()].sort((a, b) =>
        (Number(b.points) || 0) - (Number(a.points) || 0)
    );
    const list = document.getElementById('scoreList');

    if (!list) {
        showScreen('highScoreScreen');
        return;
    }

    list.innerHTML = '';

    if (!scores.length) {
        const p = document.createElement('p');
        p.textContent = 'No scores yet. Play a game first!';
        p.style.padding = '20px';
        p.style.color = '#8494b1';
        list.appendChild(p);
    } else {
        scores.forEach((score, index) => {
            const row = document.createElement('div');
            row.className = 'score-row';

            const isEndless = score.mode === 'endless' || score.duration === 'ENDLESS';
            const isQuiz = score.mode === 'quiz' || score.duration === 'QUIZ';
            const isRank = score.mode === 'rank' || score.duration === 'RANK';
            const durationLabel = isRank
                ? 'RANK'
                : isEndless
                    ? 'ENDLESS'
                    : isQuiz
                        ? 'QUIZ'
                        : score.duration
                            ? score.duration + ' SEC'
                            : '—';

            const values = [
                index + 1,
                score.name || 'Player',
                formatDifficultyLabel(score.difficulty || 'Easy'),
                (Number(score.wpm) || 0) + ' WPM',
                (score.accuracy ?? 100) + '%',
                Number(score.points) || 0,
                durationLabel
            ];

            values.forEach(value => {
                const span = document.createElement('span');
                span.textContent = value;
                row.appendChild(span);
            });

            list.appendChild(row);
        });
    }

    showScreen('highScoreScreen');
}


// ==========================================
// CLEAR SCORES
// ==========================================

function clearScores() {
    if (confirm('Are you sure you want to clear all high scores?')) {
        localStorage.removeItem('typingScores');
        updateMenuBestScore();
        showHighScores();
    }
}

// ==========================================
// SETTINGS AND OTHER SCREENS
// ==========================================

function showSettings() {
    const styleSelect = document.getElementById('quizModeSettingSelect');
    if (styleSelect) {
        styleSelect.value = preferredGameStyle;
    }
    const goldSelect = document.getElementById('goldNameToggleSelect');
    if (goldSelect) {
        goldSelect.value = isGoldNameActive() ? 'on' : 'off';
        goldSelect.disabled = !hasGoldNameUnlocked();
    }
    updateProfileVisuals();
    showScreen('settingsScreen');
}

function showLinks() {
    showScreen('linksScreen');
}

function backToMenu() {
    clearInterval(timer);

    gameStarted = false;
    isRankMode = false;
    isEndlessMode = false;
    isQuizMode = false;
    rankSnippetTimeLeft = 0;
    freezeSecondsLeft = 0;
    surgeSecondsLeft = 0;
    slowSecondsLeft = 0;

    typingInput.disabled = true;
    typingInput.value = '';
    if (quizBlankInput) {
        quizBlankInput.disabled = true;
        quizBlankInput.value = '';
    }

    refreshAllUI();

    showScreen('menuScreen');
}


// ==========================================
// PYTHO TALKING ANIMATION
// ==========================================

const pythoImage = document.getElementById('pythoImage');

if (pythoImage) {
    const pythoFrames = [
        'pytho.png',
        'pytho_talk.png'
    ];

    let pythoFrame = 0;

    setInterval(() => {
        pythoFrame = (pythoFrame + 1) % pythoFrames.length;
        pythoImage.src = pythoFrames[pythoFrame];
    }, 700);
}

// ==========================================
// RESULT PROFILE DISPLAY
// ==========================================

const resultImg = document.getElementById('resultInlinePfpImg');
const resultWrap = document.getElementById('resultInlineAvatarWrap');
const resultName = document.getElementById('resultInlinePlayerName');

function updateResultProfile() {
    const displayName =
        currentPlayer ||
        localStorage.getItem('playerName') ||
        'PLAYER';

    const goldActive = isGoldNameActive();
    const equippedPfp = getEquippedPfpObj();
    const equippedBorder = getEquippedBorderObj();

    if (resultImg) {
        resultImg.src = equippedPfp.img;
        resultImg.alt = displayName + "'s Profile Picture";
    }

    if (resultWrap) {
        resultWrap.classList.remove(
            'border-none',
            'border-neon',
            'border-royal',
            'border-inferno'
        );

        resultWrap.classList.add(equippedBorder.cssClass);
    }

    if (resultName) {
        resultName.textContent = displayName.toUpperCase();
        resultName.classList.toggle('gold-name', goldActive);
    }
}


// ==========================================
// TYPING TYPE SELECTION
// ==========================================

let selectedTypingType = "code";

function selectTypingType(type) {
    selectedTypingType =
        type === "sentence" ? "sentence" : "code";

    const hiddenInput =
        document.getElementById('typingContentType');

    const codeBtn =
        document.getElementById('btnTypeCode');

    const sentenceBtn =
        document.getElementById('btnTypeSentence');

    if (hiddenInput) {
        hiddenInput.value = selectedTypingType;
    }

    if (codeBtn) {
        codeBtn.classList.toggle(
            'active',
            selectedTypingType === 'code'
        );

        codeBtn.setAttribute(
            'aria-pressed',
            String(selectedTypingType === 'code')
        );
    }

    if (sentenceBtn) {
        sentenceBtn.classList.toggle(
            'active',
            selectedTypingType === 'sentence'
        );

        sentenceBtn.setAttribute(
            'aria-pressed',
            String(selectedTypingType === 'sentence')
        );
    }

    window.TAC_STATE = window.TAC_STATE || {};
    window.TAC_STATE.typingType = selectedTypingType;
}

window.selectTypingType = selectTypingType;


// ==========================================
// NORMAL SENTENCE COLLECTION
// ==========================================

const normalSentences = {
    easy: [
        "I love learning new things.",
        "Practice makes progress.",
        "The sun is shining today.",
        "I enjoy playing computer games."
    ],

    medium: [
        "Computer science helps us understand modern technology.",
        "Learning to code improves our problem solving skills.",
        "Every challenge gives us a chance to improve."
    ],

    hard: [
        "Developing applications requires patience, creativity, and logical thinking.",
        "Technology continues to transform how people communicate and share information."
    ],

    expert: [
        "Effective communication and critical thinking are essential skills in software development."
    ],

    master: [
        "Building reliable software requires careful planning, consistent testing, and continuous improvement."
    ],

    grandmaster: [
        "Computer science combines theoretical knowledge, computational thinking, and practical problem solving to create innovative technological solutions."
    ]
};


// Set the initial selection.
window.TAC_STATE = window.TAC_STATE || {};
window.TAC_STATE.typingType = selectedTypingType;

selectTypingType(selectedTypingType);