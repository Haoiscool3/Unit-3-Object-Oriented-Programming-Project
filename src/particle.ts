import { Drawable  } from "./Drawable";
import { Particle } from "./Particle.js";
import { Point } from "./Point";
import { FireParticle } from "./Fire.js";
import { SmokeParticle } from "./Smoke.js";
import { SnowParticle } from "./Snow.js";
import { SparkParticle } from "./Sparks.js";

export class Particle implements Drawable {
    public static readonly EFFECTS : string[] = {'Fire', 'Smoke', 'Spark', 'Snow'};
    
    private _particles : Particle[] = [];
    private _source : Point;
    private _effect : string;

    constructor(x : number, y : number, size : number, lifespan : number, effect : string) {
        this._source = new Point(x, y);
        this._effect = effect;

        for (let i = 0; i < 25; i++) {
            let ParticleX : number = Math.floor(Math.random() * 80) - 40 + x;
            let ParticleY : number = Math.floor(Math.random() * 80) - 40 + y;
            
            let particle : Particle = this.createParticle(particleX, particleY);
            Particle.setSize(size);
            Particle.setLifespan(lifespan);
            this._particles.push(particle);
        }
    }

    private createParticle(x : number, y : number) : Particle {
        let vx : number = Math.floor(Math.random() * 100) - 50;
        let vy : number = Math.floor(Math.random() * 100) - 50;
    
        
        if (this._effect == 'Smoke') { return new SmokeParticle(x, y, vx, vy); }
        if (this._effect == 'PaintSplatter') { return new PaintSplatterParticle(x, y, vx, vy); }
        if (this._effect == 'Magic') { return new MagicParticle(x, y, vx, vy); }
        if (this._effect == 'Spark') { return new SparkParticle(x, y, vx, vy); }
        if (this._effect == 'Snow') { return new SnowParticle(x, y, vx, vy); }
        if (this._effect == 'Rain') { return new RainParticle(x, y, vx, vy); }
        return new FireParticle(x, y, vx, vy);
    }
}
