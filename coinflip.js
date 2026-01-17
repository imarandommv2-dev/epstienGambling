export const CoinFlipHTML = `
<div class="game-view-container coinflip-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <input type="number" id="coin-bet" value="10">
            </div>
            <div class="coin-sides">
                <button class="side-btn active" data-side="heads">Heads (x1.95)</button>
                <button class="side-btn" data-side="tails">Tails (x1.95)</button>
            </div>
            <button id="coin-play" class="btn-primary full-width">Flip</button>
        </div>
    </div>
    <div class="game-board-wrapper">
        <div id="coin" class="coin">
            <div class="heads">🪙</div>
            <div class="tails">🪙</div>
        </div>
    </div>
</div>
`;

export function initCoinFlip(balanceManager) {
    const coin = document.getElementById('coin');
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
        if (bet > balanceManager.getBalance()) return;

        balanceManager.deduct(bet);
        const result = Math.random() < 0.5 ? 'heads' : 'tails';

        coin.style.animation = 'flip 1s ease-out';
        setTimeout(() => {
            coin.style.animation = '';
            if (result === selectedSide) {
                balanceManager.add(bet * 1.95);
                alert("You won!");
            } else {
                alert("You lost.");
            }
        }, 1000);
    };
}
