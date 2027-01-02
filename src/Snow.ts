import { Point } from "./Point.js";

export class Snow {
    private _x : number;
    private _y : number;
    private _radius : number;
    private _speed : number;

    public constructor(x : number, y : number, radius : number, speed : number) {
        this._x = x;
        this._y = y;
        this._radius = radius;
        this._speed = speed;
    }

    public getX() : number { return this._x; }
    public getY() : number { return this._y; }
    public getRadius() : number { return this._radius; }

    public update(deltaTime : number, floorY : number) : void {
        this._y += this._speed * deltaTime;

        if (this._y > floorY) {
            this._y = 0;
        }
    }
}