const DEFAULT_MENU = [
  {
    id: 1,
    name: "Vietnamese Iced Coffee",
    category: "Cold Drinks",
    price: 220,
    desc: "Signature dark roast drip over chilled sweetened condensed milk."
  },
  {
    id: 2,
    name: "Dark Roast Brew",
    category: "Coffee",
    price: 180,
    desc: "Bold, full-bodied small-batch house roast served hot."
  },
  {
    id: 3,
    name: "Velvet Caffe Latte",
    category: "Coffee",
    price: 195,
    desc: "Double shot espresso balanced with silky micro-foamed milk."
  },
  {
    id: 4,
    name: "Signature Hot Chocolate",
    category: "Coffee",
    price: 230,
    desc: "Thick, rich dark cocoa crafted for late-night comfort."
  },
  {
    id: 5,
    name: "Falafel Sandwich",
    category: "Bites",
    price: 260,
    desc: "Crispy herb falafel with creamy hummus & fresh veggies in artisan bread."
  },
  {
    id: 6,
    name: "Cheese Garlic Toast",
    category: "Bites",
    price: 210,
    desc: "Toasted crusty bread loaded with roasted garlic butter & melted cheese."
  },
  {
    id: 7,
    name: "Loaded Cheesy Fries",
    category: "Bites",
    price: 220,
    desc: "Golden crisp fries drizzled with warm cheddar & house seasoning."
  },
  {
    id: 8,
    name: "Creamy Pink Pasta",
    category: "Mains",
    price: 320,
    desc: "Penne tossed in a velvety tomato-cream sauce with herbs & parmesan."
  },
  {
    id: 9,
    name: "Classic Cold Brew Tonic",
    category: "Cold Drinks",
    price: 240,
    desc: "18-hour cold brew layered over sparkling tonic and citrus."
  }
];

const STORAGE_KEY = "dark_roast_demo_menu_v1";

function loadMenu() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...DEFAULT_MENU];
  } catch {
    return [...DEFAULT_MENU];
  }
}

function saveMenu(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function menuCardHtml(item) {
  return `
    <article class="menu-card">
      <div>
        <span class="menu-card-cat">${escapeHtml(item.category)}</span>
        <h3>${escapeHtml(item.name)}</h3>
        <p>${escapeHtml(item.desc)}</p>
      </div>
      <div class="menu-price">₹${Number(item.price)}</div>
    </article>
  `;
}

let menuItems = loadMenu();
let activeCategory = "All";

const menuGrid = document.getElementById("menuGrid");
const featuredMenuGrid = document.getElementById("featuredMenuGrid");
const filterBar = document.getElementById("filterBar");
const adminList = document.getElementById("adminList");
const adminCount = document.getElementById("adminCount");

function renderMenu() {
  if (menuGrid) {
    const filtered =
      activeCategory === "All"
        ? menuItems
        : menuItems.filter((item) => item.category === activeCategory);
    menuGrid.innerHTML = filtered.map(menuCardHtml).join("");
  }
  if (featuredMenuGrid) {
    featuredMenuGrid.innerHTML = menuItems.slice(0, 4).map(menuCardHtml).join("");
  }
}

function renderAdminList() {
  if (!adminList || !adminCount) return;
  adminCount.textContent = menuItems.length;
  adminList.innerHTML = menuItems
    .map(
      (item) => `
      <div class="admin-row">
        <span><strong>${escapeHtml(item.name)}</strong> — ${escapeHtml(item.category)} (₹${Number(item.price)})</span>
        <button type="button" data-id="${item.id}">Delete</button>
      </div>
    `
    )
    .join("");
}

if (filterBar) {
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeCategory = btn.dataset.category;
    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu();
  });
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") navLinks.classList.remove("open");
  });
}

const guestDate = document.getElementById("guestDate");
if (guestDate) guestDate.valueAsDate = new Date();

const reserveForm = document.getElementById("reserveForm");
if (reserveForm) {
  reserveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const phone = document.getElementById("guestPhone").value.trim();
    const date = document.getElementById("guestDate").value;
    const time = document.getElementById("guestTime").value;
    const guests = document.getElementById("guestCount").value;

    const msg =
      `Hi The Dark Roast (Prahlad Nagar)!%0A` +
      `I'd like to reserve a table:%0A` +
      `• Name: ${encodeURIComponent(name)}%0A` +
      `• Phone: ${encodeURIComponent(phone)}%0A` +
      `• Date: ${encodeURIComponent(date)}%0A` +
      `• Time: ${encodeURIComponent(time)}%0A` +
      `• Guests: ${encodeURIComponent(guests)}`;

    window.open(`https://wa.me/917948923777?text=${msg}`, "_blank", "noopener");
  });
}

const adminModal = document.getElementById("adminModal");
const openAdminBtn = document.getElementById("openAdminBtn");
const closeAdminBtn = document.getElementById("closeAdminBtn");

if (adminModal && openAdminBtn && closeAdminBtn) {
  openAdminBtn.addEventListener("click", () => {
    renderAdminList();
    adminModal.classList.add("open");
    adminModal.setAttribute("aria-hidden", "false");
  });

  function closeAdmin() {
    adminModal.classList.remove("open");
    adminModal.setAttribute("aria-hidden", "true");
  }

  closeAdminBtn.addEventListener("click", closeAdmin);
  adminModal.addEventListener("click", (e) => {
    if (e.target === adminModal) closeAdmin();
  });
}

const adminForm = document.getElementById("adminForm");
if (adminForm) {
  adminForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      name: document.getElementById("itemName").value.trim(),
      price: Number(document.getElementById("itemPrice").value),
      category: document.getElementById("itemCategory").value,
      desc: document.getElementById("itemDesc").value.trim()
    };
    menuItems.unshift(newItem);
    saveMenu(menuItems);
    e.target.reset();
    renderMenu();
    renderAdminList();
  });
}

if (adminList) {
  adminList.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;
    const id = Number(e.target.dataset.id);
    menuItems = menuItems.filter((item) => item.id !== id);
    saveMenu(menuItems);
    renderMenu();
    renderAdminList();
  });
}

const resetMenuBtn = document.getElementById("resetMenuBtn");
if (resetMenuBtn) {
  resetMenuBtn.addEventListener("click", () => {
    menuItems = [...DEFAULT_MENU];
    saveMenu(menuItems);
    renderMenu();
    renderAdminList();
  });
}

renderMenu();
