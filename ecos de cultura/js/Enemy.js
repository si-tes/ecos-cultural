class Enemy {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 40;
        this.hp = 10;
        this.speed = 2 * Difficulty.get().enemySpeedMult;
    }
    
    update() {
        // Lógica futura de AI
    }
    
    draw(ctx) {
        ctx.fillStyle = 'red';
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}
