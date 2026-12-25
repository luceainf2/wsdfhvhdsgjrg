// 1. НАСТОЯЩИЙ РАБОЧИЙ ТАЙМЕР ДО НОВОГО ГОДА
function updateTimer() {
    const now = new Date();
    const nextYear = now.getFullYear() + 1;
    const newYearDate = new Date(nextYear, 0, 1, 0, 0, 0);
    const diff = newYearDate - now;

    if (diff <= 0) {
        document.getElementById('days').innerText = '00';
        document.getElementById('hours').innerText = '00';
        document.getElementById('minutes').innerText = '00';
        document.getElementById('seconds').innerText = '00';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').innerText = days < 10 ? '0' + days : days;
    document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
    document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;
}

updateTimer();
setInterval(updateTimer, 1000);

// 2. ПРОЛЕТАЮЩИЙ ДЕД МОРОЗ С ОЛЕНЯМИ
const santaFly = document.getElementById('santaFly');
let santaBusy = false;

function triggerSanta() {
    if (santaBusy) return;
    santaBusy = true;
    santaFly.classList.remove('active');
    void santaFly.offsetWidth;
    santaFly.classList.add('active');

    setTimeout(() => {
        santaBusy = false;
        santaFly.classList.remove('active');
    }, 9600);
}

setTimeout(triggerSanta, 2000);
setInterval(triggerSanta, 22000);
document.getElementById('btnSanta').addEventListener('click', triggerSanta);

// 3. НАСТОЯЩАЯ НОВОГОДНЯЯ ПЕСНЯ (MP3)
const bgMusic = new Audio('music.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.6;

const btnMusic = document.getElementById('btnMusic');
let musicPlaying = false;

btnMusic.addEventListener('click', () => {
    musicPlaying = !musicPlaying;
    if (musicPlaying) {
        bgMusic.play();
        btnMusic.innerText = '🔊 Музыка: Вкл';
        btnMusic.classList.add('gold-btn');
        launchFirework(window.innerWidth / 2, window.innerHeight / 4);
    } else {
        bgMusic.pause();
        btnMusic.innerText = '🔔 Мелодия';
        btnMusic.classList.remove('gold-btn');
    }
});

// 4. ГИРЛЯНДА И ПЕРЕКЛЮЧЕНИЕ 4 СЦЕН ФОНА
const btnGarland = document.getElementById('btnGarland');
const garland = document.getElementById('garland');
let garlandOn = true;

btnGarland.addEventListener('click', () => {
    garlandOn = !garlandOn;
    garland.classList.toggle('off', !garlandOn);
    btnGarland.innerText = garlandOn ? '💡 Гирлянда: Вкл' : '💡 Гирлянда: Выкл';
});

const btnTheme = document.getElementById('btnTheme');
const scenes = [
    { className: 'theme-night', label: '🌌 Сцена: Звёздная ночь' },
    { className: 'theme-aurora', label: '✨ Сцена: Северное сияние' },
    { className: 'theme-frost', label: '❄️ Сцена: Ледяной замок' },
    { className: 'theme-sunset', label: '🏔️ Сцена: Зимний закат' }
];
let currentScene = 0;

btnTheme.addEventListener('click', () => {
    currentScene = (currentScene + 1) % scenes.length;
    document.body.className = scenes[currentScene].className;
    btnTheme.innerText = scenes[currentScene].label;
});

// 5. КРУГЛАЯ ОБЪЁМНАЯ ЁЛКА НА CANVAS
const treeCanvas = document.getElementById('tree3dCanvas');
const tCtx = treeCanvas.getContext('2d');
let treeAngle = 0;
let treeAutoSpin = true;
let treeLightsOn = true;
let isDraggingTree = false;
let lastMouseX = 0;

const treePoints = [];
const layers = 140;

for (let i = 0; i < layers; i++) {
    const progress = i / layers;
    const y = -95 + progress * 195;
    const radius = progress * 88;
    const needlesCount = Math.floor(8 + progress * 24);

    for (let j = 0; j < needlesCount; j++) {
        const theta = (j / needlesCount) * Math.PI * 2 + progress * 4;
        treePoints.push({
            type: 'needle',
            x: Math.cos(theta) * radius,
            y: y,
            z: Math.sin(theta) * radius,
            color: j % 2 === 0 ? '#16a34a' : '#15803d',
            size: 3.2
        });
    }
}

const lightColors = ['#ffd700', '#ff3b3b', '#00f2fe', '#f472b6', '#4ade80'];
for (let i = 0; i < 85; i++) {
    const progress = 0.06 + (i / 85) * 0.92;
    const y = -95 + progress * 195;
    const radius = progress * 91;
    const theta = progress * Math.PI * 9;

    treePoints.push({
        type: i % 7 === 0 ? 'bauble' : 'light',
        x: Math.cos(theta) * radius,
        y: y,
        z: Math.sin(theta) * radius,
        color: lightColors[i % lightColors.length],
        size: i % 7 === 0 ? 5.5 : 3.4,
        phase: i * 0.4
    });
}

treeCanvas.addEventListener('mousedown', e => {
    isDraggingTree = true;
    lastMouseX = e.clientX;
});
window.addEventListener('mouseup', () => { isDraggingTree = false; });
window.addEventListener('mousemove', e => {
    if (!isDraggingTree) return;
    const dx = e.clientX - lastMouseX;
    treeAngle += dx * 0.015;
    lastMouseX = e.clientX;
});

document.getElementById('btnTreeLight').addEventListener('click', (e) => {
    treeLightsOn = !treeLightsOn;
    e.target.innerText = treeLightsOn ? '✨ Огни: Вкл' : '✨ Огни: Выкл';
});

document.getElementById('btnTreeSpin').addEventListener('click', (e) => {
    treeAutoSpin = !treeAutoSpin;
    e.target.innerText = treeAutoSpin ? '🔄 Автоповорот' : '⏸ Пауза';
});

function render3DTree() {
    tCtx.clearRect(0, 0, treeCanvas.width, treeCanvas.height);

    if (treeAutoSpin && !isDraggingTree) {
        treeAngle += 0.022;
    }

    const cx = treeCanvas.width / 2;
    const cy = treeCanvas.height / 2 + 12;
    const fov = 320;
    const time = Date.now() * 0.005;

    tCtx.fillStyle = '#5c3a21';
    tCtx.fillRect(cx - 10, cy + 96, 20, 22);

    const projected = treePoints.map(p => {
        const cosA = Math.cos(treeAngle);
        const sinA = Math.sin(treeAngle);
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;

        const scale = fov / (fov + rz + 120);
        return {
            ...p,
            sx: cx + rx * scale,
            sy: cy + p.y * scale,
            rz: rz,
            scale: scale
        };
    }).sort((a, b) => b.rz - a.rz);

    for (let p of projected) {
        tCtx.beginPath();
        const r = p.size * p.scale;

        if (p.type === 'needle') {
            tCtx.fillStyle = p.color;
            tCtx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
            tCtx.fill();
        } else {
            if (treeLightsOn) {
                const glow = 0.65 + 0.35 * Math.sin(time + p.phase);
                tCtx.globalAlpha = glow;
                tCtx.shadowBlur = p.type === 'bauble' ? 14 : 10;
                tCtx.shadowColor = p.color;
                tCtx.fillStyle = p.color;
            } else {
                tCtx.globalAlpha = 0.5;
                tCtx.shadowBlur = 0;
                tCtx.fillStyle = '#475569';
            }
            tCtx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
            tCtx.fill();
            tCtx.shadowBlur = 0;
            tCtx.globalAlpha = 1;
        }
    }

    const starY = cy - 106;
    tCtx.save();
    tCtx.translate(cx, starY);
    if (treeLightsOn) {
        tCtx.shadowBlur = 22;
        tCtx.shadowColor = '#ffd700';
        tCtx.fillStyle = '#ffd700';
    } else {
        tCtx.fillStyle = '#64748b';
    }
    tCtx.font = 'bold 34px Arial';
    tCtx.textAlign = 'center';
    tCtx.textBaseline = 'middle';
    tCtx.fillText('★', 0, 0);
    tCtx.restore();

    requestAnimationFrame(render3DTree);
}

render3DTree();

// 6. ЧЕК-ЛИСТ
const checkboxes = document.querySelectorAll('#checklist input[type="checkbox"]');
const progressText = document.getElementById('progressText');

function updateChecklist() {
    let count = 0;
    checkboxes.forEach(box => { if (box.checked) count++; });
    progressText.innerText = `Выполнено: ${count} из ${checkboxes.length}`;
}

checkboxes.forEach(box => box.addEventListener('change', updateChecklist));

// 7. РАНДОМНЫЕ ПОДАРКИ И ПРЕДСКАЗАНИЯ
const giftsPool = [
    { icon: "🏆", text: "Громкие победы, успех во всех начинаниях и первое место в любом деле!" },
    { icon: "✈️", text: "Путешествие мечты и море крутых впечатлений в новом 2027 году!" },
    { icon: "💰", text: "Финансовый взлёт, крутые покупки и исполнение самого заветного желания!" },
    { icon: "🎓", text: "Лёгкая сдача всех экзаменов и зачётов на отлично без лишних нервов!" },
    { icon: "🚀", text: "Мощный рывок вперёд, новые таланты и яркие эмоции каждый день!" },
    { icon: "💎", text: "Невероятное везение, верные друзья рядом и исполнение всех планов!" },
    { icon: "🎮", text: "Топовый апгрейд техники, крутые игры и море свободного времени!" },
    { icon: "🔥", text: "Неиссякаемая энергия, вдохновение и крутые идеи весь 2027 год!" },
    { icon: "🍀", text: "Магнит для удачи — всё задуманное будет получаться с первого раза!" }
];

const flippedState = [false, false, false];
const currentGiftIndexes = [-1, -1, -1];

function flipGift(index) {
    const card = document.getElementById(`giftCard${index}`);

    if (flippedState[index]) {
        flippedState[index] = false;
        currentGiftIndexes[index] = -1;
        card.classList.remove('flipped');
        return;
    }

    let randomIdx;
    do {
        randomIdx = Math.floor(Math.random() * giftsPool.length);
    } while (currentGiftIndexes.includes(randomIdx));

    currentGiftIndexes[index] = randomIdx;
    flippedState[index] = true;

    const chosenGift = giftsPool[randomIdx];
    document.getElementById(`giftIcon${index}`).innerText = chosenGift.icon;
    document.getElementById(`giftWish${index}`).innerText = chosenGift.text;

    card.classList.add('flipped');
    launchFirework(window.innerWidth / 2, window.innerHeight / 2);
}

// 8. ЖИВОЙ СНЕГ И САЛЮТЫ
const snowCanvas = document.getElementById('snowCanvas');
const sCtx = snowCanvas.getContext('2d');
const btnSnow = document.getElementById('btnSnow');

const fwCanvas = document.getElementById('fireworksCanvas');
const fwCtx = fwCanvas.getContext('2d');

let sWidth = snowCanvas.width = window.innerWidth;
let sHeight = snowCanvas.height = window.innerHeight;
fwCanvas.width = window.innerWidth;
fwCanvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    sWidth = snowCanvas.width = window.innerWidth;
    sHeight = snowCanvas.height = window.innerHeight;
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
});

