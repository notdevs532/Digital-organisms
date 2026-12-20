const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");
const width = 600;
const height = 400;
const initialPopulation = 10;

const dpr = window.devicePixelRatio || 1;
canvas.width = width* dpr;
canvas.height = height* dpr;

ctx.scale(dpr,dpr);

const populationText = document.getElementById("population")
const foodText = document.getElementById("food")
const generationText = document.getElementById("gen")
const energyText = document.getElementById("energy")
const bacteriaText = document.getElementById("bacteria")
const rateText = document.getElementById("rate")
const virusText = document.getElementById("virus")

const startBtn = document.getElementById("start")
const resetBtn = document.getElementById("reset")


let organisms = [];
let running = false;
let generation = 1;

function createOrganisms() {
    organisms = [];

    for (let i = 0; i < initialPopulation; i++) {
        organisms.push({
            x: Math.random() * (width - 20) + 10,
            y: Math.random() * (height - 20) + 10,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            energy: 100,
            speed: 1,
            size: 8
        });
    }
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

function updateStats() {
    const alive = organisms.filter(o => o.energy > 0)
    const population = alive.length;

    let totalEnergy = 0;

    for(let o of alive) {
        totalEnergy += o.energy;
    }

    const avgEnergy = population > 0 ? totalEnergy / population: 0;

    const survival = (population / initialPopulation) * 100;


    populationText.textContent = population;
    foodText.textContent = 0;
    generationText.textContent = generation;

    energyText.textContent = Math.floor(avgEnergy);
    rateText.textContent = Math.floor(survival) + "%";

    bacteriaText.textContent = population;
    virusText.textContent = "0";
}


function drawScene() {
    ctx.clearRect(0, 0, width, height);

    for (let o of organisms) {
        if (o.energy > 0) {
            drawOrganism(o); 
        }
    }

    const firstAlive = organisms.find(o => o.energy > 0);

     ctx.fillStyle = "white";
    ctx.font = "14px Arial";

    ctx.fillText( firstAlive ? "Energy:" + Math.floor(firstAlive.energy )
     : "No living organisms",   20,  30
    );

     updateStats();
}

function animate() {
    if (!running) return;

    for (let o of organisms) {
        if (o.energy <= 0) continue;

        o.x += o.vx * o.speed;
        o.y += o.vy * o.speed;

        o.energy -= 0.05;
        o.energy = Math.max(0, o.energy);

        if (o.x > width - o.size || o.x < o.size) {
            o.vx *= -1;
        }

        if (o.y > height - o.size || o.y < o.size) {
            o.vy *= -1;
        }
    }

    drawScene();

    requestAnimationFrame(animate);
}


startBtn.addEventListener("click", function() {
    running = !running;

    if (running) {
        startBtn.textContent = "PAUSE";
        animate();
}
        else {
            startBtn.textContent = "START";


        }
    

});

resetBtn.addEventListener("click", function() {
    running = false;

    startBtn.textContent = "START";

    generation = 1;

    createOrganisms();
    drawScene();
});

createOrganisms();
drawScene();