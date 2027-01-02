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
}