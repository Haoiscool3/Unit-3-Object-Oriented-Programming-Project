/** Asynchronously loads images and notifies throught complete property when
 * they are all done loading.
 */
export class ImageLoader {
    /** true when ALL images given the the ImageLoader constructor are complete */
    private _complete : boolean = false;

    /** An array of all images that are still loading. They will be moved to
     the _imagesComplete map when complete.
    */
    private _imagesLoading : HTMLImageElement[] = [];

    /** A parallel array with _imagesLoading to store the relative filenames
     * of all images to be loaded.
     */
    private _imageFilenames : string[];

    /** A map with all images that have completely loaded. 
     * key is the image relative filename.
     */
    private _imagesComplete : Map<string, HTMLImageElement> = new Map();

    /** Stores the reference to setInterval for the image load timer. */
    private _loadTimer : number;

    /**
     * Creates an ImageLoader that loads all the given imageFilenames.
     */
    public constructor(imageFilenames : string[]){
        this._imageFilenames = imageFilenames;
        // go through each image filename, and try to open/load the image
        for ( let i = 0; i < imageFilenames.length; i++) {
            let anImage = new Image();
            anImage.src = imageFilenames[i] as string;

            // put the current image into the imagesLoading array
            this._imagesLoading.push(anImage);
        }
        
        // MAKE SURE TO CALL THE CALLBACK FUNCTION IN AN ARROW FUNCTION
        this._loadTimer = setInterval(() => { this.waitToLoadImages(); }, 10);
    }

    public get complete() : boolean { return this._complete; }

    public get images() : HTMLImageElement[] {
        //return [...this._imagesComplete.values()];

        let allImages : HTMLImageElement[] = [];

        // loop through all the images in the Map
        for (const anImage of this._imagesComplete.values()) {
            allImages.push(anImage);
        }

        return allImages;
    }

    /**
     * Get a single loaded image.
     * @param filenameKey The filename of the image
     * @returns null if the file could not be found/was not loaded, or the loaded image
     */
    public getImage(filenameKey : string) : HTMLImageElement | null {
        // try to get the image with the filenameKey
        let theImage : HTMLImageElement | undefined 
            = this._imagesComplete.get(filenameKey);

        // if the image did not exist, return null
        if (theImage == undefined) {
            return null;
        }
        // if the image was found, return it
        return theImage;
    }

    /**
     * Function to check if all the loading images have finished loading.
     * Pre: should be called in a non-blocking (timer) loop whose id is in
     * this._loadTimer.
     * Post: Remove any completed images from this._imagesLoading.
     * Add the completed images to this._imagesComplete.
     * Will clear the interval for this.loadTimer when all images have loaded.
     * Will also set this._complete to true if all images have loaded.
     */
    private waitToLoadImages() : void {
        for ( let i = 0; i < this._imagesLoading.length; i++) {
            if (this._imagesLoading[i]!.complete) {
                // put the completed image into the Map
                this._imagesComplete.set(this._imageFilenames[i] as string, this._imagesLoading[i] as HTMLImageElement);
                
                // remove the element from the array if it is loaded
                this._imagesLoading.splice(i, 1);
                this._imageFilenames.splice(i, 1);

                // since the current element is removed, go back a step because the
                // next element will now be at index i
                i--;
            }
        }

        // when all images have loading, clear this timer loop and 
        // set this image loader as being complete
        if (this._imagesLoading.length == 0) {
            clearInterval(this._loadTimer);
            this._complete = true;
            return;
        }
    }
}