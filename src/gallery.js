// =============================================
// GALLERY.JS — Carousel
// =============================================

import './navbar.js';

const slides = document.querySelectorAll('.carousel__slide');
const thumbnails = document.querySelectorAll('.carousel__thumb');
const dotsContainer = document.getElementById('carouselDots');
const btnPrev = document.getElementById('carouselPrev');
const btnNext = document.getElementById('carouselNext');
const counter = document.getElementById('carouselCounter');
const track = document.getElementById('carouselTrack');

let current = 0;
let autoplayTimer = null;
const AUTOPLAY_DELAY = 4000;

// =============================================
// BUILD DOTS
// =============================================

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'carousel__dot';
  dot.setAttribute('aria-label', `Slaid ${i + 1}`);
  if (i === 0) dot.classList.add('is-active');
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.carousel__dot');

// =============================================
// GO TO SLIDE
// =============================================

function goTo(index) {
  slides[current].classList.remove('is-active');
  thumbnails[current]?.classList.remove('is-active');
  dots[current]?.classList.remove('is-active');

  current = (index + slides.length) % slides.length;

  slides[current].classList.add('is-active');
  thumbnails[current]?.classList.add('is-active');
  dots[current]?.classList.add('is-active');
  counter.textContent = `${current + 1} / ${slides.length}`;

  // Scroll active thumbnail into view
  thumbnails[current]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

function next() { goTo(current + 1); }
function prev() { goTo(current - 1); }

// =============================================
// CONTROLS
// =============================================

btnNext.addEventListener('click', () => { resetAutoplay(); next(); });
btnPrev.addEventListener('click', () => { resetAutoplay(); prev(); });

thumbnails.forEach((thumb, i) => {
  thumb.addEventListener('click', () => { resetAutoplay(); goTo(i); });
});

// =============================================
// KEYBOARD
// =============================================

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { resetAutoplay(); next(); }
  if (e.key === 'ArrowLeft')  { resetAutoplay(); prev(); }
});

// =============================================
// TOUCH / SWIPE
// =============================================

let touchStartX = 0;
let touchEndX = 0;

track.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

track.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 50) {
    resetAutoplay();
    diff > 0 ? next() : prev();
  }
}, { passive: true });

// =============================================
// AUTOPLAY
// =============================================

function startAutoplay() {
  autoplayTimer = setInterval(next, AUTOPLAY_DELAY);
}

function resetAutoplay() {
  clearInterval(autoplayTimer);
  startAutoplay();
}

track.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
track.addEventListener('mouseleave', startAutoplay);

// =============================================
// INIT
// =============================================

counter.textContent = `1 / ${slides.length}`;
startAutoplay();
