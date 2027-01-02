import { Drawable } from "./Drawable.js";
import { FireParticle } from "./Fire.js";
import { Point } from "./Point.js";

export class FireController implements Drawable {
    private _particles: FireParticle[] = [];
    private _origin: Point;

    public constructor(origin: Point) {
        this._origin = origin;
    }
}
