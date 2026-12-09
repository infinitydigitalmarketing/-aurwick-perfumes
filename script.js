
/* ============================================
   AURWICK PERFUMES â€” WEBSITE FUNCTIONS
============================================ */


/* LOADER */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 700);

});


/* HEADER SCROLL */

const header = document.getElementById("header");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

    header.classList.toggle("scrolled", window.scrollY > 50);

    backTop.classList.toggle("show", window.scrollY > 450);

}, { passive: true });


/* BACK TO TOP */

backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* MOBILE MENU */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("open");
    document.body.classList.toggle("menu-open");

});


document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");
        document.body.classList.remove("menu-open");

    });

});


/* NAVIGATION HIGHLIGHT */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 180) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* PARTICLES */

const particleContainer = document.getElementById("particles");

for (let i = 0; i < 40; i++) {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (8 + Math.random() * 15) + "s";

    particle.style.animationDelay =
        (Math.random() * 15) + "s";

    particle.style.opacity =
        (0.15 + Math.random() * 0.5);

    particle.style.width =
        (1 + Math.random() * 3) + "px";

    particle.style.height =
        particle.style.width;

    particleContainer.appendChild(particle);

}


/* AURWICK CINEMATIC SCROLL SPRAY — DENSE MIST + VISIBLE DROPLETS */

const heroSection = document.querySelector(".hero");
const heroBottle = document.getElementById("heroBottle");
const heroCap = document.querySelector(".hero-bottle-cap");
const heroSpray = document.querySelector(".hero-spray");
const sprayParticles = document.getElementById("sprayParticles");

const sprayParticleData = [];
if (sprayParticles) {
    // A mix of fine atomized mist and larger, crisp perfume droplets.
    for (let i = 0; i < 112; i++) {
        const particle = document.createElement("span");
        particle.className = "spray-particle";
        sprayParticles.appendChild(particle);

        const seed = i + 1;
        const isDroplet = i % 4 === 0 || i % 7 === 0;
        const size = isDroplet
            ? 2.8 + ((seed * 17) % 34) / 10
            : 1.1 + ((seed * 13) % 23) / 10;

        sprayParticleData.push({
            element: particle,
            travel: 95 + ((seed * 53) % 590),
            drift: (((seed * 37) % 190) - 95),
            size,
            phase: ((seed * 19) % 100) / 100,
            isDroplet,
            speed: 0.82 + ((seed * 11) % 35) / 100
        });

        particle.style.width = size + "px";
        particle.style.height = size + "px";
        particle.style.right = "0";
        particle.style.top = (35 + ((seed * 23) % 30)) + "%";
        if (!isDroplet) particle.style.opacity = "0";
    }
}

const clamp01 = value => Math.max(0, Math.min(1, value));
const smoothStep = (start, end, value) => {
    const t = clamp01((value - start) / (end - start));
    return t * t * (3 - 2 * t);
};

let sprayFrameQueued = false;

function updateAurwickSpray() {
    if (!heroSection || !heroCap || !heroSpray) return;

    const maxScroll = Math.max(1, heroSection.offsetHeight - window.innerHeight);
    const progress = clamp01(
        (window.scrollY - heroSection.offsetTop) / maxScroll
    );

    // Mobile has a longer scroll runway and gentler movement.
    const mobileView = window.matchMedia("(max-width: 768px)").matches;

    // Crystal cap rises slowly, stays open, then closes near the end.
    const opening = mobileView
        ? smoothStep(0.30, 0.53, progress)
        : smoothStep(0.08, 0.27, progress);

    const closing = mobileView
        ? 1 - smoothStep(0.92, 0.995, progress)
        : 1 - smoothStep(0.82, 0.99, progress);

    const capAmount = opening * closing;
    const capLift = mobileView ? 70 : 126;

    heroCap.style.setProperty("--cap-lift", (-capLift * capAmount) + "px");
    heroCap.style.setProperty("--cap-tilt", (mobileView ? -1.2 : -2.5) * capAmount + "deg");

    // Spray begins only after the cap has opened; it travels LEFT from the nozzle.
    const sprayIn = mobileView
        ? smoothStep(0.56, 0.73, progress)
        : smoothStep(0.25, 0.39, progress);

    const sprayOut = mobileView
        ? 1 - smoothStep(0.92, 0.995, progress)
        : 1 - smoothStep(0.81, 0.98, progress);

    const sprayAmount = sprayIn * sprayOut;

    heroSpray.style.setProperty("--spray-scale", (sprayAmount * 1.12).toFixed(3));
    heroSpray.style.setProperty("--spray-opacity", Math.min(1, sprayAmount * 1.55).toFixed(3));

    sprayParticleData.forEach((particle, index) => {
        // Staggered launch gives the spray a pressurized, continuous burst feel.
        const launch = clamp01((sprayAmount * particle.speed) - particle.phase * 0.12);
        const life = smoothStep(0.015, 0.42, launch);
        const x = particle.travel * life * (mobileView ? 0.68 : 1);
        const y = particle.drift * life * (mobileView ? 0.62 : 1);
        const opacityBase = particle.isDroplet ? 0.96 : 0.66;
        const opacity = sprayAmount <= 0.001 ? 0 : opacityBase * (0.22 + life * 0.78) * sprayAmount;

        particle.element.style.transform =
            `translate3d(${-x}px, ${y}px, 0) scale(${particle.isDroplet ? 0.55 + life * 0.9 : 0.35 + life * 0.8})`;
        particle.element.style.opacity = opacity.toFixed(3);
    });

    heroSection.style.setProperty("--hero-glow-boost", (sprayAmount * 0.34).toFixed(3));
}

