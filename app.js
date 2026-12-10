/* ============================================================
   Inversiones A&B 04 - Bodega Online (Guarenas & Guatire)
   ============================================================ */

// 1. 6 CARTOON FOOD AVATARS (SVG illustrations)
const CARTOON_AVATARS = [
  {
    id: "arepa",
    label: "Arepita Feliz",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="38" fill="#FEF3C7"/>
      <ellipse cx="40" cy="42" rx="28" ry="24" fill="#F59E0B" stroke="#92400E" stroke-width="2.5"/>
      <ellipse cx="40" cy="40" rx="24" ry="20" fill="#FBBF24"/>
      <circle cx="28" cy="30" r="2.2" fill="#92400E" opacity="0.5"/>
      <circle cx="51" cy="29" r="2" fill="#92400E" opacity="0.5"/>
      <circle cx="32" cy="40" r="3.5" fill="#1E293B"/>
      <circle cx="48" cy="40" r="3.5" fill="#1E293B"/>
      <circle cx="33" cy="38.8" r="1.2" fill="#FFF"/>
      <circle cx="49" cy="38.8" r="1.2" fill="#FFF"/>
      <ellipse cx="26" cy="45" rx="3.5" ry="2" fill="#FB7185" opacity="0.7"/>
      <ellipse cx="54" cy="45" rx="3.5" ry="2" fill="#FB7185" opacity="0.7"/>
      <path d="M35 47 Q40 53 45 47" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "pizza",
    label: "Pizza Alegre",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="38" fill="#FEE2E2"/>
      <path d="M40 12 L66 60 Q40 68 14 60 Z" fill="#FACC15" stroke="#92400E" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M13 58 Q40 67 67 58" fill="none" stroke="#D97706" stroke-width="7" stroke-linecap="round"/>
      <circle cx="40" cy="28" r="4" fill="#EF4444"/>
      <circle cx="29" cy="50" r="4" fill="#EF4444"/>
      <circle cx="52" cy="48" r="3.5" fill="#EF4444"/>
      <circle cx="34" cy="39" r="3" fill="#1E293B"/>
      <circle cx="46" cy="39" r="3" fill="#1E293B"/>
      <circle cx="35" cy="38" r="1" fill="#FFF"/>
      <circle cx="47" cy="38" r="1" fill="#FFF"/>
      <path d="M36 45 Q40 49 44 45" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "burger",
    label: "Burger Crack",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="38" fill="#DCFCE7"/>
      <path d="M16 37 C16 20, 64 20, 64 37 Z" fill="#F59E0B" stroke="#78350F" stroke-width="2.2"/>
      <ellipse cx="30" cy="26" rx="2" ry="1.2" fill="#FEF3C7"/>
      <ellipse cx="42" cy="24" rx="2" ry="1.2" fill="#FEF3C7"/>
      <ellipse cx="52" cy="27" rx="2" ry="1.2" fill="#FEF3C7"/>
      <path d="M14 40 Q22 44 30 40 T46 40 T66 40" fill="none" stroke="#22C55E" stroke-width="5" stroke-linecap="round"/>
      <rect x="16" y="42" width="48" height="9" rx="4.5" fill="#7C2D12"/>
      <path d="M22 42 L34 42 L28 49 Z" fill="#FACC15"/>
      <path d="M18 51 H62 V56 C62 61, 18 61, 18 56 Z" fill="#F59E0B" stroke="#78350F" stroke-width="2.2"/>
      <circle cx="33" cy="32" r="2.8" fill="#1E293B"/>
      <circle cx="47" cy="32" r="2.8" fill="#1E293B"/>
      <path d="M37 34 Q40 37 43 34" fill="none" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "donut",
    label: "Dona Dulce",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="38" fill="#FCE7F3"/>
      <circle cx="40" cy="41" r="25" fill="#F59E0B" stroke="#92400E" stroke-width="2.3"/>
      <path d="M16 40 C16 24, 64 24, 64 40 C60 44, 54 39, 49 43 C44 46, 36 46, 31 43 C26 39, 20 44, 16 40 Z" fill="#F472B6"/>
      <circle cx="40" cy="41" r="8" fill="#FCE7F3" stroke="#92400E" stroke-width="2"/>
      <rect x="26" y="25" width="5" height="2" rx="1" fill="#38BDF8" transform="rotate(20 26 25)"/>
      <rect x="49" y="24" width="5" height="2" rx="1" fill="#FACC15" transform="rotate(-25 49 24)"/>
      <rect x="55" y="34" width="5" height="2" rx="1" fill="#4ADE80" transform="rotate(15 55 34)"/>
      <circle cx="28" cy="35" r="2.7" fill="#1E293B"/>
      <circle cx="52" cy="35" r="2.7" fill="#1E293B"/>
      <path d="M35 55 Q40 59 45 55" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "empanada",
    label: "Empanadita",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="38" fill="#FFEDD5"/>
      <path d="M14 52 C14 25, 66 25, 66 52 Z" fill="#FBBF24" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M15 52 Q40 59 65 52" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
      <circle cx="32" cy="41" r="3.2" fill="#1E293B"/>
      <circle cx="48" cy="41" r="3.2" fill="#1E293B"/>
      <circle cx="33" cy="39.8" r="1.1" fill="#FFF"/>
      <circle cx="49" cy="39.8" r="1.1" fill="#FFF"/>
      <ellipse cx="26" cy="45" rx="3" ry="1.8" fill="#FB7185" opacity="0.7"/>
      <ellipse cx="54" cy="45" rx="3" ry="1.8" fill="#FB7185" opacity="0.7"/>
      <path d="M36 46 Q40 50 44 46" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "icecream",
    label: "Helado Cool",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="38" fill="#E0F2FE"/>
      <path d="M27 42 L40 69 L53 42 Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="40" cy="32" r="16" fill="#FB7185" stroke="#BE123C" stroke-width="2"/>
      <circle cx="31" cy="39" r="6" fill="#FB7185"/>
      <circle cx="49" cy="39" r="6" fill="#FB7185"/>
      <circle cx="40" cy="15" r="4" fill="#EF4444"/>
      <circle cx="34" cy="31" r="2.8" fill="#1E293B"/>
      <circle cx="46" cy="31" r="2.8" fill="#1E293B"/>
      <circle cx="35" cy="30" r="1" fill="#FFF"/>
      <circle cx="47" cy="30" r="1" fill="#FFF"/>
      <path d="M36 37 Q40 41 44 37" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  }
];

