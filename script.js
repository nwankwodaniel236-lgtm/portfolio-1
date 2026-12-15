document.addEventListener("DOMContentLoaded", () => {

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
            feedback.textContent = "Message submitted successfully!";
            feedback.style.color = "green";

            // Clear all form fields immediately
            form.reset();

            // Clear success message after 3 seconds
            setTimeout(() => {
                feedback.textContent = "";
            }, 3000);
        }

    });

});