let snowMode = 1;
let flakes = [];

function createFlakes(count) {
    flakes = [];
    for (let i = 0; i < count; i++) {
        flakes.push({
            x: Math.random() * sWidth,
            y: Math.random() * sHeight,
            r: Math.random() * 3.5 + 1,
            speed: Math.random() * 1.5 + 0.6,
            wind: Math.random() * 0.6 - 0.3
        });
    }
}
createFlakes(90);

btnSnow.addEventListener('click', () => {
    snowMode = (snowMode + 1) % 3;
    if (snowMode === 1) {
        createFlakes(90);
        btnSnow.innerText = '❄️ Снег: Обычный';
    } else if (snowMode === 2) {
        createFlakes(250);
        btnSnow.innerText = '🌨️ Снег: Метель';
    } else {
        flakes = [];
        btnSnow.innerText = '❄️ Снег: Выкл';
    }
});

function animateSnow() {
    sCtx.clearRect(0, 0, sWidth, sHeight);
    sCtx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    sCtx.beginPath();
    for (let f of flakes) {
        sCtx.moveTo(f.x, f.y);
        sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        f.y += f.speed;
        f.x += f.wind;
        if (f.y > sHeight) { f.y = -5; f.x = Math.random() * sWidth; }
        if (f.x > sWidth) f.x = 0;
        if (f.x < 0) f.x = sWidth;
    }
    sCtx.fill();
    requestAnimationFrame(animateSnow);
}
animateSnow();

