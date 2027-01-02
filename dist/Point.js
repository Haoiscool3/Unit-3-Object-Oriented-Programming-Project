// A point in 2D space.
export class Point {
    x;
    y;
    radius;
    colour;
    constructor(x, y) {
        // Initializes a new instance of the Point class.
        this.x = x;
        this.y = y;
        this.radius = 2;
        this.colour = 'black';
    }
    // A straight line distance calculation between 2 points.
    calculateDistance(p2) {
        return ((this.x - p2.x) ** 2 + (this.y - p2.y) ** 2) ** (0.5);
    }
    // Draws the point on the canvas.
    draw(canvas, ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
        ctx.fillStyle = this.colour;
        ctx.fill();
    }
}
//# sourceMappingURL=Point.js.map