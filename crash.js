export const CrashHTML = `
<div class="game-view-container crash-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <input type="number" id="crash-bet" value="10">
            </div>
            <div class="input-group">
                <label>Auto Cashout</label>
                <input type="number" id="crash-auto" value="2.0" step="0.1">
            </div>
            <button id="crash-play" class="btn-primary full-width">Bet</button>
            <button id="crash-cashout" class="btn-highlight full-width hidden">Cashout</button>
        </div>
    </div>
    <div class="game-canvas-wrapper">
        <div class="multiplier-display" id="crash-multiplier">1.00x</div>
        <canvas id="crash-canvas"></canvas>
    </div>
</div>
`;

export function initCrash(balanceManager) {
    const canvas = document.getElementById('crash-canvas');
    const ctx = canvas.getContext('2d');
    const multDisp = document.getElementById('crash-multiplier');
    const playBtn = document.getElementById('crash-play');
    const cashoutBtn = document.getElementById('crash-cashout');

    let gameState = 'waiting'; // waiting, running, crashed
    let multiplier = 1.0;
    let startTime;
    let crashPoint;
    let currentBet = 0;
    let animationId;

    function resize() {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    function startGame() {
        const bet = parseFloat(document.getElementById('crash-bet').value);
        if (isNaN(bet) || bet <= 0 || bet > balanceManager.getBalance()) return;

        balanceManager.deduct(bet);
        currentBet = bet;
        gameState = 'running';
        multiplier = 1.0;
        startTime = Date.now();

        // Exponentially distributed crash point
        // 1.00 crash is possible
        const houseEdge = 0.03;
        crashPoint = Math.max(1, 0.99 / (1 - Math.random()));
        if (Math.random() < houseEdge) crashPoint = 1.00;

        playBtn.classList.add('hidden');
        cashoutBtn.classList.remove('hidden');

        animate();
    }

    function animate() {
        if (gameState !== 'running') return;

        const elapsed = (Date.now() - startTime) / 1000;
        // Multiplier formula: e^(0.06 * seconds)
        multiplier = Math.pow(Math.E, 0.06 * elapsed);

        if (multiplier >= crashPoint) {
            crash();
            return;
        }

        multDisp.textContent = multiplier.toFixed(2) + 'x';
        drawGraph();
        animationId = requestAnimationFrame(animate);
    }

    function drawGraph() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 5;
        ctx.beginPath();

        // Basic growth curve
        const curve = (t) => Math.pow(t, 2);
        const points = 50;
        const w = canvas.width;
        const h = canvas.height;

        for (let i = 0; i <= points; i++) {
            const x = (i / points) * w;
            const y = h - (curve(i / points) * (h * 0.8)) - 50;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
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
        gameState = 'waiting'; // Set to waiting so animate stops
        playBtn.classList.remove('hidden');
        cashoutBtn.classList.add('hidden');
        alert(\`Cashed out at \${multiplier.toFixed(2)}x! Won \${winAmount.toFixed(2)}\`);
    }

    playBtn.onclick = startGame;
    cashoutBtn.onclick = cashout;
}
