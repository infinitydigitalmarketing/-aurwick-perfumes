
/* ============================================
   AURWICK PERFUMES — WEBSITE FUNCTIONS
============================================ */


/* LOADER */

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => {
            loader.classList.add("hide");
        }, 700);
    }
});


/* HEADER SCROLL + BACK TO TOP */

const header = document.getElementById("header");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }

    if (backTop) {
        backTop.classList.toggle("show", window.scrollY > 450);
    }
}, { passive: true });


/* BACK TO TOP */

if (backTop) {
    backTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* MOBILE MENU */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("open");
        document.body.classList.toggle("menu-open");
    });
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        if (nav) nav.classList.remove("open");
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
}, { passive: true });


/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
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
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


/* PARTICLES */

const particleContainer = document.getElementById("particles");

if (particleContainer) {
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

        particle.style.height = particle.style.width;

        particleContainer.appendChild(particle);
    }
}


/* HERO BOTTLE PARALLAX */

const heroBottle = document.querySelector(".hero-bottle");

window.addEventListener("scroll", () => {
    if (!heroBottle) return;

    const scroll = window.scrollY;
    const movement = Math.min(scroll * -0.10, 60);

    heroBottle.style.setProperty(
        "--bottle-scroll",
        movement + "px"
    );
}, { passive: true });


/* ============================================
   SCROLL-CONTROLLED PERFUME VIDEO
   Scroll down = video forward
   Scroll up = video reverse
   Stop scrolling = video stops
============================================ */

const scrollExperience = document.getElementById("scroll-experience");
const scrollVideo = document.getElementById("aurwickScrollVideo");
const scrollProgressBar = document.getElementById("aurwickScrollProgress");

let videoFrameRequest = null;
let videoMetadataReady = false;
let lastVideoProgress = -1;

if (scrollExperience && scrollVideo) {

    // Video must be controlled only by scrolling.
    scrollVideo.pause();
    scrollVideo.muted = true;
    scrollVideo.playsInline = true;

    scrollVideo.addEventListener("loadedmetadata", () => {
        videoMetadataReady = true;
        updateScrollVideo();
    });

    scrollVideo.addEventListener("loadeddata", () => {
        videoMetadataReady = true;
        updateScrollVideo();
    });

    scrollVideo.addEventListener("error", () => {
        console.warn(
            "AURWICK scroll video could not load. Check videos/aurwick-scroll-spray.mp4"
        );
    });

    function updateScrollVideo() {

        if (!scrollExperience || !scrollVideo) return;

        if (!videoMetadataReady || !Number.isFinite(scrollVideo.duration)) {
            return;
        }

        const sectionRect = scrollExperience.getBoundingClientRect();

        const scrollDistance =
            scrollExperience.offsetHeight - window.innerHeight;

        if (scrollDistance <= 0) return;

        // Calculate scroll progress from 0 to 1.
        const rawProgress = -sectionRect.top / scrollDistance;

        const progress = Math.max(
            0,
            Math.min(1, rawProgress)
        );

        // Update the gold progress line.
        if (scrollProgressBar) {
            scrollProgressBar.style.width =
                (progress * 100) + "%";
        }

        // Avoid unnecessary frame seeking.
        if (Math.abs(progress - lastVideoProgress) < 0.001) {
            return;
        }

        lastVideoProgress = progress;

        // Map scroll progress to the video timeline.
        const targetTime = Math.max(
            0,
            Math.min(
                scrollVideo.duration - 0.04,
                progress * scrollVideo.duration
            )
        );

        // Pause normal playback so scrolling is the only controller.
        if (!scrollVideo.paused) {
            scrollVideo.pause();
        }

        // Seek to the exact frame represented by scroll position.
        try {
            scrollVideo.currentTime = targetTime;
        } catch (error) {
            console.warn("AURWICK video seek:", error);
        }
    }

    function requestVideoUpdate() {
        if (videoFrameRequest) return;

        videoFrameRequest = requestAnimationFrame(() => {
            videoFrameRequest = null;
            updateScrollVideo();
        });
    }

    window.addEventListener("scroll", requestVideoUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestVideoUpdate);

    // Also initialize after metadata is available.
    if (scrollVideo.readyState >= 1) {
        videoMetadataReady = true;
        updateScrollVideo();
    }
}


/* ============================================
   PRODUCT DATABASE
============================================ */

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

    if (!productGrid) return;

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
                    ₹${product.price}
                </div>

                <button
                    class="add-cart"
                    data-index="${originalIndex}"
                >
                    ADD TO COLLECTION +
                </button>

            </div>

        `;

        productGrid.appendChild(card);

    });

}

renderProducts();


/* ============================================
   CART DATABASE
============================================ */

let cart = [];

const cartCount = document.getElementById("cartCount");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


/* ADD TO CART */

if (productGrid) {
    productGrid.addEventListener("click", (event) => {

        const button = event.target.closest(".add-cart");

        if (!button) return;

        const productIndex = Number(button.dataset.index);
        const product = products[productIndex];

        if (!product) return;

        cart.push(product);

        updateCart();

        showToast(product.name + " added to your collection ✦");

    });
}


/* UPDATE CART */

function updateCart() {

    if (!cartCount || !cartItems || !cartTotal) return;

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
                aria-label="Remove ${product.name}"
            >
                ×
            </button>

        `;

        cartItems.appendChild(item);

    });

    cartTotal.textContent = "₹" + total;

}


