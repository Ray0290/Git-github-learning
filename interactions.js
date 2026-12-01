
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

// Load saved theme
const savedTheme = localStorage.getItem("oceanTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☀️ Light";
} else {
    themeToggle.textContent = "🌙 Dark";
}

// Switch and save theme
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "☀️ Light";
        localStorage.setItem("oceanTheme", "light");
    } else {
        themeToggle.textContent = "🌙 Dark";
        localStorage.setItem("oceanTheme", "dark");
    }
});
