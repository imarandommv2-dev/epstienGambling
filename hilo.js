export const HiLoHTML = `
<div class="game-view-container hilo-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <input type="number" id="hilo-bet" value="10">
            </div>
            <button id="hilo-play" class="btn-primary full-width">Bet</button>
            <div id="hilo-actions" class="hidden">
                <button id="hilo-higher" class="btn-primary full-width" style="margin-bottom: 10px">Higher</button>
                <button id="hilo-lower" class="btn-primary full-width" style="margin-bottom: 10px">Lower</button>
                <button id="hilo-cashout" class="btn-highlight full-width">Cashout</button>
            </div>
        </div>
    </div>
    <div class="game-board-wrapper">
        <div class="card-display">
            <div id="current-card" class="playing-card">?</div>
        </div>
    </div>
</div>
`;

export function initHiLo(balanceManager) {
    const cardDisp = document.getElementById('current-card');
    const playBtn = document.getElementById('hilo-play');
    const actions = document.getElementById('hilo-actions');
    const higherBtn = document.getElementById('hilo-higher');
    const lowerBtn = document.getElementById('hilo-lower');
    const cashoutBtn = document.getElementById('hilo-cashout');

    let currentCard = 0;
    let currentBet = 0;
    let multiplier = 1;

    const cards = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

    function drawCard() {
        const idx = Math.floor(Math.random() * 13);
        currentCard = values[idx];
        cardDisp.textContent = cards[idx];
        return currentCard;
    }

    playBtn.onclick = () => {
        const bet = parseFloat(document.getElementById('hilo-bet').value);
        if (bet > balanceManager.getBalance()) return;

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
    }

    function handleChoice(isHigher) {
        const prevValue = currentCard;
        const newValue = drawCard();

        let win = false;
        if (isHigher && newValue >= prevValue) win = true;
        if (!isHigher && newValue <= prevValue) win = true;

        if (win) {
            // Chance based multiplier (simplified)
            multiplier *= 1.5;
            updateStats();
        } else {
            alert("Lost!");
            reset();
        }
    }

    higherBtn.onclick = () => handleChoice(true);
    lowerBtn.onclick = () => handleChoice(false);

    cashoutBtn.onclick = () => {
        balanceManager.add(currentBet * multiplier);
        alert(`Won ${(currentBet * multiplier).toFixed(2)}!`);
        reset();
    };

    function reset() {
        playBtn.classList.remove('hidden');
        actions.classList.add('hidden');
        cardDisp.textContent = '?';
    }
}
