import { FireParticle } from "./Fire.js";
export class FireController {
    _particles = [];
    _origin;
    constructor(origin) {
        this._origin = origin;
    }
    draw(canvas, ctx) {
        // Spawn 4 new fire particles each frame near the base
        for (let i = 0; i < 4; i++) {
            const spawnX = this._origin.x + (Math.random() * 24 - 12);
            const spawnY = this._origin.y + (Math.random() * 6 - 3);
            const vx = Math.random() * 1.6 - 0.8;
            const vy = -(Math.random() * 2 + 1.5);
            this._particles.push(new FireParticle(spawnX, spawnY, vx, vy));
        }
        // Update and draw all active particles (loop backward when removing)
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
//# sourceMappingURL=FireController.js.map