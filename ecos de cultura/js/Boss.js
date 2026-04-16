// >>> MODIFICAÇÃO: Refatoração do Boss para aumentar dificuldade em Médio e Difícil, adicionando movimento e "bullet hell" direcional <<<
class Boss {
    constructor(region, angry) {
        this.x = 600;
        this.y = 350; 
        this.width = 150;
        this.height = 230;
        this.region = region;
        
        // Verifica se o jogado acertou as 3 no quiz
        this.angry = angry;
        this.color = region === 'china' ? '#c0392b' : region === 'egito' ? '#f39c12' : '#27ae60';
        this.name = region === 'china' ? 'Dragão' : region === 'egito' ? 'Anúbis' : 'Tupã';
        
        let diff = Difficulty.get();
        let healthMult = region === 'china'? 1 : region === 'egito' ? 1.5 : 2;
        this.maxHp = 100 * healthMult; // Vida maxima normal baseada em mapa
        this.hp = this.maxHp;
        
        this.projectiles = [];
        this.attackTimer = 0;
        
        // Cadencia veloz do ataque 
        let angryMultiplier = this.angry ? 0.6 : 1.0;
        this.attackInterval = (100 * angryMultiplier) / diff.enemySpeedMult;
        
        // Nova Mecanica de Movimento Vertical do Boss
        this.verticalDir = 1;
        this.moveSpeed = diff.bossMoveSpeed; 
        this.damageAoPlayer = diff.bossDamageMult; 
        
        // >>> MODIFICAÇÃO: Imagem Visual dos 3 Bosses <<<
        this.sprite = new Image();
        if (this.region === 'brasil') {
            this.sprite.src = 'imagens/ataques do bosses/tupa/tupã.png';
        } else if (this.region === 'egito') {
            this.sprite.src = 'imagens/ataques do bosses/arius/ariusparado.png';
        } else if (this.region === 'china') {
            this.sprite.src = 'imagens/ataques do bosses/dragao celestial/dragaocelestialparado.png';
        }
    }

    update(player) {
        if(this.hp <= 0) return;
        
        // >>> MODIFICAÇÃO: Movimento do Boss no eixo Y pra não ficar estático igual uma porta <<<
        this.y += this.moveSpeed * this.verticalDir;
        if (this.y < 50 || this.y > 400) {
            this.verticalDir *= -1; // Faz ele o BoundingBox bater e voltar igual Pong
        }

        // Timer de atirar
        this.attackTimer++;
        if (this.attackTimer >= this.attackInterval) {
            this.attack(player);
            this.attackTimer = 0;
        }

        // Mover tiros em tela
        this.projectiles.forEach((p, idx) => {
            p.x += p.vx;
            p.y += p.vy;
            
            // Colisao com player (AABB padrao)
            if (p.x < player.x + player.width &&
                p.x + p.width > player.x &&
                p.y < player.y + player.height &&
                p.height + p.y > player.y) {
                    
                player.hp -= this.damageAoPlayer; // Aplica o Dano baseado na Diff (Fácil: 1, Médio: 2, Difícil: 3)
                this.projectiles.splice(idx, 1);
            }
        });
        
        // Cleanup projetil fora
        this.projectiles = this.projectiles.filter(p => (Math.abs(p.x) < 1500 && Math.abs(p.y) < 1500));
    }
    
