function dibujarEstructura(x1, y1, x2, y2, width, ctx) {
    ctx.beginPath();
    ctx.strokeStyle = "#8B5A2B";
    ctx.lineWidth = width;
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
}

function dibujarCabeza(ctx) {
    ctx.beginPath();
    ctx.arc(270, 190, 28, 0, Math.PI * 2);
    ctx.fillStyle = "#000000";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();

    //Ojo iz
    ctx.beginPath();
    ctx.arc(260, 187, 8, 0, Math.PI * 2); 
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(260, 183, 4, 0, Math.PI * 2); 
    ctx.fillStyle = "#000000";
    ctx.fill();
    //Ojo de
    ctx.beginPath();
    ctx.arc(280, 187, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(280, 183, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#000000";
    ctx.fill();
    //Boca
    ctx.beginPath();
    ctx.arc(270, 210, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.stroke(); 
}

function dibujarSombrero(ctx) {
    ctx.fillStyle = "#B85F21";
    ctx.beginPath();
    ctx.ellipse(270, 170, 50, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(240, 160);
    ctx.lineTo(300, 160);
    ctx.lineTo(290, 130);
    ctx.lineTo(250, 135);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#000000";
    ctx.fillRect(240, 158, 60, 6);
}

function dibujarCuerpo(ctx) {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(270, 230);
    ctx.lineTo(270, 310);
    ctx.stroke();
    ctx.strokeStyle = "#2A3A54";
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(270, 285);
    ctx.lineTo(270, 310);
    ctx.stroke();
    ctx.fillStyle = "#7A3E1F";
    ctx.fillRect(262.5, 290, 15, 6);
    ctx.fillStyle = "#858382";
    ctx.fillRect(266.5, 290, 7, 7);
}

function dibujarBrazoIz(ctx) {
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(270, 230);
    ctx.lineTo(220, 270);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(220, 270, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#000000";
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(270, 230);
    ctx.lineTo(250, 246);
    ctx.stroke();
    ctx.beginPath();
}

function dibujarBrazoDe(ctx) {
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(270, 230);
    ctx.lineTo(320, 270);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(320, 270, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#000000";
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(270, 230);
    ctx.lineTo(290, 246);
    ctx.stroke();
    ctx.beginPath();
}

function dibujarPiernaIz(ctx) {
    ctx.strokeStyle = "#2A3A54";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(268, 300);
    ctx.lineTo(240, 350);
    ctx.stroke();
}

function dibujarPiernaDe(ctx) {
    ctx.strokeStyle = "#2A3A54";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(272, 300);
    ctx.lineTo(300, 350);
    ctx.stroke();
}

function dibujarCabezaX(ctx) {     
    ctx.beginPath();         
    ctx.arc(270, 190, 28, 0, Math.PI * 2);         
    ctx.fillStyle = "#000000";         
    ctx.fill();         
    ctx.strokeStyle = "#000000";         
    ctx.stroke();          

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(252, 179);
    ctx.lineTo(268, 195);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(268, 179);
    ctx.lineTo(252, 195);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(272, 179);
    ctx.lineTo(288, 195); 
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(288, 179); 
    ctx.lineTo(272, 195); 
    ctx.stroke();
    
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(270, 200, 12, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
}

// Dibujo completo cuando pierde xxx
function dibujarPersonaCompleta(ctx) {
    dibujarCabeza(ctx);
    dibujarCuerpo(ctx);
    dibujarBrazoIz(ctx);
    dibujarBrazoDe(ctx);
    dibujarPiernaIz(ctx);
    dibujarPiernaDe(ctx);
    dibujarCabezaX(ctx); 
    dibujarSombrero(ctx);
}


// Dibuja la escena 
function dibujarEscena(partesParaMostrar, juegoTerminado = false) {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0,0,canvas.width,canvas.height);

    const bgGradient = ctx.createLinearGradient(0, 0, 400, 420);
    bgGradient.addColorStop(0, "#87CEEB");
    bgGradient.addColorStop(1, "#E0F6FF");
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, 400, 420);

    dibujarEstructura(60, 380, 200, 380, 30, ctx); 
    dibujarEstructura(100, 380, 100, 50, 25, ctx); 
    dibujarEstructura(100, 50, 270, 50, 22, ctx);  
    dibujarEstructura(100, 140, 160, 50, 18, ctx);

    ctx.fillStyle = "#696969";
    ctx.beginPath();
    ctx.arc(270, 50, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 8;
    const ropeGradient = ctx.createLinearGradient(270, 50, 270, 160);
    ropeGradient.addColorStop(0, "#DEB887");
    ropeGradient.addColorStop(1, "#8B7355");
    
    for (let j = 0; j < 3; j++) {
        ctx.beginPath();
        ctx.strokeStyle = ropeGradient;
        ctx.moveTo(270, 50);
        for (let i = 0; i < 22; i++) {
            let offset = (i % 2 === 0 ? -3 : 3) + j - 1;
            ctx.lineTo(270 + offset, 70 + i * 5);
        }
        ctx.stroke();
    }

    if (juegoTerminado && errores >= maxMistakes) {
        dibujarPersonaCompleta(ctx);
        return;
    }

    const parts = [ dibujarCabeza, dibujarCuerpo, dibujarBrazoIz, dibujarBrazoDe, dibujarPiernaIz, dibujarPiernaDe, dibujarCabezaX ];
    for (let i = 0; i < partesParaMostrar && i < parts.length; i++) {
        parts[i](ctx);
    }
    
    if (partesParaMostrar >= 1) {
        dibujarSombrero(ctx);
    }
}

let Config = null;
let palabraSecreta = "";
let palabraSecretaRevelada = [];
let letrasUsadas = new Set();
let errores = 0;
let maxMistakes = 7;
let gamesWon = 0;
let gamesPlayed = 0;


const wordDisplay = document.getElementById('wordDisplay');
const keyboardDiv = document.getElementById('keyboard');
const usedDiv = document.getElementById('usedLetters');
const remainingSpan = document.getElementById('remaining');
const statusMsg = document.getElementById('statusMsg');
const guessInput = document.getElementById('guessInput');
const tryWordBtn = document.getElementById('tryWordBtn');
const resetBtn = document.getElementById('resetBtn');
const gamesWonSpan = document.getElementById('gamesWon');
const gamesPlayedSpan = document.getElementById('gamesPlayed');
const difficultyInfo = document.getElementById('difficultyInfo'); 

function initializeGame() {
    currentConfig = getCurrentModeConfig();
    maxMistakes = currentConfig.maxMistakes;
    
    if (difficultyInfo) {
        difficultyInfo.innerHTML = `
            <h3>Modo: ${currentConfig.name}</h3>
            <p>${currentConfig.description}</p>
        `;
    }
    
    const pageTitle = document.querySelector('h1');
    if (pageTitle) {
        pageTitle.textContent = `Ahorcado - Modo ${currentConfig.name}`;
    }
}

function pickWord() {
    const words = currentConfig.words;
    const idx = Math.floor(Math.random() * words.length);
    return words[idx];
}

function startGame() {
    palabraSecreta = pickWord().toUpperCase();
    palabraSecretaRevelada = Array.from(palabraSecreta).map(ch => (ch === ' ' ? ' ' : '_'));
    letrasUsadas = new Set();
    errores = 0;
    remainingSpan.textContent = maxMistakes - errores;
    statusMsg.textContent = "";
    statusMsg.className = "status-message";
    renderWord();
    renderUsed();
    buildKeyboard();
    dibujarEscena(errores);
    guessInput.value = "";
    guessInput.disabled = false;   
    tryWordBtn.disabled = false;
    enableAllKeys(true);
}

function renderWord() {
    wordDisplay.textContent = palabraSecretaRevelada.join(' ');
}

function renderUsed() {
    if (letrasUsadas.size === 0) {
        usedDiv.textContent = "Ninguna letra usada aún";
    } else {
        usedDiv.textContent = Array.from(letrasUsadas).join(' ');
    }
}

function buildKeyboard() {
    keyboardDiv.innerHTML = "";
    const letters = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    for (let ch of letters) {
        const btn = document.createElement('div');
        btn.className = 'tecla';
        btn.textContent = ch;
        btn.dataset.letter = ch;
        btn.addEventListener('click', () => onLetterClick(ch, btn));
        keyboardDiv.appendChild(btn);
    }
}

function disableKeyButton(letter) {
    const btn = Array.from(document.querySelectorAll('.tecla')).find(b=>b.dataset.letter===letter);
    if (btn) {
        btn.classList.add('deshabilitar');
        btn.style.pointerEvents = 'none';
    }
}

function enableAllKeys(enable) {
    const buttons = document.querySelectorAll('.tecla');
    buttons.forEach(b=>{
        if (enable) {
            b.classList.remove('deshabilitar');
            b.style.pointerEvents = '';
        } else {
            b.classList.add('deshabilitar');
            b.style.pointerEvents = 'none';
        }
    });
}


function onLetterClick(letter, btnElement) {
    if (letrasUsadas.has(letter)) return;
    letrasUsadas.add(letter);
    disableKeyButton(letter); 
    renderUsed(); 
    if (palabraSecreta.includes(letter)) {
        for (let i = 0; i < palabraSecreta.length; i++) {
            if (palabraSecreta[i] === letter) palabraSecretaRevelada[i] = letter;
        }
        renderWord(); 
        checkWin(); 
    } else {
        errores++;
        remainingSpan.textContent = maxMistakes - errores;
        dibujarEscena(errores);
        checkLose();
    }
}

function checkWin() {
    if (!palabraSecretaRevelada.includes('_')) {
        gamesWon++;
        gamesPlayed++;
        gamesWonSpan.textContent = gamesWon;
        gamesPlayedSpan.textContent = gamesPlayed;
        statusMsg.textContent = "¡FELICIDADES! ¡GANASTE!";
        statusMsg.className = "mensaje mensaje-victoria";
        enableAllKeys(false);
        createCelebration();
    }
}

function checkLose() {
    if (errores >= maxMistakes) {
        gamesPlayed++; 
        gamesPlayedSpan.textContent = gamesPlayed; 
        statusMsg.textContent = `PERDISTE. La palabra era: ${palabraSecreta}`; 
        statusMsg.className = "mensaje mensaje-derrota"; 
        revealAll();
        enableAllKeys(false); 
        dibujarEscena(errores, true);
    }
}

function revealAll() {
    for (let i=0;i<palabraSecreta.length;i++){
        palabraSecretaRevelada[i] = palabraSecreta[i];
    }
    renderWord();
}

function createCelebration() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.background = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7'][Math.floor(Math.random() * 5)];
            confetti.style.zIndex = '1000';
            confetti.style.borderRadius = '50%';
            confetti.style.animation = 'float 3s linear forwards';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 100);
    }
}

tryWordBtn.addEventListener('click', ()=>{
    const guess = guessInput.value.trim().toUpperCase();
    if (!guess) return;
    if (guess === palabraSecreta) {
        palabraSecretaRevelada = Array.from(palabraSecreta);
        renderWord();
        checkWin();
    } else {      
        errores = maxMistakes;
        remainingSpan.textContent = 0;
        dibujarEscena(errores, true);
        letrasUsadas.add(guess);
        renderUsed();
        checkLose();
    }

    guessInput.disabled = true;
    tryWordBtn.disabled = true;
    guessInput.value = "";
});

resetBtn.addEventListener('click', startGame);

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        tryWordBtn.click();
    }
});

window.onload = () => {
    initializeGame();
    startGame();
};