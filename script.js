/* ═══════════════════════════════════════
   AROMAS CAFÉ · JavaScript
═══════════════════════════════════════ */

// ── Sticky Nav ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('btt').classList.toggle('visible', window.scrollY > 400);
});

// ── Mobile Menu ──
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

burger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';
});

function closeMobile() {
  menuOpen = false;
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

// ── Scroll Reveal ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      // stagger siblings
      const siblings = el.parentElement.querySelectorAll('.reveal:not(.visible)');
      let delay = 0;
      siblings.forEach(sib => {
        if (sib === el || sib.parentElement === el.parentElement) {
          setTimeout(() => sib.classList.add('visible'), delay);
          delay += 80;
        }
      });
      el.classList.add('visible');
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => {
  // skip hero reveals (handled by CSS animation)
  if (!el.closest('.hero')) revealObserver.observe(el);
});

// ── Menu Tabs slide-in observer ──
const menuTabsEl = document.getElementById('menuTabs');
if (menuTabsEl) {
  const tabsObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      menuTabsEl.classList.add('tabs-visible');
      tabsObserver.disconnect();
    }
  }, { threshold: 0.3 });
  tabsObserver.observe(menuTabsEl);
}

// ── Menu Tabs ──
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.classList.contains('active')) return;

    // Find currently active panel
    const currentPanel = document.querySelector('.menu-panel.active');

    // Deactivate old tab
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const nextPanel = document.getElementById('tab-' + tab.dataset.tab);
    if (!nextPanel || nextPanel === currentPanel) return;

    // Exit animation on current panel
    if (currentPanel) {
      currentPanel.classList.add('exit');
      currentPanel.addEventListener('animationend', () => {
        currentPanel.classList.remove('active', 'exit');
      }, { once: true });
    }

    // Small delay so exit fires first
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        nextPanel.classList.add('active');
      });
    });
  });
});

// ── Animated Counters ──
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(easeOut(progress) * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(update);
}

// ── Reservation Form ──
function handleReserve(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '✓ Reservation Requested!';
    btn.style.background = '#2D5016';
    success.classList.add('show');
    e.target.reset();

    setTimeout(() => {
      btn.textContent = 'Confirm Reservation ✓';
      btn.style.background = '';
      btn.disabled = false;
    }, 5000);
  }, 1200);
}

// ── Newsletter ──
function subscribeNewsletter(btn) {
  const input = btn.previousElementSibling;
  if (!input.value || !input.value.includes('@')) {
    input.style.borderColor = '#C4622D';
    input.focus();
    return;
  }
  btn.textContent = '✓ Joined!';
  btn.disabled = true;
  input.value = '';
  setTimeout(() => {
    btn.textContent = 'Join';
    btn.disabled = false;
  }, 4000);
}

// ── Slide Left / Right Reveal ──
const slideObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      slideObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.slide-left, .slide-right, .scale-in').forEach(el => slideObserver.observe(el));

// ── Set min date for reservation ──
(function setMinDate() {
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
})();

// ── Gallery Item Slide-Up on Scroll ──
const galleryObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      galleryObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.gallery-item').forEach(el => galleryObserver.observe(el));

// ── Gallery Slider ──
(function initGallerySlider() {
  const slider = document.getElementById('gallerySlider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.gallery__slide');
  const dotsWrap = document.getElementById('sliderDots');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  let current = 0;
  let autoTimer;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'gallery__dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    slides[current].classList.remove('active');
    dotsWrap.children[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsWrap.children[current].classList.add('active');
    slider.style.transform = `translateX(-${current * 100}%)`;
    resetTimer();
  }

  function resetTimer() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 4500);
  }

  slides[0].classList.add('active');
  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Swipe support
  let touchStartX = 0;
  slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  });

  resetTimer();
})();

// ── Hero background Ken-Burns ──
(function heroKenBurns() {
  const bg = document.querySelector('.hero__img-bg');
  if (!bg) return;
  // Once animation completes, keep subtle slow drift
  bg.addEventListener('animationend', () => {
    bg.style.animation = 'none';
    bg.style.opacity = '1';
    bg.style.transform = 'scale(1.04)';
    setTimeout(() => {
      bg.style.transition = 'transform 25s linear';
      bg.style.transform = 'scale(1.0)';
    }, 50);
  });
})();

// ── Smooth anchor scroll (fix for fixed nav offset) ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