/* REMOVE CART ITEM */

if (cartItems) {
    cartItems.addEventListener("click", (event) => {

        const button = event.target.closest(".cart-remove");

        if (!button) return;

        const index = Number(button.dataset.remove);

        cart.splice(index, 1);

        updateCart();

    });
}


/* OPEN CART */

const cartBtn = document.getElementById("cartBtn");

if (cartBtn && cartOverlay) {
    cartBtn.addEventListener("click", () => {

        cartOverlay.classList.add("open");
        document.body.classList.add("cart-open");

    });
}


/* CLOSE CART */

const cartClose = document.getElementById("cartClose");

if (cartClose) {
    cartClose.addEventListener("click", closeCart);
}

if (cartOverlay) {
    cartOverlay.addEventListener("click", (event) => {

        if (event.target === cartOverlay) {
            closeCart();
        }

    });
}

function closeCart() {

    if (cartOverlay) {
        cartOverlay.classList.remove("open");
    }

    document.body.classList.remove("cart-open");

}


/* WHATSAPP ORDER */

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {

            showToast("Your collection is empty!");

            return;

        }

        const phone = "919220240306";

        let message =
            "Hello AURWICK PERFUMES! I would like to order:\n\n";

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
}


/* ============================================
   TOAST MESSAGE
============================================ */

const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);

}


/* ============================================
   SEARCH
============================================ */

const searchBtn = document.getElementById("searchBtn");
const searchPanel = document.getElementById("searchPanel");
const searchClose = document.getElementById("searchClose");
const searchInput = document.getElementById("searchInput");
const searchSubmit = document.getElementById("searchSubmit");


if (searchBtn && searchPanel) {
    searchBtn.addEventListener("click", () => {

        searchPanel.classList.add("open");

        setTimeout(() => {
            if (searchInput) searchInput.focus();
        }, 300);

    });
}


if (searchClose && searchPanel) {
    searchClose.addEventListener("click", () => {
        searchPanel.classList.remove("open");
    });
}


function performSearch() {

    if (!searchInput) return;

    const query = searchInput.value.trim().toLowerCase();

    const filtered = products.filter(product => {

        return (
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );

    });

    renderProducts(filtered);

    if (searchPanel) {
        searchPanel.classList.remove("open");
    }

    const collection = document.getElementById("collection");

    if (collection) {
        collection.scrollIntoView({
            behavior: "smooth"
        });
    }

    if (filtered.length === 0) {
        showToast("No fragrance found. Try another search.");
    }

}


if (searchSubmit) {
    searchSubmit.addEventListener("click", performSearch);
}

if (searchInput) {
    searchInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {
            performSearch();
        }

    });
}


/* ============================================
   REVIEWS SLIDER
============================================ */

/* Placeholder content — replace with actual customer reviews. */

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

    if (!reviewDots) return;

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

    if (reviewText) {
        reviewText.textContent = reviews[reviewIndex].text;
    }

    if (reviewName) {
        reviewName.textContent = reviews[reviewIndex].name;
    }

    renderReviewDots();

}


const reviewNext = document.getElementById("reviewNext");
const reviewPrev = document.getElementById("reviewPrev");


if (reviewNext) {
    reviewNext.addEventListener("click", () => {

        reviewIndex = (reviewIndex + 1) % reviews.length;

        updateReview();

    });
}


if (reviewPrev) {
    reviewPrev.addEventListener("click", () => {

        reviewIndex =
            (reviewIndex - 1 + reviews.length) % reviews.length;

        updateReview();

    });
}


renderReviewDots();


/* AUTOMATIC REVIEWS */

setInterval(() => {

    reviewIndex = (reviewIndex + 1) % reviews.length;

    updateReview();

}, 6000);


/* ============================================
   ESCAPE KEY
============================================ */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        if (searchPanel) {
            searchPanel.classList.remove("open");
        }

        if (cartOverlay) {
            cartOverlay.classList.remove("open");
        }

        if (nav) {
            nav.classList.remove("open");
        }

        document.body.classList.remove("menu-open");
        document.body.classList.remove("cart-open");

    }

});


/* ============================================
   SMOOTH ANCHORS
============================================ */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const selector = this.getAttribute("href");

        if (!selector || selector === "#") return;

        const target = document.querySelector(selector);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});


/* START CART */

updateCart();


/* ============================================
   AURWICK — SCRIPT READY
============================================ */

console.log("AURWICK PERFUMES — Website loaded successfully.");
