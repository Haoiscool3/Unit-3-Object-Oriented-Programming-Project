import { Point } from "./Point.js";

export class GameCharacter {
    // The position of the object in the model.
    protected _xy : Point;
    // The width of the object in the model.
    protected _width : number;
    // The height of the object in the model.
    protected _height : number;   

    protected constructor(x : number, y : number, width : number, height : number) {
        this._xy = new Point(x, y);
        this._width = width;
        this._height = height;
    }
    // Gets the position of the object in the model.
    public get xy() : Point {
        return this._xy;
    }
    // Gets the width of the object in the model.
    public get width() : number {
        return this._width;
    }
    // Gets the height of the object in the model.
    public get height() : number {
        return this._height;
    }
}