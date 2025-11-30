// Scroll effect for header
window.addEventListener("scroll", function () {
    const header = document.getElementById("main-header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

document.querySelectorAll('.image-hover-card img').forEach(img => {
    const original = img.src;
    const hover = img.dataset.hover;

    img.addEventListener('mouseenter', () => {
        img.src = hover;
    });

    img.addEventListener('mouseleave', () => {
        img.src = original;
    });
});