const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");
const width = 600;
const height = 400;
const initialPopulation = 13;

const dpr = window.devicePixelRatio || 1;
canvas.width = width* dpr;
canvas.height = height* dpr;

ctx.scale(dpr,dpr);
const populationMax= 100;
const reproduction_energy = 80;
const reproductionTime = 300;
const populationText = document.getElementById("population")
const foodText = document.getElementById("food")
const generationText = document.getElementById("gen")
const energyText = document.getElementById("energy")
const bacteriaText = document.getElementById("bacteria")
const rateText = document.getElementById("rate")
const virusText = document.getElementById("virus")

const startBtn = document.getElementById("start")
const resetBtn = document.getElementById("reset")
const eventMessage = document.getElementById("event-message")

let msgTime;
let organisms = [];
let foodParticles = [];
const organismsImg = [];
const img = [
    "assest/bac.png",
    "assest/bac2.png",
     "assest/bac3.png",
      "assest/bac4.png",
       "assest/bac5.png",
        "assest/bac6.png",
];

const foodImg = new Image();
foodImg.src = "assest/particle.png";

let running = false;
let generation = 1;

img.forEach((src) => {
    const imgs = new Image();
    imgs.src = src;
    organismsImg.push(imgs)
});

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
            size: 13,
            generation: 1,
            reproductionCooltime:reproductionTime,
            isFounder:true,
            type:Math.floor(Math.random() * 6)
        });


    }
}

function createFood( count=30) {
    foodParticles = [];

    for ( let i = 0; i < count; i++) { 
        foodParticles.push ({
            x: Math.random() * width,
            y: Math.random() * height,
            energy: 20,
            size: Math.random() * 6 + 10
        });
    }

    }

    function drawFood() {

        if(!foodImg.complete || !foodImg.naturalWidth) return;

        for(let food of foodParticles) {
              ctx.drawImage(
            foodImg,
            food.x - food.size / 2,
            food.y - food.size / 2,
            food.size,
            food.size
        );
        }
    }

function drawOrganism(o) {
   const imgs = organismsImg[o.type];

   if(!imgs || !imgs.complete || imgs.naturalWidth === 0){return;}
   
   ctx.drawImage(
    imgs,
    o.x - o.size,
    o.y - o.size,
    o.size * 2,
    o.size * 2

    );

}
for (let i = 0; i < organisms.length; i++) {
    drawOrganism(organisms[i]);
}


function createOffspring(parent) {
    const childEnergy = parent.energy / 2;

    parent.energy = childEnergy;
    parent.reproductionCooltime = reproductionTime;


    const child = {
        x: Math.max(14,Math.min(width - 14, parent.x + (Math.random() - 0.5 ) *  24)),

        y: Math.max(14,Math.min(height - 14, parent.y + (Math.random() - 0.5 ) *  24)),

        vx: parent.vx + (Math.random() - 0.5) * 0.2,
        vy: parent.vy + (Math.random() - 0.5) * 0.2,

        energy: childEnergy,

        speed: Math.max(0.7, Math.min(1.3,
            parent.speed + (Math.random() - 0.5) * 0.1
        )),

        size: parent.size * (0.95 + Math.random() * 0.1),

        type: parent.type,

        generation:  parent.generation + 1,

        reproductionCooltime: reproductionTime,

        isFounder: false
    };

    generation = Math.max(generation, child.generation);

    return child;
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

    const founderAlive = alive.filter(  o => o.isFounder
            ).length;

            const survival = ( founderAlive / initialPopulation) * 100;


    populationText.textContent = population;
    foodText.textContent = foodParticles.length;
    generationText.textContent = generation;

    energyText.textContent = Math.floor(avgEnergy);
    rateText.textContent = Math.floor(survival) + "%";

    bacteriaText.textContent = population;
    virusText.textContent = "0";
    
}


function drawScene() {
    ctx.clearRect(0, 0, width, height);

    drawFood();
    
    for (let o of organisms) {
        if (o.energy > 0) {
            drawOrganism(o); 
        }
    }

    const firstAlive = organisms.find(o => o.energy > 0);

     ctx.fillStyle = "#D5F5EC";
    ctx.font = "15px  sans-serif";


    ctx.fillText( firstAlive ? "Energy:" + Math.floor(firstAlive.energy )
     : "No living organisms",   20,  30
    );

     updateStats();
}


function addFood(x,y) {
    foodParticles.push({
        x:x,
        y:y,
        energy:20,
        size: Math.random() * 6 + 10
    });

     drawScene();
}

canvas.addEventListener("click", (event) => {
    const rect = canvas.getBoundingClientRect();

    const x = (event.clientX - rect.left) * width / rect.width;
    const y = (event.clientY - rect.top) * height / rect.height;
    addFood(x, y);
})

function msgtime(message)  {
    eventMessage.textContent =  message;

    clearTimeout(msgTime);

    msgTime = setTimeout(() => {
      eventMessage.textContent = "";
    },10000);
}


function animate() {
    if (!running) return;

    const offspring = [];


    let livingCount =  organisms.filter( o => o.energy > 0).length;

    for (let o of organisms) {
        if (o.energy <= 0) continue;

        if (o.reproductionCooltime > 0) {
    o.reproductionCooltime--;
}

     let nearestFood = null;
     let nearestDistance = Infinity;

    for (let food  of foodParticles) {
        let distance = Math.hypot(
            food.x - o.x,
            food.y - o.y
        );

        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestFood = food;
        }
    }

    if (nearestFood) {

        let dx = nearestFood.x - o.x;
        let dy = nearestFood.y - o.y;

        let distance = Math.hypot(dx,dy);

        if (distance > 0) {
            let tarVX = dx / distance;
            let tarVY = dy / distance;

            const steering = 0.04;

              o.vx += (tarVX - o.vx) * steering;
              o.vy += (tarVY - o.vy) * steering;
        }
    }

    if (
        o.energy >= reproduction_energy &&  o.reproductionCooltime === 0 && livingCount + offspring.length < populationMax
    ){
        const child = createOffspring(o);
        offspring.push(child);

        msgtime (" A new bacterium has been created");

    };



    o.x += o.vx * o.speed;
    o.y += o.vy * o.speed;

    if (nearestFood) {
        let distance = Math.hypot(
            
            nearestFood.x - o.x,
            nearestFood.y - o.y

        );

        if (distance < o.size + nearestFood.size / 2) {

            o.energy = Math.min( 100, o.energy + nearestFood.energy);

            let index = foodParticles.indexOf(nearestFood);

             if (index !== -1) {
             foodParticles.splice(index, 1);
        }

    }
        
    }


    o.energy = Math.max(0,o.energy - 0.05);

    if(o.x > width - o.size || o.x < o.size) {
        o.vx *= -1;
    }

    if ( o.y > height - o.size || o.y < o.size) {
        o.vy *= -1;

    };
    }

    organisms.push(...offspring);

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
    createFood(20);

     eventMessage.textContent =
        "Waiting for biological events...";

    
    drawScene();
});

createOrganisms();
createFood(30);
drawScene();