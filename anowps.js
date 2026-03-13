// script.js
// For future enhancements (currently toggle works via CSS)
console.log("Website JS loaded!");

// Example: smooth scroll for anchors if needed
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});