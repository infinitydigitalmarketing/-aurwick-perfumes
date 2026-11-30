/* =========================================
   AURWICK PERFUMES
   WEBSITE INTERACTIONS
========================================= */

/* ---------- CONFIGURATION ---------- */

// WhatsApp number: country code + number, without + or spaces
const WHATSAPP_NUMBER = "919220240306";

// Instagram profile - replace with your real Instagram URL
const INSTAGRAM_URL = "https://www.instagram.com/";

// Demo product prices - edit these when your prices are final


/* ---------- PRODUCTS ---------- */

const products = [
  {
    id: 1,
    name: "White Oud",
    category: "oud",
    tags: ["oud", "men"],
    description: "Deep oud. Pure elegance. A bold signature.",
    price: 499,
    oldPrice: 799,
    tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 2,
    name: "Mix Fruits",
    category: "fresh",
    tags: ["fresh", "women"],
    description: "A vibrant blend of juicy fruity notes.",
    price: 399,
    oldPrice: 699,
    tag: "FRESH",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 3,
    name: "Jaanat Firdous",
    category: "floral",
    tags: ["floral", "women"],
    description: "Soft florals. A heavenly fragrance.",
    price: 499,
    oldPrice: 799,
    tag: "SIGNATURE",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 4,
    name: "Magnet",
    category: "oud",
    tags: ["oud", "men"],
    description: "Magnetic allure with a luxurious character.",
    price: 499,
    oldPrice: 799,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1615639080162-c8c6b1a4b6e8?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 5,
    name: "Drift X Male",
    category: "fresh",
    tags: ["fresh", "men"],
    description: "Bold, dynamic and effortlessly confident.",
    price: 499,
    oldPrice: 799,
    tag: "FOR HIM",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 6,
    name: "La French Top Women",
    category: "floral",
    tags: ["floral", "women"],
    description: "French-inspired elegance and femininity.",
    price: 499,
    oldPrice: 799,
    tag: "FOR HER",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 7,
    name: "Tag Her",
    category: "floral",
    tags: ["floral", "women"],
    description: "Elegant charm with a captivating trail.",
    price: 499,
    oldPrice: 799,
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 8,
    name: "Senoritaa Women",
    category: "floral",
    tags: ["floral", "women"],
    description: "Classy, graceful and unforgettable.",
    price: 499,
    oldPrice: 799,
    tag: "FOR HER",
    image: "https://images.unsplash.com/photo-1592842232655-e4d3e9b7a2d4?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 9,
    name: "Purple Oud",
    category: "oud",
    tags: ["oud", "men", "women"],
    description: "Royal sophistication with a mysterious aura.",
    price: 599,
    oldPrice: 899,
    tag: "LUXURY",
    image: "https://images.unsplash.com/photo-1585389402725-5d6b6b6e6e6e?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 10,
    name: "Blue Sports",
    category: "fresh",
    tags: ["fresh", "men"],
    description: "Fresh energy for your everyday adventure.",
    price: 399,
    oldPrice: 699,
    tag: "SPORT",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=85"
  }
];


/* ---------- REVIEWS ---------- */

// Demo review content. Replace with genuine customer feedback.

const reviews = [
  {
    quote: "A fragrance that feels luxurious from the very first moment. Absolutely beautiful.",
    author: "AURWICK CUSTOMER"
  },
  {
    quote: "The fragrance is elegant, beautiful and perfect for everyday wear.",
    author: "AURWICK CUSTOMER"
  },
  {
    quote: "Loved the fragrance and the premium feel. Definitely exploring more scents.",
    author: "AURWICK CUSTOMER"
  },
  {
    quote: "A beautiful fragrance experience. The scent really makes you feel special.",
    author: "AURWICK CUSTOMER"
  }
];


/* ---------- ELEMENTS ---------- */

const productGrid = document.getElementById("productGrid");

const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