let particles = [];
const fwColors = ['#ffd700', '#ff3b3b', '#00f2fe', '#2ecc71', '#f472b6'];

function launchFirework(x, y) {
    const color = fwColors[Math.floor(Math.random() * fwColors.length)];
    for (let i = 0; i < 45; i++) {
        const angle = (Math.PI * 2 * i) / 45;
        const speed = Math.random() * 5 + 2;
        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            color: color
        });
    }
}

document.getElementById('btnFirework').addEventListener('click', () => {
    for (let i = 0; i < 4; i++) {
        setTimeout(() => {
            launchFirework(
                Math.random() * (window.innerWidth * 0.7) + window.innerWidth * 0.15,
                Math.random() * (window.innerHeight * 0.45) + 80
            );
        }, i * 250);
    }
});

function animateFireworks() {
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.alpha -= 0.018;

        if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
        }

        fwCtx.globalAlpha = p.alpha;
        fwCtx.fillStyle = p.color;
        fwCtx.beginPath();
        fwCtx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        fwCtx.fill();
    }
    fwCtx.globalAlpha = 1;
    requestAnimationFrame(animateFireworks);
}
animateFireworks();

// 9. ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК ИГР
function switchGame(num) {
    document.querySelectorAll('.tab-btn').forEach((btn, idx) => {
        btn.classList.toggle('active', idx + 1 === num);
    });
    document.querySelectorAll('.game-panel').forEach((panel, idx) => {
        panel.classList.toggle('active', idx + 1 === num);
    });
}