// 2. GUARENAS & GUATIRE GEOFENCE BOUNDS
const GUARENAS_GUATIRE_BOUNDS = {
  minLat: 10.425,
  maxLat: 10.520,
  minLng: -66.685,
  maxLng: -66.480,
  centerLat: 10.4715,
  centerLng: -66.5780
};

// 3. DEFAULT STORE DATA
const DEFAULT_PRODUCTS = [
  { id: "p1", name: "Harina Pan 1kg", category: "Víveres", priceUsd: 1.20, stock: 40, icon: "🌽", image: "" },
  { id: "p2", name: "Refresco Coca-Cola 2L", category: "Bebidas", priceUsd: 2.00, stock: 24, icon: "🥤", image: "" },
  { id: "p3", name: "Chocolate Savoy 100g", category: "Confitería", priceUsd: 1.50, stock: 30, icon: "🍫", image: "" },
  { id: "p4", name: "Galletas Oreo Familiar", category: "Confitería", priceUsd: 1.80, stock: 22, icon: "🍪", image: "" },
  { id: "p5", name: "Leche Completa 1L", category: "Lácteos", priceUsd: 1.65, stock: 18, icon: "🥛", image: "" },
  { id: "p6", name: "Queso Blanco Duro 500g", category: "Lácteos", priceUsd: 3.10, stock: 15, icon: "🧀", image: "" },
  { id: "p7", name: "Arroz Mary Tradicional 1kg", category: "Víveres", priceUsd: 1.35, stock: 35, icon: "🍚", image: "" },
  { id: "p8", name: "Combo Desayuno Criollo", category: "Combos / Ofertas", priceUsd: 5.50, stock: 12, icon: "🎁", image: "" }
];

const DEFAULT_SETTINGS = {
  storeName: "Inversiones A&B 04",
  bcvRate: 52.50,
  deliveryFeeUsd: 1.50,
  waNumber: "584125550404",
  pmBank: "Banesco (0134)",
  pmCi: "V-20123456",
  pmPhone: "0412-5550404",
  adminPin: "Andre80193.."
};

const STORAGE_KEYS = {
  products: "ab04_products_v1",
  settings: "ab04_settings_v1",
  cart: "ab04_cart_v1",
  customer: "ab04_customer_v1",
  customersList: "ab04_customers_list_v1",
  orders: "ab04_orders_v1",
  cloud: "ab04_cloud_v1"
};

const savedSettings = loadJSON(STORAGE_KEYS.settings, {});
if (savedSettings && savedSettings.adminPin === "1234") {
  savedSettings.adminPin = DEFAULT_SETTINGS.adminPin;
  saveJSON(STORAGE_KEYS.settings, savedSettings);
}

// 4. APP STATE
let state = {
  products: loadJSON(STORAGE_KEYS.products, DEFAULT_PRODUCTS),
  settings: { ...DEFAULT_SETTINGS, ...savedSettings },
  cart: loadJSON(STORAGE_KEYS.cart, []),
  customer: loadJSON(STORAGE_KEYS.customer, null),
  customersList: loadJSON(STORAGE_KEYS.customersList, []),
  orders: loadJSON(STORAGE_KEYS.orders, []),
  cloud: {
    supabaseUrl: (window.AB04_CLOUD_CONFIG && window.AB04_CLOUD_CONFIG.supabaseUrl) || "",
    supabaseAnonKey: (window.AB04_CLOUD_CONFIG && window.AB04_CLOUD_CONFIG.supabaseAnonKey) || "",
    ...loadJSON(STORAGE_KEYS.cloud, {})
  },
  activeCategory: "Todos",
  searchQuery: "",
  activeView: "catalog",
  selectedAvatarId: "arepa",
  deliveryLocation: {
    lat: null,
    lng: null,
    sector: "",
    valid: false
  },
  uploadedProductImage: ""
};

let leafletMap = null;
let deliveryMarker = null;

// 5. INITIALIZATION
document.addEventListener("DOMContentLoaded", async () => {
  initAvatarPicker();
  bindEvents();
  renderAll();
  await syncFromSupabaseIfConfigured();
});

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn("Storage warning:", err);
  }
}

function formatUsd(amount) {
  return `$${Number(amount || 0).toFixed(2)}`;
}

