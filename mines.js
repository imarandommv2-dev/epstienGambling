export const MinesHTML = `
<div class="game-view-container mines-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <div class="number-input">
                    <input type="number" id="mines-bet" value="10" step="1">
                    <div class="quick-bets">
                        <button class="half-bet">1/2</button>
                        <button class="double-bet">x2</button>
                    </div>
                </div>
            </div>
            <div class="input-group">
                <label>Mines</label>
                <select id="mines-count">
                    <option value="1">1</option>
                    <option value="3" selected>3</option>
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="24">24</option>
                </select>
            </div>
            <button id="mines-play" class="btn-primary full-width">Bet</button>
            <button id="mines-cashout" class="btn-highlight full-width hidden">Cashout (0.00)</button>
        </div>
        <div class="game-stats">
            <div class="stat-item">
                <span>Next Multiplier</span>
                <span id="next-mult">1.2x</span>
            </div>
        </div>
    </div>
    <div class="game-board-wrapper">
        <div id="mines-grid" class="mines-grid">
            <!-- 25 squares -->
        </div>
    </div>
</div>
`;

export function initMines(balanceManager) {
    const grid = document.getElementById('mines-grid');
    const playBtn = document.getElementById('mines-play');
    const cashoutBtn = document.getElementById('mines-cashout');
    const betInput = document.getElementById('mines-bet');
    const minesSelect = document.getElementById('mines-count');
    const nextMultDisp = document.getElementById('next-mult');

    let gameState = 'idle'; // idle, playing, ended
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

    function calculateMultiplier(minesCount, revealedCount) {
        // Simple fair-ish multiplier formula: (Total / Remainder) * (1 - HouseEdge)
        let n = 25;
        let m = minesCount;
        let r = revealedCount;

        // Combinations: C(n, r) / C(n-m, r)
        function combinations(n, k) {
            if (k > n) return 0;
            if (k === 0 || k === n) return 1;
            let res = 1;
            for (let i = 1; i <= k; i++) {
                res = res * (n - i + 1) / i;
            }
            return res;
        }

        const totalWays = combinations(n, r);
        const winningWays = combinations(n - m, r);
        const houseEdge = 0.03;

        return (totalWays / winningWays) * (1 - houseEdge);
    }

    function startGame() {
        const bet = parseFloat(betInput.value);
        if (isNaN(bet) || bet <= 0 || bet > balanceManager.getBalance()) {
            alert("Invalid bet amount");
            return;
        }

        const mCount = parseInt(minesSelect.value);
        balanceManager.deduct(bet);
        currentBet = bet;
        gameState = 'playing';
        revealed = [];
        currentMultiplier = 1;

        // Generate Mines
        mines = [];
        while (mines.length < mCount) {
            let r = Math.floor(Math.random() * 25);
            if (!mines.includes(r)) mines.push(r);
        }

        playBtn.classList.add('hidden');
        cashoutBtn.classList.remove('hidden');
        cashoutBtn.disabled = true;
        updateStats();

        document.querySelectorAll('.mine-tile').forEach(t => {
            t.className = 'mine-tile';
            t.innerHTML = '';
        });
    }

    function handleTileClick(index) {
        if (gameState !== 'playing' || revealed.includes(index)) return;

        revealed.push(index);
        const tile = grid.children[index];

        if (mines.includes(index)) {
            gameOver(false);
        } else {
            tile.classList.add('revealed-gem');
            tile.innerHTML = '💎';
            currentMultiplier = calculateMultiplier(parseInt(minesSelect.value), revealed.length);
            cashoutBtn.disabled = false;
            updateStats();

            if (revealed.length + mines.length === 25) {
                gameOver(true);
            }
        }
    }

    function updateStats() {
        const mCount = parseInt(minesSelect.value);
        const nextMult = calculateMultiplier(mCount, revealed.length + 1);
        nextMultDisp.textContent = nextMult.toFixed(2) + 'x';
        cashoutBtn.textContent = \`Cashout (\${(currentBet * currentMultiplier).toFixed(2)})\`;
    }

    function gameOver(win) {
        gameState = 'ended';
        playBtn.classList.remove('hidden');
        cashoutBtn.classList.add('hidden');

        // Show all mines
        mines.forEach(idx => {
            const tile = grid.children[idx];
            tile.classList.add('revealed-mine');
            tile.innerHTML = '💣';
        });

        if (win) {
            const payout = currentBet * currentMultiplier;
            balanceManager.add(payout);
            alert(\`You won \${payout.toFixed(2)} tokens!\`);
        } else {
            // Highlight the mine that lost
        }
    }

    playBtn.onclick = startGame;
    cashoutBtn.onclick = () => {
        gameOver(true);
    };

    generateGrid();
}
