/*document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let fullName = document.getElementById("name").value.trim();

        let email = document.getElementById("email").value.trim();

        let message = document.getElementById("message").value.trim();

        let feedback = document.getElementById("formMessage");

        if (fullName === "") {
            feedback.textContent = 'Please enter your full name';
            feedback.style.color = 'red';
        }

        else if (!email.includes('@')) {
            feedback.textContent = 'Please enter a valid email';
            feedback.style.color = 'red';
        }
        
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            feedback.textContent = "Please enter a valid email";
            feedback.style.color = "red";
        }

        else if (message === "") {
            feedback.textContent = "Please enter your message";
            feedback.style.color = "red";
        }

        else {
            feedback.textContent = "Thank you for reaching out!";
            feedback.style.color = "green";

            // Clear all form fields immediately
            form.reset();

            // Clear success message after 3 seconds
            setTimeout(() => {
                feedback.textContent = "";
            }, 3000);
        }

    });

});*/

/*CONTACT FORM
const contactForm = document.querySelector("#contact-form");

if (contactForm) {

  contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);

    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const interest = formData.get("interest");
    const message = formData.get("message").trim();

    const subject = encodeURIComponent(
      `Website enquiry: ${interest}`
    );

    const body = encodeURIComponent(
      `Hello Dandila Tech Hub,

My name is ${name}.

Email: ${email}

Service: ${interest}

${message}

Sent from the Dandila Tech Hub website.`
    );

    // OPEN EMAIL APPLICATION
    window.location.href =
      `mailto:dandila.digital@gmail.com?subject=${subject}&body=${body}`;

    const note = document.querySelector("#form-note");

    if (note) {
      note.textContent =
        "Your email app should open with your enquiry prepared. Please send it from there.";
    }

  });

}*/

/**
 * DANDILA-tech Portfolio — Contact Form Validation & WhatsApp / Email Integration
 */
