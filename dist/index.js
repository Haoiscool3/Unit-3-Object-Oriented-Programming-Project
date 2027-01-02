import { Floor } from './Floor.js';
import { ImageLoader } from './ImageLoader.js';
// grab the canvas and rendering context from the view
let canvas = document.getElementById(`game-canvas`);
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;
let ctx = canvas.getContext('2d');
let drawables = [];
const imageLoader = new ImageLoader([
    Floor.BACKGROUNDNAME
]);
const floor = new Floor(imageLoader, canvas);
drawables.push(floor);
const fireOrigin = new Point(canvas.width / 2, floor.getY());
const fireController = new FireController(fireOrigin);
drawables.push(fireController);
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (imageLoader.complete) {
        for (const drawable of drawables) {
            drawable.draw(canvas, ctx);
        }
    }
    requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
//# sourceMappingURL=index.js.map