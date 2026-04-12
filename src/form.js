// ============================================================
// WEBSITE FORM HANDLER
// Replace your existing form submit handler with this
// ============================================================

// Step 1: Paste your Apps Script Web App URL below after deploying
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyeyO39st9k6jPJ7Aw-4HD37CvoxN6J_y2i-nahFKUSKwHjFhu8FlVW7Nw9JrZlqMM8/exec";

// Step 2: Wire up your form — find your existing submit button handler
// and replace the form submission logic with this function

async function handleFormSubmit(event) {
    event.preventDefault();

    const submitBtn = document.querySelector('button[type="submit"], .form__submit, #submitBtn');
    const originalText = submitBtn ? submitBtn.textContent : "";

    // Collect form values — adjust selectors to match your actual form fields
    const formData = {
        name: document.querySelector('[name="name"], #name, #nama')?.value?.trim() || "",
        phone: document.querySelector('[name="phone"], #phone, #telefon')?.value?.trim() || "",
        tingkatan: document.querySelector('[name="tingkatan"], #tingkatan')?.value || "",
        subjects: getSelectedSubjects(),
        mod: document.querySelector('[name="mod"], #mod')?.value || "Online",
        location: document.querySelector('[name="location"], #location, #kawasan')?.value?.trim() || "",
    };

    // Basic validation
    if (!formData.name || !formData.phone || !formData.tingkatan || formData.subjects.length === 0) {
        showFormError("Sila lengkapkan semua maklumat yang diperlukan.");
        return;
    }

    // Loading state
    if (submitBtn) {
        submitBtn.textContent = "Menghantar...";
        submitBtn.disabled = true;
    }

    try {
        const response = await fetch(APPS_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors", // required for Apps Script
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        // no-cors means we can't read the response body,
        // but if it doesn't throw, submission was sent
        showFormSuccess();

    } catch (error) {
        console.error("Form submission error:", error);
        showFormError("Ralat semasa menghantar. Sila cuba lagi atau hubungi kami melalui WhatsApp.");

        if (submitBtn) {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }
}

// Collect checked/selected subjects from your form
function getSelectedSubjects() {
    const subjects = [];

    // Handles checkbox inputs
    document.querySelectorAll('input[type="checkbox"][name="subjects"]:checked, input[type="checkbox"].subject-checkbox:checked').forEach(cb => {
        subjects.push(cb.value);
    });

    // Fallback: handles a select element
    if (subjects.length === 0) {
        const select = document.querySelector('select[name="subjects"], #subjects');
        if (select) {
            Array.from(select.selectedOptions).forEach(opt => subjects.push(opt.value));
        }
    }

    return subjects;
}

function showFormSuccess() {
    // Show your existing success state
    const successEl = document.getElementById("form-success") || document.querySelector(".form__success");
    const formEl = document.getElementById("daftar-form") || document.querySelector("form");

    if (successEl) successEl.style.display = "block";
    if (formEl) formEl.style.display = "none";
}

function showFormError(message) {
    const errorEl = document.getElementById("form-error") || document.querySelector(".form__error");
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = "block";
    } else {
        alert(message);
    }
}

// Attach handler — adjust selector to match your actual form element
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("daftar-form") || document.querySelector("form");
    if (form) {
        form.addEventListener("submit", handleFormSubmit);
    }
});