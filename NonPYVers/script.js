let mode = "off";
let particles = [];
let fireworkTimer = null;

function showScreen(id) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });
    
    const target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
        target.style.display = 'flex';
    }

    // Ganti Mode Animasi Canvas
    if (id === 'second') {
        mode = "fireworks";
    } else if (id === 'third') {
        mode = "sparkles";
        const pesan = "I hope this year gives you space to grow, time to heal, and courage to choose what feels right for you. May your days be filled with balance and moments that make everything feel worth it. Wishing you a year that feels steady, genuine, and quietly fulfilling.";
        typeWriter("mainMessage", pesan, 50);
    } else if (id === 'fourth') {
        mode = "sparkles"; // Sparkles tetap jalan di penutup
    } else {
        mode = "off";
    }
}

function goToSecond() {
    const input = document.getElementById('nameInput');
    const name = input.value.trim();

    if (name !== "") {
        document.getElementById('displayName').innerText = name;
        document.getElementById('greetName').innerText = "To: " + name;
        showScreen('second');
        startParticles(); 
    } else {
        alert("Isi namamu dulu ya!");
    }
}

function typeWriter(elementId, text, speed) {
    let i = 0;
    const element = document.getElementById(elementId);
    element.innerHTML = "";
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function startParticles() {
    if (fireworkTimer) clearInterval(fireworkTimer);
    
    fireworkTimer = setInterval(() => {
        if (mode === "fireworks") {
            const x = Math.random() * canvas.width;
            const y = Math.random() * (canvas.height / 2);
            const colors = ['#ffffff', '#ffdf00', '#ffd700', '#fffaf0'];
            for (let i = 0; i < 70; i++) {
                particles.push({
                    x, y,
                    vx: Math.random() * 8 - 4,
                    vy: Math.random() * 8 - 4,
                    alpha: 1,
                    size: Math.random() * 2.5 + 1,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    type: "flare"
                });
            }
        } else if (mode === "sparkles") {
            particles.push({
                x: Math.random() * canvas.width,
                y: canvas.height + 10,
                vx: Math.random() * 1 - 0.5,
                vy: -(Math.random() * 1 + 0.5),
                alpha: 1,
                size: Math.random() * 3 + 1,
                color: '#ffd700',
                type: "float"
            });
        }
    }, mode === "fireworks" ? 350 : 150);
    
    updateParticles();
}

function updateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p, i) => {
        p.alpha -= (p.type === "flare" ? 0.012 : 0.005);
        p.x += p.vx;
        p.y += p.vy;
        if (p.type === "flare") p.vy += 0.06;

        let shimmer = p.size * (0.6 + Math.abs(Math.sin(Date.now() * 0.01)));

        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, shimmer, 0, Math.PI * 2);
        ctx.fill();
        
        if (p.alpha <= 0) particles.splice(i, 1);
    });
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1.0;
    requestAnimationFrame(updateParticles);
}