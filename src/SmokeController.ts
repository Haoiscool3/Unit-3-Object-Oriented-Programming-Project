import { Drawable } from "./Drawable.js";
import { SmokeParticle } from "./Smoke.js";
import { Point } from "./Point.js";

export class SmokeController implements Drawable {
    private _particles: SmokeParticle[] = [];
    private _origin: Point;

    public constructor(origin: Point) {
        this._origin = origin;
    }

    public draw(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
        for (let i = 0; i < 2; i++) {
            const spawnX = this._origin.x + (Math.random() * 20 - 10);
            const spawnY = this._origin.y - 25;
            const vx = Math.random() * 0.8 - 0.4;
            const vy = -(Math.random() * 1.2 + 0.8);

            this._particles.push(new SmokeParticle(spawnX, spawnY, vx, vy));
        }

        for (let i = this._particles.length - 1; i >= 0; i--) {
            const p = this._particles[i]!;
            p.update();

            if (p.isDead()) {
                this._particles.splice(i, 1);
            } else {
                p.draw(canvas, ctx);
            }
        }
    }
}
