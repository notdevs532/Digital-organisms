const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");
const width = 600;
const height = 400;

const dpr = window.devicePixelRatio || 1;
canvas.width = width* dpr;
canvas.width = width * dpr;
canvas.height = height* dpr;

ctx.scale(dpr,dpr);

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

     ctx.strokeStyle = "#C5FFF4";
     ctx.lineWidth = 1;
     ctx.stroke();
     

}
drawOrganism(organisms[0]);

let x = 200;

function animate(){
    ctx.clearRect(0,0,  canvas.width, canvas.height);

    if(organisms[0].energy >0) {
        x += organisms[0].speed;
    }

    if ( x > canvas.width -  organisms[0].size) {
          x = organisms[0].size;
    }

    organisms[0].x = x;
     organisms[0].energy -=0.05;

 drawOrganism(organisms[0]);
 console.log(organisms[0].energy);

 drawOrganism(organisms[0]);

 ctx.fillStyle = "white";
 ctx.font = "14px Arial";
 ctx.strokeStyle = "white";
 ctx.lineWidth = 1;
     

 ctx.fillText (
    "Energy:" + Math.floor(organisms[0].energy),
       20,
    30

 )

    requestAnimationFrame(animate);
}

animate();