function requestAurwickSprayUpdate() {
    if (sprayFrameQueued) return;
    sprayFrameQueued = true;

    requestAnimationFrame(() => {
        updateAurwickSpray();
        sprayFrameQueued = false;
    });
}

window.addEventListener("scroll", requestAurwickSprayUpdate, { passive: true });
window.addEventListener("resize", requestAurwickSprayUpdate);
window.addEventListener("load", requestAurwickSprayUpdate);
requestAurwickSprayUpdate();


/* PRODUCT DATABASE */

const products = [

    {
        name: "White Oud",
        description: "Pure Elegance",
        category: "WOODY",
        price: 949,
        image: "Images/aurwick-bottle.png"
    },

    {
        name: "Mix Fruits",
        description: "Fruity Freshness",
        category: "FRUITY",
        price: 949,
        image: "Images/aurwick-bottle.png"
    },

    {
        name: "Jaanat Firdaous",
        description: "Divine Fragrance",
        category: "FLORAL",
        price: 949,
        image: "Images/aurwick-bottle.png"
    },

    {
        name: "Magnet",
        description: "Magnetic Allure",
        category: "MYSTERY",
        price: 949,
        image: "Images/aurwick-bottle.png"
    },

    {
        name: "Drift X Male",
        description: "Bold & Dynamic",
        category: "FRESH",
        price: 949,
        image: "Images/aurwick-bottle.png"
    },

    {
        name: "La French Top Women",
        description: "French Luxury",
        category: "FEMININE",
        price: 949,
        image: "Images/aurwick-bottle.png"
    },

    {
        name: "Tag Her",
        description: "Elegant Charm",
        category: "FEMININE",
        price: 949,
        image: "Images/aurwick-bottle.png"
    },

    {
        name: "Senoritaa Women",
        description: "Classy & Graceful",
        category: "FLORAL",
        price: 949,
        image: "Images/aurwick-bottle.png"
    },

    {
        name: "Purple Oud",
        description: "Royal Sophistication",
        category: "OUD",
        price: 949,
        image: "Images/aurwick-bottle.png"
    },

    {
        name: "Blue Sports",
        description: "Fresh Energy",
        category: "SPORTS",
        price: 949,
        image: "Images/aurwick-bottle.png"
    }

];


/* RENDER PRODUCTS */

const productGrid = document.getElementById("productGrid");

function renderProducts(list = products) {

    productGrid.innerHTML = "";

    list.forEach(product => {

        const originalIndex = products.indexOf(product);

        const card = document.createElement("article");

        card.className = "product-card reveal visible";

        card.innerHTML = `

            <div class="product-image">

                <span class="product-number">
                    ${String(originalIndex + 1).padStart(2, "0")}
                </span>

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

            </div>

            <div class="product-info">

                <div class="product-category">
                    ${product.category}
                </div>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-price">
                    \u20B9${product.price}
                </div>

                <button
                    class="add-cart"
                    data-index="${originalIndex}"
                >
                    ADD TO COLLECTION &#43;
                </button>

            </div>

        `;

        productGrid.appendChild(card);

    });

}


renderProducts();


/* CART DATABASE */

let cart = [];

const cartCount = document.getElementById("cartCount");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


/* ADD TO CART */

productGrid.addEventListener("click", (event) => {

    const button = event.target.closest(".add-cart");

    if (!button) return;

    const productIndex = Number(button.dataset.index);

    const product = products[productIndex];

    cart.push(product);

    updateCart();

    showToast(product.name + " added to your collection âœ¦");

});


/* UPDATE CART */

