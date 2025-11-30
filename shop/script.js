// 1️⃣ Define JSON first
const featuredCollections = [
    {
        id: "01",
        title: "Transit Ripped",
        priceOriginal: 2500,
        priceDiscount: 1699,
        img: "../images/TransitRipped.webp",
        imgHover: "images/TransitRipped-animated.jpg"
    },
    {
        id: "02",
        title: "Concise Distressed",
        priceOriginal: 2500,
        priceDiscount: 1699,
        img: "../images/ConciseDistressed.webp",
        imgHover: "images/ConciseDistressed-animated.jpg"
    },
    {
        id: "03",
        title: "Ferrari F1 cap",
        priceOriginal: 1500,
        priceDiscount: 999,
        img: "../images/FerrariF1cap.webp",
        imgHover: "images/FerrariF1cap-animated.jpg"
    },
    {
        id: "03",
        title: "Ferrari F1 cap",
        priceOriginal: 1500,
        priceDiscount: 999,
        img: "../images/FerrariF1cap.webp",
        imgHover: "images/FerrariF1cap-animated.jpg"
    },
    {
        id: "03",
        title: "Ferrari F1 cap",
        priceOriginal: 1500,
        priceDiscount: 999,
        img: "../images/FerrariF1cap.webp",
        imgHover: "images/FerrariF1cap-animated.jpg"
    },
    {
        id: "03",
        title: "Ferrari F1 cap",
        priceOriginal: 1500,
        priceDiscount: 999,
        img: "../images/FerrariF1cap.webp",
        imgHover: "images/FerrariF1cap-animated.jpg"
    },
    {
        id: "03",
        title: "Ferrari F1 cap",
        priceOriginal: 1500,
        priceDiscount: 999,
        img: "../images/FerrariF1cap.webp",
        imgHover: "images/FerrariF1cap-animated.jpg"
    },
    {
        id: "03",
        title: "Ferrari F1 cap",
        priceOriginal: 1500,
        priceDiscount: 999,
        img: "../images/FerrariF1cap.webp",
        imgHover: "images/FerrariF1cap-animated.jpg"
    },
    {
        id: "03",
        title: "Ferrari F1 cap",
        priceOriginal: 1500,
        priceDiscount: 999,
        img: "../images/FerrariF1cap.webp",
        imgHover: "images/FerrariF1cap-animated.jpg"
    },
    {
        id: "03",
        title: "Ferrari F1 cap",
        priceOriginal: 1500,
        priceDiscount: 999,
        img: "../images/FerrariF1cap.webp",
        imgHover: "images/FerrariF1cap-animated.jpg"
    },
    {
        id: "04",
        title: "CBA Logo Cap (Black)",
        priceOriginal: 2000,
        priceDiscount: 1399,
        img: "../images/CBALogoCap.webp",
        imgHover: "images/CBALogoCap-animated.webp"
    }
];

// 2️⃣ Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('featured-cards');

    featuredCollections.forEach(item => {
        const col = document.createElement('div');
        col.className = 'col-lg-3 mb-4'; // optional margin-bottom

        col.innerHTML = `
        <div class="card image-hover-card" style="width: 18rem;">
          <img src="${item.img}" data-hover="${item.imgHover}" class="card-img-top" alt="${item.title}">
          <div class="card-body">
            <p class="card-text">${item.id}) ${item.title}</p>
            <p class="card-text"><s>Rs.${item.priceOriginal}</s> Rs. ${item.priceDiscount}</p>
          </div>
        </div>
      `;

        container.appendChild(col);
    });

    // Hover effect
    document.querySelectorAll('.image-hover-card img').forEach(img => {
        const originalSrc = img.src;
        const hoverSrc = img.dataset.hover;

        img.addEventListener('mouseover', () => img.src = hoverSrc);
        img.addEventListener('mouseout', () => img.src = originalSrc);
    });
});



// Header scroll effect
window.addEventListener('scroll', function () {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