// ==========================================
// ИГРА 1: ПОЙМАЙ ПОДАРКИ (ХАРД)
// ==========================================
const g1Canvas = document.getElementById('game1Canvas');
const g1Ctx = g1Canvas.getContext('2d');
const g1Area = document.getElementById('g1Area');
const g1Overlay = document.getElementById('g1Overlay');
const g1Title = document.getElementById('g1Title');
const g1Sub = document.getElementById('g1Sub');
const g1ScoreEl = document.getElementById('g1Score');
const g1LevelEl = document.getElementById('g1Level');
const g1TimeEl = document.getElementById('g1Time');
const g1BestEl = document.getElementById('g1Best');

let g1Score = 0, g1Best = 0, g1Time = 30, g1SpeedMult = 1;
let g1Running = false, g1TimerInt, g1SpawnInt;
let g1Items = [], g1Keys = {};

const sleigh = { x: 310, y: 295, w: 74, h: 22, speed: 9 };

window.addEventListener('keydown', e => { g1Keys[e.key] = true; });
window.addEventListener('keyup', e => { g1Keys[e.key] = false; });

g1Canvas.addEventListener('mousemove', e => {
    if (!g1Running) return;
    const rect = g1Canvas.getBoundingClientRect();
    const scaleX = g1Canvas.width / rect.width;
    const mx = (e.clientX - rect.left) * scaleX;
    sleigh.x = Math.max(0, Math.min(g1Canvas.width - sleigh.w, mx - sleigh.w / 2));
});

g1Canvas.addEventListener('touchmove', e => {
    if (!g1Running) return;
    e.preventDefault();
    const rect = g1Canvas.getBoundingClientRect();
    const scaleX = g1Canvas.width / rect.width;
    const tx = (e.touches[0].clientX - rect.left) * scaleX;
    sleigh.x = Math.max(0, Math.min(g1Canvas.width - sleigh.w, tx - sleigh.w / 2));
}, { passive: false });

function spawnG1Item() {
    const r = Math.random();
    let emoji = '🎁', pts = 10, baseSpeed = 4.2;

    if (r > 0.82) {
        emoji = '⭐'; pts = 25; baseSpeed = 5.5;
    } else if (r < 0.42) {
        emoji = '🧊'; pts = -20; baseSpeed = 4.8;
    }

    g1Items.push({
        x: Math.random() * (g1Canvas.width - 40) + 20,
        y: -25,
        speed: (baseSpeed + Math.random() * 2) * g1SpeedMult,
        emoji: emoji,
        pts: pts
    });
}

function startG1() {
    g1Score = 0;
    g1Time = 30;
    g1SpeedMult = 1;
    g1Items = [];
    g1Running = true;

    g1ScoreEl.innerText = g1Score;
    g1TimeEl.innerText = g1Time;
    g1LevelEl.innerText = '1.0x';
    g1Overlay.classList.add('hidden');

    clearInterval(g1TimerInt);
    clearInterval(g1SpawnInt);

    g1SpawnInt = setInterval(spawnG1Item, 360);

    g1TimerInt = setInterval(() => {
        g1Time--;
        g1TimeEl.innerText = g1Time;

        if (g1Time % 5 === 0 && g1Time > 0) {
            g1SpeedMult += 0.22;
            g1LevelEl.innerText = g1SpeedMult.toFixed(1) + 'x';
        }

        if (g1Time <= 0) {
            g1Running = false;
            clearInterval(g1TimerInt);
            clearInterval(g1SpawnInt);
            if (g1Score > g1Best) {
                g1Best = g1Score;
                g1BestEl.innerText = g1Best;
            }
            g1Title.innerText = `ФИНИШ! СЧЁТ: ${g1Score}`;
            g1Sub.innerText = g1Score >= 150 ? 'Невероятная реакция! Настоящий профи!' : 'Льдинки коварны — попробуй побить рекорд!';
            document.getElementById('btnStartG1').innerText = '🔄 ИГРАТЬ СНОВА';
            g1Overlay.classList.remove('hidden');
        }
    }, 1000);

    loopG1();
}

