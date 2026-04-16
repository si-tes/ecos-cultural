// >>> MODIFICAÇÃO: Ajuste pesado nas métricas para diferenciar drasticamente Fácil, Médio e Difícil <<<

const Difficulty = {
    current: 'medium', // Default configurado por botões
    settings: {
        easy: {
            // >>> MODIFICAÇÃO: Vida única de 12 corações, mudando proporcionalmente a taxa do dano. <<<
            playerMaxHp: 12,
            enemySpeedMult: 1.0,  
            bossDamageMult: 0.5, // Tira MEIO coração (exato como pedido!)
            bossMoveSpeed: 0 // Facil o Boss fica parado
        },
        medium: {
            playerMaxHp: 12,
            enemySpeedMult: 1.5, // Tiros e boss mais rapidos 
            bossDamageMult: 2, // Tira DOIS corações por hit
            bossMoveSpeed: 3 // Começa a se mover verticalmente
        },
        hard: {
            playerMaxHp: 12, 
            enemySpeedMult: 2.2, // Chuva de ataques insana
            bossDamageMult: 4, // Tira QUATRO corações (3 hits e você morre!)
            bossMoveSpeed: 7 // Movimento frenético
        }
    },
    get() {
        return this.settings[this.current];
    },
    set(level) {
        if(this.settings[level]) {
            this.current = level;
            console.log("Dificuldade definida para:", level);
        }
    }
};
