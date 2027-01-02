import { Point } from "./Point.js";
export class Particle {
    _position;
    _vx;
    _vy;
    _size;
    _lifespan;
    _maxLifespan;
    constructor(x, y, vx, vy, size = 10, lifespan = 60) {
        this._position = new Point(x, y);
        this._vx = vx;
        this._vy = vy;
        this._size = size;
        this._lifespan = lifespan;
        this._maxLifespan = lifespan;
    }
    setSize(size) {
        this._size = size;
    }
    setLifespan(lifespan) {
        this._lifespan = lifespan;
        this._maxLifespan = lifespan;
    }
    isDead() {
        return this._lifespan <= 0 || this._size <= 0.5;
    }
    update() {
        this._position.x += this._vx;
        this._position.y += this._vy;
        this._lifespan--;
    }
}
//# sourceMappingURL=particle.js.map