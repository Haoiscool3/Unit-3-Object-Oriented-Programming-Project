import { SmokeParticle } from "./Smoke.js";
export class SmokeController {
    _particles = [];
    _origin;
    constructor(origin) {
        this._origin = origin;
    }
    draw(canvas, ctx) {
        // Spawn 2 smoke particles each frame slightly above the fire base
        for (let i = 0; i < 2; i++) {
            const spawnX = this._origin.x + (Math.random() * 20 - 10);
            const spawnY = this._origin.y - 25;
            const vx = Math.random() * 0.8 - 0.4;
            const vy = -(Math.random() * 1.2 + 0.8);
            this._particles.push(new SmokeParticle(spawnX, spawnY, vx, vy));
        }
        // Update and draw all active smoke particles
        for (let i = this._particles.length - 1; i >= 0; i--) {
            const p = this._particles[i];
            p.update();
            if (p.isDead()) {
                this._particles.splice(i, 1);
            }
            else {
                p.draw(canvas, ctx);
            }
        }
    }
}
//# sourceMappingURL=SmokeController.js.map