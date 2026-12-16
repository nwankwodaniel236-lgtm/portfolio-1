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

// CONTACT FORM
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

}

