/* ============================================
   snow.js — Alaska Snow Animation
   ============================================ */

let snowCanvas = null;
let snowCtx = null;
let snowParticles = [];
let snowAnimationId = null;
let snowActive = false;

const SNOW_CONFIG = {
    particleCount: 250,
    minSize: 2,
    maxSize: 7,
    minSpeed: 1,
    maxSpeed: 5,
    wind: 0.8,
    opacity: 0.9,
    colors: ['#ffffff', '#e8f4fd', '#d4ecfc', '#c0e4fb', '#b8d4e8']
};

/**
 * Initialize snow canvas
 */
function initSnow() {
    snowCanvas = document.getElementById('snow-canvas');
    if (!snowCanvas) return;
    snowCtx = snowCanvas.getContext('2d');
    resizeSnowCanvas();
    window.addEventListener('resize', resizeSnowCanvas);
}

/**
 * Resize canvas to window
 */
function resizeSnowCanvas() {
    if (snowCanvas) {
        snowCanvas.width = window.innerWidth;
        snowCanvas.height = window.innerHeight;
    }
}

/**
 * Create snow particles
 */
function createSnowParticles() {
    snowParticles = [];
    for (let i = 0; i < SNOW_CONFIG.particleCount; i++) {
        snowParticles.push({
            x: Math.random() * snowCanvas.width,
            y: Math.random() * snowCanvas.height,
            size: SNOW_CONFIG.minSize + Math.random() * (SNOW_CONFIG.maxSize - SNOW_CONFIG.minSize),
            speedY: SNOW_CONFIG.minSpeed + Math.random() * (SNOW_CONFIG.maxSpeed - SNOW_CONFIG.minSpeed),
            speedX: (Math.random() - 0.5) * SNOW_CONFIG.wind,
            opacity: 0.4 + Math.random() * 0.6,
            color: SNOW_CONFIG.colors[Math.floor(Math.random() * SNOW_CONFIG.colors.length)],
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: 0.01 + Math.random() * 0.03
        });
    }
}

/**
 * Draw snow frame
 */
function drawSnow() {
    if (!snowCtx || !snowActive) return;

    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

    // Semi-transparent dark overlay for Alaska night sky
    snowCtx.fillStyle = 'rgba(5, 10, 25, 0.5)';
    snowCtx.fillRect(0, 0, snowCanvas.width, snowCanvas.height);

    // Draw faint aurora effect at the top
    const auroraGradient = snowCtx.createLinearGradient(0, 0, snowCanvas.width, snowCanvas.height * 0.3);
    auroraGradient.addColorStop(0, 'rgba(100, 255, 180, 0.03)');
    auroraGradient.addColorStop(0.5, 'rgba(80, 200, 255, 0.04)');
    auroraGradient.addColorStop(1, 'rgba(150, 100, 255, 0.02)');
    snowCtx.fillStyle = auroraGradient;
    snowCtx.fillRect(0, 0, snowCanvas.width, snowCanvas.height * 0.4);

    snowParticles.forEach(p => {
        p.wobble += p.wobbleSpeed;
        p.x += p.speedX + Math.sin(p.wobble) * 0.5;
        p.y += p.speedY;

        // Reset particle when it goes off screen
        if (p.y > snowCanvas.height + 10) {
            p.y = -10;
            p.x = Math.random() * snowCanvas.width;
        }
        if (p.x > snowCanvas.width + 10) p.x = -10;
        if (p.x < -10) p.x = snowCanvas.width + 10;

        // Draw snowflake
        snowCtx.beginPath();
        snowCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        snowCtx.fillStyle = p.color;
        snowCtx.globalAlpha = p.opacity;
        snowCtx.fill();

        // Add glow
        snowCtx.beginPath();
        snowCtx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
        snowCtx.fillStyle = p.color;
        snowCtx.globalAlpha = p.opacity * 0.1;
        snowCtx.fill();
    });

    snowCtx.globalAlpha = 1;
    snowAnimationId = requestAnimationFrame(drawSnow);
}

/**
 * Start snow animation
 */
function startSnow() {
    const overlay = document.getElementById('snow-overlay');
    if (!overlay) return;

    initSnow();
    createSnowParticles();
    snowActive = true;
    overlay.classList.add('active');
    drawSnow();
}

/**
 * Stop and remove snow animation
 */
function stopSnow() {
    snowActive = false;
    if (snowAnimationId) {
        cancelAnimationFrame(snowAnimationId);
        snowAnimationId = null;
    }

    const overlay = document.getElementById('snow-overlay');
    if (overlay) {
        overlay.style.transition = 'opacity 1.5s ease';
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.classList.remove('active');
            overlay.style.opacity = '';
            overlay.style.transition = '';
            if (snowCtx && snowCanvas) {
                snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
            }
        }, 1500);
    }
}

/**
 * Trigger the Alaska snow effect (called from app.js)
 */
function triggerAlaskaEffect() {
    startSnow();
}

/**
 * Remove snow button handler
 */
function removeSnow() {
    stopSnow();
    const msg = document.createElement('div');
    msg.className = 'snow-removed-toast';
    msg.innerHTML = '🧹 Neve rimossa! Continuiamo l\'avventura in Alaska! 🏔️';
    msg.style.cssText = `
        position: fixed;
        top: 2rem;
        left: 50%;
        transform: translateX(-50%);
        padding: 1rem 2rem;
        border-radius: 50px;
        background: rgba(116, 235, 213, 0.15);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(116, 235, 213, 0.3);
        color: #74ebd5;
        font-family: 'Inter', sans-serif;
        font-weight: 600;
        z-index: 10000;
        animation: fadeInDown 0.5s ease-out;
    `;
    document.body.appendChild(msg);
    setTimeout(() => {
        msg.style.animation = 'fadeInUp 0.5s ease-out reverse';
        setTimeout(() => msg.remove(), 500);
    }, 3000);
}
