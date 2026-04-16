class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 128; 
        this.height = 128;
        this.normalHeight = 128;
        
        // ================= SPRITES ESPECÍFICOS (FRAMES SOLTOS) =================
        this.frames = {
            run: [],
            jump: [],
            attack: [],
            dash: []
        };
        
        this.currentState = 'run';
        this.currentFrame = 0;
        this.frameTimer = 0;
        this.animationSpeed = 6; 

        // Aciona o carregador Dinâmico das imagens soltas da pasta e realiza a remoção de fundo magica!
        this.loadFramesDir();
        // ========================================================

        // Física e Movimentação
        this.vx = 0;
        this.vy = 0;
        this.speed = 5;
        this.jumpForce = -13;
        this.gravity = 0.6;
        this.grounded = false;
        
        // Dash System
        this.dashSpeed = 16;
        this.dashDuration = 12; 
        this.dashTimer = 0;
        this.lastDirTap = { dir: null, time: 0 };
        this.facing = 1; 
        
        this.isAttacking = 0;
        this.maxHp = Difficulty.get().playerMaxHp;
        this.hp = this.maxHp;
        
        // Agachar
        this.isCrouching = false;
    }

    loadFramesDir() {
        let basePath = 'imagens/personagem principal/atlas do personagem principal/';
        let configs = [
            { state: 'run', count: 3, prefix: 'run' },
            { state: 'jump', count: 2, prefix: 'jump' }, 
            { state: 'attack', count: 3, prefix: 'attack' }, 
            { state: 'dash', count: 2, prefix: 'desh' } 
        ];

        configs.forEach(cfg => {
            for(let i = 1; i <= cfg.count; i++) {
                let img = new Image();
                // Como as imagens já viraram PNG transparentes puro pelo remove.bg, 
                // não precisamos mais de algoritmos evasivos do Canvas e problemas com CORS!
                img.onload = () => {
                    img.isTransparent = true; // Marca direto como pronto pra render!
                };
                img.onerror = () => {
                    console.log(`Frame não encontrado: ${img.src}`);
                };
                // >>> MODIFICAÇÃO: Concatenação exata do novo nome salvo pelo usuário <<<
                img.src = `${basePath}${cfg.prefix}${i}-removebg-preview.png`;
                this.frames[cfg.state].push(img);
            }
        });
    }

    resetHp() {
        this.maxHp = Difficulty.get().playerMaxHp;
        this.hp = this.maxHp;
    }
    
    setState(newState) {
        if (this.currentState !== newState) {
            this.currentState = newState;
            this.currentFrame = 0; 
        }
    }

    updateAnim() {
        this.frameTimer++;
        if (this.frameTimer >= this.animationSpeed) {
            this.frameTimer = 0;
            let list = this.frames[this.currentState];
            if (list && list.length > 0) {
                this.currentFrame = (this.currentFrame + 1) % list.length;
            } else {
                this.currentFrame = 0;
            }
        }
    }
    
    handleInput(keys, justPressed) {
        if (this.dashTimer > 0) return; 

        if (keys['ArrowRight'] || keys['d']) {
            this.vx = this.speed;
            this.facing = 1;
        } else if (keys['ArrowLeft'] || keys['a']) {
            this.vx = -this.speed;
            this.facing = -1;
        } else {
            this.vx = 0;
        }

        if ((keys['s'] || keys['S'] || keys['ArrowDown']) && this.grounded) {
            this.vx = 0; 
            if (!this.isCrouching) {
                this.isCrouching = true;
                this.height = this.normalHeight / 2; 
                this.y += this.normalHeight / 2; 
            }
        } else {
            if (this.isCrouching) {
                this.isCrouching = false;
                this.height = this.normalHeight; 
                this.y -= this.normalHeight / 2;
            }
        }

        if ((justPressed[' '] || justPressed['w'] || justPressed['W'] || justPressed['ArrowUp']) && this.grounded && !this.isCrouching) {
            this.vy = this.jumpForce;
            this.grounded = false;
        }
        
        this.checkDoubleTapDash(justPressed);
    }

    checkDoubleTapDash(justPressed) {
        const now = performance.now();
        let currentTap = null;
        
        if (justPressed['ArrowRight'] || justPressed['d']) currentTap = 'right';
        if (justPressed['ArrowLeft'] || justPressed['a']) currentTap = 'left';

        if (currentTap) {
            if (this.lastDirTap.dir === currentTap && now - this.lastDirTap.time < 300) {
                this.dashTimer = this.dashDuration;
                this.vx = (currentTap === 'right') ? this.dashSpeed : -this.dashSpeed;
                this.vy = 0; 
                this.lastDirTap = { dir: null, time: 0 };
            } else {
                this.lastDirTap = { dir: currentTap, time: now };
            }
        }
    }

    handleAttack(justClicked, boss) {
        if (justClicked && this.isAttacking <= 0) {
            this.isAttacking = 15;
            this.setState('attack'); 

            if (boss && boss.hp > 0) {
                let range = 60;
                let hitBox = {
                    x: this.facing === 1 ? this.x + this.width : this.x - range,
                    y: this.y,
                    width: range,
                    height: this.height
                };

                if (hitBox.x < boss.x + boss.width &&
                    hitBox.x + hitBox.width > boss.x &&
                    hitBox.y < boss.y + boss.height &&
                    hitBox.y + hitBox.height > boss.y) {
                    
                    boss.takeDamage(10);
                }
            }
        }
        
        if (this.isAttacking > 0) {
            this.isAttacking--;
        }
    }

    update(platforms) {
        if (this.dashTimer > 0) {
            this.dashTimer--;
        } else {
            this.vy += this.gravity;
        }

        this.x += this.vx;
        this.y += this.vy;

        if (this.y + this.height > 580) { 
            this.y = 580 - this.height;
            this.vy = 0;
            this.grounded = true;
        }
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > 800) this.x = 800 - this.width;

        if (this.isAttacking > 0) {
            this.setState('attack');
        } else if (this.dashTimer > 0) {
            this.setState('dash');
        } else if (!this.grounded) {
            this.setState('jump');
        } else {
            if (this.vx !== 0 && !this.isCrouching) {
                this.setState('run'); 
            } else {
                this.setState('run'); 
                this.currentFrame = 0; 
            }
        }

        this.updateAnim();
    }

    draw(ctx) {
        let frameList = this.frames[this.currentState];
        
        // Verifica se há lista e se o frame atual existe e está pronto (transparente processado)
        if (frameList && frameList.length > 0) {
            let cIndex = this.currentFrame % frameList.length;
            let img = frameList[cIndex];
            
            // Tratamento contra erro 404 de imagem (Se nao axar a imagem 2, ele copia a imagem 1 da array pra n crashar e nem piscar!)
            if (img && img.complete && img.naturalWidth === 0 && cIndex > 0) {
                img = frameList[0]; 
            }

            if (img && img.complete && img.isTransparent && img.naturalWidth > 0) {
                let renderY = this.isCrouching ? this.y - (this.normalHeight / 2) : this.y;
                let renderH = this.normalHeight; 

                ctx.save();
                if (this.facing === -1) {
                    // Espelhando o desenho pra esqueda
                    ctx.translate(this.x + this.width, renderY);
                    ctx.scale(-1, 1);
                    ctx.drawImage(img, 0, 0, this.width, renderH);
                } else {
                    ctx.drawImage(img, this.x, renderY, this.width, renderH);
                }
                ctx.restore();
                
                // O bloco amarelo de teste (Highlight hit debug) foi removido pra liberar visual!
                return; // Encerra o draw normal pra nao desenhar os quadrados solidos do Fallback Backup da linha de baixo
            }
        }
            
        // ====== FALLBACK CÚBICO (Se os arquivos pngs não forem carregados na hora ou bugarem) ======
        if (this.isAttacking > 0) {
            ctx.fillStyle = 'rgba(255, 255, 0, 0.5)';
            let range = 60; let hitX = this.facing === 1 ? this.x + this.width : this.x - range;
            ctx.fillRect(hitX, this.y + 10, range, this.height - 20);
        }
        ctx.fillStyle = this.dashTimer > 0 ? '#00fa9a' : '#007acc';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.fillStyle = 'white';
        let eyeX = this.facing === 1 ? this.x + 90 : this.x + 10;
        ctx.fillRect(eyeX, this.y + 15, 15, 15);
    }
}
