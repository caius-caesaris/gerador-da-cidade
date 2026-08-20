const square = {
    color: 'rgb(240, 200, 100)',
    radius: 10,
    border: 'rgb(60, 6, 15)',
    thickness: 2,
    path: 'rgb(60, 6, 15)',
    background: 'rgb(80, 16, 30)'
};

class City {
    constructor(dungeons) {
        this.dungeons = dungeons;
    }

    createDungeon() {
        this.dungeons.push(new Dungeon(square.radius * 2));
    }

    createDungeons(x) {
        for (let i = 0; i < x; i++) {
            this.createDungeon();
        }
    }

    getNearestDungeon(checked, unchecked) {
        let last, nearestDungeon, nearestDistance = Infinity;
        for (const i of checked) {
            for (const un of unchecked) {
                const distance = Math.sqrt(((i.x - un.x) ** 2) + ((i.y - un.y) ** 2));
                if (distance < nearestDistance) {
                    nearestDistance = distance;
                    nearestDungeon = un;
                    last = i;
                }
            }
        }
        context.strokeStyle = square.path;
        context.lineWidth = square.thickness;
        context.beginPath();
        context.moveTo(last.x, last.y);
        context.lineTo(nearestDungeon.x, nearestDungeon.y);
        context.stroke();

        nearestDungeon.distance = nearestDistance;
        return(nearestDungeon);
    }

    trimArray(arr) {
        const temp = [];
        for (let i of arr) {
            if (i != undefined) {
                temp.push(i);
            }
        }
        return(temp);
    }

    connect() {
        const checked = [this.dungeons[0]];
        let UNchecked = [];
        for (let i = 1; i < this.dungeons.length; i++) {
            UNchecked.push(dungeons[i]);
        }

        this.dungeons[0].distance = 0;

        while (UNchecked.length > 0) {
            const nearestDungeon = this.getNearestDungeon(checked, UNchecked);
            checked.push(nearestDungeon);
            UNchecked[UNchecked.indexOf(nearestDungeon)] = undefined;
            UNchecked = this.trimArray(UNchecked);
        }

    }

    clear() {
        context.fillStyle = square.background;
        context.fillRect(0, 0, canvas.width, canvas.height);
    }

    draw() {
        for (let dungeon of this.dungeons) {
            context.fillStyle = square.color;
            context.fillRect(dungeon.x - (square.radius / 2), dungeon.y - (square.radius / 2), square.radius, square.radius);

            context.strokeStyle = square.border;
            context.lineWidth = square.thickness;
            context.beginPath();
            context.moveTo(dungeon.x - (square.radius / 2), dungeon.y - (square.radius / 2));
            context.lineTo(dungeon.x + (square.radius / 2), dungeon.y - (square.radius / 2));
            context.lineTo(dungeon.x + (square.radius / 2), dungeon.y + (square.radius / 2));
            context.lineTo(dungeon.x - (square.radius / 2), dungeon.y + (square.radius / 2));
            context.closePath();
            context.stroke();
        }
    }
}