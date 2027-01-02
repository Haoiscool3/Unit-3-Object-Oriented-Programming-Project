import { Drawable } from "./Drawable.js";
import { FireParticle } from "./Fire.js";
import { Point } from "./Point.js";

export class FireController implements Drawable {
    private _particles: FireParticle[] = [];
    private _origin: Point;

    public constructor(origin: Point) {
        this._origin = origin;
    }

    public draw(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
        for (let i = 0; i < 4; i++) {
            const spawnX = this._origin.x + (Math.random() * 24 - 12);
            const spawnY = this._origin.y + (Math.random() * 6 - 3);
            const vx = Math.random() * 1.6 - 0.8;
            const vy = -(Math.random() * 2 + 1.5);

            this._particles.push(new FireParticle(spawnX, spawnY, vx, vy));
        }

    }
}
