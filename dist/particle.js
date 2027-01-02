import { Point } from "./Point.js";
import { FireParticle } from "./Fire.js";
import { SmokeParticle } from "./Smoke.js";
// 1. Base Particle class (used by FireParticle, SmokeParticle, Snow, Sparks)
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
// 2. Your original spawner/emitter code (fixed so it compiles cleanly)
export class ParticleEmitter {
    static EFFECTS = ['Fire', 'Smoke', 'Spark', 'Snow'];
    _particles = [];
    _source;
    _effect;
    constructor(x, y, size, lifespan, effect) {
        this._source = new Point(x, y);
        this._effect = effect;
        for (let i = 0; i < 25; i++) {
            let particleX = Math.floor(Math.random() * 80) - 40 + x;
            let particleY = Math.floor(Math.random() * 80) - 40 + y;
            let particle = this.createParticle(particleX, particleY);
            particle.setSize(size);
            particle.setLifespan(lifespan);
            this._particles.push(particle);
        }
    }
    createParticle(x, y) {
        let vx = Math.floor(Math.random() * 6) - 3;
        let vy = -(Math.floor(Math.random() * 4) + 1);
        if (this._effect == 'Smoke') {
            return new SmokeParticle(x, y, vx, vy);
        }
        return new FireParticle(x, y, vx, vy);
    }
    draw(canvas, ctx) {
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
//# sourceMappingURL=particle.js.map