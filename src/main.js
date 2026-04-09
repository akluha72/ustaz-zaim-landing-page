// =============================================
// MAIN.JS — Ustaz Zaim Tuition Site
// =============================================

// =============================================
// 1. SMOOTH SCROLL — All anchor links
// =============================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// =============================================
// 2. NAVBAR — .scrolled class on scroll > 60px
// =============================================

const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
// Run on load in case page is pre-scrolled
handleNavbarScroll();

// =============================================
// 3. SUBJECT CHECKBOX CARDS — .selected toggle
// =============================================

document.querySelectorAll('.checkbox-card').forEach((card) => {
  const input = card.querySelector('.checkbox-card__input');
  if (!input) return;

  card.addEventListener('click', () => {
    input.checked = !input.checked;
    card.classList.toggle('selected', input.checked);
  });

  // Handle keyboard activation (space/enter)
  card.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      input.checked = !input.checked;
      card.classList.toggle('selected', input.checked);
    }
  });

  // Make card focusable
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'checkbox');
  card.setAttribute('aria-checked', 'false');
});

// =============================================
// 4. REGISTRATION FORM — Validation & Submit
// =============================================

const form = document.getElementById('registerForm');
const successMessage = document.getElementById('successMessage');

/**
 * Show or clear error state on a form group.
 * @param {string} fieldId - The input element id
 * @param {boolean} isValid
 */
function setFieldValidity(fieldId, isValid) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  const group = field.closest('.form-group');
  if (!group) return;

  if (isValid) {
    group.classList.remove('has-error');
    field.classList.remove('is-invalid');
  } else {
    group.classList.add('has-error');
    field.classList.add('is-invalid');
  }
}

/**
 * Validate the entire form.
 * Returns true if all required fields pass.
 */
function validateForm() {
  let isValid = true;

  // --- Nama ---
  const nama = document.getElementById('nama');
  const namaValid = nama && nama.value.trim().length >= 3;
  setFieldValidity('nama', namaValid);
  if (!namaValid) isValid = false;

  // --- Telefon ---
  const telefon = document.getElementById('telefon');
  const phonePattern = /^[0-9]{9,12}$/;
  const telefonValid = telefon && phonePattern.test(telefon.value.trim().replace(/[\s\-]/g, ''));
  setFieldValidity('telefon', telefonValid);
  if (!telefonValid) isValid = false;

  // --- Tingkatan ---
  const tingkatan = document.getElementById('tingkatan');
  const tingkatanValid = tingkatan && tingkatan.value !== '';
  setFieldValidity('tingkatan', tingkatanValid);
  if (!tingkatanValid) isValid = false;

  // --- Subjek (at least one checkbox) ---
  const subjekCheckboxes = document.querySelectorAll('input[name="subjek"]:checked');
  const subjekValid = subjekCheckboxes.length > 0;
  const subjekGroup = document.querySelector('#subjek-error')?.closest('.form-group');
  const subjekError = document.getElementById('subjek-error');
  if (subjekGroup && subjekError) {
    if (subjekValid) {
      subjekGroup.classList.remove('has-error');
      subjekError.style.display = 'none';
    } else {
      subjekGroup.classList.add('has-error');
      subjekError.style.display = 'block';
      isValid = false;
    }
  }

  // --- Mod ---
  const mod = document.getElementById('mod');
  const modValid = mod && mod.value !== '';
  setFieldValidity('mod', modValid);
  if (!modValid) isValid = false;

  return isValid;
}

// Clear error on input/change
['nama', 'telefon', 'tingkatan', 'mod'].forEach((id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => setFieldValidity(id, true));
  el.addEventListener('change', () => setFieldValidity(id, true));
});

// Clear subjek error when any checkbox is toggled
document.querySelectorAll('input[name="subjek"]').forEach((cb) => {
  cb.addEventListener('change', () => {
    const subjekGroup = document.querySelector('#subjek-error')?.closest('.form-group');
    const subjekError = document.getElementById('subjek-error');
    if (subjekGroup) subjekGroup.classList.remove('has-error');
    if (subjekError) subjekError.style.display = 'none';
  });
});

// Form submit handler
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const valid = validateForm();
    if (!valid) {
      // Scroll to first error
      const firstError = form.querySelector('.has-error .form-input, .has-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // ✅ Valid — hide form, show success
    form.style.display = 'none';
    if (successMessage) {
      successMessage.style.display = 'flex';
      successMessage.style.flexDirection = 'column';
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

// =============================================
// 5. INTERSECTION OBSERVER — Subtle fade-in
//    for section reveal on scroll
// =============================================

const revealElements = document.querySelectorAll(
  '.subject-card, .feature-item, .testimonial-card, .timeline__item, .tutor__profile'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach((el) => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});
