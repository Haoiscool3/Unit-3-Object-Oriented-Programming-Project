// grab the canvas and rendering context from the view
let canvas : HTMLCanvasElement = document.getElementById(`game-canvas`) as HTMLCanvasElement;

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

let ctx : CanvasRenderingContext2D  = canvas.getContext('2d') as CanvasRenderingContext2D;