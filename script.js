/**
 * Portfolio scripts — contact form validation & UX
 */
(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  if (!form) return;

  var successEl = document.getElementById("form-success");

  function showFieldError(group, message) {
    var err = group.querySelector(".form-error");
    if (err) err.textContent = message;
    group.classList.add("invalid");
  }

  function clearFieldError(group) {
    group.classList.remove("invalid");
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var nameG = form.querySelector('[data-field="name"]');
    var emailG = form.querySelector('[data-field="email"]');
    var subjectG = form.querySelector('[data-field="subject"]');
    var messageG = form.querySelector('[data-field="message"]');

    var name = form.elements.namedItem("name");
    var email = form.elements.namedItem("email");
    var subject = form.elements.namedItem("subject");
    var message = form.elements.namedItem("message");

    var valid = true;

    [nameG, emailG, subjectG, messageG].forEach(clearFieldError);

    if (!name || !name.value.trim()) {
      showFieldError(nameG, "Please enter your name.");
      valid = false;
    }

    if (!email || !email.value.trim()) {
      showFieldError(emailG, "Please enter your email.");
      valid = false;
    } else if (!validateEmail(email.value)) {
      showFieldError(emailG, "Please enter a valid email address.");
      valid = false;
    }

    if (!subject || !subject.value.trim()) {
      showFieldError(subjectG, "Please enter a subject.");
      valid = false;
    }

    if (!message || !message.value.trim()) {
      showFieldError(messageG, "Please enter a message.");
      valid = false;
    }

    if (!valid) return;

    if (successEl) {
      successEl.classList.add("visible");
      successEl.textContent =
        "Thanks — your message is ready to send. Connect this form to a backend or email service (e.g. Formspree) for production.";
    }

    form.reset();
  });

  form.querySelectorAll("input, textarea").forEach(function (el) {
    el.addEventListener("input", function () {
      var group = el.closest(".form-group");
      if (group) clearFieldError(group);
      if (successEl) successEl.classList.remove("visible");
    });
  });
})();