function updateCart() {

    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your collection is empty.
            </p>
        `;

    }

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="cart-item-info">

                <h3>${product.name}</h3>

                <p>\u20B9${product.price}</p>

            </div>

            <button
                class="cart-remove"
                data-remove="${index}"
            >
                Ã—
            </button>

        `;

        cartItems.appendChild(item);

    });

    cartTotal.textContent = "\u20B9" + total;

}


/* REMOVE CART ITEM */

cartItems.addEventListener("click", (event) => {

    const button = event.target.closest(".cart-remove");

    if (!button) return;

    const index = Number(button.dataset.remove);

    cart.splice(index, 1);

    updateCart();

});


/* OPEN CART */

document.getElementById("cartBtn").addEventListener("click", () => {

    cartOverlay.classList.add("open");
    document.body.classList.add("cart-open");

});


/* CLOSE CART */

document.getElementById("cartClose").addEventListener("click", closeCart);

cartOverlay.addEventListener("click", (event) => {

    if (event.target === cartOverlay) {
        closeCart();
    }

});


function closeCart() {

    cartOverlay.classList.remove("open");
    document.body.classList.remove("cart-open");

}


/* WHATSAPP ORDER */

document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Your collection is empty!");

        return;

    }

    const phone = "919220240306";

    let message = "Hello AURWICK PERFUMES! I would like to order:\n\n";

    cart.forEach(product => {

        message +=
            "â€¢ " +
            product.name +
            " - \u20B9" +
            product.price +
            "\n";

    });

    const total = cart.reduce((sum, product) => {
        return sum + product.price;
    }, 0);

    message += "\nTotal: \u20B9" + total;

    message += "\n\nPlease share order details.";

    const whatsappURL =
        "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});


/* TOAST MESSAGE */

const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* SEARCH */

const searchBtn = document.getElementById("searchBtn");
const searchPanel = document.getElementById("searchPanel");
const searchClose = document.getElementById("searchClose");
const searchInput = document.getElementById("searchInput");
const searchSubmit = document.getElementById("searchSubmit");


searchBtn.addEventListener("click", () => {

    searchPanel.classList.add("open");

    setTimeout(() => {
        searchInput.focus();
    }, 300);

});


searchClose.addEventListener("click", () => {

    searchPanel.classList.remove("open");

});


function performSearch() {

    const query = searchInput.value.trim().toLowerCase();

    const filtered = products.filter(product => {

        return (
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );

    });

    renderProducts(filtered);

    searchPanel.classList.remove("open");

    document.getElementById("collection").scrollIntoView({
        behavior: "smooth"
    });

    if (filtered.length === 0) {

        showToast("No fragrance found. Try another search.");

    }

}


searchSubmit.addEventListener("click", performSearch);

searchInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        performSearch();
    }

});


/* REVIEWS SLIDER */

/* Placeholder content â€” replace with actual customer reviews. */

const reviews = [

    {
        text: "Discover a fragrance that makes every moment feel special.",
        name: "The AURWICK Experience"
    },

    {
        text: "Elegance is a scent that stays in your memory.",
        name: "Your Signature Scent"
    },

    {
        text: "A fragrance is the finishing touch to your personality.",
        name: "Luxury Fragrance Collection"
    }

];


let reviewIndex = 0;

const reviewText = document.getElementById("reviewText");
const reviewName = document.getElementById("reviewName");
const reviewDots = document.getElementById("reviewDots");


function renderReviewDots() {

    reviewDots.innerHTML = "";

    reviews.forEach((review, index) => {

        const dot = document.createElement("span");

        dot.className =
            "review-dot" +
            (index === reviewIndex ? " active" : "");

        dot.addEventListener("click", () => {

            reviewIndex = index;

            updateReview();

        });

        reviewDots.appendChild(dot);

    });

}


function updateReview() {

    reviewText.textContent = reviews[reviewIndex].text;

    reviewName.textContent = reviews[reviewIndex].name;

    renderReviewDots();

}


document.getElementById("reviewNext").addEventListener("click", () => {

    reviewIndex = (reviewIndex + 1) % reviews.length;

    updateReview();

});


document.getElementById("reviewPrev").addEventListener("click", () => {

    reviewIndex =
        (reviewIndex - 1 + reviews.length) % reviews.length;

    updateReview();

});


renderReviewDots();


/* AUTOMATIC REVIEWS */

setInterval(() => {

    reviewIndex = (reviewIndex + 1) % reviews.length;

    updateReview();

}, 6000);


/* ESCAPE KEY */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        searchPanel.classList.remove("open");

        cartOverlay.classList.remove("open");

        nav.classList.remove("open");

        document.body.classList.remove("menu-open");

        document.body.classList.remove("cart-open");

    }

});


/* SMOOTH ANCHORS */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});


/* START CART */

updateCart();


