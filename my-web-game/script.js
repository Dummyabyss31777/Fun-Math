// ===== Game Variables =====
let clicks = 0;
let clickPower = 1;
let autoClickers = 0;
let farmPower = 0;
let clickMultiplier = 1;

// Upgrade data
let upgrades = [
    {name:"Click +1", power:1, cost:10, id:"click-upgrade"},
    {name:"Auto Clicker +1/sec", power:1, cost:50, id:"auto-clicker"},
    {name:"Farm +5/sec", power:5, cost:200, id:"farm"},
    {name:"Mega Click +10", power:10, cost:1000, id:"mega-click"},
    {name:"Cat Factory +50/sec", power:50, cost:5000, id:"cat-factory"},
    {name:"Cat Bakery +200/sec", power:200, cost:20000, id:"cat-bakery"},
    {name:"Legendary Cat +1000/sec", power:1000, cost:100000, id:"legend-cat"},
    {name:"Super Mega Click +500", power:500, cost:500000, id:"super-mega-click"},
    {name:"Ultra Cat Factory +5000/sec", power:5000, cost:5000000, id:"ultra-cat-factory"},
];

// DOM Elements
const clickBtn = document.getElementById("click-btn");
const clickCount = document.getElementById("click-count");
const upgradeList = document.getElementById("upgrade-list");
const gameTitle = document.getElementById("game-title");
const gameNameInput = document.getElementById("game-name-input");
const changeNameBtn = document.getElementById("change-name-btn");
const adminMenu = document.getElementById("admin-menu");
const addPointsBtn = document.getElementById("add-points-btn");
const maxUpgradesBtn = document.getElementById("max-upgrades-btn");
const unlockAllBtn = document.getElementById("unlock-all-btn");
const spawnRareBtn = document.getElementById("spawn-rare-btn");
const resetGameBtn = document.getElementById("reset-game-btn");
const x2MultiplierBtn = document.getElementById("x2-multiplier-btn");

// Upgrade buttons storage
let upgradeElements = {};

// ===== Functions =====
function updateUI() {
    clickCount.textContent = clicks;
    upgrades.forEach(u => {
        if(upgradeElements[u.id]) upgradeElements[u.id].textContent = `${u.name} - Cost: ${u.cost}`;
    });
}

function addClicks(amount) {
    const total = Math.floor(amount * clickMultiplier);
    clicks += total;
    updateUI();
    showFloatingNumber(total);
}

function showFloatingNumber(amount) {
    const numberEl = document.createElement("div");
    numberEl.className = "floating-number";
    numberEl.textContent = `+${amount}`;
    const x = Math.random() * (window.innerWidth - 50);
    const y = Math.random() * (window.innerHeight - 50);
    numberEl.style.left = `${x}px`;
    numberEl.style.top = `${y}px`;
    document.body.appendChild(numberEl);
    setTimeout(()=>numberEl.remove(),1000);
}

// ===== Initialize Upgrades =====
upgrades.forEach(u => {
    const btn = document.createElement("button");
    btn.id = u.id;
    btn.textContent = `${u.name} - Cost: ${u.cost}`;
    btn.addEventListener("click", () => {
        if(clicks >= u.cost){
            clicks -= u.cost;
            if(u.id.includes("click")) clickPower += u.power;
            else farmPower += u.power;
            u.cost = Math.floor(u.cost*2.5);
            updateUI();
        } else alert("Not enough clicks!");
    });
    upgradeList.appendChild(btn);
    upgradeElements[u.id] = btn;
});

// ===== Click Button =====
clickBtn.addEventListener("click", () => addClicks(clickPower));

// ===== Auto/Farm Loop =====
setInterval(()=>{
    if(autoClickers>0) addClicks(autoClickers);
    if(farmPower>0) addClicks(farmPower);
},1000);

// ===== Name Change & Admin Unlock =====
changeNameBtn.addEventListener("click", ()=>{
    const newName = gameNameInput.value.trim();
    if(newName.length>0) gameTitle.textContent = newName;
    if(newName === "montanadeOG5") adminMenu.style.left = "20px"; // <-- ADMIN KEYWORD CHANGED HERE
});

// ===== Admin Menu Commands =====
addPointsBtn.addEventListener("click", ()=>addClicks(1000));
maxUpgradesBtn.addEventListener("click", ()=>{
    upgrades.forEach(u=>{
        if(u.id.includes("click")) clickPower += u.power*10;
        else farmPower += u.power*10;
    });
    updateUI();
});
unlockAllBtn.addEventListener("click", ()=>{
    upgrades.forEach(u=>{
        u.cost = 0;
    });
    updateUI();
});
spawnRareBtn.addEventListener("click", ()=>{
    const bonus = Math.floor(Math.random()*500+100);
    addClicks(bonus);
    alert(`A rare cat appeared! +${bonus} clicks!`);
});
resetGameBtn.addEventListener("click", ()=>{
    clicks=0; clickPower=1; autoClickers=0; farmPower=0; clickMultiplier=1;
    upgrades.forEach(u=>{u.cost = Math.floor(u.cost/2);});
    updateUI();
});
x2MultiplierBtn.addEventListener("click", ()=>{clickMultiplier*=2; alert("Click power doubled!");});

// ===== Animated Star Background =====
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let stars = [];
function initStars(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars=[];
    for(let i=0;i<200;i++){
        stars.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, size:Math.random()*2+1, speed:Math.random()*0.5+0.2});
    }
}
function animateStars(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    stars.forEach(s=>{
        s.y-=s.speed;
        if(s.y<0) s.y=canvas.height;
        ctx.fillStyle="white";
        ctx.beginPath();
        ctx.arc(s.x,s.y,s.size,0,Math.PI*2);
        ctx.fill();
    });
    requestAnimationFrame(animateStars);
}
window.addEventListener("resize", initStars);
initStars();
animateStars();
