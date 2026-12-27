/* contact.js: validation for the contact and admission enquiry forms. */
(function () {
  "use strict";

  const forms = document.querySelectorAll("form[data-validate]");
  if (!forms.length) return;

  function errorBox(field) { return document.getElementById(field.id + "-error"); }

  function setError(field, message) {
    field.setAttribute("aria-invalid", "true");
    const box = errorBox(field);
    if (box) box.textContent = message;
  }
  function clearError(field) {
    field.removeAttribute("aria-invalid");
    const box = errorBox(field);
    if (box) box.textContent = "";
  }

  function validateField(field) {
    const value = field.value.trim();
    const label = (field.labels && field.labels[0] ? field.labels[0].textContent.replace("*", "").trim() : "This field");

    if (field.required && !value) {
      setError(field, label + " is required.");
      return false;
    }
    if (value && field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError(field, "Please enter a valid email address, for example name@example.com.");
      return false;
    }
    if (value && field.type === "tel") {
      const digits = value.replace(/\D/g, "");
      if (!/^\+?[0-9\s\-()]+$/.test(value) || digits.length < 7 || digits.length > 15) {
        setError(field, "Please enter a valid phone number (7 to 15 digits).");
        return false;
      }
    }
    if (value && field.minLength > 0 && value.length < field.minLength) {
      setError(field, label + " must be at least " + field.minLength + " characters.");
      return false;
    }
    clearError(field);
    return true;
  }

  forms.forEach(function (form) {
    const fields = Array.from(form.querySelectorAll("input, select, textarea"));
    const status = form.querySelector(".form-status");

    fields.forEach(function (f) {
      f.addEventListener("blur", function () { if (f.value.trim() || f.hasAttribute("aria-invalid")) validateField(f); });
      f.addEventListener("input", function () { if (f.hasAttribute("aria-invalid")) validateField(f); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let firstInvalid = null;
      fields.forEach(function (f) {
        if (!validateField(f) && !firstInvalid) firstInvalid = f;
      });

      status.hidden = false;
      if (firstInvalid) {
        status.className = "form-status error";
        status.textContent = "Please correct the highlighted fields and try again.";
        firstInvalid.focus();
        return;
      }

      const nameField = form.querySelector('input[type="text"]');
      const name = nameField ? nameField.value.trim().split(/\s+/)[0] : "";
      status.className = "form-status success";
      status.textContent = "Thank you" + (name ? ", " + name : "") + ". Your message has been received and the school will respond shortly.";
      form.reset();
      fields.forEach(clearError);
    });
  });
})();