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

    }
}
