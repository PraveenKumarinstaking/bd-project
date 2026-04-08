/* ========================================
   BIRTHDAY WEBSITE — INTERACTIVITY
   For Subhuuuuu 🎂
   ======================================== */


// ==========================================
// 1. CONFETTI SYSTEM
// ==========================================
class ConfettiSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.running = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticle(x, y) {
    const colors = ['#ffd700', '#ff69b4', '#c77dff', '#ff6f91', '#e8a87c', '#00d2ff', '#7fff00', '#ff4500'];
    return {
      x: x || Math.random() * this.canvas.width,
      y: y || -20,
      width: Math.random() * 10 + 5,
      height: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      velocityX: (Math.random() - 0.5) * 8,
      velocityY: Math.random() * 4 + 2,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      opacity: 1,
      decay: Math.random() * 0.005 + 0.002,
      gravity: 0.12,
      wobble: Math.random() * 10,
      wobbleSpeed: Math.random() * 0.1 + 0.05,
    };
  }

  burst(x, y, count = 120) {
    for (let i = 0; i < count; i++) {
      const p = this.createParticle(x, y);
      p.velocityX = (Math.random() - 0.5) * 16;
      p.velocityY = (Math.random() - 0.8) * 14;
      this.particles.push(p);
    }
    if (!this.running) this.animate();
  }

  rain(duration = 5000) {
    const interval = setInterval(() => {
      for (let i = 0; i < 5; i++) {
        this.particles.push(this.createParticle());
      }
    }, 50);
    setTimeout(() => clearInterval(interval), duration);
    if (!this.running) this.animate();
  }

  animate() {
    this.running = true;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach((p, index) => {
      p.velocityY += p.gravity;
      p.x += p.velocityX + Math.sin(p.wobble) * 0.5;
      p.y += p.velocityY;
      p.rotation += p.rotationSpeed;
      p.wobble += p.wobbleSpeed;
      p.opacity -= p.decay;

      if (p.opacity <= 0 || p.y > this.canvas.height + 20) {
        this.particles.splice(index, 1);
        return;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = p.opacity;
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
      this.ctx.restore();
    });

    if (this.particles.length > 0) {
      requestAnimationFrame(() => this.animate());
    } else {
      this.running = false;
    }
  }
}

// ==========================================
// 2. TYPING ANIMATION
// ==========================================
class TypeWriter {
  constructor(element, texts, speed = 60, deleteSpeed = 30, pauseTime = 2000) {
    this.element = element;
    this.texts = texts;
    this.speed = speed;
    this.deleteSpeed = deleteSpeed;
    this.pauseTime = pauseTime;
    this.textIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
  }

  type() {
    const currentText = this.texts[this.textIndex];

    if (this.isDeleting) {
      this.element.textContent = currentText.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.element.textContent = currentText.substring(0, this.charIndex + 1);
      this.charIndex++;
    }

    let delay = this.isDeleting ? this.deleteSpeed : this.speed;

    if (!this.isDeleting && this.charIndex === currentText.length) {
      delay = this.pauseTime;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.textIndex = (this.textIndex + 1) % this.texts.length;
      delay = 500;
    }

    setTimeout(() => this.type(), delay);
  }

  start() {
    this.type();
  }
}

// ==========================================
// 3. BALLOON SPAWNER
// ==========================================
class BalloonSpawner {
  constructor() {
    this.colors = [
      '#ff69b4', '#ffd700', '#c77dff', '#ff6f91',
      '#e8a87c', '#00d4ff', '#7cff7c', '#ff4545'
    ];
    this.interval = null;
  }

  createBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    const color = this.colors[Math.floor(Math.random() * this.colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 6 + 8;
    const size = Math.random() * 20 + 40;

    balloon.style.left = left + '%';
    balloon.style.animationDuration = duration + 's';

    balloon.innerHTML = `
      <div class="balloon-body" style="
        width: ${size}px;
        height: ${size * 1.3}px;
        background: radial-gradient(circle at 30% 30%, ${this.lighten(color)}, ${color});
      "></div>
      <div class="balloon-string" style="height: ${Math.random() * 40 + 60}px;"></div>
    `;

    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), duration * 1000);
  }

  lighten(hex) {
    const num = parseInt(hex.slice(1), 16);
    const r = Math.min(255, (num >> 16) + 60);
    const g = Math.min(255, ((num >> 8) & 0x00FF) + 60);
    const b = Math.min(255, (num & 0x0000FF) + 60);
    return `rgb(${r}, ${g}, ${b})`;
  }

  start(intervalMs = 2000) {
    this.createBalloon();
    this.createBalloon();
    this.interval = setInterval(() => this.createBalloon(), intervalMs);
  }

  stop() {
    if (this.interval) clearInterval(this.interval);
  }
}

// ==========================================
// 4. FLOATING NOTES SYSTEM
// ==========================================
class FloatingNoteSystem {
  constructor() {
    this.container = document.body;
    this.notes = ['♪', '♫', '♬', '♩'];
    this.interval = null;
  }

  spawn() {
    const note = document.createElement('div');
    note.className = 'floating-note';
    note.textContent = this.notes[Math.floor(Math.random() * this.notes.length)];
    
    // Random path
    const dx = (Math.random() - 0.5) * 600 + 'px';
    const dy = -(Math.random() * 400 + 200) + 'px';
    const dr = (Math.random() - 0.5) * 360 + 'deg';
    
    note.style.setProperty('--dx', dx);
    note.style.setProperty('--dy', dy);
    note.style.setProperty('--dr', dr);
    
    // Random start position
    note.style.left = Math.random() * 90 + 5 + '%';
    note.style.top = Math.random() * 80 + 10 + '%';
    
    this.container.appendChild(note);
    setTimeout(() => note.remove(), 4000);
  }

