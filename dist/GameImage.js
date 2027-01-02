export class GameImage {
    _filename;
    _imageLoader;
    _position;
    _width;
    _height;
    constructor(filename, imageLoader, position, width, height) {
        this._filename = filename;
        this._imageLoader = imageLoader;
        this._position = position;
        this._width = width;
        this._height = height;
    }
    getXY() { return this._position; }
    getWidth() { return this._width; }
    getHeight() { return this._height; }
    draw(canvas, ctx) {
        const image = this._imageLoader.getImage(this._filename);
        if (image !== null) {
            ctx.drawImage(image, this._position.x, this._position.y, this._width, this._height);
        }
    }
}
//# sourceMappingURL=GameImage.js.map