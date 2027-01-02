import { Particle } from "./particle.js";

export class SmokeParticle extends Particle {
    public constructor(x: number, y: number, vx: number, vy: number) {
        const size = Math.random() * 10 + 12;
        const lifespan = Math.floor(Math.random() * 40) + 60;
        super(x, y, vx, vy, size, lifespan);
    }

}