function loopG1() {
    if (!g1Running) return;
    g1Ctx.clearRect(0, 0, g1Canvas.width, g1Canvas.height);

    if (g1Keys['ArrowLeft'] || g1Keys['a'] || g1Keys['ф']) {
        sleigh.x = Math.max(0, sleigh.x - sleigh.speed);
    }
    if (g1Keys['ArrowRight'] || g1Keys['d'] || g1Keys['в']) {
        sleigh.x = Math.min(g1Canvas.width - sleigh.w, sleigh.x + sleigh.speed);
    }

    g1Ctx.fillStyle = '#fbbf24';
    g1Ctx.beginPath();
    g1Ctx.roundRect(sleigh.x, sleigh.y, sleigh.w, sleigh.h, 10);
    g1Ctx.fill();

    g1Ctx.font = '22px Arial';
    g1Ctx.textAlign = 'center';
    g1Ctx.fillText('🛷', sleigh.x + sleigh.w / 2, sleigh.y + 18);

    g1Ctx.font = '26px Arial';
    for (let i = g1Items.length - 1; i >= 0; i--) {
        let it = g1Items[i];
        it.y += it.speed;
        g1Ctx.fillText(it.emoji, it.x, it.y);

        if (it.y >= sleigh.y - 8 && it.y <= sleigh.y + sleigh.h && it.x >= sleigh.x - 8 && it.x <= sleigh.x + sleigh.w + 8) {
            g1Score = Math.max(0, g1Score + it.pts);
            g1ScoreEl.innerText = g1Score;

            if (it.pts < 0) {
                g1Area.classList.remove('shake');
                void g1Area.offsetWidth;
                g1Area.classList.add('shake');
            }
            g1Items.splice(i, 1);
            continue;
        }
        if (it.y > g1Canvas.height + 30) g1Items.splice(i, 1);
    }

    requestAnimationFrame(loopG1);
}

document.getElementById('btnStartG1').addEventListener('click', startG1);

// ==========================================
// ИГРА 2: СНЕЖНЫЙ ТИР
// ==========================================
let g2Score = 0, g2Best = 0, g2Time = 25, g2Running = false;
let g2TimerInt, g2PopInt;
let holeTypes = Array(9).fill('empty');

function clearHoles() {
    for (let i = 0; i < 9; i++) {
        holeTypes[i] = 'empty';
        document.getElementById(`hole${i}`).innerText = '❄️';
    }
}

function popTarget() {
    clearHoles();
    const count = Math.random() > 0.5 ? 2 : 1;
    for (let k = 0; k < count; k++) {
        const idx = Math.floor(Math.random() * 9);
        const r = Math.random();
        if (r > 0.75) {
            holeTypes[idx] = 'star';
            document.getElementById(`hole${idx}`).innerText = '🌟';
        } else if (r < 0.3) {
            holeTypes[idx] = 'snowman';
            document.getElementById(`hole${idx}`).innerText = '⛄';
        } else {
            holeTypes[idx] = 'grinch';
            document.getElementById(`hole${idx}`).innerText = '👹';
        }
    }
}

function hitHole(idx) {
    if (!g2Running) return;
    const type = holeTypes[idx];
    if (type === 'empty') return;

    if (type === 'grinch') g2Score += 15;
    if (type === 'star') g2Score += 30;
    if (type === 'snowman') g2Score = Math.max(0, g2Score - 20);

    document.getElementById('g2Score').innerText = g2Score;
    holeTypes[idx] = 'empty';
    document.getElementById(`hole${idx}`).innerText = '💥';
}

