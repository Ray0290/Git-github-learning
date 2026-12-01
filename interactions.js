
// =================================
// OCEAN - INTERACTIVE EXPERIENCE
// =================================

// 1. CUSTOM GLOWING CURSOR

const cursor = document.createElement("div");
cursor.classList.add("custom-cursor");

document.body.appendChild(cursor);

document.addEventListener("mousemove", (event) => {
    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";
});

// 2. ANIMATED TYPING HEADLINE

const typingText = document.getElementById("typing-text");

const headline = "Build Something Extraordinary.";

let charIndex = 0;

function typeHeadline() {
    if (charIndex < headline.length) {
        typingText.textContent += headline.charAt(charIndex);
        charIndex++;

        setTimeout(typeHeadline, 100);
    }
}

typeHeadline();


const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

// Update theme appearance
function updateTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light-mode");
        themeIcon.textContent = "☀️";
        themeLabel.textContent = "Light";
    } else {
        document.body.classList.remove("light-mode");
        themeIcon.textContent = "🌙";
        themeLabel.textContent = "Dark";
    }

    localStorage.setItem("oceanTheme", theme);
}

// Load saved theme
const savedTheme = localStorage.getItem("oceanTheme") || "dark";
updateTheme(savedTheme);

// Switch theme
themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.contains("light-mode");

    updateTheme(isLight ? "dark" : "light");

    themeIcon.classList.remove("icon-spin");
    void themeIcon.offsetWidth;
    themeIcon.classList.add("icon-spin");
});

/* =================================
   OCEAN - 3D HOLOGRAPHIC CARDS
================================= */

const holographicCards = document.querySelectorAll(
    ".glass-card, .project-card, .testimonial-card"
);

holographicCards.forEach(card => {

    card.addEventListener("pointermove", (event) => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("pointerleave", () => {
        card.style.transform = "";
        card.style.setProperty("--mouse-x", "50%");
        card.style.setProperty("--mouse-y", "50%");
    });

});