function formatBs(amountUsd) {
  const bs = Number(amountUsd || 0) * Number(state.settings.bcvRate || 1);
  return `Bs. ${bs.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatBsRaw(bsValue) {
  return `Bs. ${Number(bsValue || 0).toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}

// 6. RENDERING
function renderAll() {
  renderHeaderAndSettings();
  renderProducts();
  renderCart();
  renderCustomerBadge();
}

function renderHeaderAndSettings() {
  document.getElementById("banner-store-name").textContent = state.settings.storeName;
  document.getElementById("header-bcv-rate").textContent = formatBsRaw(state.settings.bcvRate);
  document.getElementById("cart-bcv-rate").textContent = formatBsRaw(state.settings.bcvRate);
  document.getElementById("store-pm-bank").textContent = state.settings.pmBank;
  document.getElementById("store-pm-ci").textContent = state.settings.pmCi;
  document.getElementById("store-pm-phone").textContent = state.settings.pmPhone;
}

function renderCustomerBadge() {
  const slot = document.getElementById("header-avatar-slot");
  const label = document.getElementById("header-account-label");
  if (state.customer) {
    const avatar = CARTOON_AVATARS.find(a => a.id === state.customer.avatarId) || CARTOON_AVATARS[0];
    slot.innerHTML = avatar.svg;
    slot.classList.add("has-cartoon");
    label.textContent = state.customer.name.split(" ")[0];
    // Pre-fill Pago Movil Cédula if empty
    const pmCi = document.getElementById("pm-ci");
    if (pmCi && !pmCi.value) pmCi.value = state.customer.ci;
  } else {
    slot.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`;
    slot.classList.remove("has-cartoon");
    label.textContent = "Regístrate";
  }
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  const emptyState = document.getElementById("empty-products-state");

  const q = state.searchQuery.trim().toLowerCase();
  const filtered = state.products.filter(p => {
    const matchesCat = state.activeCategory === "Todos" || p.category === state.activeCategory;
    const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  grid.innerHTML = filtered.map(prod => {
    const outOfStock = Number(prod.stock) <= 0;
    const visual = prod.image
      ? `<img src="${escapeHtml(prod.image)}" alt="${escapeHtml(prod.name)}" />`
      : `<span class="product-emoji">${escapeHtml(prod.icon || "🛒")}</span>`;

    return `
      <article class="product-card">
        <div>
          <div class="product-img-wrap">
            <span class="product-cat-tag">${escapeHtml(prod.category)}</span>
            ${visual}
          </div>
          <h3 class="product-name">${escapeHtml(prod.name)}</h3>
          <div class="product-prices">
            <span class="price-usd">${formatUsd(prod.priceUsd)}</span>
            <span class="price-bs">${formatBs(prod.priceUsd)}</span>
          </div>
          <p class="product-stock ${outOfStock ? "out" : ""}">
            ${outOfStock ? "Agotado" : `Disponible: ${prod.stock} und.`}
          </p>
        </div>
        <button
          type="button"
          class="btn-add-cart"
          data-add-id="${escapeHtml(prod.id)}"
          ${outOfStock ? "disabled" : ""}
        >
          ${outOfStock ? "Sin stock" : "+ Agregar al carrito"}
        </button>
      </article>
    `;
  }).join("");
}

function renderCart() {
  const listEl = document.getElementById("cart-items-list");
  const emptyEl = document.getElementById("cart-empty-state");
  const countTextEl = document.getElementById("cart-count-text");
  const badgeEl = document.getElementById("header-cart-badge");

  // Reconcile cart items against current products & prices
  state.cart = state.cart
    .map(item => {
      const prod = state.products.find(p => p.id === item.id);
      if (!prod || prod.stock <= 0) return null;
      return { id: prod.id, qty: Math.min(item.qty, prod.stock) };
    })
    .filter(Boolean);
  saveJSON(STORAGE_KEYS.cart, state.cart);

  const totalItems = state.cart.reduce((acc, item) => acc + item.qty, 0);
  badgeEl.textContent = totalItems;
  countTextEl.textContent = `(${totalItems} ${totalItems === 1 ? "producto" : "productos"})`;

  if (state.cart.length === 0) {
    listEl.innerHTML = "";
    emptyEl.classList.remove("hidden");
  } else {
    emptyEl.classList.add("hidden");
    listEl.innerHTML = state.cart.map(item => {
      const prod = state.products.find(p => p.id === item.id);
      const lineTotal = prod.priceUsd * item.qty;
      const thumb = prod.image
        ? `<img src="${escapeHtml(prod.image)}" alt="${escapeHtml(prod.name)}" />`
        : escapeHtml(prod.icon || "🛒");

      return `
        <div class="cart-item">
          <div class="cart-item-thumb">${thumb}</div>
          <div class="cart-item-info">
            <div class="cart-item-name" title="${escapeHtml(prod.name)}">${escapeHtml(prod.name)}</div>
            <div class="cart-item-unit">${formatUsd(prod.priceUsd)} c/u</div>
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-qty-dec="${escapeHtml(prod.id)}">-</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-inc="${escapeHtml(prod.id)}">+</button>
            </div>
          </div>
          <div class="cart-item-right">
            <span class="cart-item-total">${formatUsd(lineTotal)}</span>
            <button type="button" class="cart-remove-btn" data-remove-id="${escapeHtml(prod.id)}">Quitar</button>
          </div>
        </div>
      `;
    }).join("");
  }

  const subtotal = state.cart.reduce((sum, item) => {
    const prod = state.products.find(p => p.id === item.id);
    return sum + (prod ? prod.priceUsd * item.qty : 0);
  }, 0);

  const delivery = state.cart.length > 0 ? Number(state.settings.deliveryFeeUsd || 0) : 0;
  const totalUsd = subtotal + delivery;
  const totalBsFormatted = formatBs(totalUsd);

  document.getElementById("cart-subtotal-usd").textContent = formatUsd(subtotal);
  document.getElementById("cart-delivery-usd").textContent = formatUsd(delivery);
  document.getElementById("cart-total-usd").textContent = formatUsd(totalUsd);
  document.getElementById("cart-total-bs").textContent = totalBsFormatted;
  document.getElementById("step1-total-bs").textContent = totalBsFormatted;

  const pmAmount = document.getElementById("pm-amount");
  if (pmAmount) {
    pmAmount.value = totalUsd > 0 ? totalBsFormatted : "";
  }
}

// 7. WORKSPACE NAVIGATION & EVENTS
function switchWorkspaceView(view) {
  state.activeView = view;
  const catalogSec = document.getElementById("catalog-section");
  const checkoutSec = document.getElementById("checkout-section");
  const tabCatalog = document.getElementById("tab-catalog");
  const tabCheckout = document.getElementById("tab-checkout");
  const sidebarCheckoutBtn = document.getElementById("sidebar-checkout-btn");

  if (view === "checkout") {
    catalogSec.classList.add("hidden");
    checkoutSec.classList.remove("hidden");
    tabCatalog.classList.remove("active");
    tabCheckout.classList.add("active");
    if (sidebarCheckoutBtn) sidebarCheckoutBtn.classList.add("hidden");
    initDeliveryMapOnce();
    setTimeout(() => {
      if (leafletMap) leafletMap.invalidateSize();
    }, 150);
  } else {
    checkoutSec.classList.add("hidden");
    catalogSec.classList.remove("hidden");
    tabCheckout.classList.remove("active");
    tabCatalog.classList.add("active");
    if (sidebarCheckoutBtn) sidebarCheckoutBtn.classList.remove("hidden");
  }
}

function bindEvents() {
  // Home logo
  document.getElementById("logo-home-btn").addEventListener("click", (e) => {
    e.preventDefault();
    switchWorkspaceView("catalog");
  });

  // Workspace tabs
  document.getElementById("tab-catalog").addEventListener("click", () => switchWorkspaceView("catalog"));
  document.getElementById("tab-checkout").addEventListener("click", () => switchWorkspaceView("checkout"));
  document.getElementById("go-to-checkout-btn").addEventListener("click", () => switchWorkspaceView("checkout"));
  document.getElementById("sidebar-checkout-btn").addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("Agrega al menos un producto al carrito primero.");
      switchWorkspaceView("catalog");
      return;
    }
    switchWorkspaceView("checkout");
  });
  document.getElementById("back-to-catalog-btn").addEventListener("click", () => switchWorkspaceView("catalog"));

  // Scroll to cart on header cart button click
  document.getElementById("scroll-to-cart-btn").addEventListener("click", () => {
    document.getElementById("cart-sidebar").scrollIntoView({ behavior: "smooth" });
  });

  // Search input
  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-search-btn");
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    clearBtn.classList.toggle("hidden", !state.searchQuery);
    if (state.activeView !== "catalog") switchWorkspaceView("catalog");
    renderProducts();
  });
  clearBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearBtn.classList.add("hidden");
    renderProducts();
  });
  document.getElementById("reset-filters-btn").addEventListener("click", () => {
    state.searchQuery = "";
    state.activeCategory = "Todos";
    searchInput.value = "";
    clearBtn.classList.add("hidden");
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.toggle("active", b.dataset.category === "Todos"));
    renderProducts();
  });

  // Category buttons
  document.getElementById("category-nav").addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-btn");
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    if (state.activeView !== "catalog") switchWorkspaceView("catalog");
    renderProducts();
  });

  // Add to cart delegation
  document.getElementById("products-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-id]");
    if (!btn) return;
    addToCart(btn.dataset.addId);
  });

  // Cart item quantity & remove delegation
  document.getElementById("cart-items-list").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-qty-inc]");
    const dec = e.target.closest("[data-qty-dec]");
    const rem = e.target.closest("[data-remove-id]");
    if (inc) changeCartQty(inc.dataset.qtyInc, 1);
    if (dec) changeCartQty(dec.dataset.qtyDec, -1);
    if (rem) removeFromCart(rem.dataset.removeId);
  });

  // Modal close buttons
  document.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.closeModal).classList.add("hidden");
    });
  });

  // Account Modal
  document.getElementById("open-account-btn").addEventListener("click", openAccountModal);
  document.getElementById("customer-register-form").addEventListener("submit", handleCustomerRegister);
  document.getElementById("logout-customer-btn").addEventListener("click", () => {
    state.customer = null;
    localStorage.removeItem(STORAGE_KEYS.customer);
    renderCustomerBadge();
    document.getElementById("account-modal").classList.add("hidden");
    showToast("Sesión de perfil cerrada.");
  });

  // GPS & Sector events
  document.getElementById("detect-gps-btn").addEventListener("click", handleDetectGps);
  document.getElementById("sector-quick-select").addEventListener("change", (e) => {
    if (!e.target.value) return;
    const [coords, label] = e.target.value.split("|");
    const [lat, lng] = coords.split(",").map(Number);
    setDeliveryPoint(lat, lng, label);
    document.getElementById("gps-address-input").value = label + " (especifica calle/edificio/casa)";
  });

  // WhatsApp Finalize
  document.getElementById("send-whatsapp-btn").addEventListener("click", handleFinalizeWhatsApp);

  // Admin Login & Panel
  document.getElementById("open-admin-btn").addEventListener("click", () => {
    document.getElementById("admin-pin-input").value = "";
    document.getElementById("admin-login-modal").classList.remove("hidden");
  });

  document.getElementById("admin-login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = document.getElementById("admin-pin-input").value.trim();
    if (entered === String(state.settings.adminPin)) {
      document.getElementById("admin-login-modal").classList.add("hidden");
      openAdminPanel();
    } else {
      showToast("Contraseña incorrecta. Intenta de nuevo.");
    }
  });

  // Admin Tabs
  document.querySelectorAll(".admin-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".admin-tab-pane").forEach(p => p.classList.add("hidden"));
      tab.classList.add("active");
      document.getElementById(`admin-pane-${tab.dataset.adminTab}`).classList.remove("hidden");
    });
  });

  // Admin Product Form + File Upload
  document.getElementById("prod-file").addEventListener("change", handleProductImageUpload);
  document.getElementById("admin-product-form").addEventListener("submit", handleAdminSaveProduct);
  document.getElementById("cancel-edit-prod-btn").addEventListener("click", resetAdminProductForm);
  document.getElementById("admin-products-tbody").addEventListener("click", handleAdminTableActions);

  // Admin Settings & Live BCV
  document.getElementById("fetch-bcv-live-btn").addEventListener("click", fetchLiveBcvRate);
  document.getElementById("admin-settings-form").addEventListener("submit", handleAdminSaveSettings);

  // Admin Cloud Config
  document.getElementById("cloud-config-form").addEventListener("submit", handleSaveCloudConfig);
  document.getElementById("copy-sql-btn").addEventListener("click", copySupabaseSql);
}

// 8. CART OPERATIONS
function addToCart(productId) {
  const prod = state.products.find(p => p.id === productId);
  if (!prod || prod.stock <= 0) return;

  const existing = state.cart.find(c => c.id === productId);
  if (existing) {
    if (existing.qty >= prod.stock) {
      showToast(`Solo quedan ${prod.stock} unidades de ${prod.name}.`);
      return;
    }
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
  showToast(`Agregado: ${prod.name}`);
}

function changeCartQty(productId, delta) {
  const prod = state.products.find(p => p.id === productId);
  const item = state.cart.find(c => c.id === productId);
  if (!item || !prod) return;

  const next = item.qty + delta;
  if (next <= 0) {
    removeFromCart(productId);
    return;
  }
  if (next > prod.stock) {
    showToast(`Stock máximo disponible: ${prod.stock}`);
    return;
  }
  item.qty = next;
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(c => c.id !== productId);
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

// 9. CUSTOMER REGISTRATION (6 CARTOON FOOD AVATARS)
function initAvatarPicker() {
  const grid = document.getElementById("avatar-picker-grid");
  grid.innerHTML = CARTOON_AVATARS.map(av => `
    <div class="avatar-option ${av.id === state.selectedAvatarId ? "selected" : ""}" data-avatar-id="${av.id}">
      ${av.svg}
      <span>${av.label}</span>
    </div>
  `).join("");

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".avatar-option");
    if (!card) return;
    state.selectedAvatarId = card.dataset.avatarId;
    grid.querySelectorAll(".avatar-option").forEach(el => el.classList.remove("selected"));
    card.classList.add("selected");
  });
}

function openAccountModal() {
  const nameInput = document.getElementById("cust-name");
  const ciInput = document.getElementById("cust-ci");
  const logoutBtn = document.getElementById("logout-customer-btn");

  if (state.customer) {
    nameInput.value = state.customer.name;
    ciInput.value = state.customer.ci;
    state.selectedAvatarId = state.customer.avatarId || "arepa";
    logoutBtn.classList.remove("hidden");
  } else {
    nameInput.value = "";
    ciInput.value = "";
    logoutBtn.classList.add("hidden");
  }

  document.querySelectorAll(".avatar-option").forEach(el => {
    el.classList.toggle("selected", el.dataset.avatarId === state.selectedAvatarId);
  });

  document.getElementById("account-modal").classList.remove("hidden");
}

function handleCustomerRegister(e) {
  e.preventDefault();
  const name = document.getElementById("cust-name").value.trim();
  const ci = document.getElementById("cust-ci").value.trim();
  if (!name || !ci) return;

  const profile = {
    id: "c_" + Date.now(),
    name,
    ci,
    avatarId: state.selectedAvatarId,
    registeredAt: new Date().toISOString()
  };

  state.customer = profile;
  saveJSON(STORAGE_KEYS.customer, profile);

  // Add or update in customers directory
  const existingIdx = state.customersList.findIndex(c => c.ci.toLowerCase() === ci.toLowerCase());
  if (existingIdx >= 0) {
    state.customersList[existingIdx] = profile;
  } else {
    state.customersList.unshift(profile);
  }
  saveJSON(STORAGE_KEYS.customersList, state.customersList);
  pushToSupabase("customers", state.customersList);

  renderCustomerBadge();
  document.getElementById("account-modal").classList.add("hidden");
  showToast(`¡Bienvenido/a, ${name}! Perfil guardado.`);
}

// 10. GUARENAS - GUATIRE GEOFENCED MAP & GPS
function isInsideGuarenasGuatire(lat, lng) {
  return (
    lat >= GUARENAS_GUATIRE_BOUNDS.minLat &&
    lat <= GUARENAS_GUATIRE_BOUNDS.maxLat &&
    lng >= GUARENAS_GUATIRE_BOUNDS.minLng &&
    lng <= GUARENAS_GUATIRE_BOUNDS.maxLng
  );
}

function initDeliveryMapOnce() {
  if (leafletMap) return;
  const mapEl = document.getElementById("delivery-map");

  if (typeof L === "undefined") {
    mapEl.innerHTML = `
      <div style="padding:18px;text-align:center;color:#1E3A6E;font-size:0.85rem;">
        <strong>Mapa de Cobertura: Guarenas - Guatire</strong><br/>
        Usa el selector de sectores arriba o el botón de GPS para validar tu ubicación.
      </div>`;
    return;
  }

  leafletMap = L.map("delivery-map").setView(
    [GUARENAS_GUATIRE_BOUNDS.centerLat, GUARENAS_GUATIRE_BOUNDS.centerLng],
    13
  );

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
    maxZoom: 18
  }).addTo(leafletMap);

  // Draw Guarenas - Guatire coverage rectangle
  const zoneBounds = [
    [GUARENAS_GUATIRE_BOUNDS.minLat, GUARENAS_GUATIRE_BOUNDS.minLng],
    [GUARENAS_GUATIRE_BOUNDS.maxLat, GUARENAS_GUATIRE_BOUNDS.maxLng]
  ];
  L.rectangle(zoneBounds, {
    color: "#22A049",
    weight: 2,
    fillColor: "#22A049",
    fillOpacity: 0.08
  }).addTo(leafletMap);

  //Restrict panning near Guarenas-Guatire
  leafletMap.setMaxBounds([
    [10.39, -66.74],
    [10.55, -66.43]
  ]);

  leafletMap.on("click", (ev) => {
    setDeliveryPoint(ev.latlng.lat, ev.latlng.lng, "Punto marcado en mapa");
  });
}

function setDeliveryPoint(lat, lng, label) {
  const statusEl = document.getElementById("gps-status-msg");
  if (!isInsideGuarenasGuatire(lat, lng)) {
    state.deliveryLocation = { lat: null, lng: null, sector: "", valid: false };
    statusEl.className = "gps-status-msg err";
    statusEl.textContent = "⚠️ Ubicación fuera de zona. El delivery por GPS solo está disponible en Guarenas y Guatire.";
    showToast("Lo sentimos, solo cubrimos Guarenas y Guatire.");
    return false;
  }

  state.deliveryLocation = { lat, lng, sector: label, valid: true };
  statusEl.className = "gps-status-msg ok";
  statusEl.textContent = `✅ Ubicación confirmada dentro de Guarenas - Guatire (${lat.toFixed(5)}, ${lng.toFixed(5)}).`;

  if (leafletMap) {
    if (deliveryMarker) {
      deliveryMarker.setLatLng([lat, lng]);
    } else {
      deliveryMarker = L.marker([lat, lng], { draggable: true }).addTo(leafletMap);
      deliveryMarker.on("dragend", (e) => {
        const pos = e.target.getLatLng();
        setDeliveryPoint(pos.lat, pos.lng, "Ubicación ajustada");
      });
    }
    leafletMap.setView([lat, lng], 15);
  }

  const addrInput = document.getElementById("gps-address-input");
  if (!addrInput.value.trim()) {
    addrInput.value = `${label} (GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)})`;
  }
  return true;
}

function handleDetectGps() {
  const statusEl = document.getElementById("gps-status-msg");
  if (!navigator.geolocation) {
    statusEl.className = "gps-status-msg err";
    statusEl.textContent = "Tu navegador no soporta GPS. Selecciona tu sector de Guarenas/Guatire arriba.";
    return;
  }

  statusEl.className = "gps-status-msg";
  statusEl.textContent = "Buscando tu ubicación GPS...";

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      const ok = setDeliveryPoint(latitude, longitude, "Ubicación GPS del cliente");
      if (ok) {
        document.getElementById("gps-address-input").value =
          `GPS Guarenas/Guatire (${latitude.toFixed(5)}, ${longitude.toFixed(5)}) - Referencia: `;
        showToast("¡GPS verificado en zona Guarenas - Guatire!");
      }
    },
    () => {
      statusEl.className = "gps-status-msg err";
      statusEl.textContent = "No pudimos leer tu GPS. Activa la ubicación o elige tu sector en la lista.";
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

// 11. FINALIZE ORDER & WHATSAPP DISPATCH
function handleFinalizeWhatsApp() {
  if (state.cart.length === 0) {
    showToast("Tu carrito está vacío. Agrega productos primero.");
    switchWorkspaceView("catalog");
    return;
  }

  if (!state.customer) {
    showToast("Por favor completa tu registro fácil primero (Nombre, Cédula y Avatar).");
    openAccountModal();
    return;
  }

  const pmBank = document.getElementById("pm-bank").value.trim();
  const pmCi = document.getElementById("pm-ci").value.trim();
  const pmPhone = document.getElementById("pm-phone").value.trim();
  const pmAmount = document.getElementById("pm-amount").value.trim();
  const pmRef = document.getElementById("pm-ref").value.trim();
  const addressText = document.getElementById("gps-address-input").value.trim();

  if (!pmBank || !pmCi || !pmPhone || !pmAmount) {
    showToast("Completa todos los datos de Pago Móvil (Banco, Cédula, Teléfono, Monto).");
    return;
  }

  if (!state.deliveryLocation.valid && !addressText) {
    showToast("Confirma tu ubicación en Guarenas o Guatire (mapa, GPS o sector).");
    return;
  }

  // If user typed address after selecting sector or manually, ensure valid zone if coordinates exist
  if (state.deliveryLocation.lat && !isInsideGuarenasGuatire(state.deliveryLocation.lat, state.deliveryLocation.lng)) {
    showToast("El delivery solo está disponible en Guarenas y Guatire.");
    return;
  }

  let subtotal = 0;
  const itemLines = state.cart.map(c => {
    const prod = state.products.find(p => p.id === c.id);
    const lineUsd = prod.priceUsd * c.qty;
    subtotal += lineUsd;
    return `• ${c.qty}x ${prod.name} — ${formatUsd(lineUsd)}`;
  });

  const deliveryFee = Number(state.settings.deliveryFeeUsd || 0);
  const totalUsd = subtotal + deliveryFee;
  const totalBs = formatBs(totalUsd);
  const mapsLink = state.deliveryLocation.lat
    ? `https://maps.google.com/?q=${state.deliveryLocation.lat},${state.deliveryLocation.lng}`
    : "Ubicación indicada por texto (Guarenas/Guatire)";

  const orderId = "AB04-" + Math.floor(100000 + Math.random() * 900000);

  const waMessage = [
    `🛒 *NUEVO PEDIDO - ${state.settings.storeName}*`,
    `🆔 *Pedido:* ${orderId}`,
    ``,
    `👤 *Cliente:* ${state.customer.name}`,
    `🪪 *Cédula:* ${state.customer.ci}`,
    ``,
    `📦 *Productos:*`,
    ...itemLines,
    ``,
    `💵 *Subtotal:* ${formatUsd(subtotal)}`,
    `🛵 *Delivery (Guarenas/Guatire):* ${formatUsd(deliveryFee)}`,
    `✅ *TOTAL EN DÓLARES:* ${formatUsd(totalUsd)}`,
    `🇻🇪 *TOTAL EN BOLÍVARES (Tasa BCV ${formatBsRaw(state.settings.bcvRate)}):* ${totalBs}`,
    ``,
    `💳 *Datos de Pago Móvil enviado:*`,
    `• Banco: ${pmBank}`,
    `• Cédula: ${pmCi}`,
    `• Teléfono: ${pmPhone}`,
    `• Monto: ${pmAmount}`,
    pmRef ? `• Referencia: ${pmRef}` : null,
    ``,
    `📍 *Ubicación de Entrega:* ${addressText || state.deliveryLocation.sector}`,
    `🗺️ *Google Maps:* ${mapsLink}`,
    ``,
    `📸 _Adjunto capture del Pago Móvil para confirmar mi pedido._`
  ].filter(Boolean).join("\n");

  // Decrement inventory
  state.cart.forEach(c => {
    const prod = state.products.find(p => p.id === c.id);
    if (prod) prod.stock = Math.max(0, Number(prod.stock) - c.qty);
  });
  saveJSON(STORAGE_KEYS.products, state.products);
  pushToSupabase("products", state.products);

  // Record order
  const orderRecord = {
    id: orderId,
    date: new Date().toLocaleString("es-VE"),
    customerName: state.customer.name,
    customerCi: state.customer.ci,
    totalUsd,
    totalBs,
    pmBank,
    pmRef,
    address: addressText || state.deliveryLocation.sector,
    items: itemLines
  };
  state.orders.unshift(orderRecord);
  saveJSON(STORAGE_KEYS.orders, state.orders);
  pushToSupabase("orders", state.orders);

  // Clear cart
  state.cart = [];
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderAll();

  const cleanWa = String(state.settings.waNumber || "").replace(/\D/g, "");
  const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(waMessage)}`;
  window.open(waUrl, "_blank", "noopener");
  showToast("¡Pedido generado! Abriendo WhatsApp...");
}

// 12. ADMIN PANEL
function openAdminPanel() {
  renderAdminProductsTable();
  populateAdminSettings();
  renderAdminOrdersAndCustomers();
  document.getElementById("cfg-sb-url").value = state.cloud.supabaseUrl || "";
  document.getElementById("cfg-sb-key").value = state.cloud.supabaseAnonKey || "";
  document.getElementById("admin-panel-modal").classList.remove("hidden");
}

function renderAdminProductsTable() {
  const tbody = document.getElementById("admin-products-tbody");
  tbody.innerHTML = state.products.map(p => `
    <tr>
      <td><strong>${escapeHtml(p.icon || "🛒")} ${escapeHtml(p.name)}</strong></td>
      <td>${escapeHtml(p.category)}</td>
      <td>${formatUsd(p.priceUsd)}</td>
      <td>${formatBs(p.priceUsd)}</td>
      <td>
        <div class="stock-inline-wrap">
          <button type="button" class="btn-xs" data-adm-stock-dec="${escapeHtml(p.id)}">-</button>
          <strong>${p.stock}</strong>
          <button type="button" class="btn-xs" data-adm-stock-inc="${escapeHtml(p.id)}">+</button>
        </div>
      </td>
      <td>
        <button type="button" class="btn-xs" data-adm-edit="${escapeHtml(p.id)}">Editar</button>
        <button type="button" class="btn-xs danger" data-adm-del="${escapeHtml(p.id)}">Eliminar</button>
      </td>
    </tr>
  `).join("");
}

function handleProductImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxDim = 260;
      const scale = Math.min(maxDim / img.width, maxDim / img.height, 1);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      state.uploadedProductImage = canvas.toDataURL("image/jpeg", 0.78);
      showToast("Foto cargada lista para guardar.");
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function handleAdminSaveProduct(e) {
  e.preventDefault();
  const editId = document.getElementById("prod-edit-id").value;
  const name = document.getElementById("prod-name").value.trim();
  const category = document.getElementById("prod-category").value;
  const priceUsd = parseFloat(document.getElementById("prod-price").value);
  const stock = parseInt(document.getElementById("prod-stock").value, 10);
  const iconOrUrl = document.getElementById("prod-icon").value.trim();

  let image = state.uploadedProductImage;
  let icon = "🛒";
  if (!image && iconOrUrl) {
    if (iconOrUrl.startsWith("http") || iconOrUrl.startsWith("data:")) {
      image = iconOrUrl;
    } else {
      icon = iconOrUrl;
    }
  }

  if (editId) {
    const idx = state.products.findIndex(p => p.id === editId);
    if (idx >= 0) {
      const prev = state.products[idx];
      state.products[idx] = {
        ...prev,
        name,
        category,
        priceUsd,
        stock,
        icon: image ? prev.icon : (iconOrUrl && !iconOrUrl.startsWith("http") ? iconOrUrl : prev.icon),
        image: image || (iconOrUrl.startsWith("http") ? iconOrUrl : prev.image)
      };
    }
    showToast("Producto actualizado.");
  } else {
    state.products.unshift({
      id: "p_" + Date.now(),
      name,
      category,
      priceUsd,
      stock,
      icon,
      image
    });
    showToast("Nuevo producto publicado.");
  }

  saveJSON(STORAGE_KEYS.products, state.products);
  pushToSupabase("products", state.products);
  resetAdminProductForm();
  renderAdminProductsTable();
  renderAll();
}

function resetAdminProductForm() {
  document.getElementById("prod-edit-id").value = "";
  document.getElementById("admin-product-form").reset();
  document.getElementById("admin-form-title").textContent = "➕ Agregar Nuevo Producto";
  document.getElementById("cancel-edit-prod-btn").classList.add("hidden");
  state.uploadedProductImage = "";
}

function handleAdminTableActions(e) {
  const inc = e.target.closest("[data-adm-stock-inc]");
  const dec = e.target.closest("[data-adm-stock-dec]");
  const edit = e.target.closest("[data-adm-edit]");
  const del = e.target.closest("[data-adm-del]");

  if (inc) {
    const p = state.products.find(x => x.id === inc.dataset.admStockInc);
    if (p) p.stock += 1;
  } else if (dec) {
    const p = state.products.find(x => x.id === dec.dataset.admStockDec);
    if (p) p.stock = Math.max(0, p.stock - 1);
  } else if (edit) {
    const p = state.products.find(x => x.id === edit.dataset.admEdit);
    if (!p) return;
    document.getElementById("prod-edit-id").value = p.id;
    document.getElementById("prod-name").value = p.name;
    document.getElementById("prod-category").value = p.category;
    document.getElementById("prod-price").value = p.priceUsd;
    document.getElementById("prod-stock").value = p.stock;
    document.getElementById("prod-icon").value = p.image || p.icon || "";
    document.getElementById("admin-form-title").textContent = `✏️ Editando: ${p.name}`;
    document.getElementById("cancel-edit-prod-btn").classList.remove("hidden");
    return;
  } else if (del) {
    state.products = state.products.filter(x => x.id !== del.dataset.admDel);
    showToast("Producto eliminado.");
  } else {
    return;
  }

  saveJSON(STORAGE_KEYS.products, state.products);
  pushToSupabase("products", state.products);
  renderAdminProductsTable();
  renderAll();
}

function populateAdminSettings() {
  document.getElementById("cfg-bcv-rate").value = state.settings.bcvRate;
  document.getElementById("cfg-delivery-fee").value = state.settings.deliveryFeeUsd;
  document.getElementById("cfg-wa-number").value = state.settings.waNumber;
  document.getElementById("cfg-pm-bank").value = state.settings.pmBank;
  document.getElementById("cfg-pm-ci").value = state.settings.pmCi;
  document.getElementById("cfg-pm-phone").value = state.settings.pmPhone;
  document.getElementById("cfg-admin-pin").value = state.settings.adminPin;
}

async function fetchLiveBcvRate() {
  const statusEl = document.getElementById("bcv-fetch-status");
  statusEl.textContent = "Consultando tasa oficial BCV...";
  try {
    const res = await fetch("https://ve.dolarapi.com/v1/dolares/oficial");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const rate = Number(data.promedio || data.venta || data.compra);
    if (!rate || Number.isNaN(rate)) throw new Error("Tasa inválida");
    document.getElementById("cfg-bcv-rate").value = rate.toFixed(2);
    statusEl.textContent = `✅ Tasa BCV obtenida hoy: Bs. ${rate.toFixed(2)}. Haz clic en Guardar Configuración para aplicarla.`;
    showToast(`Tasa BCV actualizada: Bs. ${rate.toFixed(2)}`);
  } catch {
    statusEl.textContent = "⚠️ No se pudo conectar automáticamente. Ingresa la tasa BCV manualmente y guarda.";
  }
}

function handleAdminSaveSettings(e) {
  e.preventDefault();
  state.settings = {
    ...state.settings,
    bcvRate: parseFloat(document.getElementById("cfg-bcv-rate").value),
    deliveryFeeUsd: parseFloat(document.getElementById("cfg-delivery-fee").value),
    waNumber: document.getElementById("cfg-wa-number").value.trim(),
    pmBank: document.getElementById("cfg-pm-bank").value.trim(),
    pmCi: document.getElementById("cfg-pm-ci").value.trim(),
    pmPhone: document.getElementById("cfg-pm-phone").value.trim(),
    adminPin: document.getElementById("cfg-admin-pin").value.trim()
  };

  saveJSON(STORAGE_KEYS.settings, state.settings);
  pushToSupabase("settings", state.settings);
  renderAdminProductsTable();
  renderAll();
  showToast("Configuración y Tasa BCV guardadas.");
}

function renderAdminOrdersAndCustomers() {
  const ordersEl = document.getElementById("admin-orders-list");
  ordersEl.innerHTML = state.orders.length === 0
    ? `<p class="hint-text">Aún no hay pedidos registrados.</p>`
    : state.orders.map(o => `
      <div class="mini-info-card">
        <strong>${escapeHtml(o.id)}</strong> • ${escapeHtml(o.date)}<br/>
        Cliente: ${escapeHtml(o.customerName)} (${escapeHtml(o.customerCi)})<br/>
        Total: <strong>${formatUsd(o.totalUsd)}</strong> / ${escapeHtml(o.totalBs)}<br/>
        Pago Móvil: ${escapeHtml(o.pmBank)} ${o.pmRef ? `(Ref: ${escapeHtml(o.pmRef)})` : ""}<br/>
        Entrega: ${escapeHtml(o.address)}
      </div>
    `).join("");

  const custEl = document.getElementById("admin-customers-list");
  custEl.innerHTML = state.customersList.length === 0
    ? `<p class="hint-text">Aún no hay clientes registrados.</p>`
    : state.customersList.map(c => `
      <div class="mini-info-card">
        <strong>${escapeHtml(c.name)}</strong><br/>
        Cédula: ${escapeHtml(c.ci)} • Avatar: ${escapeHtml(c.avatarId)}
      </div>
    `).join("");
}

// 13. CLOUD SYNC (SUPABASE REST API - ZERO BUILD)
function getSupabaseCreds() {
  const url = (state.cloud.supabaseUrl || "").replace(/\/$/, "");
  const key = state.cloud.supabaseAnonKey || "";
  return url && key ? { url, key } : null;
}

async function syncFromSupabaseIfConfigured() {
  const creds = getSupabaseCreds();
  if (!creds) return;
  try {
    const res = await fetch(`${creds.url}/rest/v1/ab04_store?select=key,value`, {
      headers: {
        apikey: creds.key,
        Authorization: `Bearer ${creds.key}`
      }
    });
    if (!res.ok) return;
    const rows = await res.json();
    rows.forEach(row => {
      if (row.key === "products" && Array.isArray(row.value)) {
        state.products = row.value;
        saveJSON(STORAGE_KEYS.products, state.products);
      } else if (row.key === "settings" && row.value) {
        const merged = { ...state.settings, ...row.value };
        if (merged.adminPin === "1234") merged.adminPin = DEFAULT_SETTINGS.adminPin;
        state.settings = merged;
        saveJSON(STORAGE_KEYS.settings, state.settings);
      } else if (row.key === "customers" && Array.isArray(row.value)) {
        state.customersList = row.value;
        saveJSON(STORAGE_KEYS.customersList, state.customersList);
      } else if (row.key === "orders" && Array.isArray(row.value)) {
        state.orders = row.value;
        saveJSON(STORAGE_KEYS.orders, state.orders);
      }
    });
    renderAll();
  } catch (err) {
    console.warn("Cloud sync skipped:", err);
  }
}

async function pushToSupabase(key, value) {
  const creds = getSupabaseCreds();
  if (!creds) return;
  try {
    await fetch(`${creds.url}/rest/v1/ab04_store`, {
      method: "POST",
      headers: {
        apikey: creds.key,
        Authorization: `Bearer ${creds.key}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates"
      },
      body: JSON.stringify({ key, value })
    });
  } catch (err) {
    console.warn("Cloud push error:", err);
  }
}

