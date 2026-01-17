export const KenoHTML = `
<div class="game-view-container keno-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <input type="number" id="keno-bet" value="10">
            </div>
            <div id="keno-stats" class="game-stats">
                <p>Selected: <span id="keno-count">0</span>/10</p>
            </div>
            <button id="keno-play" class="btn-primary full-width">Bet</button>
        </div>
    </div>
    <div class="game-board-wrapper">
        <div id="keno-grid" class="keno-grid"></div>
    </div>
</div>
`;

export function initKeno(balanceManager) {
    const grid = document.getElementById('keno-grid');
    const playBtn = document.getElementById('keno-play');
    const countDisp = document.getElementById('keno-count');
    let selected = [];

    for (let i = 1; i <= 40; i++) {
        const btn = document.createElement('div');
        btn.className = 'keno-number';
        btn.textContent = i;
        btn.onclick = () => {
            if (selected.includes(i)) {
                selected = selected.filter(n => n !== i);
                btn.classList.remove('active');
            } else if (selected.length < 10) {
                selected.push(i);
                btn.classList.add('active');
            }
            countDisp.textContent = selected.length;
        };
        grid.appendChild(btn);
    }

    playBtn.onclick = () => {
        if (selected.length === 0) return alert("Select numbers first!");
        const bet = parseFloat(document.getElementById('keno-bet').value);
        if (bet > balanceManager.getBalance()) return;

        balanceManager.deduct(bet);

        const drawn = [];
        while (drawn.length < 10) {
            const r = Math.floor(Math.random() * 40) + 1;
            if (!drawn.includes(r)) drawn.push(r);
        }

        const hits = selected.filter(n => drawn.includes(n)).length;

        // Highlight logic
        document.querySelectorAll('.keno-number').forEach(el => {
            el.classList.remove('hit', 'miss');
            const n = parseInt(el.textContent);
            if (drawn.includes(n)) {
                if (selected.includes(n)) el.classList.add('hit');
                else el.classList.add('miss');
            }
        });

        const multipliers = [0, 0, 1.5, 3, 5, 10, 25, 50, 100, 250, 500];
        const mult = multipliers[hits] || 0;

        if (mult > 0) {
            balanceManager.add(bet * mult);
            alert(`Hit ${hits} numbers! Won ${(bet * mult).toFixed(2)}`);
        } else {
            alert(`Hit ${hits} numbers. Try again!`);
        }
    };
}
