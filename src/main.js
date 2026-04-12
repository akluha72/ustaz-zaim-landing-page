// =============================================
// MAIN.JS — Ustaz Zaim Tuition Site
// =============================================
//https://script.google.com/macros/s/AKfycbyeyO39st9k6jPJ7Aw-4HD37CvoxN6J_y2i-nahFKUSKwHjFhu8FlVW7Nw9JrZlqMM8/exec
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

  const isRadio = input.type === 'radio';

  card.addEventListener('click', () => {
    if (isRadio) {
      // Deselect all cards in the same radio group first
      document.querySelectorAll(`input[name="${input.name}"]`).forEach((r) => {
        r.closest('.checkbox-card')?.classList.remove('selected');
      });
      input.checked = true;
      card.classList.add('selected');
      // Clear sesi error
      const sesiGroup = document.querySelector('#sesi-error')?.closest('.form-group');
      if (sesiGroup) sesiGroup.classList.remove('has-error');
    } else {
      input.checked = !input.checked;
      card.classList.toggle('selected', input.checked);
    }
  });

  // Handle keyboard activation (space/enter)
  card.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      card.click();
    }
  });

  // Make card focusable
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', isRadio ? 'radio' : 'checkbox');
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

  // --- Negeri ---
  const negeri = document.getElementById('negeri');
  const negeriValid = negeri && negeri.value !== '';
  setFieldValidity('negeri', negeriValid);
  if (!negeriValid) isValid = false;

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

  return isValid;
}

// Clear error on input/change
['nama', 'telefon', 'tingkatan', 'negeri'].forEach((id) => {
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

// Google Sheets submission endpoint
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyeyO39st9k6jPJ7Aw-4HD37CvoxN6J_y2i-nahFKUSKwHjFhu8FlVW7Nw9JrZlqMM8/exec";

// Form submit handler
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const valid = validateForm();
    if (!valid) {
      const firstError = form.querySelector('.has-error .form-input, .has-error');
      if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Collect form data using the actual field names
    const subjectNames = {
      syariah:  'Syariah Islamiyyah',
      pqs:      'Pendidikan Quran Sunnah',
      pi:       'Pendidikan Agama Islam',
      tasawwur: 'Tasawwur Islam',
    };

    const selectedSubjek = Array.from(document.querySelectorAll('input[name="subjek"]:checked'))
      .map(cb => subjectNames[cb.value] || cb.value);

    const payload = {
      name:      document.getElementById('nama')?.value?.trim() || '',
      phone:     document.getElementById('telefon')?.value?.trim() || '',
      tingkatan: document.getElementById('tingkatan')?.value || '',
      location:  document.getElementById('negeri')?.value || '',
      subjects:  selectedSubjek,
      mod:       'Online',
    };

    // Loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn?.textContent ?? '';
    if (submitBtn) {
      submitBtn.textContent = 'Menghantar…';
      submitBtn.disabled = true;
    }

    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      // ✅ Success — hide form, show success message
      form.style.display = 'none';
      if (successMessage) {
        successMessage.style.display = 'flex';
        successMessage.style.flexDirection = 'column';
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } catch (err) {
      console.error('Form submission error:', err);

      // Restore button and alert user
      if (submitBtn) {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
      alert('Ralat semasa menghantar. Sila cuba lagi atau hubungi kami melalui WhatsApp.');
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
