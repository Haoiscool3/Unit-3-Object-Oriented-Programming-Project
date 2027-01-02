import { Particle } from "./particle.js";

export class SmokeParticle extends Particle {
    public constructor(x: number, y: number, vx: number, vy: number) {
        const size = Math.random() * 10 + 12;
        const lifespan = Math.floor(Math.random() * 40) + 60;
        super(x, y, vx, vy, size, lifespan);
    }

    public override update(): void {
        super.update();
        this._size += 0.25;
        this._vx += (Math.random() - 0.5) * 0.1;
    }

    public draw(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
        const lifeRatio = Math.max(0, this._lifespan / this._maxLifespan);

        ctx.save();
        ctx.globalAlpha = lifeRatio * 0.35;
        ctx.fillStyle = "#6e6e6e";

        ctx.beginPath();
        ctx.arc(this._position.x, this._position.y, this._size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}