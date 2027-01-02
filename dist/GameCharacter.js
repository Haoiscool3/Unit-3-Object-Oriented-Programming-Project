import { Point } from "./Point.js";
export class GameCharacter {
    // The position of the object in the model.
    _xy;
    // The width of the object in the model.
    _width;
    // The height of the object in the model.
    _height;
    constructor(x, y, width, height) {
        this._xy = new Point(x, y);
        this._width = width;
        this._height = height;
    }
    // Gets the position of the object in the model.
    get xy() {
        return this._xy;
    }
    // Gets the width of the object in the model.
    get width() {
        return this._width;
    }
    // Gets the height of the object in the model.
    get height() {
        return this._height;
    }
}
//# sourceMappingURL=GameCharacter.js.map