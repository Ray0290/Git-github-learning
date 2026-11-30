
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
