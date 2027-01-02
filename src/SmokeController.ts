import { Drawable } from "./Drawable.js";
import { SmokeParticle } from "./Smoke.js";
import { Point } from "./Point.js";

export class SmokeController implements Drawable {
    private _particles: SmokeParticle[] = [];
    private _origin: Point;

    public constructor(origin: Point) {
        this._origin = origin;
    }
}
