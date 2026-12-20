
// TYPING ANIMATION
const typingText = document.getElementById("typing-text");

const text = "Frontend Developer | Learner | Problem Solver";

let index = 0;

function typeEffect() {
    if (index < text.length) {
        typingText.textContent += text.charAt(index);
        index++;

        setTimeout(typeEffect, 90);
    }
}

typeEffect();


// CONTACT FORM
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    formStatus.textContent =
        "Thank you! Your message has been submitted.";

    contactForm.reset();

});
