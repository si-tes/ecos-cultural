const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let gameState = 'MENU'; 
const regionsSequence = ['china', 'egito', 'brasil'];
let currentRegionIndex = 0;

let keys = {};
let justPressed = {};
let justClicked = false; 

let player;
let boss;
let floorPlatform;

let currentQuizQuestions = [];
let currentQuestionIndex = 0;
let regionCorrectAnswers = 0; 
let currentTimerId = null; // >>> MODIFICAÇÃO: Inserido ID global do relógio de 10s <<<
let timeSeconds = 10;

const heartsContainer = document.getElementById('player-hearts'); // >>> MODIFICAÇÃO: Referencia da vida em corações <<<

const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    bossWarn: document.getElementById('boss-warn-screen'), // Adicionado nova tela
    hud: document.getElementById('hud'),
    gameOver: document.getElementById('game-over-screen'),
    victory: document.getElementById('victory-screen')
};

// Modals Externos Referencias
const helpBtn = document.getElementById('help-btn');
const helpModal = document.getElementById('help-modal');
const closeHelpBtn = document.getElementById('close-help-btn');

const quizFeedback = document.getElementById('quiz-feedback');
const quizIcon = document.getElementById('quiz-icon-feedback');
const quizTimeLabel = document.getElementById('quiz-time-number');

// Listeners padroes
window.addEventListener('keydown', (e) => {
    if (!keys[e.key]) justPressed[e.key] = true;
    keys[e.key] = true;
    if(e.key === ' ') e.preventDefault();
});
window.addEventListener('keyup', (e) => { keys[e.key] = false; });
window.addEventListener('mousedown', e => {
    if (e.button === 0 && gameState === 'COMBAT') justClicked = true;
});


// >>> MODIFICAÇÃO: Listener do Botão de Dúvida / Como Funciona <<<
helpBtn.addEventListener('click', () => {
    // Só funciona no Menu ou Quiz fora de loop intenso, pra nao pausar qnd n deveria
    if (gameState === 'MENU' || gameState === 'QUIZ') {
        helpModal.classList.remove('hidden');
    }
});
closeHelpBtn.addEventListener('click', () => {
    helpModal.classList.add('hidden');
});


document.querySelectorAll('.btn-diff').forEach(btn => {
    btn.addEventListener('click', (e) => {
        let selectedDiff = e.target.getAttribute('data-diff');
        Difficulty.set(selectedDiff);
        currentRegionIndex = 0;
        startRegionSequence();
    });
});

document.getElementById('boss-warn-btn').addEventListener('click', () => {
    startCombat();
});
document.getElementById('restart-btn').addEventListener('click', () => startRegionSequence());
document.getElementById('menu-btn').addEventListener('click', () => switchScreen('start'));

function switchScreen(activeKey) {
    Object.values(screens).forEach(s => s.classList.add('hidden'));
    if(screens[activeKey]) screens[activeKey].classList.remove('hidden');
}


function startRegionSequence() {
    let region = regionsSequence[currentRegionIndex];
    if(!region) {
        showVictoryScreenDynamic(); // >>> MODIFICAÇÃO: Chamando o novo final personalizado <<<
        return;
    }
    
    gameState = 'QUIZ';
    switchScreen('quiz');
    
    currentQuizQuestions = [...QuizData[region][Difficulty.current]];
    currentQuestionIndex = 0;
    regionCorrectAnswers = 0; 
    
    document.getElementById('quiz-region-title').innerText = "Região: " + region.toUpperCase();
    
    showNextQuestion();
}

function showNextQuestion() {
    if (currentQuestionIndex >= 3) {
        showBossWarnAndHumorInfo(); // >>> MODIFICAÇÃO: Tela intermitente para revelar se boss ta feliz ou nao!
        return;
    }

    let qData = currentQuizQuestions[currentQuestionIndex];
    document.getElementById('quiz-counter').innerText = `Pergunta ${currentQuestionIndex + 1}/3`;
    document.getElementById('quiz-question').innerText = qData.q;
    
    let optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    qData.options.forEach((opt, idx) => {
        let btn = document.createElement('button');
        btn.className = 'btn quiz-btn';
        btn.innerText = opt;
        btn.onclick = () => answerQuestion(idx, qData.ans);
        optionsContainer.appendChild(btn);
    });

    // >>> MODIFICAÇÃO: Inicio Contagem dos 10 Segundos <<<
    startQuizTimer(qData);
}

function startQuizTimer(qData) {
    clearInterval(currentTimerId);
    timeSeconds = 10;
    quizTimeLabel.innerText = timeSeconds;
    
    currentTimerId = setInterval(() => {
        timeSeconds--;
        quizTimeLabel.innerText = timeSeconds;
        
        if (timeSeconds <= 0) {
            clearInterval(currentTimerId);
            // Time Out - Considera Errado com código -1!
            answerQuestion(-1, qData.ans);
        }
    }, 1000);
}

// >>> MODIFICAÇÃO: Processando a tela visual de 1.5s mostrando Vistinho e X <<<
function answerQuestion(selectedIdx, correctIdx) {
    clearInterval(currentTimerId); // Trava o tempo
    
    let hit = (selectedIdx === correctIdx);
    if (hit) {
        regionCorrectAnswers++; 
        quizIcon.innerText = "✔️ CERTO!";
        quizIcon.style.color = "#2ecc71";
    } else {
        quizIcon.innerText = "❌ ERRADO!";
        quizIcon.style.color = "#e74c3c";
    }

    // Tela escura gigante sobre a div quiz
    quizFeedback.classList.remove('hidden');

    // Espera obrigatória de 1,5 segundos visual antes da proxima pergunta
    setTimeout(() => {
        quizFeedback.classList.add('hidden');
        currentQuestionIndex++;
        showNextQuestion();
    }, 1500); 
}


