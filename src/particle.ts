import { Drawable } from "./Drawable.js";
import { Point } from "./Point.js";
import { FireParticle } from "./Fire.js";
import { SmokeParticle } from "./Smoke.js";

// 1. Base Particle class (used by FireParticle, SmokeParticle, Snow, Sparks)
export abstract class Particle implements Drawable {
    protected _position: Point;
    protected _vx: number;
    protected _vy: number;
    protected _size: number;
    protected _lifespan: number;
    protected _maxLifespan: number;

    public constructor(x: number, y: number, vx: number, vy: number, size: number = 10, lifespan: number = 60) {
        this._position = new Point(x, y);
        this._vx = vx;
        this._vy = vy;
        this._size = size;
        this._lifespan = lifespan;
        this._maxLifespan = lifespan;
    }

    public setSize(size: number): void {
        this._size = size;
    }

    public setLifespan(lifespan: number): void {
        this._lifespan = lifespan;
        this._maxLifespan = lifespan;
    }

    public isDead(): boolean {
        return this._lifespan <= 0 || this._size <= 0.5;
    }

    public update(): void {
        this._position.x += this._vx;
        this._position.y += this._vy;
        this._lifespan--;
    }

    public abstract draw(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void;
}

// 2. Your original spawner/emitter code (fixed so it compiles cleanly)
export class ParticleEmitter implements Drawable {
    public static readonly EFFECTS: string[] = ['Fire', 'Smoke', 'Spark', 'Snow'];

    private _particles: Particle[] = [];
    private _source: Point;
    private _effect: string;

    constructor(x: number, y: number, size: number, lifespan: number, effect: string) {
        this._source = new Point(x, y);
        this._effect = effect;

        for (let i = 0; i < 25; i++) {
            let particleX: number = Math.floor(Math.random() * 80) - 40 + x;
            let particleY: number = Math.floor(Math.random() * 80) - 40 + y;

            let particle: Particle = this.createParticle(particleX, particleY);
            particle.setSize(size);
            particle.setLifespan(lifespan);
            this._particles.push(particle);
        }
    }

    private createParticle(x: number, y: number): Particle {
        let vx: number = Math.floor(Math.random() * 6) - 3;
        let vy: number = -(Math.floor(Math.random() * 4) + 1);

        if (this._effect == 'Smoke') { return new SmokeParticle(x, y, vx, vy); }
        return new FireParticle(x, y, vx, vy);
    }

    public draw(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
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