const cartCount = document.getElementById("cartCount");
const cartHeadingCount = document.getElementById("cartHeadingCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const searchBtn = document.getElementById("searchBtn");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const closeSearch = document.getElementById("closeSearch");

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

const toast = document.getElementById("toast");

let cart = JSON.parse(localStorage.getItem("aurwickCart")) || [];
let activeFilter = "all";


/* ---------- PRICE FORMAT ---------- */

function formatPrice(price) {
  return "₹" + Number(price).toLocaleString("en-IN");
}


/* ---------- RENDER PRODUCTS ---------- */

function renderProducts(list = products) {

  if (!list.length) {
    productGrid.innerHTML = `
      <div class="no-products">
        <h3>No fragrances found</h3>
        <p>Try searching for a different scent.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = list.map((product, index) => {

    return `
      <article class="product-card reveal visible"
        style="--delay:${index * 0.06}s">

        <div class="product-image">

          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >

          <span class="product-tag">${product.tag}</span>

          <div class="product-quick-add">
            <button
              class="quick-add-btn"
              onclick="addToCart(${product.id})"
            >
              ADD TO BAG +
            </button>
          </div>

        </div>

        <div class="product-info">

          <span class="product-category">
            ${product.category}
          </span>

          <h3 class="product-name">
            ${product.name}
          </h3>

          <p class="product-description">
            ${product.description}
          </p>

          <div class="product-bottom">

            <div class="product-price">
              ${formatPrice(product.price)}
              <del>${formatPrice(product.oldPrice)}</del>
            </div>

            <button
              class="product-add"
              aria-label="Add ${product.name} to bag"
              onclick="addToCart(${product.id})"
            >
              +
            </button>

          </div>

        </div>

      </article>
    `;

  }).join("");

}


/* ---------- FILTER PRODUCTS ---------- */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    activeFilter = button.dataset.filter;

    const filteredProducts = activeFilter === "all"
      ? products
      : products.filter(product => product.tags.includes(activeFilter));

    renderProducts(filteredProducts);

  });

});


/* ---------- SEARCH ---------- */

searchBtn.addEventListener("click", () => {

  searchPanel.classList.toggle("open");

  if (searchPanel.classList.contains("open")) {
    setTimeout(() => searchInput.focus(), 300);
  }

});

closeSearch.addEventListener("click", () => {

  searchPanel.classList.remove("open");
  searchInput.value = "";

  renderProducts(products);

});

searchInput.addEventListener("input", () => {

  const query = searchInput.value.toLowerCase().trim();

  const results = products.filter(product => {

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.tags.some(tag => tag.includes(query))
    );

  });

  renderProducts(results);

  document.getElementById("collection").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

});


/* ---------- ADD TO CART ---------- */

function addToCart(id) {

  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  saveCart();

  showToast(`${product.name} added to your bag ✦`);

  // Small cart button animation
  cartBtn.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.25)" },
      { transform: "scale(1)" }
    ],
    {
      duration: 350,
      easing: "ease-out"
    }
  );

}


/* ---------- REMOVE ITEM ---------- */

function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  saveCart();

}


/* ---------- QUANTITY ---------- */

function changeQuantity(id, amount) {

  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  saveCart();

}


/* ---------- SAVE CART ---------- */

function saveCart() {

  localStorage.setItem("aurwickCart", JSON.stringify(cart));

  renderCart();

}


/* ---------- RENDER CART ---------- */

function renderCart() {

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartCount.textContent = totalQuantity;
  cartHeadingCount.textContent = `(${totalQuantity})`;
  cartTotal.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {

    cartItems.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">✧</div>
        <p>Your fragrance journey begins here.</p>
      </div>
    `;

    return;
  }

  cartItems.innerHTML = cart.map(item => {

    return `
      <div class="cart-item">

        <img src="${item.image}" alt="${item.name}">

        <div class="cart-item-info">

          <h3>${item.name}</h3>

          <p>${formatPrice(item.price)}</p>

          <div class="quantity-controls">

            <button onclick="changeQuantity(${item.id}, -1)">−</button>

            <span>${item.quantity}</span>

            <button onclick="changeQuantity(${item.id}, 1)">+</button>

          </div>

          <button
            class="remove-item"
            onclick="removeFromCart(${item.id})"
          >
            REMOVE
          </button>

        </div>

      </div>
    `;

  }).join("");

}


/* ---------- OPEN / CLOSE CART ---------- */

function openCart() {

  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.classList.add("no-scroll");

}

function closeCartDrawer() {

  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.classList.remove("no-scroll");

}

cartBtn.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);


/* ---------- WHATSAPP CHECKOUT ---------- */

document.getElementById("checkoutBtn").addEventListener("click", () => {

  if (cart.length === 0) {

    showToast("Your bag is empty!");

    return;
  }

  let message = "✨ *AURWICK PERFUMES - NEW ORDER* ✨\n\n";

  message += "*Order Details:*\n\n";

  cart.forEach(item => {

    message += `• ${item.name}\n`;
    message += `  Quantity: ${item.quantity}\n`;
    message += `  Price: ${formatPrice(item.price * item.quantity)}\n\n`;

  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  message += `*TOTAL: ${formatPrice(total)}*\n\n`;
  message += "Please confirm my order. Thank you!";

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");

});


/* ---------- TOAST ---------- */

let toastTimer;

function showToast(message) {

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);

}


/* ---------- MOBILE MENU ---------- */

menuBtn.addEventListener("click", () => {

  menuBtn.classList.toggle("active");
  nav.classList.toggle("open");

});

document.querySelectorAll(".nav-link").forEach(link => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");
    menuBtn.classList.remove("active");

  });

});


