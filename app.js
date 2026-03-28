/* app.js - Marjan Store Premium Modernized
   Author: Antigravity AI
   Description:
   - Renders grocery products with high-quality images.
   - Modernized UI interactions and animations.
   - Glassmorphism modal with quantity controls.
   - Mock secure checkout.
*/

const PRODUCTS = [
  { 
    id: "p1", 
    name: "Organic Honey", 
    price: 350, 
    short: "Pure wildflower gold from the hives.", 
    desc: "Our Raw Organic Honey is harvested from remote wildflower fields. It's unheated, unpasteurized, and full of natural enzymes and flavor. Perfect for your morning tea, toast, or as a natural sweetener for baking.",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: "p2", 
    name: "Basmati Rice", 
    price: 3200, 
    short: "Aromatic extra-long grain (5kg).", 
    desc: "Grown in the foothills of the Himalayas, our Premium Basmati Rice is aged for 2 years to enhance its natural aroma and ensure a non-sticky, fluffy texture. This 5kg bag is perfect for family feasts and gourmet biryanis.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: "p3", 
    name: "Extra Virgin Olive Oil", 
    price: 1200, 
    short: "Cold pressed, rich in antioxidants.", 
    desc: "Single-origin, cold-pressed extra virgin olive oil. With its fruity aroma and peppery finish, it's ideal for drizzling over salads, dipping fresh bread, or finishing grilled vegetables. Rich in heart-healthy monounsaturated fats.",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacabc88c5?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: "p4", 
    name: "Roasted Almonds", 
    price: 950, 
    short: "Crunchy, sea-salted premium nuts.", 
    desc: "Carefully roasted at low temperatures to preserve their nutritional value, our premium almonds are lightly dusted with Mediterranean sea salt. A perfect protein-packed snack for health-conscious foodies.",
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: "p5", 
    name: "Organic Turmeric", 
    price: 220, 
    short: "Vibrant ground root, high curcumin.", 
    desc: "High-potency organic turmeric powder with 5% curcumin content. Sourced from sustainable farms, this vibrant spice is essential for authentic curries, golden lattes, and boosting your daily immunity.",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: "p6", 
    name: "Whole Wheat Flour", 
    price: 180, 
    short: "Stone-ground, fiber-rich atta.", 
    desc: "Traditional stone-ground whole wheat flour that retains the germ and bran. This 'Chakki' fresh atta makes soft, nutritious rotis and parathas with the wholesome goodness of the entire wheat grain.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800"
  },
];

const CART_KEY = "marjan_premium_cart";
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "{}");

const q = (sel) => document.querySelector(sel);
const formatPrice = (num) => "₹" + num.toLocaleString("en-IN");

// ---------------- Render Products ----------------
function renderProducts(items = PRODUCTS) {
  const grid = q("#products-grid");
  grid.innerHTML = "";
  
  items.forEach((p, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
      <div class="card-img-container">
        <img src="${p.image}" alt="${p.name}" class="card-img" loading="lazy">
      </div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="card-short">${p.short}</p>
      </div>
      <div class="card-footer">
        <span class="price-tag">${formatPrice(p.price)}</span>
        <button class="btn btn-primary btn-glow" data-id="${p.id}">View Details</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ---------------- Modal Logic ----------------
const modal = q("#modal");
let activeProduct = null;

function openModal(product) {
  activeProduct = product;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  q("#modal-title").textContent = product.name;
  q("#modal-desc").textContent = product.desc;
  q("#modal-price").textContent = formatPrice(product.price);
  q("#modal-image").src = product.image;
  
  const initialQty = cart[product.id] || 1;
  q("#modal-qty").value = initialQty;
  updateTotal();

  // Reset Form
  q("#payment-form").reset();
  q("#payment-success").hidden = true;
  q("#payment-form").hidden = false;
  
  // Clear errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
}

function closeModal() {
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeProduct = null;
}

function updateTotal() {
  if (!activeProduct) return;
  const qty = Number(q("#modal-qty").value) || 1;
  q("#modal-total").textContent = formatPrice(qty * activeProduct.price);
}

// ---------------- Event Handlers ----------------
function bindEvents() {
  // Opening modal
  q("#products-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-id]");
    if (!btn) return;
    const p = PRODUCTS.find(p => p.id === btn.dataset.id);
    if (p) openModal(p);
  });

  // Closing
  q("#modal-close").addEventListener("click", closeModal);
  q("#cancel-btn").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // Qty Controls
  q("#qty-plus").addEventListener("click", () => {
    q("#modal-qty").value = Number(q("#modal-qty").value) + 1;
    updateTotal();
  });
  q("#qty-minus").addEventListener("click", () => {
    const val = Number(q("#modal-qty").value);
    if (val > 1) {
      q("#modal-qty").value = val - 1;
      updateTotal();
    }
  });

  // Search
  q("#search-input").addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(term) || 
      p.short.toLowerCase().includes(term)
    );
    renderProducts(filtered);
  });

  // Card Number Formatting
  q("#card-number").addEventListener("input", (e) => {
    let v = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    let matches = v.match(/\d{4,16}/g);
    let match = matches && matches[0] || "";
    let parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      e.target.value = parts.join(" ");
    } else {
      e.target.value = v;
    }
  });

  // Checkout Submit
  q("#payment-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = q("#card-name").value;
    const cardNum = q("#card-number").value;
    
    // Simulate API delay
    const btn = q(".payment-form .btn-primary");
    const originalText = btn.textContent;
    btn.textContent = "Processing...";
    btn.disabled = true;

    setTimeout(() => {
      const qty = Number(q("#modal-qty").value);
      cart[activeProduct.id] = qty;
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      
      q("#payment-form").hidden = true;
      const success = q("#payment-success");
      success.hidden = false;
      success.innerHTML = `
        <h3>Payment Successful!</h3>
        <p>Thank you, <b>${name}</b>. Your order for <b>${activeProduct.name}</b> (x${qty}) has been placed.</p>
        <p style="font-size: 0.9rem; margin-top: 0.5rem; opacity: 0.8;">Confirmation sent to your registered card ending in ${cardNum.slice(-4)}.</p>
        <button class="btn btn-secondary" style="margin-top: 1rem; width: 100%;" onclick="location.reload()">Continue Shopping</button>
      `;
      btn.textContent = originalText;
      btn.disabled = false;
    }, 1500);
  });
}

// ---------------- Initialize ----------------
function init() {
  renderProducts();
  bindEvents();
}
init();