document.getElementById('btnStartG2').addEventListener('click', () => {
    g2Score = 0;
    g2Time = 25;
    g2Running = true;
    document.getElementById('g2Score').innerText = 0;
    document.getElementById('g2Time').innerText = 25;

    clearInterval(g2TimerInt);
    clearInterval(g2PopInt);

    popTarget();
    g2PopInt = setInterval(popTarget, 850);

    g2TimerInt = setInterval(() => {
        g2Time--;
        document.getElementById('g2Time').innerText = g2Time;
        if (g2Time <= 0) {
            g2Running = false;
            clearInterval(g2TimerInt);
            clearInterval(g2PopInt);
            clearHoles();
            if (g2Score > g2Best) {
                g2Best = g2Score;
                document.getElementById('g2Best').innerText = g2Best;
            }
            alert(`Время вышло! Твой результат в тире: ${g2Score} очков!`);
        }
    }, 1000);
});

// ==========================================
// ИГРА 3: МЕМОРИ (НАЙДИ ПАРУ)
// ==========================================
const memIcons = ['🎄', '🎅', '🎁', '⛄', '🦌', '🔔'];
let memCards = [], openCards = [], matchedPairs = 0, memMoves = 0, memLock = false;

function initMemory() {
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    openCards = [];
    matchedPairs = 0;
    memMoves = 0;
    memLock = false;

    document.getElementById('g3Pairs').innerText = 0;
    document.getElementById('g3Moves').innerText = 0;

    memCards = [...memIcons, ...memIcons].sort(() => Math.random() - 0.5);

    memCards.forEach((icon) => {
        const div = document.createElement('div');
        div.className = 'mem-card';
        div.innerText = '❓';
        div.onclick = () => clickMemCard(div, icon);
        grid.appendChild(div);
    });
}

function clickMemCard(card, icon) {
    if (memLock || card.classList.contains('open') || card.classList.contains('matched')) return;

    card.classList.add('open');
    card.innerText = icon;
    openCards.push({ card, icon });

    if (openCards.length === 2) {
        memMoves++;
        document.getElementById('g3Moves').innerText = memMoves;
        memLock = true;

        const [first, second] = openCards;
        if (first.icon === second.icon) {
            first.card.classList.add('matched');
            second.card.classList.add('matched');
            matchedPairs++;
            document.getElementById('g3Pairs').innerText = matchedPairs;
            openCards = [];
            memLock = false;

            if (matchedPairs === 6) {
                launchFirework(window.innerWidth / 2, window.innerHeight / 2);
            }
        } else {
            setTimeout(() => {
                first.card.classList.remove('open');
                first.card.innerText = '❓';
                second.card.classList.remove('open');
                second.card.innerText = '❓';
                openCards = [];
                memLock = false;
            }, 650);
        }
    }
}

document.getElementById('btnStartG3').addEventListener('click', initMemory);
initMemory();

// ==========================================
// ИГРА 4: НОВОГОДНИЙ КЛИКЕР
// ==========================================
let g4Clicks = 0, g4Time = 15, g4Running = false, g4Int;
const magicOrb = document.getElementById('magicOrb');

function updateRank(clicks) {
    if (clicks >= 90) return '👑 Повелитель Нового Года';
    if (clicks >= 65) return '🔥 Мастер магии';
    if (clicks >= 40) return '⚡ Снеговик-турбо';
    if (clicks >= 20) return '❄️ Ученик эльфа';
    return 'Новичок';
}

magicOrb.addEventListener('click', () => {
    if (!g4Running) return;
    g4Clicks++;
    document.getElementById('g4Clicks').innerText = g4Clicks;
    document.getElementById('g4Rank').innerText = updateRank(g4Clicks);

    if (g4Clicks % 25 === 0) {
        launchFirework(Math.random() * window.innerWidth, Math.random() * (window.innerHeight * 0.5));
    }
});

document.getElementById('btnStartG4').addEventListener('click', () => {
    g4Clicks = 0;
    g4Time = 15;
    g4Running = true;
    document.getElementById('g4Clicks').innerText = 0;
    document.getElementById('g4Time').innerText = 15;
    document.getElementById('g4Rank').innerText = 'Новичок';

    clearInterval(g4Int);
    g4Int = setInterval(() => {
        g4Time--;
        document.getElementById('g4Time').innerText = g4Time;
        if (g4Time <= 0) {
            g4Running = false;
            clearInterval(g4Int);
            launchFirework(window.innerWidth / 2, window.innerHeight / 3);
            alert(`Время вышло! Ты сделал ${g4Clicks} кликов! Твой ранг: ${updateRank(g4Clicks)}`);
        }
    }, 1000);
});
