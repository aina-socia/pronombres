// Vocabulary Data
const initialVocab = [
    { id: 1, chinese: '我', spanish: 'yo' },
    { id: 2, chinese: '你', spanish: 'tú' },
    { id: 3, chinese: '他', spanish: 'él' },
    { id: 4, chinese: '她', spanish: 'ella' },
    { id: 5, chinese: '您', spanish: 'usted' },
    { id: 6, chinese: '我们', spanish: 'nosotros / nosotras' },
    { id: 7, chinese: '你们', spanish: 'vosotros / vosotras' },
    { id: 8, chinese: '他们', spanish: 'ellos' },
    { id: 9, chinese: '她们', spanish: 'ellas' },
    { id: 10, chinese: '诸位', spanish: 'ustedes' },
];

// State
let cards = [...initialVocab];

// DOM Elements
const gridElement = document.getElementById('card-grid');
const btnShuffle = document.getElementById('btn-shuffle');
const btnReset = document.getElementById('btn-reset');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCards();
    attachEventListeners();
});

// Render the grid of cards
function renderCards() {
    gridElement.innerHTML = ''; // Clear existing
    
    cards.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.className = 'card group perspective-1000 w-full cursor-pointer select-none';
        cardElement.onclick = () => toggleCard(cardElement);
        
        // HTML Structure for the card
        cardElement.innerHTML = `
            <div class="card-inner">
                <!-- Front Side (Chinese) -->
                <div class="card-face card-front">
                    <div class="text-center p-4">
                        <span class="text-6xl font-bold block mb-4">${card.chinese}</span>
                        <span class="text-sm text-slate-400 uppercase tracking-widest font-semibold">点击查看西语</span>
                    </div>
                </div>

                <!-- Back Side (Spanish) -->
                <div class="card-face card-back">
                    <div class="text-center p-4">
                        <span class="text-4xl md:text-5xl font-bold block mb-4 break-words leading-tight">${card.spanish}</span>
                        <span class="text-sm text-indigo-200 uppercase tracking-widest font-semibold">点击翻回</span>
                    </div>
                </div>
            </div>
        `;
        
        gridElement.appendChild(cardElement);
    });
}

// Flip a single card
function toggleCard(element) {
    element.classList.toggle('flipped');
}

// Shuffle Logic (Fisher-Yates)
function shuffleCards() {
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    
    // Re-render and ensure all are facing front
    renderCards();
}

// Reset Logic
function resetCards() {
    const allCards = document.querySelectorAll('.card');
    allCards.forEach(card => {
        card.classList.remove('flipped');
    });
}

// Event Listeners
function attachEventListeners() {
    btnShuffle.addEventListener('click', () => {
        // Optional: slight delay to visually see the reset if they were flipped
        resetCards();
        setTimeout(shuffleCards, 150);
    });

    btnReset.addEventListener('click', resetCards);
}