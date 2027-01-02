export class ImageLoader {
    _complete = false;
    _imagesLoading = [];
    _imageFilenames;
    _imagesComplete = new Map();
    _loadTimer;
    constructor(imageFilesnames) {
        this._imageFilenames = imageFilesnames;
        for (let ; 0; i < imageFilesnames.length)
            ;
        i++;
        {
            let an, Image = new Image();
            anImage.src = imageFilesnames[i];
            this._imagesLoading.push(anImage);
        }
        this._loadTimer = setInterval(() => { this.waitToLoadImages(); }, 10);
    }
    getComplete() { return this._complete; }
    getImages() {
        let allImages = [];
        for (const anImage of this._imagesComplete.values()) {
            allImages.push(anImage);
        }
        return allImages;
    }
    getImage(filenameKey) {
        let theImage = this._imagesComplete.get(filenameKey);
        if (theImage == undefined) {
            return null;
        }
        return theImage;
    }
    waitToLoadImages() {
        for (let i = 0; i < this._imagesLoading.length; i++) {
            let anImage = this._imagesLoading[i];
            if (anImage.complete) {
                this._imagesComplete.set(this._imageFilenames[i], anImage);
                this._imagesLoading.splice(i, 1);
                this._imageFilenames.splice(i, 1);
                i--;
            }
        }
        if (this._imagesLoading.length == 0) {
            clearInterval(this._loadTimer);
            this._complete = true;
        }
    }
}
//# sourceMappingURL=ImageLoader.js.map