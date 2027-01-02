import { Particle } from "./particle.js";

export class FireParticle extends Particle {
    public constructor(x: number, y: number, vx: number, vy: number) {
        // Randomize size (10–22px) and lifespan (30–55 frames)
        const size = Math.random() * 12 + 10;
        const lifespan = Math.floor(Math.random() * 25) + 30;
        super(x, y, vx, vy, size, lifespan);
    }

    public override update(): void {
        super.update();
        this._vy -= 0.05;
        this._vx *= 0.96;
        this._size *= 0.95;
    }

    public draw(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
        const lifeRatio = Math.max(0, this._lifespan / this._maxLifespan);

        ctx.save();
        ctx.globalAlpha = lifeRatio;

        if (lifeRatio > 0.6) {
            ctx.fillStyle = "#ffea00";
        } else if (lifeRatio > 0.3) {
            ctx.fillStyle = "#ff6d00";
        } else {
            ctx.fillStyle = "#d50000";
        }

        ctx.beginPath();
        ctx.arc(this._position.x, this._position.y, this._size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}