async function handleSaveCloudConfig(e) {
  e.preventDefault();
  const url = document.getElementById("cfg-sb-url").value.trim();
  const key = document.getElementById("cfg-sb-key").value.trim();
  state.cloud = { supabaseUrl: url, supabaseAnonKey: key };
  saveJSON(STORAGE_KEYS.cloud, state.cloud);

  const status = document.getElementById("cloud-sync-status");
  if (url && key) {
    status.textContent = "Sincronizando catálogo y configuración actual con Supabase...";
    await pushToSupabase("products", state.products);
    await pushToSupabase("settings", state.settings);
    await pushToSupabase("customers", state.customersList);
    await pushToSupabase("orders", state.orders);
    status.textContent = "✅ ¡Conectado! Recuerda copiar también estas credenciales en config.js antes de subir tu web.";
    showToast("Sincronización en la nube activada.");
  } else {
    status.textContent = "Modo local activo (sin Supabase).";
  }
}

function copySupabaseSql() {
  const sql = `create table if not exists ab04_store (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);
alter table ab04_store enable row level security;
create policy "Public read write ab04" on ab04_store
  for all using (true) with check (true);`;

  navigator.clipboard.writeText(sql).then(() => {
    showToast("SQL copiado al portapapeles. Pégalo en Supabase SQL Editor.");
  }).catch(() => {
    alert(sql);
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
