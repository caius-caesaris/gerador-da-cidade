const canvas = document.getElementById('canvas');
const context = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const config = {width: canvas.clientWidth, height: canvas.clientHeight, showSetup: true, setup: 0};

const dungeons = [];
const map = new City(dungeons, context);
map.createDungeons(Math.ceil(Math.random() * 100));

for (let i of dungeons) {
    i.setPos(Math.random()*config.width, Math.random()*config.height);
    i.xvelocity = Math.random() * 50 * (Math.random() < 0.5 ? 1 : -1);
    i.yvelocity = Math.random() * 50 * (Math.random() < 0.5 ? 1 : -1);
}

function update() {
    for (let i of dungeons) {
        i.knockback(dungeons);
        i.update();
    }

    map.clear();
    map.connect();
    map.draw();

    config.setup++;

    if (config.setup > 30) {clearInterval(updateIdentifier)}
}

let updateIdentifier;
if (config.showSetup) {
    updateIdentifier = setInterval(update, 100);
} else {
    for (let x = 0; x < 30; x++) {
        for (let i of dungeons) {
            i.knockback(dungeons);
            i.update();
        }
    }
}
map.clear();
map.connect();
map.draw();