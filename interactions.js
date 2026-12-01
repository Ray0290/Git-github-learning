
// =================================
// OCEAN - INTERACTIVE EXPERIENCE
// =================================

// 1. CUSTOM GLOWING CURSOR

const cursor = document.createElement("div");
cursor.classList.add("custom-cursor");
document.body.appendChild(cursor);

document.addEventListener("pointermove", (event) => {
    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";
});

// 2. ANIMATED TYPING HEADLINE

const typingText = document.getElementById("typing-text");
const headline = "Build Something Extraordinary.";

let charIndex = 0;

function typeHeadline() {
    if (typingText && charIndex < headline.length) {
        typingText.textContent += headline.charAt(charIndex);
        charIndex++;
        setTimeout(typeHeadline, 100);
    }
}

typeHeadline();

// 3. DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

function updateTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light-mode");
        if (themeIcon) themeIcon.textContent = "☀️";
        if (themeLabel) themeLabel.textContent = "Light";
    } else {
        document.body.classList.remove("light-mode");
        if (themeIcon) themeIcon.textContent = "🌙";
        if (themeLabel) themeLabel.textContent = "Dark";
    }

    localStorage.setItem("oceanTheme", theme);
}

const savedTheme = localStorage.getItem("oceanTheme") || "dark";
updateTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isLight = document.body.classList.contains("light-mode");

        updateTheme(isLight ? "dark" : "light");

        themeIcon.classList.remove("icon-spin");
        void themeIcon.offsetWidth;
        themeIcon.classList.add("icon-spin");
    });
}

// 4. PREMIUM 3D HOLOGRAPHIC CARDS

const holographicCards = document.querySelectorAll(
    ".glass-card, .project-card, .testimonial-card, .faq-container details"
);

const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (canHover) {
    holographicCards.forEach(card => {

        card.addEventListener("pointermove", (event) => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -7;
            const rotateY = ((x - centerX) / centerX) * 7;

           card.style.setProperty("--mouse-x", `${x}px`);
card.style.setProperty("--mouse-y", `${y}px`);
card.style.setProperty("--mouse-position", `${x}px ${y}px`);
            
            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener("pointerleave", () => {

            card.style.transform = "";

            card.style.setProperty("--mouse-x", "50%");
            card.style.setProperty("--mouse-y", "50%");

        });

    });
}
