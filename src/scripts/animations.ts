import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── INTRO LOADER ─── */
const loader = document.getElementById('loader');
if (loader) {
  gsap.to(loader, {
    opacity: 0,
    duration: 0.5,
    delay: 1,
    ease: 'power2.inOut',
    onComplete: () => {
      loader.style.display = 'none';
    },
  });
}

/* ─── CUSTOM CURSOR ─── */
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursor-trail');
const isTouchDevice = window.matchMedia('(hover: none)').matches;

if (cursor && cursorTrail && !isTouchDevice) {
  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(cursor, { left: mouseX, top: mouseY, duration: 0.15, ease: 'power2.out' });
    gsap.to(cursorTrail, { left: mouseX, top: mouseY, duration: 0.4, ease: 'power2.out' });
  });

  // Show cursor on first move
  document.addEventListener('mousemove', function show() {
    cursor.style.opacity = '1';
    cursorTrail.style.opacity = '0.6';
    document.removeEventListener('mousemove', show);
  });

  // Grow cursor on interactive elements
  const interactives = 'a, button, .btn, .contact-link, .stack-item, .project-card, .nav-toggle';
  document.querySelectorAll(interactives).forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    cursorTrail.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    cursorTrail.style.opacity = '0.6';
  });
}

/* ─── HERO ANIMATIONS ─── */
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

heroTl
  .from('#hero-tag', { opacity: 0, y: 20, duration: 0.8, delay: 1.2 })
  .from('#hero-name', { opacity: 0, y: 40, duration: 1 }, '-=0.4')
  .from('#hero-alias', { opacity: 0, y: 20, duration: 0.8 }, '-=0.5')
  .from('#hero-desc', { opacity: 0, y: 20, duration: 0.8 }, '-=0.4')
  .from('#hero-cta', { opacity: 0, y: 20, duration: 0.8 }, '-=0.4');

/* ─── TYPEWRITER FOR ALIAS ─── */
const aliasText = document.getElementById('alias-text');
const aliasString = '> R8maxx';
let charIndex = 0;

function typeAlias() {
  if (aliasText && charIndex < aliasString.length) {
    aliasText.textContent += aliasString[charIndex];
    charIndex++;
    setTimeout(typeAlias, 80 + Math.random() * 60);
  }
}
setTimeout(typeAlias, 2000);

/* ─── TERMINAL LINES STAGGER ─── */
const terminalLines = document.querySelectorAll('.terminal-line');

gsap.set(terminalLines, { opacity: 0, y: 10 });

gsap.to(terminalLines, {
  opacity: 1,
  y: 0,
  duration: 0.4,
  stagger: 0.12,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '.about-terminal',
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
});

/* ─── SCROLL TEXT REVEAL (About paragraphs) ─── */
document.querySelectorAll('[data-scroll-reveal]').forEach((p) => {
  const text = p.textContent?.trim() || '';
  p.innerHTML = text
    .split(/\s+/)
    .map((word) => `<span class="word">${word}</span>`)
    .join(' ');

  const words = p.querySelectorAll('.word');
  words.forEach((word, i) => {
    ScrollTrigger.create({
      trigger: p,
      start: `top ${85 - (i / words.length) * 30}%`,
      onEnter: () => word.classList.add('lit'),
    });
  });
});

/* ─── SCROLL REVEALS ─── */
const reveals = document.querySelectorAll('.reveal');
reveals.forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  });
});

/* ─── STACK GRID STAGGER ─── */
document.querySelectorAll('.stack-grid').forEach((grid) => {
  const items = grid.querySelectorAll('.stack-item');
  gsap.from(items, {
    opacity: 0,
    y: 20,
    duration: 0.5,
    stagger: 0.08,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: grid,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  });
});

/* ─── NAV SCROLL EFFECT ─── */
ScrollTrigger.create({
  start: 'top -80',
  onUpdate: (self) => {
    const nav = document.querySelector('nav');
    if (self.direction === 1 && self.progress > 0.05) {
      gsap.to(nav, { y: -80, duration: 0.3, ease: 'power2.in' });
    } else {
      gsap.to(nav, { y: 0, duration: 0.3, ease: 'power2.out' });
    }
  },
});

/* ─── ACTIVE NAV LINK ─── */
const navLinks = document.querySelectorAll('.nav-links a');
const sections = ['about', 'stack', 'projects', 'experience', 'contact'];

sections.forEach((id) => {
  ScrollTrigger.create({
    trigger: `#${id}`,
    start: 'top 40%',
    end: 'bottom 40%',
    onToggle: (self) => {
      if (self.isActive) {
        navLinks.forEach((link) => link.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${id}"]`);
        active?.classList.add('active');
      }
    },
  });
});

/* ─── SCROLL PROGRESS BAR ─── */
const progressBar = document.getElementById('scroll-progress');
if (progressBar) {
  ScrollTrigger.create({
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      gsap.set(progressBar, { scaleX: self.progress });
    },
  });
}

/* ─── SMOOTH ANCHOR SCROLLING ─── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
    if (!href) return;
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── STATS COUNTER ANIMATION ─── */
document.querySelectorAll('.stat-number').forEach((el) => {
  const target = parseInt(el.getAttribute('data-target') || '0', 10);
  const prefix = el.getAttribute('data-prefix') || '';
  const suffix = el.getAttribute('data-suffix') || '';
  const obj = { val: 0 };

  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
        },
      });
    },
  });
});

/* ─── HOVER PARALLAX ON PROJECT CARDS ─── */
function add3DTilt(selector: string, intensity: number = 6) {
  document.querySelectorAll(selector).forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = (el as HTMLElement).getBoundingClientRect();
      const mouseEvent = e as MouseEvent;
      const x = ((mouseEvent.clientX - rect.left) / rect.width - 0.5) * intensity;
      const y = ((mouseEvent.clientY - rect.top) / rect.height - 0.5) * intensity;
      gsap.to(el, {
        rotateY: x,
        rotateX: -y,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 800,
      });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: 'power3.out',
      });
    });
  });
}

add3DTilt('.project-card', 6);
add3DTilt('.about-terminal', 4);

/* ─── MAGNETIC CURSOR ON CTA BUTTONS ─── */
document.querySelectorAll('.btn, .contact-link').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = (btn as HTMLElement).getBoundingClientRect();
    const mouseEvent = e as MouseEvent;
    const x = (mouseEvent.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (mouseEvent.clientY - rect.top - rect.height / 2) * 0.2;
    gsap.to(btn, {
      x,
      y,
      duration: 0.3,
      ease: 'power2.out',
    });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.5)',
    });
  });
});
