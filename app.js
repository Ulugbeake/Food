

const categories = [
  "Burgers",
  "Lavash & Shaurma",
  "Hot-Dog",
  "Fri & Setlar",
  "Ichimliklar",
];

const menuItems = [

  {
    id: "b1",
    name: "Shox Classic Burger",
    category: "Burgers",
    price: 28000,
    description: "Mol go‘shtli, pishloqli, klassik sous va yangi sabzavotlar.",
    image:
      "https://images.pexels.com/photos/4109139/pexels-photo-4109139.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b2",
    name: "Double Shox Burger",
    category: "Burgers",
    price: 36000,
    description: "Ikki qavatli mol kotlet, ikki pishloq va maxsus sous.",
    image:
      "https://images.pexels.com/photos/47725/hamburger-food-meal-tasty-47725.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b3",
    name: "Cheddar Melt Burger",
    category: "Burgers",
    price: 34000,
    description: "Mol go‘shti, eritilgan cheddar pishlog‘i va karamellangan piyoz.",
    image:
      "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b4",
    name: "Spicy Shox Burger",
    category: "Burgers",
    price: 32000,
    description: "Achchiq sous, jalapeno va pishloqli, o‘ta mazali.",
    image:
      "https://images.pexels.com/photos/1431306/pexels-photo-1431306.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b5",
    name: "BBQ Smoke Burger",
    category: "Burgers",
    price: 35000,
    description: "Tandir ta’mi, BBQ sousi, mol go‘shti va piyoz halqalari.",
    image:
      "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b6",
    name: "Chicken Crispy Burger",
    category: "Burgers",
    price: 29000,
    description: "Crispy tovuq, mayonez, yangi salat va pomidor.",
    image:
      "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b7",
    name: "Shox Cheese Burger",
    category: "Burgers",
    price: 30000,
    description: "Ko‘p pishloqli, yumshoq bulka va mol kotlet.",
    image:
      "https://images.pexels.com/photos/3826273/pexels-photo-3826273.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b8",
    name: "Mushroom Burger",
    category: "Burgers",
    price: 33000,
    description: "Qo‘ziqorin, pishloq va maxsus shox sousi.",
    image:
      "https://images.pexels.com/photos/1435907/pexels-photo-1435907.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b9",
    name: "Veggie Burger",
    category: "Burgers",
    price: 26000,
    description: "Go‘shtsiz, ko‘katlar va sabzavotli maxsus kotlet.",
    image:
      "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b10",
    name: "Kids Burger",
    category: "Burgers",
    price: 22000,
    description: "Bolalar uchun kichik, yumshoq va kamroq sousli burger.",
    image:
      "https://images.pexels.com/photos/161519/burger-bacon-snack-fast-food-161519.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b11",
    name: "Shox Trio Slider Set",
    category: "Burgers",
    price: 38000,
    description: "3 ta mini burger: classic, spicy va chicken.",
    image:
      "https://images.pexels.com/photos/1841107/pexels-photo-1841107.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b12",
    name: "Bacon Style Burger",
    category: "Burgers",
    price: 36000,
    description: "Halol sosiska bo‘laklari, pishloq va maxsus sous.",
    image:
      "https://images.pexels.com/photos/4109133/pexels-photo-4109133.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b13",
    name: "Four Cheese Burger",
    category: "Burgers",
    price: 39000,
    description: "4 xil pishloq aralashmasi bilan boyitilgan burger.",
    image:
      "https://images.pexels.com/photos/1087904/pexels-photo-1087904.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b14",
    name: "Shox XXL Burger",
    category: "Burgers",
    price: 45000,
    description: "Katta o‘lcham, ikki kotlet va ko‘p sabzavotlar.",
    image:
      "https://images.pexels.com/photos/2983103/pexels-photo-2983103.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "b15",
    name: "Pepper Jack Burger",
    category: "Burgers",
    price: 34000,
    description: "Achchiq pishloq, mol go‘shti va qalampir sousi.",
    image:
      "https://images.pexels.com/photos/3915906/pexels-photo-3915906.jpeg?auto=compress&cs=tinysrgb&w=800",
  },

  // Lavash & Shaurma (12+)
  {
    id: "l1",
    name: "Classic Lavash",
    category: "Lavash & Shaurma",
    price: 26000,
    description: "Tovuq go‘shti, sabzavot, sous va yumshoq lavash noni.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l2",
    name: "Mol Go‘shtli Lavash",
    category: "Lavash & Shaurma",
    price: 28000,
    description: "Mol go‘shti, pishloq va maxsus shox sousi.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l3",
    name: "Spicy Lavash",
    category: "Lavash & Shaurma",
    price: 27000,
    description: "Achchiq sous, chili va ko‘proq ziravor.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l4",
    name: "Shaurma Classic",
    category: "Lavash & Shaurma",
    price: 26000,
    description: "Tovuq shaurma, karam, sous va pomidor.",
    image:
      "https://images.pexels.com/photos/2087748/pexels-photo-2087748.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l5",
    name: "Shaurma Cheese",
    category: "Lavash & Shaurma",
    price: 28000,
    description: "Pishloqli shaurma, crispy kartoshka bo‘laklari bilan.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l6",
    name: "Shaurma Mix",
    category: "Lavash & Shaurma",
    price: 32000,
    description: "Mol va tovuq go‘shti aralashmasi, ko‘p sous bilan.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l7",
    name: "Mini Lavash",
    category: "Lavash & Shaurma",
    price: 20000,
    description: "Kichik o‘lcham, bolalar yoki snack uchun qulay.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l8",
    name: "Grill Lavash",
    category: "Lavash & Shaurma",
    price: 30000,
    description: "Grilda qovurilgan, tutun hidi bilan.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l9",
    name: "Double Lavash",
    category: "Lavash & Shaurma",
    price: 33000,
    description: "Ikki qavat go‘sht va ko‘proq sabzavot.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l10",
    name: "Vegetarian Lavash",
    category: "Lavash & Shaurma",
    price: 24000,
    description: "Go‘shtsiz, sabzavot va sous kombinatsiyasi.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l11",
    name: "Shox Lavash Max",
    category: "Lavash & Shaurma",
    price: 36000,
    description: "Katta o‘lcham, ko‘p go‘sht va pishloq.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "l12",
    name: "Shaurma Box",
    category: "Lavash & Shaurma",
    price: 42000,
    description: "2 ta shaurma va bitta fri bilan set.",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800",
  },


  {
    id: "h1",
    name: "Classic Hot-Dog",
    category: "Hot-Dog",
    price: 18000,
    description: "Sosiska, ketchup, xantal va karam.",
    image:
      "https://images.pexels.com/photos/4109130/pexels-photo-4109130.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "h2",
    name: "Cheese Hot-Dog",
    category: "Hot-Dog",
    price: 20000,
    description: "Pishloqli sosiska va eritilgan pishloq sousi.",
    image:
      "https://images.pexels.com/photos/4109130/pexels-photo-4109130.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "h3",
    name: "Spicy Hot-Dog",
    category: "Hot-Dog",
    price: 21000,
    description: "Achchiq sous, chili va jalapeno bo‘laklari.",
    image:
      "https://images.pexels.com/photos/4109130/pexels-photo-4109130.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "h4",
    name: "Double Hot-Dog",
    category: "Hot-Dog",
    price: 24000,
    description: "Ikki sosiska, ko‘p sous va sabzavot.",
    image:
      "https://images.pexels.com/photos/4109130/pexels-photo-4109130.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "h5",
    name: "Bavarian Hot-Dog",
    category: "Hot-Dog",
    price: 26000,
    description: "Maxsus kolbasa, karam va xantal sousi.",
    image:
      "https://images.pexels.com/photos/4109130/pexels-photo-4109130.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "h6",
    name: "Kids Hot-Dog",
    category: "Hot-Dog",
    price: 16000,
    description: "Bolalar uchun yumshoq, kamroq sousli variant.",
    image:
      "https://images.pexels.com/photos/4109130/pexels-photo-4109130.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "h7",
    name: "Grill Hot-Dog",
    category: "Hot-Dog",
    price: 23000,
    description: "Grilda qovurilgan sosiska va karamelizatsiyalangan piyoz.",
    image:
      "https://images.pexels.com/photos/4109130/pexels-photo-4109130.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "h8",
    name: "Shox Hot-Dog Set",
    category: "Hot-Dog",
    price: 32000,
    description: "2 ta hot-dog va kichik fri bilan set.",
    image:
      "https://images.pexels.com/photos/4109130/pexels-photo-4109130.jpeg?auto=compress&cs=tinysrgb&w=800",
  },


  {
    id: "f1",
    name: "Classic Fri",
    category: "Fri & Setlar",
    price: 15000,
    description: "Oltin rangda qovurilgan kartoshka fri.",
    image:
      "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "f2",
    name: "Cheese Fri",
    category: "Fri & Setlar",
    price: 19000,
    description: "Ustidan eritilgan pishloq sousi bilan.",
    image:
      "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "f3",
    name: "Spicy Fri",
    category: "Fri & Setlar",
    price: 18000,
    description: "Achchiq ziravorlar bilan qovurilgan.",
    image:
      "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "f4",
    name: "Onion Rings",
    category: "Fri & Setlar",
    price: 20000,
    description: "Xrustli piyoz halqalari.",
    image:
      "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "f5",
    name: "Shox Combo 1",
    category: "Fri & Setlar",
    price: 52000,
    description: "Burger, fri va ichimlik (0.5L).",
    image:
      "https://images.pexels.com/photos/4109131/pexels-photo-4109131.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "f6",
    name: "Shox Combo 2",
    category: "Fri & Setlar",
    price: 58000,
    description: "Lavash, fri va ichimlik (0.5L).",
    image:
      "https://images.pexels.com/photos/4109131/pexels-photo-4109131.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "f7",
    name: "Family Box",
    category: "Fri & Setlar",
    price: 120000,
    description: "3 burger, 2 lavash, 2 fri va 1.5L ichimlik.",
    image:
      "https://images.pexels.com/photos/4109131/pexels-photo-4109131.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "f8",
    name: "Snack Box",
    category: "Fri & Setlar",
    price: 38000,
    description: "Fri, onion rings va nuggetlar miksi.",
    image:
      "https://images.pexels.com/photos/4109131/pexels-photo-4109131.jpeg?auto=compress&cs=tinysrgb&w=800",
  },

  
  {
    id: "d1",
    name: "Coca-Cola 0.5L",
    category: "Ichimliklar",
    price: 9000,
    description: "Sovutilgan gazli ichimlik.",
    image:
      "https://images.pexels.com/photos/1476405/pexels-photo-1476405.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "d2",
    name: "Coca-Cola 1.5L",
    category: "Ichimliklar",
    price: 18000,
    description: "Oila bilan bo‘lishish uchun qulay hajm.",
    image:
      "https://images.pexels.com/photos/7992689/pexels-photo-7992689.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "d3",
    name: "Fanta 0.5L",
    category: "Ichimliklar",
    price: 9000,
    description: "Apelsin ta’mi bilan.",
    image:
      "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "d4",
    name: "Sprite 0.5L",
    category: "Ichimliklar",
    price: 9000,
    description: "Limon ta’mi bilan, tetiklantiruvchi.",
    image:
      "https://images.pexels.com/photos/96977/pexels-photo-96977.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "d5",
    name: "Moxito (alkogolsiz)",
    category: "Ichimliklar",
    price: 14000,
    description: "Yalpiz va limonli sovuq kokteyl.",
    image:
      "https://images.pexels.com/photos/96938/pexels-photo-96938.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "d6",
    name: "Berry Fresh",
    category: "Ichimliklar",
    price: 15000,
    description: "Mevali, rezavorlar aralashmasi bilan sharbat.",
    image:
      "https://images.pexels.com/photos/96946/pexels-photo-96946.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "d7",
    name: "Choy (qora/yashil)",
    category: "Ichimliklar",
    price: 7000,
    description: "Choynakda issiq choy.",
    image:
      "https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "d8",
    name: "Americano",
    category: "Ichimliklar",
    price: 15000,
    description: "Kofe ichuvchilar uchun klassik variant.",
    image:
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "d9",
    name: "Latte",
    category: "Ichimliklar",
    price: 17000,
    description: "Sutli yumshoq kofe ichimligi.",
    image:
      "https://images.pexels.com/photos/2968889/pexels-photo-2968889.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "d10",
    name: "Suv 0.5L",
    category: "Ichimliklar",
    price: 5000,
    description: "Oddiy ichimlik suvi.",
    image:
      "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];



const formatPrice = (value) =>
  value.toLocaleString("uz-UZ").replace(",", " ") + " so‘m";

const CART_KEY = "shox_burger_cart_v1";

function loadCart() {
  try {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

let cart = loadCart();

// --- DOM ELEMENTS ---

const pages = {
  home: document.getElementById("page-home"),
  menu: document.getElementById("page-menu"),
  checkout: document.getElementById("page-checkout"),
  delivery: document.getElementById("page-delivery"),
  about: document.getElementById("page-about"),
};

const navLinks = document.querySelectorAll(".nav-link");
const cartToggleBtn = document.getElementById("cart-toggle");
const cartSidebar = document.getElementById("cart-sidebar");
const cartCloseBtn = document.getElementById("cart-close");
const cartCountEl = document.getElementById("cart-count");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const priceFilter = document.getElementById("price-filter");
const menuGrid = document.getElementById("menu-grid");

const checkoutCartItemsEl = document.getElementById("checkout-cart-items");
const checkoutTotalEl = document.getElementById("checkout-total");
const orderForm = document.getElementById("order-form");
const telegramOrderBtn = document.getElementById("telegram-order-btn");
const orderStatusEl = document.getElementById("order-status");

const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const mobileNav = document.getElementById("mobile-nav");



function setActivePage(pageKey) {
  Object.entries(pages).forEach(([key, el]) => {
    if (key === pageKey) {
      el.classList.add("page-active");
    } else {
      el.classList.remove("page-active");
    }
  });

  navLinks.forEach((btn) => {
    const target = btn.dataset.page;
    if (target === pageKey) {
      btn.classList.add("nav-active");
    } else {
      btn.classList.remove("nav-active");
    }
  });

  if (pageKey === "menu") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (mobileNav.classList.contains("mobile-open")) {
    mobileNav.classList.remove("mobile-open");
  }
}

navLinks.forEach((btn) => {
  btn.addEventListener("click", () => {
    const page = btn.dataset.page;
    if (page) {
      setActivePage(page);
    }
  });
});

mobileMenuToggle.addEventListener("click", () => {
  mobileNav.classList.toggle("mobile-open");
});



function initFilters() {
  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

function filterItems() {
  const search = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const price = priceFilter.value;

  return menuItems.filter((item) => {
    if (category !== "all" && item.category !== category) return false;

    if (search) {
      const haystack =
        (item.name + " " + item.description + " " + item.category).toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    if (price === "low" && item.price > 25000) return false;
    if (price === "mid" && (item.price < 25000 || item.price > 40000))
      return false;
    if (price === "high" && item.price < 40000) return false;

    return true;
  });
}

function renderMenu() {
  const items = filterItems();
  menuGrid.innerHTML = "";

  if (!items.length) {
    const empty = document.createElement("p");
    empty.textContent = "Hech narsa topilmadi. Qidiruvni o‘zgartiring.";
    empty.style.color = "#a1a1aa";
    empty.style.fontSize = "13px";
    menuGrid.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <h3 class="menu-card-title">${item.name}</h3>
      <p class="menu-card-desc">${item.description}</p>
      <div class="menu-card-meta">
        <span class="menu-card-price">${formatPrice(item.price)}</span>
        <span class="menu-card-category">${item.category}</span>
      </div>
      <button class="btn btn-primary btn-add-cart" data-id="${item.id}">
        Savatchaga qo‘shish
      </button>
    `;
    menuGrid.appendChild(card);
  });
}

searchInput.addEventListener("input", renderMenu);
categoryFilter.addEventListener("change", renderMenu);
priceFilter.addEventListener("change", renderMenu);

menuGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-add-cart");
  if (!btn) return;
  const id = btn.dataset.id;
  addToCart(id);
});



function addToCart(id) {
  if (!cart[id]) {
    cart[id] = 1;
  } else {
    cart[id] += 1;
  }
  saveCart(cart);
  updateCartUI();
}

function updateCartQty(id, delta) {
  if (!cart[id]) return;
  cart[id] += delta;
  if (cart[id] <= 0) {
    delete cart[id];
  }
  saveCart(cart);
  updateCartUI();
}

function getCartItemsDetailed() {
  const result = [];
  let total = 0;

  Object.entries(cart).forEach(([id, qty]) => {
    const item = menuItems.find((m) => m.id === id);
    if (!item) return;
    const lineTotal = item.price * qty;
    total += lineTotal;
    result.push({
      ...item,
      qty,
      lineTotal,
    });
  });

  return { items: result, total };
}

function updateCartUI() {
  const { items, total } = getCartItemsDetailed();

  const count = items.reduce((acc, item) => acc + item.qty, 0);
  cartCountEl.textContent = String(count);
  cartTotalEl.textContent = formatPrice(total);
  checkoutTotalEl.textContent = formatPrice(total);

  cartItemsEl.innerHTML = "";
  checkoutCartItemsEl.innerHTML = "";

  if (!items.length) {
    const empty = `<p style="font-size:13px;color:#a1a1aa;">Savatcha hozircha bo‘sh.</p>`;
    cartItemsEl.innerHTML = empty;
    checkoutCartItemsEl.innerHTML = empty;
    return;
  }

  items.forEach((item) => {
    const line = document.createElement("div");
    line.className = "cart-item";
    line.innerHTML = `
      <div>
        <p class="cart-item-title">${item.name}</p>
        <p class="cart-item-price">${formatPrice(item.price)}</p>
      </div>
      <div class="cart-item-controls">
        <button data-id="${item.id}" data-delta="-1">−</button>
        <span class="cart-item-qty">${item.qty} dona</span>
        <button data-id="${item.id}" data-delta="1">+</button>
      </div>
      <div class="cart-item-total">
        ${formatPrice(item.lineTotal)}
      </div>
    `;

    const line2 = line.cloneNode(true);

    cartItemsEl.appendChild(line);
    checkoutCartItemsEl.appendChild(line2);
  });
}

cartItemsEl.addEventListener("click", handleCartQtyClick);
checkoutCartItemsEl.addEventListener("click", handleCartQtyClick);

function handleCartQtyClick(e) {
  const btn = e.target.closest("button[data-id][data-delta]");
  if (!btn) return;
  const id = btn.dataset.id;
  const delta = parseInt(btn.dataset.delta, 10);
  updateCartQty(id, delta);
}

cartToggleBtn.addEventListener("click", () => {
  cartSidebar.classList.add("open");
});

cartCloseBtn.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
});

cartSidebar.addEventListener("click", (e) => {
  if (e.target === cartSidebar) {
    cartSidebar.classList.remove("open");
  }
});


orderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const { items, total } = getCartItemsDetailed();
  if (!items.length) {
    orderStatusEl.textContent = "Savatcha bo‘sh. Avval taom tanlang.";
    orderStatusEl.className = "order-status error";
    return;
  }

  const formData = new FormData(orderForm);
  const name = formData.get("name").trim();
  const phone = formData.get("phone").trim();
  const address = formData.get("address").trim();
  const deliveryType = formData.get("deliveryType");
  const paymentType = formData.get("paymentType");
  const comment = formData.get("comment").trim();

  if (!name || !phone || (!address && deliveryType === "courier")) {
    orderStatusEl.textContent =
      "Iltimos, barcha majburiy maydonlarni to‘ldiring.";
    orderStatusEl.className = "order-status error";
    return;
  }

  const payload = {
    name,
    phone,
    address,
    deliveryType,
    paymentType,
    comment,
    total,
    items: items.map((i) => ({
      id: i.id,
      name: i.name,
      qty: i.qty,
      price: i.price,
    })),
    createdAt: new Date().toISOString(),
  };

  console.log("ORDER DATA (Telegram / backend uchun):", payload);

  orderStatusEl.textContent =
    "Rahmat! Buyurtmangiz qabul qilindi. Tez orada operator qo‘ng‘iroq qiladi.";
  orderStatusEl.className = "order-status success";

  cart = {};
  saveCart(cart);
  updateCartUI();
  orderForm.reset();
});

telegramOrderBtn.addEventListener("click", () => {
  const { items, total } = getCartItemsDetailed();
  if (!items.length) {
    orderStatusEl.textContent =
      "Telegramga yuborish uchun avval savatchaga taom qo‘shing.";
    orderStatusEl.className = "order-status error";
    return;
  }

  const textLines = [
    "🧾 *Yangi buyurtma* — Shox Burger",
    "",
    ...items.map(
      (i) =>
        `• ${i.name} — ${i.qty} dona × ${formatPrice(i.price)} = ${formatPrice(
          i.lineTotal
        )}`
    ),
    "",
    `Jami: *${formatPrice(total)}*`,
    "",
    "_Bu demo matn. Haqiqiy botga yuborish uchun backend integratsiyasi kerak._",
  ];

  const demoText = textLines.join("\n");
  console.log("TELEGRAM MESSAGE DEMO:\n", demoText);

  orderStatusEl.textContent =
    "Demo: buyurtma ma’lumotlari konsolga Telegram formati sifatida chiqarildi.";
  orderStatusEl.className = "order-status success";
});


initFilters();
renderMenu();
updateCartUI();
setActivePage("home");


