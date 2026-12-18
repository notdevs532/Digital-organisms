const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");
canvas.width = 600;
canvas.height = 400;

let organisms = [];

let organism = {
    x: 200,
    y:200,
    energy: 100,
    speed: 1,
    size:8
}
organisms.push(organism);

function drawOrganism(o) {
    ctx.beginPath();

    ctx.arc(
        o.x,
        o.y,
        o.size,
        0,
        Math.PI * 2

    );

    ctx.fillStyle = "#64E6CE";
     ctx.fill();


}
drawOrganism(organisms[0]);

let x = 200;

function animate(){
    ctx.clearRect(0,0,  canvas.width, canvas.height);

    x += 1;

    if ( x > canvas.width -  organisms[0].size) {
          x = organisms[0].size;
    }

    organisms[0].x = x;

 drawOrganism(organisms[0]);

    requestAnimationFrame(animate);
}

animate();