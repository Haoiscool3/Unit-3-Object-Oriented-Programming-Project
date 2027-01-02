import { Particle } from "./particle.js";
export class SmokeParticle extends Particle {
    constructor(x, y, vx, vy) {
        const size = Math.random() * 10 + 12;
        const lifespan = Math.floor(Math.random() * 40) + 60;
        super(x, y, vx, vy, size, lifespan);
    }
    update() {
        super.update();
        // Smoke expands and drifts gently side-to-side
        this._size += 0.25;
        this._vx += (Math.random() - 0.5) * 0.1;
    }
    draw(canvas, ctx) {
        const lifeRatio = Math.max(0, this._lifespan / this._maxLifespan);
        ctx.save();
        // Keep smoke semi-transparent (max 0.35 opacity) so fire shows through
        ctx.globalAlpha = lifeRatio * 0.35;
        ctx.fillStyle = "#6e6e6e";
        ctx.beginPath();
        ctx.arc(this._position.x, this._position.y, this._size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}
//# sourceMappingURL=Smoke.js.map