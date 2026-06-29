const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const header = document.querySelector(".header");
const contactForm = document.querySelector(".contact-form");
const revealElements = document.querySelectorAll(".reveal");
const scrollProgress = document.getElementById("scrollProgress");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuBtn.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

const revealOnScroll = () => {
    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (elementTop < window.innerHeight - revealPoint) {
            element.classList.add("active");
        }
    });
};

const updateScrollProgress = () => {
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollTop = window.scrollY;
    const progress = (scrollTop / pageHeight) * 100;
    scrollProgress.style.width = `${progress}%`;
};

window.addEventListener("scroll", () => {
    revealOnScroll();
    updateScrollProgress();

    header.style.boxShadow =
        window.scrollY > 50
            ? "0 10px 30px rgba(139, 94, 52, 0.12)"
            : "none";
});

window.addEventListener("load", () => {
    revealOnScroll();
    updateScrollProgress();
});

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your order request has been received.");
    contactForm.reset();
});