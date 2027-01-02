export class ImageLoader {
    private _complete : boolean = false;
    private _imagesLoading : HTMLImageElement[] = [];
    private _imageFilenames : string[];
    private _imagesComplete : Map<string, HTMLImageElement> = new Map();
    private _loadTimer : number;

    public constructor(imageFilesnames : string[]){
        this._imageFilenames = imageFilesnames;

        for (let = 0; i < imageFilesnames.length; i++) {
            let an Image = new Image();
            anImage.src = imageFilesnames[i] as string;
            this._imagesLoading.push(anImage);
        }

        this._loadTimer = setInterval(() => { this.waitToLoadImages(); }, 10);
    }

    public getComplete() : boolean { return this._complete; }

    public getImages() : HTMLImageElement[] {
        let allImages : HTMLImageElement[] = [];

        for (const anImage of this._imagesComplete.values()){
              allImages.push(anImage);
        }

        return allImages;
    }

    public getImage(filenameKey : string) : HTMLImageElement | null {
        let theImage : HTMLImageElement | undefined = this._imagesComplete.get(filenameKey);

        if (theImage == undefined) {
            return null;
        }   

        return theImage;
    }

    public waitToLoadImages() : void {
        for (let i = 0; i < this._imagesLoading.length; i++) {
            let anImage = this._imagesLoading[i] as HTMLImageElement;

            if (anImage.complete) {
                this._imagesComplete.set(this._imageFilenames[i] as string, anImage);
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