  start() {
    if (this.interval) return;
    this.interval = setInterval(() => this.spawn(), 1000);
  }

  stop() {
    if (this.interval) clearInterval(this.interval);
    this.interval = null;
  }
}

// ==========================================
// 5. SPARKLE EFFECT
// ==========================================
class SparkleEffect {
  constructor() {
    this.interval = null;
  }

  createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.width = Math.random() * 4 + 2 + 'px';
    sparkle.style.height = sparkle.style.width;
    const colors = ['#ffd700', '#ff69b4', '#c77dff', '#ffffff'];
    sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1500);
  }

  start(intervalMs = 300) {
    this.interval = setInterval(() => this.createSparkle(), intervalMs);
  }

  stop() {
    if (this.interval) clearInterval(this.interval);
  }
}

// ==========================================
// 5. SCROLL REVEAL
// ==========================================
class ScrollReveal {
  constructor(selector) {
    this.elements = document.querySelectorAll(selector);
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 150);
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
  }

  observe() {
    this.elements.forEach(el => this.observer.observe(el));
  }
}

// ==========================================
// 6. MUSIC CONTROLLER (MP3)
// ==========================================
class MusicController {
  constructor(audioId, toggleId) {
    this.audio = document.getElementById(audioId);
    this.toggle = document.getElementById(toggleId);
    this.isPlaying = false;

    if (this.audio) {
      this.audio.volume = 0.5;
      this.audio.loop = true;
    }

    if (this.toggle) {
      this.toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleMusic();
      });
    }
  }

  toggleMusic() {
    if (!this.audio) return;
    if (this.isPlaying) {
      this.audio.pause();
      if (this.toggle) {
        this.toggle.textContent = '🔇';
        this.toggle.classList.remove('playing');
      }
    } else {
      this.audio.play().catch(err => console.error("Audio playback failed:", err));
      if (this.toggle) {
        this.toggle.textContent = '🎵';
        this.toggle.classList.add('playing');
      }
    }
    this.isPlaying = !this.isPlaying;
  }

  play() {
    if (!this.audio || this.isPlaying) return;
    this.audio.play()
      .then(() => {
        if (this.toggle) {
          this.toggle.textContent = '🎵';
          this.toggle.classList.add('playing');
        }
        this.isPlaying = true;
      })
      .catch(err => console.warn("Background music autoplay blocked:", err));
  }
}

// ==========================================
// 7. CAKE INTERACTION
// ==========================================
class CakeInteraction {
  constructor(confetti) {
    this.confetti = confetti;
    this.cakeWrapper = document.querySelector('.cake-wrapper');
    this.flames = document.querySelectorAll('.candle-flame');
    this.blown = false;

    if (this.cakeWrapper) {
      this.cakeWrapper.addEventListener('click', () => this.blowCandles());
    }
  }

  blowCandles() {
    if (this.blown) return;
    this.blown = true;

    this.flames.forEach((flame, i) => {
      setTimeout(() => {
        flame.classList.add('blown');
      }, i * 200);
    });

    setTimeout(() => {
      this.confetti.burst(window.innerWidth / 2, window.innerHeight / 2, 200);
      const msg = document.querySelector('.cake-message');
      if (msg) {
        msg.innerHTML = '🎉 <em>Wish granted!</em> Happy Birthday Subhuuuuu! 🎉';
        msg.style.color = '#ffd700';
        msg.style.fontSize = '1.2rem';
      }
    }, this.flames.length * 200 + 300);
  }
}

// ==========================================
// 10. ENTRANCE HANDLER
// ==========================================
class EntranceHandler {
  constructor(onEnter) {
    this.overlay = document.querySelector('.entrance-overlay');
    this.onEnter = onEnter;

    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.enter());
    }
  }

  enter() {
    if (this.overlay) {
      this.overlay.classList.add('hidden');
    }
    if (this.onEnter) this.onEnter();
  }
}

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Systems
  const confetti = new ConfettiSystem('confetti-canvas');
  const balloons = new BalloonSpawner();
  const sparkles = new SparkleEffect();
  const music = new MusicController('birthday-audio', 'music-toggle');

  // Typing animation
  const typingEl = document.getElementById('typing-text');
  if (typingEl) {
    const typewriter = new TypeWriter(typingEl, [
      'Wishing you the happiest birthday ever, Subhuuuuu! 🎉',
      'May your day be filled with love & joy! 💖',
      'You make the world a better place! ✨',
      'Here\'s to another amazing year! 🥂',
      'Shine bright like the star you are! ⭐',
    ], 50, 25, 2500);
    typewriter.start();
  }

  // Scroll reveal
  const wishReveal = new ScrollReveal('.wish-card');
  wishReveal.observe();
  const galleryReveal = new ScrollReveal('.gallery-item');
  galleryReveal.observe();

  // Video Gallery Interaction
  const videoItems = document.querySelectorAll('.video-item');
  videoItems.forEach(item => {
    const video = item.querySelector('video');
    const overlay = item.querySelector('.video-overlay');
    
    item.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        overlay.style.opacity = '0';
      } else {
        video.pause();
        overlay.style.opacity = '1';
      }
    });

    // Muted autoplay on scroll (optional, but requested as a possibility)
    // Actually, let's just make them play/pause on click for now
  });

  // Cake
  const cake = new CakeInteraction(confetti);

  // Floating notes (general)
  const notes = new FloatingNoteSystem();

  // Entrance
  const entrance = new EntranceHandler(() => {
    // Start all the magic!
    music.play();
    notes.start();
    confetti.burst(window.innerWidth / 2, window.innerHeight / 3, 180);
    setTimeout(() => confetti.rain(4000), 1000);
    balloons.start(2500);
    sparkles.start(400);
  });
});