// >>> MODIFICAÇÃO: Função da tela intersecção de humor de chefes <<<
function showBossWarnAndHumorInfo() {
    gameState = 'BOSSWARN';
    switchScreen('bossWarn');
    
    let bossName = regionsSequence[currentRegionIndex];
    if (bossName === 'china') bossName = "Dragão";
    if (bossName === 'egito') bossName = "Anúbis";
    if (bossName === 'brasil') bossName = "Tupã";
    
    let isAngry = (regionCorrectAnswers === 3);
    
    let bossWarnTitle = document.getElementById('boss-warn-title');
    if (isAngry) {
        bossWarnTitle.innerHTML = `VOCÊ GABARITOU!<br/><span style="color:red">O Chefe ${bossName} está espantado com sua inteligência e agora FICOU COM RAIVA! Ele atirará sem piedade!</span>`;
    } else {
        bossWarnTitle.innerHTML = `VOCÊ ERROU NA HISTÓRIA!<br/><span style="color:SpringGreen">O Chefe ${bossName} está FELIZ e te subestima. Ele pegará mais leve nos tiros.</span>`;
    }
}


function startCombat() {
    let region = regionsSequence[currentRegionIndex];
    gameState = 'COMBAT';
    switchScreen('hud'); // Garante que a barra de vida apareça

    let isAngry = (regionCorrectAnswers === 3);
    
    // >>> MODIFICAÇÃO: Aplicando as Imagens de Fundo Reais baseadas na pasta `imagens/cenario fixo/` <<<
    // A propriedade url carrega o caminho do projeto usando syntax de CSS
    if (region === 'china') {
        canvas.style.background = 'url("imagens/cenario fixo/cenariodragãocelestial.jpeg") no-repeat center center';
    } else if (region === 'egito') {
        canvas.style.background = 'url("imagens/cenario fixo/cenarioarius.jpeg") no-repeat center center';
    } else if (region === 'brasil') {
        canvas.style.background = 'url("imagens/cenario fixo/cenariotupã.jpeg") no-repeat center center';
    }
    // Faz a imagem preencher todo o tamanho da tela (800x600)
    canvas.style.backgroundSize = 'cover';

    player = new Player(100, 480);
    player.resetHp(); 
    
    isAngry = (regionCorrectAnswers === 3);
    boss = new Boss(region, isAngry);
    
    floorPlatform = new Platform(0, 580, 800, 20);
    
    if(!window.loopActive) {
        window.loopActive = true;
        requestAnimationFrame(gameLoop);
    }
}

// >>> MODIFICAÇÃO: Criação das Telas Finais Customizadas baseado na Dificuldade <<<
function showVictoryScreenDynamic() {
    gameState = 'VICTORY';
    switchScreen('victory');
    
    const vicTitle = document.getElementById('victory-title');
    const vicDesc = document.getElementById('victory-desc');
    let diff = Difficulty.current;
    
    if (diff === 'easy') {
        vicTitle.innerText = "FÁCIL SUPERADO - PARABÉNS!";
        vicDesc.innerText = "Você defendeu a história das 3 Grandes Nações. Simples mas gratificante!";
    } else if (diff === 'medium') {
        vicTitle.innerText = "VITÓRIA EXCELENTE";
        vicDesc.innerText = "Excelente precisão de esquiva e conhecimento histórico. A Cultura sorri pra você!";
    } else if (diff === 'hard') {
        vicTitle.innerText = "VOCÊ É UMA LENDA, UM DEUS HISTORIADOR!";
        vicDesc.innerText = "Nós duvidamos... mas você SOBREVIVEU! Venceu todos os desafios Hitkill absurdos dos Bosses Frenéticos com Raiva e desvandou toda Cultura Antiga global. Parabéns Infinito!!";
    }
}


function updateHUD() {
    if(player) {
        // >>> MODIFICAÇÃO: Geração dinâmica de emojis textuais dos 12 Corações! 🖤💛❤️
        if(heartsContainer) {
            let html = '';
            for(let i = 1; i <= player.maxHp; i++) {
                if (player.hp >= i) {
                    html += '❤️'; // Coração Cheio
                } else if (player.hp > i - 1) {
                    html += '💔'; // Coração Partido / Meio (Representa os 0.5 de dano do Fácil)
                } else {
                    html += '🖤'; // Coração Vazio
                }
            }
            heartsContainer.innerHTML = html;
        }

        if(player.hp <= 0 && gameState === 'COMBAT') {
            gameState = 'GAMEOVER';
            switchScreen('gameOver');
        }
    }
    if(boss && boss.hp <= 0 && gameState === 'COMBAT') {
        currentRegionIndex++;
        gameState = 'WAIT';
        setTimeout(() => startRegionSequence(), 1000); 
    }
}

function gameLoop() {
    if (gameState === 'COMBAT') {
        ctx.clearRect(0, 0, canvas.width, canvas.height); 
        
        player.handleInput(keys, justPressed);
        player.handleAttack(justClicked, boss);
        player.update([floorPlatform]);
        boss.update(player);
        
        floorPlatform.draw(ctx);
        boss.draw(ctx);
        player.draw(ctx);
        
        updateHUD();
    }
    
    justPressed = {};
    justClicked = false;
    requestAnimationFrame(gameLoop);
}
