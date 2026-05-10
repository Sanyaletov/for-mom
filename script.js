function sayYes() {
    
    document.getElementById("mainQuestion").style.display = "none";
    document.getElementById("btnGroup").style.display = "none";
    
    
    const message = document.getElementById("loveMessage");
    message.style.display = "block";

    
    const music = document.getElementById("bgMusic");
    if (music) {
        music.play().catch(() => console.log("Музыка ждет взаимодействия"));
    }
}

function runAway(button) {
    const x = Math.random() * (window.innerWidth - button.offsetWidth - 20);
    const y = Math.random() * (window.innerHeight - button.offsetHeight - 20);
    button.style.position = "fixed";
    button.style.left = x + "px";
    button.style.top = y + "px";
}

const symbols = ["🌸", "🌹", "✨", "💖", "🌷", "☀️", "🦋"];

function createFallingItem() {
    const container = document.querySelector(".falling-container");
    const el = document.createElement("div");
    el.classList.add("fall");
    el.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = Math.random() * 20 + 20 + "px";
    el.style.animationDuration = Math.random() * 3 + 5 + "s";
    el.style.opacity = Math.random() * 0.6 + 0.4;

    container.appendChild(el);
    setTimeout(() => el.remove(), 8000);
}

setInterval(createFallingItem, 400);