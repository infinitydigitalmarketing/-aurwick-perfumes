
/* ==========================================
   AURWICK PERFUMES — WEBSITE JAVASCRIPT
========================================== */


/* LOADER */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 900);

});


/* HEADER SCROLL */

const header = document.getElementById("header");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    if (window.scrollY > 500) {
        backTop.classList.add("show");
    } else {
        backTop.classList.remove("show");
    }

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


/* ACTIVE NAV LINK */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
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


/* GOLD PARTICLES */

const particleContainer = document.getElementById("particles");

for (let i = 0; i < 35; i++) {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (8 + Math.random() * 15) + "s";

    particle.style.animationDelay =
        (Math.random() * 12) + "s";

    particle.style.opacity =
        Math.random() * 0.4;

    particleContainer.appendChild(particle);

}


/* BOTTLE SCROLL PARALLAX */

const signatureBottle = document.querySelector(".hero-bottle");

let bottleScrollTicking = false;

function updateBottleParallax() {

    if (!signatureBottle) return;

    const scrollY = window.scrollY;

    const movement = Math.max(
        -70,
        Math.min(70, scrollY * -0.12)
    );

    const rotation = Math.max(
        -4,
        Math.min(4, scrollY * 0.006)
    );

    signatureBottle.style.setProperty(
        "--bottle-scroll",
        `${movement}px`
    );

    signatureBottle.style.setProperty(
        "--bottle-rotation",
        `${rotation}deg`
    );

    bottleScrollTicking = false;

}

window.addEventListener("scroll", () => {

    if (!bottleScrollTicking) {

        requestAnimationFrame(updateBottleParallax);

        bottleScrollTicking = true;

    }

}, { passive: true });

updateBottleParallax();


/* PRODUCT DATA */

/*
   NOTE:
   Product prices below are sample prices.
   Replace these with your actual prices before launch.
*/

const products = [

    {
        name: "White Oud",
        description: "Pure Elegance",
        category: "WOODY",
        price: 499,
        image: "images/aurwick-bottle.png"
    },

    {
        name: "Mix Fruits",
        description: "Fruity Freshness",
        category: "FRUITY",
        price: 499,
        image: "images/aurwick-bottle.png"
    },

    {
        name: "Jaanat Firdaous",
        description: "Divine Fragrance",
        category: "FLORAL",
        price: 499,
        image: "images/aurwick-bottle.png"
    },

    {
        name: "Magnet",
        description: "Magnetic Allure",
        category: "MYSTERY",
        price: 499,
        image: "images/aurwick-bottle.png"
    },

    {
        name: "Drift X Male",
        description: "Bold & Dynamic",
        category: "FRESH",
        price: 499,
        image: "images/aurwick-bottle.png"
    },

    {
        name: "La French Top Women",
        description: "French Luxury",
        category: "FEMININE",
        price: 499,
        image: "images/aurwick-bottle.png"
    },

    {
        name: "Tag Her",
        description: "Elegant Charm",
        category: "FEMININE",
        price: 499,
        image: "images/aurwick-bottle.png"
    },

    {
        name: "Senoritaa Women",
        description: "Classy & Graceful",
        category: "FLORAL",
        price: 499,
        image: "images/aurwick-bottle.png"
    },

    {
        name: "Purple Oud",
        description: "Royal Sophistication",
        category: "OUD",
        price: 499,
        image: "images/aurwick-bottle.png"
    },

    {
        name: "Blue Sports",
        description: "Fresh Energy",
        category: "SPORTS",
        price: 499,
        image: "images/aurwick-bottle.png"
    }

];


/* RENDER PRODUCTS */

const productGrid = document.getElementById("productGrid");

function renderProducts(list = products) {

    productGrid.innerHTML = "";

    list.forEach((product, index) => {

        const card = document.createElement("article");

        card.className = "product-card reveal visible";

        card.style.setProperty(
            "--delay",
            `${index * 0.06}s`
        );

        card.innerHTML = `

            <div class="product-image">

                <span class="product-number">
                    0${index + 1}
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
                    ₹${product.price}
                </div>

                <div class="product-actions">

                    <button
                        class="add-cart"
                        data-index="${index}"
                    >
                        ADD TO CART +
                    </button>

                </div>

            </div>

        `;

        productGrid.appendChild(card);

    });

}

renderProducts();


/* CART */

let cart = [];

const cartCount = document.getElementById("cartCount");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


/* ADD TO CART */

productGrid.addEventListener("click", (event) => {

    const button = event.target.closest(".add-cart");

    if (!button) return;

    const index = Number(button.dataset.index);

    const product = products[index];

    cart.push(product);

    updateCart();

    showToast(product.name + " added to your collection ✦");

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

                <p>₹${product.price}</p>

            </div>

            <button
                class="cart-remove"
                data-remove="${index}"
                aria-label="Remove item"
            >
                ×
            </button>

        `;

        cartItems.appendChild(item);

    });

    cartTotal.textContent = "₹" + total;

}


/* REMOVE FROM CART */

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


/* WHATSAPP CHECKOUT */

document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Your collection is empty!");

        return;

    }

    const phone = "919220240306";

    let message = "Hello AURWICK PERFUMES! I would like to order:\n\n";

    cart.forEach(product => {

        message +=
            "• " +
            product.name +
            " - ₹" +
            product.price +
            "\n";

    });

    const total = cart.reduce((sum, product) => {
        return sum + product.price;
    }, 0);

    message += "\nTotal: ₹" + total;

    message += "\n\nPlease share order details.";

    const whatsappURL =
        "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});


/* TOAST */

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

    if (!query) {

        renderProducts();

        searchPanel.classList.remove("open");

        document.getElementById("collection").scrollIntoView({
            behavior: "smooth"
        });

        return;

    }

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

/*
   These are sample placeholder testimonials.
   Replace them with genuine customer reviews.
*/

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


/* AUTO REVIEW SLIDER */

setInterval(() => {

    reviewIndex = (reviewIndex + 1) % reviews.length;

    updateReview();

}, 6000);


/* CLOSE SEARCH WITH ESC */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        searchPanel.classList.remove("open");

        cartOverlay.classList.remove("open");

        nav.classList.remove("open");

        document.body.classList.remove("menu-open");

        document.body.classList.remove("cart-open");

    }

});


/* SMOOTH SCROLL */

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


/* INITIAL CART */

updateCart();

