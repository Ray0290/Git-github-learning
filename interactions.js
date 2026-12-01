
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