    attack(player) {
        let diffName = Difficulty.current;
        let diffSettings = Difficulty.get();
        let originX = this.x + this.width / 2;
        let originY = this.y + this.height / 2;
        
        let targetX = player.x + player.width / 2;
        let targetY = player.y + player.height / 2;
        
        let dx = targetX - originX;
        let dy = targetY - originY;
        let dist = Math.sqrt(dx * dx + dy * dy);
        
        // Boss com raiva o tiro eh mais veloz
        let baseSpeed = this.angry ? 8 : 4; 
        baseSpeed *= diffSettings.enemySpeedMult;

        // >>> MODIFICAÇÃO: Variação de direções de ataques baseado na dificuldade (Fácil atira 1, Medio atira espalhado, Dificil atira cone infernal) <<<
        if (diffName === 'easy') {
            // Tiro único que mira onde o player tá
            this.projectiles.push({
                x: originX, y: originY,
                width: 25, height: 25,
                vx: (dx / dist) * baseSpeed,
                vy: (dy / dist) * baseSpeed,
                color: '#fff'
            });
        } 
        else if (diffName === 'medium') {
            // Tiro Duplo em Espalhamento Simples
            let vxA = (dx / dist) * baseSpeed;
            let vyA = (dy / dist) * baseSpeed;
            // Cria leve variação angular pra cima e pra baixo (Varia em offsetY da trajetoria)
            this.projectiles.push({ x: originX, y: originY, width: 20, height: 20, vx: vxA, vy: vyA - 2, color: '#f39c12' });
            this.projectiles.push({ x: originX, y: originY, width: 20, height: 20, vx: vxA, vy: vyA + 2, color: '#f39c12' });
        }
        else if (diffName === 'hard') {
            // Triplo tiro brutal tipo bala shotgun em arco
            let coreVX = (dx / dist) * baseSpeed;
            let coreVY = (dy / dist) * baseSpeed;
            this.projectiles.push({ x: originX, y: originY, width: 18, height: 18, vx: coreVX, vy: coreVY, color: 'red' }); 
            this.projectiles.push({ x: originX, y: originY, width: 18, height: 18, vx: coreVX, vy: coreVY - 4, color: 'red' });
            this.projectiles.push({ x: originX, y: originY, width: 18, height: 18, vx: coreVX, vy: coreVY + 4, color: 'red' });
            // Boss em fúria máxima no difícil pode atirar tiros diretos extras aleatorios!
            let randHit = (Math.random() * 4) - 2;
            this.projectiles.push({ x: originX, y: originY, width: 15, height: 15, vx: coreVX - 2, vy: coreVY + randHit, color: 'magenta' });
        }
    }

    takeDamage(amount) {
        this.hp -= amount;
        if (this.hp < 0) this.hp = 0;
    }

    draw(ctx) {
        if(this.hp <= 0) return;

        // >>> MODIFICAÇÃO: Desenho Espelhado Apenas para o Tupã (Brasil) <<<
        if (this.sprite && this.sprite.complete && this.sprite.naturalWidth > 0) {
            if (this.region === 'brasil') {
                ctx.save();
                ctx.translate(this.x + this.width, this.y);
                ctx.scale(-1, 1);
                ctx.drawImage(this.sprite, 0, 0, this.width, this.height);
                ctx.restore();
            } else {
                ctx.drawImage(this.sprite, this.x, this.y, this.width, this.height);
            }
        } else {
            // Corpo Backup
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
            
            ctx.fillStyle = 'black';
            ctx.beginPath();
            if (this.angry) {
                ctx.moveTo(this.x + 20, this.y + 30); ctx.lineTo(this.x + 60, this.y + 60); ctx.lineTo(this.x + 20, this.y + 60); ctx.fill();
                ctx.moveTo(this.x + 130, this.y + 30); ctx.lineTo(this.x + 90, this.y + 60); ctx.lineTo(this.x + 130, this.y + 60); ctx.fill();
            } else {
                ctx.lineWidth = 4;
                ctx.strokeStyle = '#000';
                ctx.beginPath();
                ctx.arc(this.x + 40, this.y + 50, 15, Math.PI, Math.PI * 2);
                ctx.arc(this.x + 110, this.y + 50, 15, Math.PI, Math.PI * 2);
                ctx.stroke();
            }
        }

        ctx.fillStyle = 'white';
        ctx.font = '20px Arial';
        let humorText = this.angry ? ' (COM RAIVA)' : ' (FELIZ)';
        ctx.fillText(this.name + humorText, this.x - 25, this.y - 35);

        let barWidth = this.width;
        let pct = this.hp / this.maxHp;
        ctx.fillStyle = '#444';
        ctx.fillRect(this.x, this.y - 25, barWidth, 12);
        ctx.fillStyle = '#8e44ad';
        ctx.fillRect(this.x, this.y - 25, Math.max(0, barWidth * pct), 12);

        this.projectiles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.width/2, 0, Math.PI*2);
            ctx.fill();
        });
    }
}
