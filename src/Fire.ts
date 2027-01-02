import { Particle } from "./particle.js";

export class FireParticle extends Particle {
    public constructor(x: number, y: number, vx: number, vy: number) {
        const size = Math.random() * 12 + 10;
        const lifespan = Math.floor(Math.random() * 25) + 30;
        super(x, y, vx, vy, size, lifespan);
    }

}
