export const BlackjackHTML = `
<div class="game-view-container blackjack-game">
    <div class="game-sidebar">
        <div class="bet-controls">
            <div class="input-group">
                <label>Bet Amount</label>
                <input type="number" id="bj-bet" value="10">
            </div>
            <button id="bj-play" class="btn-primary full-width">Deal</button>
            <div id="bj-actions" class="hidden">
                <button id="bj-hit" class="btn-primary full-width" style="margin-bottom: 10px">Hit</button>
                <button id="bj-stand" class="btn-secondary full-width">Stand</button>
            </div>
        </div>
    </div>
    <div class="game-board-wrapper blackjack-table">
        <div class="dealer-area">
            <h4>Dealer</h4>
            <div id="dealer-cards" class="hand"></div>
            <div id="dealer-score" class="score"></div>
        </div>
        <div class="player-area">
            <h4>You</h4>
            <div id="player-cards" class="hand"></div>
            <div id="player-score" class="score"></div>
        </div>
    </div>
</div>
`;

export function initBlackjack(balanceManager) {
    const playBtn = document.getElementById('bj-play');
    const actions = document.getElementById('bj-actions');
    const hitBtn = document.getElementById('bj-hit');
    const standBtn = document.getElementById('bj-stand');
    const pCards = document.getElementById('player-cards');
    const dCards = document.getElementById('dealer-cards');
    const pScoreDisp = document.getElementById('player-score');
    const dScoreDisp = document.getElementById('dealer-score');

    let deck = [];
    let playerHand = [];
    let dealerHand = [];
    let currentBet = 0;

    function createDeck() {
        const suits = ['♠', '♥', '♦', '♣'];
        const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
        deck = [];
        for (let s of suits) {
            for (let v of values) {
                deck.push({ suit: s, val: v });
            }
        }
        deck = deck.sort(() => Math.random() - 0.5);
    }

    function getVal(card) {
        if (['J', 'Q', 'K'].includes(card.val)) return 10;
        if (card.val === 'A') return 11;
        return parseInt(card.val);
    }

    function calcScore(hand) {
        let score = hand.reduce((s, c) => s + getVal(c), 0);
        let aces = hand.filter(c => c.val === 'A').length;
        while (score > 21 && aces > 0) {
            score -= 10;
            aces--;
        }
        return score;
    }

    function renderHand(hand, element, hideFirst = false) {
        element.innerHTML = '';
        hand.forEach((c, i) => {
            const div = document.createElement('div');
            div.className = 'playing-card';
            if (hideFirst && i === 0) {
                div.textContent = '?';
                div.classList.add('hidden-card');
            } else {
                div.textContent = c.val + c.suit;
                if (['♥', '♦'].includes(c.suit)) div.style.color = '#ef4444';
            }
            element.appendChild(div);
        });
    }

    playBtn.onclick = () => {
        const bet = parseFloat(document.getElementById('bj-bet').value);
        if (bet > balanceManager.getBalance()) return;

        balanceManager.deduct(bet);
        currentBet = bet;
        createDeck();
        playerHand = [deck.pop(), deck.pop()];
        dealerHand = [deck.pop(), deck.pop()];

        playBtn.classList.add('hidden');
        actions.classList.remove('hidden');

        renderHand(playerHand, pCards);
        renderHand(dealerHand, dCards, true);
        pScoreDisp.textContent = calcScore(playerHand);
        dScoreDisp.textContent = '?';

        if (calcScore(playerHand) === 21) stand();
    };

    hitBtn.onclick = () => {
        playerHand.push(deck.pop());
        renderHand(playerHand, pCards);
        const s = calcScore(playerHand);
        pScoreDisp.textContent = s;
        if (s > 21) endGame('Bust! You lost.');
    };

    standBtn.onclick = stand;

    function stand() {
        actions.classList.add('hidden');
        while (calcScore(dealerHand) < 17) {
            dealerHand.push(deck.pop());
        }
        renderHand(dealerHand, dCards);
        const ds = calcScore(dealerHand);
        const ps = calcScore(playerHand);
        dScoreDisp.textContent = ds;

        if (ds > 21 || ps > ds) endGame('You won!', true);
        else if (ps < ds) endGame('Dealer wins.');
        else endGame('Push (Tie).', false, true);
    }

    function endGame(msg, win = false, push = false) {
        alert(msg);
        if (win) balanceManager.add(currentBet * 2);
        if (push) balanceManager.add(currentBet);
        playBtn.classList.remove('hidden');
        actions.classList.add('hidden');
    }
}
