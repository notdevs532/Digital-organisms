const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");
const width = 600;
const height = 400;

const dpr = window.devicePixelRatio || 1;
canvas.width = width* dpr;
canvas.height = height* dpr;

ctx.scale(dpr,dpr);

let organisms = [];

for (let i = 0; i <10; i++) {
    let organism = {
    x: Math.random() * width,
    y:Math.random() * height,
    vx:(Math.random()-0.5) * 2,
    vy:(Math.random()-0.5) * 2,
    energy: 100,
    speed: 1,
    size:8
}
organisms.push(organism);
}

function drawOrganism(o) {
    ctx.beginPath();

    ctx.arc(
        o.x,
        o.y,
        o.size,
        0,
        Math.PI * 2

    );

    ctx.fillStyle = "#0c5800";
     ctx.fill();

     ctx.strokeStyle = "#035800";
     ctx.lineWidth = 1;
     ctx.stroke();
     

}
for (let i = 0; i < organisms.length; i++) {
    drawOrganism(organisms[i]);
}

let x = 200;

function animate(){
    ctx.clearRect(0,0,900,500);


        for (let i = 0; i < organisms.length; i++) {
    let o = organisms[i];

    o.x += o.vx;
    o.y += o.vy;

    o.energy -= 0.05;

    o.energy = Math.max(0, o.energy);

    if (o.x > width - o.size || o.x < o.size) {
        o.vx *= -1;
    }

    if (o.y > height - o.size || o.y < o.size) {
        o.vy *= -1;
    }



    drawOrganism(o);
 }
 

 console.log(organisms[0].energy);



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