/* ---------- HEADER SCROLL ---------- */

const header = document.getElementById("header");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

  if (window.scrollY > 80) {

    header.classList.add("scrolled");
    backTop.classList.add("show");

  } else {

    header.classList.remove("scrolled");
    backTop.classList.remove("show");

  }

});


/* ---------- BACK TO TOP ---------- */

backTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* ---------- SCROLL REVEAL ---------- */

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

function observeReveals() {

  document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
  ).forEach(element => {

    revealObserver.observe(element);

  });

}

observeReveals();


/* ---------- REVIEW SLIDER ---------- */

let currentReview = 0;

const reviewContent = document.getElementById("reviewContent");
const reviewDots = document.getElementById("reviewDots");

function renderReview() {

  const review = reviews[currentReview];

  reviewContent.innerHTML = `
    <div class="review-slide">

      <div class="stars">★★★★★</div>

      <p class="review-quote">
        “${review.quote}”
      </p>

      <div class="review-author">
        — ${review.author}
      </div>

    </div>
  `;

  reviewDots.innerHTML = reviews.map((_, index) => {

    return `
      <button
        class="review-dot ${index === currentReview ? "active" : ""}"
        data-index="${index}"
        aria-label="Review ${index + 1}"
      ></button>
    `;

  }).join("");

  document.querySelectorAll(".review-dot").forEach(dot => {

    dot.addEventListener("click", () => {

      currentReview = Number(dot.dataset.index);

      renderReview();

    });

  });

}

document.getElementById("nextReview").addEventListener("click", () => {

  currentReview = (currentReview + 1) % reviews.length;

  renderReview();

});

document.getElementById("prevReview").addEventListener("click", () => {

  currentReview =
    (currentReview - 1 + reviews.length) % reviews.length;

  renderReview();

});

// Auto-slide reviews
setInterval(() => {

  currentReview = (currentReview + 1) % reviews.length;

  renderReview();

}, 6000);


/* ---------- INSTAGRAM / WHATSAPP ---------- */

document.getElementById("instagramLink").href = INSTAGRAM_URL;

document.getElementById("whatsappLink").href =
  `https://wa.me/${WHATSAPP_NUMBER}`;


/* ---------- PARTICLES ---------- */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let particleAnimation;

function resizeCanvas() {

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  createParticles();

}

function createParticles() {

  particles = [];

  const count = Math.min(
    Math.floor(window.innerWidth / 10),
    110
  );

  for (let i = 0; i < count; i++) {

    particles.push({

      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,

      size: Math.random() * 2 + 0.4,

      speedY: Math.random() * 0.35 + 0.1,
      speedX: (Math.random() - 0.5) * 0.25,

      opacity: Math.random() * 0.5 + 0.1,

      phase: Math.random() * Math.PI * 2

    });

  }

}

function animateParticles() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(particle => {

    particle.y -= particle.speedY;
    particle.x += particle.speedX;

    particle.phase += 0.02;

    if (particle.y < -10) {
      particle.y = canvas.height + 10;
    }

    if (particle.x < -10) {
      particle.x = canvas.width + 10;
    }

    if (particle.x > canvas.width + 10) {
      particle.x = -10;
    }

    const opacity =
      particle.opacity * (0.6 + Math.sin(particle.phase) * 0.4);

    ctx.beginPath();

    ctx.arc(
      particle.x,
      particle.y,
      particle.size,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = `rgba(226, 180, 86, ${opacity})`;

    ctx.shadowBlur = 10;
    ctx.shadowColor = "#c99a38";

    ctx.fill();

  });

  particleAnimation = requestAnimationFrame(animateParticles);

}

window.addEventListener("resize", resizeCanvas);


/* ---------- PRELOADER ---------- */

window.addEventListener("load", () => {

  setTimeout(() => {

    document.getElementById("preloader").classList.add("hide");

  }, 1200);

});


/* ---------- INITIALIZE ---------- */

renderProducts();
renderCart();
renderReview();
resizeCanvas();
animateParticles();

console.log("✨ AURWICK PERFUMES website loaded successfully!");