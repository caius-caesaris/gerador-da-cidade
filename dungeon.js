class Dungeon {
    constructor(radius) {
        this.x = 0;
        this.y = 0;
        this.xvelocity = 0;
        this.yvelocity = 0;
        this.radius = radius;
        this.distance = Infinity;
    }

    setPos(x, y) {
        this.x = x;
        this.y = y;
    }

    update() {
        this.x += this.xvelocity + (this.radius * ((this.x - this.radius <= 0) + (-1 * (this.x + this.radius >= canvas.width))));
        this.y += this.yvelocity + (this.radius * ((this.y - this.radius <= 0) + (-1 * (this.y + this.radius >= canvas.height))));
        this.xvelocity *= 0.5;
        this.yvelocity *= 0.5;
    }

    knockback(dungeons) {
        for (let i = 0; i < dungeons.length; i++) {
            if (!(dungeons[i] === this)) {
                let XDistance = dungeons[i].x - this.x;
                let YDistance = dungeons[i].y - this.y;
                const distance = Math.sqrt((XDistance * XDistance) + (YDistance * YDistance));
                if (distance == 0) {
                    this.xvelocity = Math.random();
                    this.yvelocity = Math.random();
                } else {
                    if (distance <= this.radius) { // vector normalizing
                        XDistance /= distance;
                        YDistance /= distance;
                        this.xvelocity -= XDistance * 200;
                        this.yvelocity -= YDistance * 200;
                    }
                }
            }
        }
    }

    // this was a good function... unfortunately died of death
    isColliding(dungeons, collisionDistance) {
        let nearestDistance;
        for (let i = 0; i < dungeons.length; i++) {
            const currentDistance = Math.hypot(this.x - dungeons[i].x, this.y - dungeons[i].y);
            console.log(currentDistance);
            if (!nearestDistance || currentDistance < nearestDistance) {
                nearestDistance = currentDistance;
            }
        }
        return nearestDistance < collisionDistance;
    }
}