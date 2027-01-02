import { Particle } from "./particle.js";
export class FireParticle extends Particle {
    constructor(x, y, vx, vy) {
        // Randomize size (10–22px) and lifespan (30–55 frames)
        const size = Math.random() * 12 + 10;
        const lifespan = Math.floor(Math.random() * 25) + 30;
        super(x, y, vx, vy, size, lifespan);
    }
    update() {
        super.update();
        this._vy -= 0.05;
        this._vx *= 0.96;
        this._size *= 0.95;
    }
    draw(canvas, ctx) {
        const lifeRatio = Math.max(0, this._lifespan / this._maxLifespan);
        ctx.save();
        ctx.globalAlpha = lifeRatio;
        // Transition from yellow-white core to orange/red tips
        if (lifeRatio > 0.6) {
            ctx.fillStyle = "#ffea00"; // Bright yellow
        }
        else if (lifeRatio > 0.3) {
            ctx.fillStyle = "#ff6d00"; // Orange
        }
        else {
            ctx.fillStyle = "#d50000"; // Deep red
        }
        ctx.beginPath();
        ctx.arc(this._position.x, this._position.y, this._size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}
//# sourceMappingURL=Fire.js.map