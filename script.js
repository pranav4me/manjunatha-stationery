// script.js - Sri Manjunatha Xerox and Stationery

const body = document.querySelector("body");
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");
const themeButton = document.getElementById("theme-button");

// 1. Mobile menu: show or hide the links
menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// 2. Dark / light mode: toggle a class on the body
themeButton.addEventListener("click", function () {
    body.classList.toggle("dark-mode");
    if (body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light";
    } else {
        themeButton.textContent = "Dark";
    }
});

// 3. Testimonial rotator (home page): changes every 4 seconds
const testimonials = document.querySelectorAll(".testimonial");
if (testimonials.length > 0) {
    let current = 0;
    setInterval(function () {
        testimonials[current].classList.remove("show");
        current = (current + 1) % testimonials.length;
        testimonials[current].classList.add("show");
    }, 4000);
}

// 4. Gallery slider (gallery page)
const slides = document.querySelectorAll(".slide");
const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");
let slideIndex = 0;

// step is 1 for next, -1 for previous
function showSlide(step) {
    slides[slideIndex].classList.remove("show");
    slideIndex = (slideIndex + step + slides.length) % slides.length;
    slides[slideIndex].classList.add("show");
}

if (slides.length > 0) {
    nextButton.addEventListener("click", function () {
        showSlide(1);
    });
    prevButton.addEventListener("click", function () {
        showSlide(-1);
    });
}

// 5. Contact form check (contact page)
const contactForm = document.getElementById("contact-form");
if (contactForm !== null) {
    contactForm.addEventListener("submit", function (e) {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const messageBox = document.getElementById("message");
        const message = messageBox.value.trim();
        const output = document.getElementById("form-message");
        let error = "";

        if (name.length < 2) {
            error = "Please enter your name (at least 2 letters).";
        } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
            error = "Please enter a valid email address.";
        } else if (phone.length > 0 && (phone.length !== 10 || `${parseInt(phone)}` !== phone)) {
            error = "Phone must be 10 digits, or leave it empty.";
        } else if (message.length < 10) {
            error = "Please write a message of at least 10 characters.";
        }

        output.classList.remove("error");
        output.classList.remove("success");

        if (error !== "") {
            e.preventDefault(); // stop sending when something is wrong
            output.textContent = error;
            output.classList.add("error");
        } else {
            // mailto only sends the message box, so add the other details to it
            messageBox.value = `Name: ${name}, Email: ${email}, Phone: ${phone}. ${message}`;
            output.textContent = "Thank you! Your email app will open now.";
            output.classList.add("success");
        }
    });
}