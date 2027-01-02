import { GameImage } from "./GameImage.js";
import { Point } from "./Point.js";
export class Floor {
    static BACKGROUNDNAME = './assets/bg.loop.png';
    _y;
    _view;
    constructor(imageLoader, canvas) {
        this._view = new GameImage(Floor.BACKGROUNDNAME, imageLoader, new Point(0, 0), canvas.width, canvas.height);
        // The floor aka the dark strip on the floor starts at 438 pixels down the 488 pxiel tall picture
        this._y = canvas.height * 438 / 488;
    }
    getY() { return this._y; }
    draw(canvas, ctx) {
        this._view.draw(canvas, ctx);
    }
}
//# sourceMappingURL=Floor.js.map