(() => {
  "use strict";

  const CONFIG = {
    whatsappNumber: "2348139167948", // Country code + number (no "+" or spaces)
    recipientEmail: "dandila.digital@gmail.com",
    defaultChannel: "whatsapp", // "whatsapp" or "email"
    minNameLength: 2,
    maxNameLength: 80,
    minMessageLength: 15,
    maxMessageLength: 2000,
    submitCooldownMs: 3000,
  };

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    if (!form) return;

    // Disable native browser popups so custom inline errors are shown consistently
    form.noValidate = true;

    const fields = {
      name: document.getElementById("name"),
      email: document.getElementById("email"),
      interest: document.getElementById("interest"),
      budget: document.getElementById("budget"),
      message: document.getElementById("message"),
    };

    const submitBtn = document.getElementById("submit");
    const formNote = document.getElementById("form-note");

    if (!fields.name || !fields.email || !fields.interest || !fields.message || !submitBtn) {
      console.warn("Contact form is missing one or more required elements.");
      return;
    }

    let hasAttemptedSubmit = false;
    let lastSubmitTime = 0;
    const touched = new Set();

    // -------------------------------------------------------------------------
    // UI Setup: Error containers, character counter & channel selector
    // -------------------------------------------------------------------------
    const errorMap = new Map();

    Object.entries(fields).forEach(([key, el]) => {
      if (!el) return;
      const errorEl = document.createElement("span");
      errorEl.className = "field-error";
      errorEl.id = `${el.id}-error`;
      errorEl.setAttribute("role", "alert");
      errorEl.setAttribute("aria-live", "polite");
      errorEl.hidden = true;
      el.insertAdjacentElement("afterend", errorEl);
      el.setAttribute("aria-describedby", errorEl.id);
      errorMap.set(key, errorEl);
    });

    // Live character counter for message textarea
    const charCounter = document.createElement("small");
    charCounter.className = "char-counter";
    const messageErrorEl = errorMap.get("message");
    if (messageErrorEl) {
      messageErrorEl.insertAdjacentElement("afterend", charCounter);
    }
    const updateCharCounter = () => {
      const len = fields.message.value.trim().length;
      charCounter.textContent = `${len} / ${CONFIG.maxMessageLength} characters`;
      charCounter.classList.toggle("char-counter--limit", len > CONFIG.maxMessageLength);
    };
    updateCharCounter();

    // Delivery channel selector (WhatsApp or Email)
    const channelWrapper = document.createElement("div");
    channelWrapper.className = "channel-selector";
    channelWrapper.setAttribute("role", "radiogroup");
    channelWrapper.setAttribute("aria-label", "Choose how to send your message");

    const channelLabel = document.createElement("span");
    channelLabel.className = "channel-selector__label";
    channelLabel.textContent = "Send message via:";
    channelWrapper.appendChild(channelLabel);

    const optionsWrap = document.createElement("div");
    optionsWrap.className = "channel-selector__options";

    const createChannelOption = (value, labelText, iconClass) => {
      const label = document.createElement("label");
      label.className = "channel-option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "deliveryChannel";
      radio.value = value;
      radio.checked = value === CONFIG.defaultChannel;

      const textWrap = document.createElement("span");
      textWrap.className = "channel-option__text";

      if (iconClass) {
        const icon = document.createElement("i");
        icon.className = iconClass;
        icon.setAttribute("aria-hidden", "true");
        textWrap.appendChild(icon);
        textWrap.appendChild(document.createTextNode(` ${labelText}`));
      } else {
        textWrap.textContent = labelText;
      }

      label.appendChild(radio);
      label.appendChild(textWrap);
      return label;
    };

    optionsWrap.appendChild(createChannelOption("whatsapp", "WhatsApp", "fa-brands fa-whatsapp"));
    optionsWrap.appendChild(createChannelOption("email", "Email", "fa-solid fa-envelope"));
    channelWrapper.appendChild(optionsWrap);

    submitBtn.parentNode.insertBefore(channelWrapper, submitBtn);

    const getSelectedChannel = () => {
      const checked = form.querySelector('input[name="deliveryChannel"]:checked');
      return checked ? checked.value : CONFIG.defaultChannel;
    };

    const syncChannelUI = () => {
      const channel = getSelectedChannel();
      if (channel === "whatsapp") {
        submitBtn.textContent = "SEND VIA WHATSAPP";
        setFormNote("WhatsApp will open with your message pre-filled and ready to send.");
      } else {
        submitBtn.textContent = "SEND VIA EMAIL";
        setFormNote("Your email app will open with your message ready to send.");
      }
    };

    form.querySelectorAll('input[name="deliveryChannel"]').forEach((radio) => {
      radio.addEventListener("change", syncChannelUI);
    });

    // -------------------------------------------------------------------------
    // Helpers: Note rendering & Validation rules
    // -------------------------------------------------------------------------
    function setFormNote(message, type = "info", extraNodes = []) {
      if (!formNote) return;
      formNote.className = "form-note";
      if (type === "success") formNote.classList.add("form-note--success");
      if (type === "error") formNote.classList.add("form-note--error");

      formNote.textContent = "";
      formNote.appendChild(document.createTextNode(message));
      extraNodes.forEach((node) => formNote.appendChild(node));
    }

    const validators = {
      name: (val) => {
        if (!val) return "Please enter your full name.";
        if (val.length < CONFIG.minNameLength) {
          return `Name must be at least ${CONFIG.minNameLength} characters.`;
        }
        if (val.length > CONFIG.maxNameLength) {
          return `Name cannot exceed ${CONFIG.maxNameLength} characters.`;
        }
        const namePattern = /^[\p{L}\p{M}][\p{L}\p{M}\s'.’\-]*$/u;
        if (!namePattern.test(val)) {
          return "Please enter a valid name using letters only.";
        }
        return "";
      },

      email: (val) => {
        if (!val) return "Please enter your email address.";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(val)) {
          return "Please enter a valid email address (e.g., name@example.com).";
        }
        return "";
      },

      interest: (val) => {
        if (!val) return "Please select the service you need.";
        return "";
      },

      budget: () => "", // Optional field

      message: (val) => {
        if (!val) return "Please describe your project.";
        if (val.length < CONFIG.minMessageLength) {
          return `Please provide at least ${CONFIG.minMessageLength} characters about your project.`;
        }
        if (val.length > CONFIG.maxMessageLength) {
          return `Message cannot exceed ${CONFIG.maxMessageLength} characters.`;
        }
        return "";
      },
    };

    function validateField(key) {
      const el = fields[key];
      const validator = validators[key];
      const errorEl = errorMap.get(key);
      if (!el || !validator || !errorEl) return true;

      const value = el.value.trim();
      const errorMsg = validator(value);

      if (errorMsg) {
        errorEl.textContent = errorMsg;
        errorEl.hidden = false;
        el.setAttribute("aria-invalid", "true");
        el.classList.add("input-error");
        el.classList.remove("input-valid");
        return false;
      }

      errorEl.textContent = "";
      errorEl.hidden = true;
      el.setAttribute("aria-invalid", "false");
      el.classList.remove("input-error");
      if (value) el.classList.add("input-valid");
      return true;
    }

    function validateAll() {
      let firstInvalid = null;
      let isValid = true;

      Object.keys(fields).forEach((key) => {
        const fieldValid = validateField(key);
        if (!fieldValid) {
          isValid = false;
          if (!firstInvalid) firstInvalid = fields[key];
        }
      });

      if (firstInvalid) firstInvalid.focus();
      return isValid;
    }

    // Bind live validation events
    Object.entries(fields).forEach(([key, el]) => {
      if (!el) return;

      el.addEventListener("blur", () => {
        touched.add(key);
        validateField(key);
      });

      const eventType = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(eventType, () => {
        if (key === "message") updateCharCounter();
        if (touched.has(key) || hasAttemptedSubmit) {
          validateField(key);
        }
      });
    });

    // -------------------------------------------------------------------------
    // Message Builders
    // -------------------------------------------------------------------------
    function getFormData() {
      return {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        service: fields.interest.value.trim(),
        budget: fields.budget?.value.trim() || "Not specified",
        message: fields.message.value.trim(),
      };
    }

    function buildWhatsAppUrl(data) {
      const text = [
        "Hello Daniel! I'm reaching out from your portfolio website.",
        "",
        `*Name:* ${data.name}`,
        `*Email:* ${data.email}`,
        `*Service:* ${data.service}`,
        `*Budget:* ${data.budget}`,
        "",
        "*Project Details:*",
        data.message,
      ].join("\n");

      return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    }

    function buildMailtoUrl(data) {
      const subject = `Project Inquiry: ${data.service} — ${data.name}`;
      const body = [
        "Hello Daniel,",
        "",
        "I am reaching out from your portfolio website with a project inquiry.",
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Service Required: ${data.service}`,
        `Project Budget: ${data.budget}`,
        "",
        "Project Details:",
        data.message,
      ].join("\r\n");

      return `mailto:${CONFIG.recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    function makeLink(text, href, openInNewTab = false) {
      const a = document.createElement("a");
      a.className = "fallback-link";
      a.href = href;
      a.textContent = text;
      if (openInNewTab) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      return a;
    }

    // -------------------------------------------------------------------------
    // Submit Handler
    // -------------------------------------------------------------------------
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      hasAttemptedSubmit = true;

      if (!validateAll()) {
        setFormNote("Please fix the highlighted fields above before submitting.", "error");
        return;
      }

      const now = Date.now();
      if (now - lastSubmitTime < CONFIG.submitCooldownMs) {
        setFormNote("Please wait a moment before sending again.", "error");
        return;
      }
      lastSubmitTime = now;

      const data = getFormData();
      const channel = getSelectedChannel();
      const whatsappUrl = buildWhatsAppUrl(data);
      const mailtoUrl = buildMailtoUrl(data);

      if (channel === "whatsapp") {
        // Open synchronously inside the submit event to avoid popup blockers
        const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

        const extras = [
          document.createTextNode(" If it didn't open, "),
          makeLink("click here to open WhatsApp", whatsappUrl, true),
          document.createTextNode(" or "),
          makeLink("send via Email instead", mailtoUrl, false),
          document.createTextNode("."),
        ];

        setFormNote(
          popup
            ? "WhatsApp opened with your project details!"
            : "Your browser blocked the new tab.",
          popup ? "success" : "error",
          extras
        );
      } else {
        window.location.href = mailtoUrl;

        const extras = [
          document.createTextNode(" If your email app didn't open, "),
          makeLink("click here to launch it", mailtoUrl, false),
          document.createTextNode(" or "),
          makeLink("send via WhatsApp instead", whatsappUrl, true),
          document.createTextNode("."),
        ];

        setFormNote("Opening your email app with your message ready.", "success", extras);
      }

      // Brief visual feedback without wiping the user's message immediately
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = channel === "whatsapp" ? "OPENING WHATSAPP..." : "OPENING EMAIL...";

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }, CONFIG.submitCooldownMs);
    });

    // Initialize button & note labels
    syncChannelUI();
  });
})();

