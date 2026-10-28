// Ambalavanan Rudhraksha — Shared JS (cart, wishlist, rendering, UI)

const Store = {
  getCart() {
    return JSON.parse(localStorage.getItem("dd_cart") || "[]");
  },
  setCart(c) {
    localStorage.setItem("dd_cart", JSON.stringify(c));
    updateCounts();
  },
  getWishlist() {
    return JSON.parse(localStorage.getItem("dd_wishlist") || "[]");
  },
  setWishlist(w) {
    localStorage.setItem("dd_wishlist", JSON.stringify(w));
    updateCounts();
  },
};

function addToCart(id, qty = 1) {
  const cart = Store.getCart();
  const existing = cart.find((i) => i.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty });
  }
  Store.setCart(cart);
  showToast("Added to cart");
}
function removeFromCart(id) {
  Store.setCart(Store.getCart().filter((i) => i.id !== id));
  if (typeof renderCartPage === "function") renderCartPage();
}
function updateCartQty(id, qty) {
  const cart = Store.getCart();
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.qty = Math.max(1, qty);
    Store.setCart(cart);
  }
  if (typeof renderCartPage === "function") renderCartPage();
}
function toggleWishlist(id) {
  let w = Store.getWishlist();
  if (w.includes(id)) {
    w = w.filter((x) => x !== id);
    showToast("Removed from wishlist");
  } else {
    w.push(id);
    showToast("Added to wishlist");
  }
  Store.setWishlist(w);
  document
    .querySelectorAll(`[data-wishlist-id="${id}"]`)
    .forEach((btn) => btn.classList.toggle("active"));
}
function updateCounts() {
  const cartCount = Store.getCart().reduce((s, i) => s + i.qty, 0);
  const wishCount = Store.getWishlist().length;
  document
    .querySelectorAll(".cart-count")
    .forEach((el) => (el.textContent = cartCount));
  document
    .querySelectorAll(".wishlist-count")
    .forEach((el) => (el.textContent = wishCount));
}
function showToast(msg) {
  let t = document.querySelector(".toast-devotional");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast-devotional";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2200);
}

function starRating(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html +=
      i <= Math.round(rating)
        ? '<i class="bi bi-star-fill"></i>'
        : '<i class="bi bi-star"></i>';
  }
  return html;
}

function productCard(p) {
  const wished = Store.getWishlist().includes(p.id);
  return `
  <div class="col-6 col-md-4 col-lg-3">
    <div class="product-card">
      <div class="product-img-wrap">
        <a href="product-details.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <button class="wishlist-btn ${wished ? "active" : ""}" data-wishlist-id="${p.id}" onclick="toggleWishlist(${p.id})" aria-label="Toggle wishlist">
          <i class="bi ${wished ? "bi-heart-fill" : "bi-heart"}"></i>
        </button>
      </div>
      <div class="product-body">
        <div class="product-cat">${p.category}</div>
        <a href="product-details.html?id=${p.id}" class="product-name">${p.name}</a>
        <div class="product-rating">${starRating(p.rating)} <span class="text-muted small">(${p.reviewCount})</span></div>
        <div class="product-price">
          <span class="price-current">₹${p.discountPrice}</span>
          ${p.discountPrice < p.price ? `<span class="price-original">₹${p.price}</span>` : ""}
        </div>
        <div class="product-actions">
          <button class="btn btn-maroon" onclick="addToCart(${p.id})">Add to Cart</button>
          <a href="product-details.html?id=${p.id}" class="btn btn-outline-gold">View</a>
        </div>
      </div>
    </div>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  updateCounts();
  const toggle = document.querySelector(".mobile-nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("mobile-open"));
  }
});
