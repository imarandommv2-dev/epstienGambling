// SVG Icons Mapping
const Icons = {
    home: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    mines: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="13" r="9"/><path d="M18.35 5.65 13.85 10.15"/><path d="M22 5h-4V1"/></svg>`,
    crash: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    hilo: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="12" x2="12" y1="8" y2="16"/><line x1="8" x2="16" y1="12" y2="12"/></svg>`,
    coinflip: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 16v-8"/><path d="M12 8c-2 0-3 1-3 2s1 2 3 2 3 1 3 2-1 2-3 2"/></svg>`,
    blackjack: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="18" x="8" y="2" rx="2"/><path d="M4 6v14a2 2 0 0 0 2 2h10"/></svg>`,
    keno: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 7h.01"/><path d="M12 7h.01"/><path d="M17 7h.01"/><path d="M7 12h.01"/><path d="M12 12h.01"/><path d="M17 12h.01"/><path d="M7 17h.01"/><path d="M12 17h.01"/><path d="M17 17h.01"/></svg>`,
    gem: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M11 3 8 9l3 12"/><path d="M13 3l3 6-3 12"/><path d="M2 9h20"/></svg>`,
    bomb: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="13" r="9"/><path d="M18.35 5.65 13.85 10.15"/><path d="M22 5h-4V1"/></svg>`,
    token: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="gold" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    info: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    spades: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 2C9 2 4 10 4 14c0 3 2.5 5 5 5 1.5 0 3-.5 3-1.5V16c0 1 1.5 1.5 3 1.5 2.5 0 5-2 5-5 0-4-5-12-8-12zM9 19H7v2h10v-2h-2c-1 0-1 1-3 1s-2-1-3-1z"/></svg>`,
    hearts: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
    diamonds: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 2L3.5 12 12 22l8.5-10L12 2z"/></svg>`,
    clubs: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zM7 10c0-1.7 1.3-3 3-3 .2 0 .5 0 .7.1C9.6 7.8 9 9.3 9 11c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2 0-1.7-.6-3.2-1.7-3.9.2-.1.5-.1.7-.1 1.7 0 3 1.3 3 3 0 1.5-1.1 2.8-2.5 3 1.4.2 3.5.7 3.5 3.5V21H5v-2.5c0-2.8 2.1-3.3 3.5-3.5C7.1 14.8 6 13.5 6 12c0-.7.2-1.4.6-2 .2.2.4.4.7.6-.2-.2-.3-.4-.3-.6zM12 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>`
};

// --- Game Templates ---

const MinesHTML = `
<div class="game-view-container mines-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <div class="number-input">
                    <input type="number" id="mines-bet" value="10" step="1">
                    <div class="quick-bet">
                        <button class="quick-btn" onclick="document.getElementById('mines-bet').value /= 2">1/2</button>
                        <button class="quick-btn" onclick="document.getElementById('mines-bet').value *= 2">2x</button>
                        <button class="quick-btn" onclick="document.getElementById('mines-bet').value = 100">Max</button>
                        <button class="quick-btn" onclick="document.getElementById('mines-bet').value = 10">Min</button>
                    </div>
                </div>
            </div>
            <div class="input-group">
                <label>Mines</label>
                <select id="mines-count" class="full-width">
                    <option value="1">1 Mine</option>
                    <option value="3" selected>3 Mines</option>
                    <option value="5">5 Mines</option>
                    <option value="10">10 Mines</option>
                    <option value="24">24 Mines</option>
                </select>
            </div>
            <button id="mines-play" class="btn-primary full-width">Bet</button>
            <button id="mines-cashout" class="btn-highlight full-width hidden">Cashout (0.00)</button>
        </div>
        <div class="game-info">
            <div class="info-header">NEXT TILE</div>
            <div class="info-value" id="next-mult">1.21x</div>
            <div class="info-header">CURRENT PROFIT</div>
            <div class="info-value" id="current-profit">0.00</div>
        </div>
    </div>
    <div class="game-board-wrapper">
        <div id="mines-grid" class="mines-grid"></div>
    </div>
</div>
`;

const CrashHTML = `
<div class="game-view-container crash-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <input type="number" id="crash-bet" value="10">
                <div class="quick-bet">
                    <button class="quick-btn" onclick="document.getElementById('crash-bet').value /= 2">1/2</button>
                    <button class="quick-btn" onclick="document.getElementById('crash-bet').value *= 2">2x</button>
                    <button class="quick-btn" onclick="document.getElementById('crash-bet').value = 100">Max</button>
                    <button class="quick-btn" onclick="document.getElementById('crash-bet').value = 10">Min</button>
                </div>
            </div>
            <div class="input-group">
                <label>Auto Cashout</label>
                <input type="number" id="crash-auto" value="2.0" step="0.1">
            </div>
            <button id="crash-play" class="btn-primary full-width">Bet</button>
            <button id="crash-cashout" class="btn-highlight full-width hidden">Cashout</button>
        </div>
        <div class="game-info">
            <div class="info-header">NETWORK STATUS</div>
            <div class="info-value" style="color: #10b981">STABLE</div>
            <div class="info-header">PROVABLY FAIR</div>
            <div class="info-value">ENABLED</div>
        </div>
    </div>
    <div class="game-canvas-wrapper">
        <div class="multiplier-display" id="crash-multiplier">1.00x</div>
        <canvas id="crash-canvas"></canvas>
    </div>
</div>
`;

const HiLoHTML = `
<div class="game-view-container hilo-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <input type="number" id="hilo-bet" value="10">
                <div class="quick-bet">
                    <button class="quick-btn" onclick="document.getElementById('hilo-bet').value /= 2">1/2</button>
                    <button class="quick-btn" onclick="document.getElementById('hilo-bet').value *= 2">2x</button>
                </div>
            </div>
            <button id="hilo-play" class="btn-primary full-width">Bet</button>
            <div id="hilo-actions" class="hidden">
                <button id="hilo-higher" class="btn-primary full-width" style="margin-bottom: 10px">Higher</button>
                <button id="hilo-lower" class="btn-primary full-width" style="margin-bottom: 10px">Lower</button>
                <button id="hilo-cashout" class="btn-highlight full-width">Cashout</button>
            </div>
        </div>
        <div class="game-info">
            <div class="info-header">GAME TYPE</div>
            <div class="info-value">HIGHER OR LOWER</div>
            <div class="info-header">POTENTIAL WIN</div>
            <div class="info-value" id="hilo-potential">0.00</div>
        </div>
    </div>
    <div class="game-board-wrapper">
        <div class="card-display">
            <div id="current-card" class="playing-card">?</div>
        </div>
    </div>
</div>
`;

const CoinFlipHTML = `
<div class="game-view-container coinflip-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <input type="number" id="coin-bet" value="10">
                <div class="quick-bet">
                    <button class="quick-btn" onclick="document.getElementById('coin-bet').value /= 2">1/2</button>
                    <button class="quick-btn" onclick="document.getElementById('coin-bet').value *= 2">2x</button>
                    <button class="quick-btn" onclick="document.getElementById('coin-bet').value = 100">Max</button>
                    <button class="quick-btn" onclick="document.getElementById('coin-bet').value = 10">Min</button>
                </div>
            </div>
            <div class="coin-sides">
                <button class="side-btn active" data-side="heads">Heads (x1.95)</button>
                <button class="side-btn" data-side="tails">Tails (x1.95)</button>
            </div>
            <button id="coin-play" class="btn-primary full-width">Flip</button>
        </div>
        <div class="game-info">
            <div class="info-header">LAST RESULT</div>
            <div class="info-value" id="coin-last" style="text-transform: capitalize;">-</div>
            <div class="info-header">WIN CHANCE</div>
            <div class="info-value">48.5%</div>
        </div>
    </div>
    <div class="game-board-wrapper">
        <div class="coin">
            <div id="coin-inner" class="coin-inner">
                <div class="heads"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><text x="12" y="15.5" font-family="Arial" font-size="8" text-anchor="middle" fill="white" font-weight="bold" stroke="none">H</text></svg></div>
                <div class="tails"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect width="16" height="16" x="4" y="4" rx="2"/><text x="12" y="15.5" font-family="Arial" font-size="8" text-anchor="middle" fill="white" font-weight="bold" stroke="none">T</text></svg></div>
            </div>
        </div>
    </div>
</div>
`;

const BlackjackHTML = `
<div class="game-view-container blackjack-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <input type="number" id="bj-bet" value="10">
                <div class="quick-bet">
                    <button class="quick-btn" onclick="document.getElementById('bj-bet').value /= 2">1/2</button>
                    <button class="quick-btn" onclick="document.getElementById('bj-bet').value *= 2">2x</button>
                </div>
            </div>
            <button id="bj-play" class="btn-primary full-width">Deal</button>
            <div id="bj-actions" class="hidden">
                <button id="bj-hit" class="btn-primary full-width" style="margin-bottom: 10px">Hit</button>
                <button id="bj-stand" class="btn-secondary full-width">Stand</button>
            </div>
        </div>
        <div class="game-info">
            <div class="info-header">PLAYER SCORE</div>
            <div class="info-value" id="player-score-side">0</div>
            <div class="info-header">DEALER SCORE</div>
            <div class="info-value" id="dealer-score-side">0</div>
        </div>
    </div>
    <div class="game-board-wrapper blackjack-table">
        <div class="dealer-area">
            <h4>Dealer Hand</h4>
            <div id="dealer-cards" class="hand"></div>
        </div>
        <div class="player-area">
            <h4>Your Hand</h4>
            <div id="player-cards" class="hand"></div>
        </div>
    </div>
</div>
`;

const KenoHTML = `
<div class="game-view-container keno-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <input type="number" id="keno-bet" value="10">
                <div class="quick-bet">
                    <button class="quick-btn" onclick="document.getElementById('keno-bet').value /= 2">1/2</button>
                    <button class="quick-btn" onclick="document.getElementById('keno-bet').value *= 2">2x</button>
                    <button class="quick-btn" onclick="document.getElementById('keno-bet').value = 100">Max</button>
                    <button class="quick-btn" onclick="document.getElementById('keno-bet').value = 10">Min</button>
                </div>
            </div>
            <button id="keno-play" class="btn-primary full-width">Bet</button>
        </div>
        <div class="game-info">
            <div class="info-header">NUMBERS SELECTED</div>
            <div class="info-value"><span id="keno-count">0</span>/10</div>
            <div class="info-header">HOUSE EDGE</div>
            <div class="info-value">3.5%</div>
        </div>
    </div>
    <div class="game-board-wrapper">
        <div id="keno-grid" class="keno-grid"></div>
    </div>
</div>
`;

// --- Game Logic ---

function initMines(balanceManager) {
    const grid = document.getElementById('mines-grid');
    const playBtn = document.getElementById('mines-play');
    const cashoutBtn = document.getElementById('mines-cashout');
    const betInput = document.getElementById('mines-bet');
    const minesSelect = document.getElementById('mines-count');
    const nextMultDisp = document.getElementById('next-mult');
    const profitDisp = document.getElementById('current-profit');

    let gameState = 'idle';
    let mines = [];
    let revealed = [];
    let currentBet = 0;
    let currentMultiplier = 1;

    function generateGrid() {
        grid.innerHTML = '';
        for (let i = 0; i < 25; i++) {
            const tile = document.createElement('div');
            tile.className = 'mine-tile';
            tile.dataset.index = i;
            tile.addEventListener('click', () => handleTileClick(i));
            grid.appendChild(tile);
        }
    }

    function combinations(n, k) {
        if (k > n) return 0;
        if (k === 0 || k === n) return 1;
        let res = 1;
        for (let i = 1; i <= k; i++) res = res * (n - i + 1) / i;
        return res;
    }

    function calculateMultiplier(minesCount, revealedCount) {
        const totalWays = combinations(25, revealedCount);
        const winningWays = combinations(25 - minesCount, revealedCount);
        return (totalWays / winningWays) * 0.97;
    }

    function startGame() {
        const bet = parseFloat(betInput.value);
        if (bet <= 0 || bet > balanceManager.getBalance()) return showToast("Invalid Bet", "info");
        const mCount = parseInt(minesSelect.value);
        balanceManager.deduct(bet);
        currentBet = bet;
        gameState = 'playing';
        revealed = [];
        currentMultiplier = 1;
        mines = [];
        while (mines.length < mCount) {
            let r = Math.floor(Math.random() * 25);
            if (!mines.includes(r)) mines.push(r);
        }
        playBtn.classList.add('hidden');
        cashoutBtn.classList.remove('hidden');
        cashoutBtn.disabled = true;
        updateStats();
        document.querySelectorAll('.mine-tile').forEach(t => { t.className = 'mine-tile'; t.innerHTML = ''; });
    }

    function handleTileClick(index) {
        if (gameState !== 'playing' || revealed.includes(index)) return;
        revealed.push(index);
        const tile = grid.children[index];
        if (mines.includes(index)) { gameOver(false); }
        else {
            tile.classList.add('revealed-gem');
            tile.innerHTML = Icons.gem;
            currentMultiplier = calculateMultiplier(parseInt(minesSelect.value), revealed.length);
            cashoutBtn.disabled = false;
            updateStats();
            if (revealed.length + mines.length === 25) gameOver(true);
        }
    }

    function updateStats() {
        const mCount = parseInt(minesSelect.value);
        const nextMult = calculateMultiplier(mCount, revealed.length + 1);
        nextMultDisp.textContent = nextMult.toFixed(2) + 'x';
        profitDisp.textContent = (currentBet * currentMultiplier).toFixed(2);
        cashoutBtn.textContent = `Cashout (${(currentBet * currentMultiplier).toFixed(2)})`;
    }

    function gameOver(win) {
        gameState = 'ended';
        playBtn.classList.remove('hidden');
        cashoutBtn.classList.add('hidden');
        mines.forEach(idx => {
            const tile = grid.children[idx];
            tile.classList.add('revealed-mine');
            tile.innerHTML = Icons.bomb;
        });
        if (win) {
            const payout = currentBet * currentMultiplier;
            balanceManager.add(payout);
            showToast(`Won ${payout.toFixed(2)} Tokens!`, "success");
        }
    }

    playBtn.onclick = startGame;
    cashoutBtn.onclick = () => gameOver(true);
    generateGrid();
}

function initCrash(balanceManager) {
    const canvas = document.getElementById('crash-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const multDisp = document.getElementById('crash-multiplier');
    const playBtn = document.getElementById('crash-play');
    const cashoutBtn = document.getElementById('crash-cashout');

    let gameState = 'waiting';
    let multiplier = 1.0;
    let startTime, crashPoint, currentBet;

    function resize() {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    function startGame() {
        const bet = parseFloat(document.getElementById('crash-bet').value);
        if (bet <= 0 || bet > balanceManager.getBalance()) return;
        balanceManager.deduct(bet);
        currentBet = bet;
        gameState = 'running';
        multiplier = 1.0;
        startTime = Date.now();
        crashPoint = Math.max(1, 0.99 / (1 - Math.random()));
        if (Math.random() < 0.03) crashPoint = 1.00;
        playBtn.classList.add('hidden');
        cashoutBtn.classList.remove('hidden');
        animate();
    }

    function animate() {
        if (gameState !== 'running') return;
        const elapsed = (Date.now() - startTime) / 1000;
        multiplier = Math.pow(Math.E, 0.06 * elapsed);
        if (multiplier >= crashPoint) { crash(); return; }
        multDisp.textContent = multiplier.toFixed(2) + 'x';
        drawGraph();
        requestAnimationFrame(animate);
    }

    function drawGraph() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 8;
        ctx.beginPath();
        const w = canvas.width, h = canvas.height;
        for (let i = 0; i <= 50; i++) {
            const t = i / 50;
            const x = t * w;
            const y = h - (Math.pow(t, 2) * (h * 0.8)) - 50;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }

    function crash() {
        gameState = 'crashed';
        multDisp.textContent = crashPoint.toFixed(2) + 'x';
        multDisp.style.color = '#ef4444';
        setTimeout(() => {
            gameState = 'waiting';
            multDisp.style.color = 'white';
            playBtn.classList.remove('hidden');
            cashoutBtn.classList.add('hidden');
            multDisp.textContent = '1.00x';
        }, 3000);
    }

    function cashout() {
        if (gameState !== 'running') return;
        const winAmount = currentBet * multiplier;
        balanceManager.add(winAmount);
        gameState = 'waiting';
        playBtn.classList.remove('hidden');
        cashoutBtn.classList.add('hidden');
        showToast(`Cashed out at ${multiplier.toFixed(2)}x!`, "success");
    }

    playBtn.onclick = startGame;
    cashoutBtn.onclick = cashout;
}

function initHiLo(balanceManager) {
    const cardDisp = document.getElementById('current-card');
    const playBtn = document.getElementById('hilo-play');
    const actions = document.getElementById('hilo-actions');
    const higherBtn = document.getElementById('hilo-higher');
    const lowerBtn = document.getElementById('hilo-lower');
    const cashoutBtn = document.getElementById('hilo-cashout');

    let currentCard = null;
    let currentBet = 0;
    let multiplier = 1;
    const cards = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
    const suits = ['♠', '♥', '♦', '♣'];

    function drawCard() {
        const idx = Math.floor(Math.random() * 13);
        const suit = suits[Math.floor(Math.random() * 4)];
        currentCard = { val: cards[idx], num: values[idx], suit: suit };
        renderCard(currentCard, cardDisp);
        return currentCard;
    }

    function renderCard(card, el) {
        const suitMap = { '♠': 'spades', '♥': 'hearts', '♦': 'diamonds', '♣': 'clubs' };
        el.innerHTML = `<span class="card-val">${card.val}</span> <span class="card-suit">${Icons[suitMap[card.suit]]}</span>`;
        if (['♥', '♦'].includes(card.suit)) el.style.color = '#ef4444';
        else el.style.color = 'black';
        el.style.background = 'white';
    }

    playBtn.onclick = () => {
        const bet = parseFloat(document.getElementById('hilo-bet').value);
        if (bet <= 0 || bet > balanceManager.getBalance()) return showToast("Invalid Bet", "info");
        balanceManager.deduct(bet);
        currentBet = bet;
        multiplier = 1;
        drawCard();
        playBtn.classList.add('hidden');
        actions.classList.remove('hidden');
        updateStats();
    };

    function updateStats() {
        cashoutBtn.textContent = `Cashout (${(currentBet * multiplier).toFixed(2)})`;
        document.getElementById('hilo-potential').textContent = (currentBet * multiplier * 1.5).toFixed(2);
    }

    function handleChoice(isHigher) {
        const prevValue = currentCard.num;
        const newCard = drawCard();
        const newValue = newCard.num;
        let win = isHigher ? (newValue >= prevValue) : (newValue <= prevValue);
        if (win) { multiplier *= 1.5; updateStats(); showToast("Nice!", "success"); }
        else { showToast("Lost!", "info"); reset(); }
    }

    higherBtn.onclick = () => handleChoice(true);
    lowerBtn.onclick = () => handleChoice(false);
    cashoutBtn.onclick = () => {
        balanceManager.add(currentBet * multiplier);
        showToast(`Won ${(currentBet * multiplier).toFixed(2)}!`, "success");
        reset();
    };
    function reset() {
        playBtn.classList.remove('hidden');
        actions.classList.add('hidden');
        cardDisp.textContent = '?';
        cardDisp.style.background = 'var(--bg-card)';
        cardDisp.style.color = 'white';
    }
}
function initCoinFlip(balanceManager) {
    const coinInner = document.getElementById('coin-inner');
    const playBtn = document.getElementById('coin-play');
    let selectedSide = 'heads';

    document.querySelectorAll('.side-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.side-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSide = btn.dataset.side;
        };
    });

    playBtn.onclick = () => {
        const bet = parseFloat(document.getElementById('coin-bet').value);
        if (bet <= 0 || bet > balanceManager.getBalance()) return showToast("Invalid Bet", "info");

        balanceManager.deduct(bet);
        playBtn.disabled = true;

        const result = Math.random() < 0.5 ? 'heads' : 'tails';
        coinInner.style.animation = result === 'heads' ? 'flip-heads 2s forwards' : 'flip-tails 2s forwards';

        setTimeout(() => {
            playBtn.disabled = false;
            document.getElementById('coin-last').textContent = result;
            if (result === selectedSide) {
                balanceManager.add(bet * 1.95);
                showToast("You won!", "success");
            } else {
                showToast("You lost.", "info");
            }
            setTimeout(() => {
                coinInner.style.animation = 'none';
                coinInner.style.transform = result === 'heads' ? 'rotateY(0)' : 'rotateY(180deg)';
            }, 500);
        }, 2000);
    };
}

function initBlackjack(balanceManager) {
    const playBtn = document.getElementById('bj-play'), actions = document.getElementById('bj-actions');
    const hitBtn = document.getElementById('bj-hit'), standBtn = document.getElementById('bj-stand');
    const pCards = document.getElementById('player-cards'), dCards = document.getElementById('dealer-cards');
    const pScoreDisp = document.getElementById('player-score-side'), dScoreDisp = document.getElementById('dealer-score-side');

    let deck = [], playerHand = [], dealerHand = [], currentBet = 0;
    function createDeck() {
        const suits = ['♠', '♥', '♦', '♣'], values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
        deck = []; for (let s of suits) for (let v of values) deck.push({ suit: s, val: v });
        deck.sort(() => Math.random() - 0.5);
    }
    function getVal(card) { if (['J', 'Q', 'K'].includes(card.val)) return 10; if (card.val === 'A') return 11; return parseInt(card.val); }
    function calcScore(hand) {
        let s = hand.reduce((acc, c) => acc + getVal(c), 0), aces = hand.filter(c => c.val === 'A').length;
        while (s > 21 && aces > 0) { s -= 10; aces--; } return s;
    }
    function renderHand(hand, el, hide = false) {
        el.innerHTML = ''; hand.forEach((c, i) => {
            const div = document.createElement('div'); div.className = 'playing-card';
            if (hide && i === 0) { div.textContent = '?'; div.classList.add('hidden-card'); }
            else {
                const suitMap = { '♠': 'spades', '♥': 'hearts', '♦': 'diamonds', '♣': 'clubs' };
                div.innerHTML = `<span class="card-val">${c.val}</span> <span class="card-suit">${Icons[suitMap[c.suit]]}</span>`;
                if (['♥', '♦'].includes(c.suit)) div.style.color = '#ef4444';
            }
            el.appendChild(div);
        });
    }
    playBtn.onclick = () => {
        const bet = parseFloat(document.getElementById('bj-bet').value); if (bet > balanceManager.getBalance()) return;
        balanceManager.deduct(bet); currentBet = bet; createDeck();
        playerHand = [deck.pop(), deck.pop()]; dealerHand = [deck.pop(), deck.pop()];
        playBtn.classList.add('hidden'); actions.classList.remove('hidden');
        renderHand(playerHand, pCards); renderHand(dealerHand, dCards, true);
        pScoreDisp.textContent = calcScore(playerHand); dScoreDisp.textContent = '?';
    };
    hitBtn.onclick = () => {
        playerHand.push(deck.pop()); renderHand(playerHand, pCards);
        const s = calcScore(playerHand); pScoreDisp.textContent = s; if (s > 21) endGame('Bust! You lost.');
    };
    standBtn.onclick = () => {
        actions.classList.add('hidden'); while (calcScore(dealerHand) < 17) dealerHand.push(deck.pop());
        renderHand(dealerHand, dCards); const ds = calcScore(dealerHand), ps = calcScore(playerHand);
        dScoreDisp.textContent = ds; if (ds > 21 || ps > ds) endGame('You won!', true); else if (ps < ds) endGame('Dealer wins.'); else endGame('Push (Tie).', false, true);
    };
    function endGame(msg, win = false, push = false) {
        showToast(msg, win ? "success" : "info"); if (win) balanceManager.add(currentBet * 2); if (push) balanceManager.add(currentBet);
        playBtn.classList.remove('hidden'); actions.classList.add('hidden');
    }
}

function initKeno(balanceManager) {
    const grid = document.getElementById('keno-grid'), playBtn = document.getElementById('keno-play'), countDisp = document.getElementById('keno-count');
    let selected = [];
    for (let i = 1; i <= 40; i++) {
        const btn = document.createElement('div'); btn.className = 'keno-number'; btn.textContent = i;
        btn.onclick = () => {
            if (selected.includes(i)) { selected = selected.filter(n => n !== i); btn.classList.remove('active'); }
            else if (selected.length < 10) { selected.push(i); btn.classList.add('active'); }
            countDisp.textContent = selected.length;
        };
        grid.appendChild(btn);
    }
    playBtn.onclick = () => {
        if (selected.length === 0) return showToast("Select numbers first!", "info");
        const bet = parseFloat(document.getElementById('keno-bet').value); if (bet > balanceManager.getBalance()) return;
        balanceManager.deduct(bet);
        const drawn = []; while (drawn.length < 10) { const r = Math.floor(Math.random() * 40) + 1; if (!drawn.includes(r)) drawn.push(r); }
        const hits = selected.filter(n => drawn.includes(n)).length;
        document.querySelectorAll('.keno-number').forEach(el => {
            const n = parseInt(el.textContent); el.classList.remove('hit', 'miss');
            if (drawn.includes(n)) { if (selected.includes(n)) el.classList.add('hit'); else el.classList.add('miss'); }
        });
        const multipliers = [0, 0, 1.5, 3, 5, 10, 25, 50, 100, 250, 500], mult = multipliers[hits] || 0;
        if (mult > 0) { balanceManager.add(bet * mult); showToast(`Hit ${hits}! Won ${(bet * mult).toFixed(2)}`, "success"); }
        else { showToast(`Hit ${hits}. Try again!`, "info"); }
    };
}

// --- Main Application ---

const balanceManager = {
    getBalance: () => parseFloat(localStorage.getItem('token_balance')) || 100.00,
    add: (amount) => {
        let b = balanceManager.getBalance(); b += amount;
        localStorage.setItem('token_balance', b); updateTopBarBalance();
    },
    deduct: (amount) => {
        let b = balanceManager.getBalance(); b -= amount;
        localStorage.setItem('token_balance', b); updateTopBarBalance();
    }
};

function updateTopBarBalance() {
    document.getElementById('user-balance').textContent = balanceManager.getBalance().toFixed(2);
    const iconContainer = document.querySelector('.token-icon');
    if (iconContainer) iconContainer.innerHTML = Icons.token;
}

const views = {
    home: `
        <div class="home-header">
            <h1>Welcome back, <span class="highlight">Player</span></h1>
            <p class="subtitle">Experience the ultimate Donut SMP gambling platform.</p>
        </div>
        <div class="game-grid">
            <div class="game-card" data-game="mines">
                <div class="game-card-icon">${Icons.mines}</div>
                <h3>Mines</h3>
                <p>Up to 24x multiplier</p>
            </div>
            <div class="game-card" data-game="crash">
                <div class="game-card-icon">${Icons.crash}</div>
                <h3>Crash</h3>
                <p>Test your nerves</p>
            </div>
            <div class="game-card" data-game="hilo">
                <div class="game-card-icon">${Icons.hilo}</div>
                <h3>HiLo</h3>
                <p>Guess the next card</p>
            </div>
            <div class="game-card" data-game="coinflip">
                <div class="game-card-icon">${Icons.coinflip}</div>
                <h3>Coin Flip</h3>
                <p>Double or nothing</p>
            </div>
            <div class="game-card" data-game="blackjack">
                <div class="game-card-icon">${Icons.blackjack}</div>
                <h3>Blackjack</h3>
                <p>Beat the dealer</p>
            </div>
            <div class="game-card" data-game="keno">
                <div class="game-card-icon">${Icons.keno}</div>
                <h3>Keno</h3>
                <p>Pick your lucky numbers</p>
            </div>
        </div>
    `,
    mines: MinesHTML, crash: CrashHTML, hilo: HiLoHTML, coinflip: CoinFlipHTML, blackjack: BlackjackHTML, keno: KenoHTML
};

function loadView(name) {
    const container = document.getElementById('game-view');
    container.innerHTML = views[name] || `<h1>${name} coming soon</h1>`;
    document.querySelectorAll('nav li').forEach(li => li.classList.remove('active'));
    const navItem = document.querySelector(`nav li[data-game="${name}"]`);
    if (navItem) navItem.classList.add('active');

    if (name === 'mines') initMines(balanceManager);
    if (name === 'crash') initCrash(balanceManager);
    if (name === 'hilo') initHiLo(balanceManager);
    if (name === 'coinflip') initCoinFlip(balanceManager);
    if (name === 'blackjack') initBlackjack(balanceManager);
    if (name === 'keno') initKeno(balanceManager);
    if (name === 'home' || !name) attachHomeEvents();
}

function attachHomeEvents() {
    document.querySelectorAll('.game-card').forEach(card => {
        card.addEventListener('click', () => loadView(card.dataset.game));
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        });
    });
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? Icons.check : Icons.info}</span> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0'; toast.style.transform = 'translateX(20px)'; toast.style.transition = 'all 0.5s';
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

// Sidebar Icons Injection
function injectSidebarIcons() {
    const iconsMap = {
        'home': Icons.home,
        'mines': Icons.mines,
        'crash': Icons.crash,
        'hilo': Icons.hilo,
        'coinflip': Icons.coinflip,
        'blackjack': Icons.blackjack,
        'keno': Icons.keno
    };
    document.querySelectorAll('nav li').forEach(li => {
        const game = li.dataset.game;
        if (iconsMap[game]) {
            li.querySelector('.icon').innerHTML = iconsMap[game];
        }
    });
}

// Navigation & Actions
document.querySelectorAll('nav li').forEach(li => li.onclick = () => loadView(li.dataset.game));
document.getElementById('deposit-btn').onclick = () => document.getElementById('deposit-modal').classList.remove('hidden');
document.querySelectorAll('.close-modal').forEach(b => b.onclick = (e) => e.target.closest('.modal-overlay').classList.add('hidden'));

let pendingDeposits = JSON.parse(localStorage.getItem('pending_deposits')) || [];

document.getElementById('confirm-deposit').onclick = () => {
    const cash = parseFloat(document.getElementById('deposit-amount').value);
    if (!cash || cash < 100000) return showToast("Min 100k Cash", "info");
    pendingDeposits.push({ id: Date.now(), cash, tokens: cash / 100000, status: 'pending', timestamp: new Date().toLocaleString() });
    localStorage.setItem('pending_deposits', JSON.stringify(pendingDeposits));
    document.getElementById('deposit-modal').classList.add('hidden');
    showToast("Submitted for approval!", "success");
};

document.getElementById('admin-toggle').onclick = () => {
    const list = document.getElementById('pending-list'); list.innerHTML = '';
    pendingDeposits.forEach((dep, i) => {
        if (dep.status !== 'pending') return;
        const div = document.createElement('div');
        div.style = "background:rgba(255,255,255,0.05);padding:12px;border-radius:12px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center";
        div.innerHTML = `<span>${dep.tokens.toFixed(2)} Tok</span> <button class="btn-primary" onclick="approve(${i})">Approve</button>`;
        list.appendChild(div);
    });
    document.getElementById('admin-modal').classList.remove('hidden');
};

window.approve = (i) => {
    const dep = pendingDeposits[i]; dep.status = 'approved';
    balanceManager.add(dep.tokens); localStorage.setItem('pending_deposits', JSON.stringify(pendingDeposits));
    document.getElementById('admin-modal').classList.add('hidden');
    showToast("Approved!", "success");
};

// Initialize
updateTopBarBalance();
injectSidebarIcons();
loadView('home');
attachHomeEvents();
