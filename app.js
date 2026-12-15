const products = [
  {
    id: "sample-clutch",
    name: "Клатч Sample",
    category: "Аксессуары",
    color: "Чёрный",
    colors: ["Чёрный"],
    sizes: ["ONE"],
    price: 3490,
    oldPrice: 3990,
    badge: "NEW IN",
    status: "Нет в наличии",
    available: false,
    image: "https://silentiumsale.ru/uploads/products/muvt6s5q-62af380e2296-960.webp",
    url: "https://silentiumsale.ru/product/klatch-sample",
  },
  {
    id: "tee-tutto-white",
    name: "Футболка Tutto Passa",
    category: "Футболки",
    color: "Белый",
    colors: ["Белый"],
    sizes: ["XS", "S", "M", "L"],
    price: 2990,
    oldPrice: 3400,
    badge: "BEST SELLER",
    status: "В наличии",
    available: true,
    image: "https://silentiumsale.ru/uploads/products/muvsg2fi-cc66f46db0b1-960.webp",
    url: "https://silentiumsale.ru/product/futbolka-tutto-passa-3",
  },
  {
    id: "hoodie-tutto-navy",
    name: "Худи Tutto Passa",
    category: "Верхняя одежда",
    color: "Тёмно-синий",
    colors: ["Тёмно-синий"],
    sizes: ["S", "M", "L"],
    price: 5990,
    oldPrice: null,
    badge: "BEST SELLER",
    status: "Предзаказ · около 5 дней",
    available: true,
    image: "https://silentiumsale.ru/uploads/products/muvse65s-2a686c9fc2c6-960.webp",
    url: "https://silentiumsale.ru/product/khudi-tutto-passa",
  },
  {
    id: "bond-gloves",
    name: 'Кожаные перчатки "Bond"',
    category: "Аксессуары",
    color: "Чёрный",
    colors: ["Чёрный"],
    sizes: ["ONE"],
    price: 3490,
    oldPrice: null,
    badge: "NEW IN",
    status: "В наличии",
    available: true,
    image: "https://silentiumsale.ru/uploads/products/mwrwzybq-5f5ab42c31d9-960.webp",
    url: "https://silentiumsale.ru/product/kozhanye-perchatki-bond",
  },
  {
    id: "heyn-bracelet",
    name: "Браслет Heyn",
    category: "Аксессуары",
    color: "Тёмно-синий",
    colors: ["Тёмно-синий", "Чёрный", "Белый", "Коричневый"],
    sizes: ["ONE"],
    price: 990,
    oldPrice: null,
    badge: "BEST SELLER",
    status: "В наличии",
    available: true,
    image: "https://silentiumsale.ru/uploads/products/muvsf2le-7d4bf9a8ddb0-960.webp",
    url: "https://silentiumsale.ru/product/braslet-heyn",
  },
  {
    id: "tee-sttropez-navy",
    name: "Футболка St.Tropez",
    category: "Футболки",
    color: "Тёмно-синий",
    colors: ["Тёмно-синий"],
    sizes: ["S", "M", "L"],
    price: 2990,
    oldPrice: 3400,
    badge: "SALE",
    status: "В наличии",
    available: true,
    image: "https://silentiumsale.ru/uploads/products/muvsqcwy-9ce704c2868a-960.webp",
    url: "https://silentiumsale.ru/product/futbolka-st-tropez-2",
  },
  {
    id: "tee-tutto-navy",
    name: "Футболка Tutto Passa",
    category: "Футболки",
    color: "Тёмно-синий",
    colors: ["Тёмно-синий"],
    sizes: ["XS", "S", "M", "L"],
    price: 2990,
    oldPrice: 3400,
    badge: "NEW IN",
    status: "Осталось мало",
    available: true,
    image: "https://silentiumsale.ru/uploads/products/mx5xib4s-6f8df061f864-960.webp",
    url: "https://silentiumsale.ru/product/futbolka-tutto-passa-4",
  },
  {
    id: "clase-azul-lamp",
    name: "Лампа Clase Azul",
    category: "Аксессуары",
    color: "Белый",
    colors: ["Белый"],
    sizes: ["ONE"],
    price: 4990,
    oldPrice: 5990,
    badge: "NEW IN",
    status: "В наличии",
    available: true,
    image: "https://silentiumsale.ru/uploads/products/mwud2prg-cdeb415945aa-960.webp",
    url: "https://silentiumsale.ru/product/lampa-clase-azul",
  },
  {
    id: "tee-sttropez-white",
    name: "Футболка St.Tropez",
    category: "Футболки",
    color: "Белый",
    colors: ["Белый"],
    sizes: ["XS", "S", "M", "L"],
    price: 2990,
    oldPrice: 3400,
    badge: "SALE",
    status: "В наличии",
    available: true,
    image: "https://silentiumsale.ru/uploads/products/muvv041f-4b093d72fffe-960.webp",
    url: "https://silentiumsale.ru/product/futbolka-st-tropez",
  },
];

const telegram = window.Telegram?.WebApp;
if (telegram) {
  telegram.ready();
  telegram.expand();
  if (typeof telegram.setHeaderColor === "function") telegram.setHeaderColor("#101010");
  if (typeof telegram.setBackgroundColor === "function") telegram.setBackgroundColor("#101010");
}

const grid = document.getElementById("productGrid");
const count = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");
const sizeFilter = document.getElementById("sizeFilter");
const colorFilter = document.getElementById("colorFilter");
const badgeFilter = document.getElementById("badgeFilter");
const sortFilter = document.getElementById("sortFilter");
const emptyState = document.getElementById("emptyState");
const backdrop = document.getElementById("productBackdrop");
const productDetails = document.getElementById("productDetails");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartDetails = document.getElementById("cartDetails");
const cartCount = document.getElementById("cartCount");
let cart = [];
try { cart = JSON.parse(localStorage.getItem("silentium-cart-v1") || "[]"); } catch { cart = []; }
let activeCategory = "all";

function money(value) {
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}

function saveCart() {
  localStorage.setItem("silentium-cart-v1", JSON.stringify(cart));
  cartCount.textContent = String(cart.reduce((sum, item) => sum + item.quantity, 0));
}

function addToCart(product, selected) {
  if (!product.available) return;
  const found = cart.find((item) => item.id === product.id && item.color === selected.color && item.size === selected.size);
  if (found) found.quantity = Math.min(found.quantity + 1, 5);
  else cart.push({id: product.id, color: selected.color, size: selected.size, quantity: 1});
  saveCart();
  closeProduct();
  renderCart();
  cartBackdrop.hidden = false;
  document.body.classList.add("modal-open");
}

function renderCart() {
  const lines = cart.map((item, index) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return "";
    return `<article class="cart-line">
      <div><p class="cart-line__name">${escapeHtml(product.name)}</p><p class="cart-line__variant">${escapeHtml(item.color)} · ${escapeHtml(item.size)}</p></div>
      <strong class="cart-line__price">${money(product.price * item.quantity)}</strong>
      <div class="cart-line__controls">
        <button type="button" data-cart-action="decrease" data-cart-index="${index}" aria-label="Уменьшить количество">−</button>
        <span>${item.quantity}</span>
        <button type="button" data-cart-action="increase" data-cart-index="${index}" aria-label="Увеличить количество">＋</button>
        <button class="cart-line__remove" type="button" data-cart-action="remove" data-cart-index="${index}">Убрать</button>
      </div>
    </article>`;
  }).join("");
  const total = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  cartDetails.innerHTML = `<h2 class="cart-title" id="cartTitle">Корзина</h2>
    ${cart.length ? `<div class="cart-lines">${lines}</div>
      <p class="cart-total"><span>Итого</span><span>${money(total)}</span></p>
      <label class="order-consent"><input id="orderConsent" type="checkbox" />
        <span>Отправить магазину список товаров и мой Telegram‑профиль, чтобы менеджер связался со мной.</span>
      </label>
      <button class="order-submit" id="submitOrder" type="button" disabled>Отправить заявку</button>
      <p class="cart-footnote">Телефон, адрес и оплата здесь не запрашиваются. После заявки менеджер уточнит детали.</p>`
      : `<p class="cart-empty">Корзина пока пустая.</p>`}`;

  const consent = cartDetails.querySelector("#orderConsent");
  const submit = cartDetails.querySelector("#submitOrder");
  if (consent && submit) consent.addEventListener("change", () => { submit.disabled = !consent.checked; });
  if (submit) submit.addEventListener("click", submitOrder);
}

function submitOrder() {
  if (!telegram || typeof telegram.sendData !== "function") {
    const note = cartDetails.querySelector(".cart-footnote");
    if (note) note.textContent = "Открой каталог кнопкой «Открыть каталог» в чате с ботом, чтобы отправить заявку.";
    return;
  }
  const payload = {
    type: "order",
    consent: true,
    items: cart.map(({id, color, size, quantity}) => ({id, color, size, quantity})),
  };
  telegram.sendData(JSON.stringify(payload));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function populateColors() {
  const colors = [...new Set(products.flatMap((product) => product.colors))];
  for (const color of colors) {
    const option = document.createElement("option");
    option.value = color;
    option.textContent = color;
    colorFilter.append(option);
  }
}

function visibleProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("ru-RU");
  const size = sizeFilter.value;
  const color = colorFilter.value;
  const badge = badgeFilter.value;
  let result = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesQuery = !query || `${product.name} ${product.category} ${product.color}`.toLocaleLowerCase("ru-RU").includes(query);
    const matchesSize = !size || product.sizes.includes(size);
    const matchesColor = !color || product.colors.includes(color);
    const matchesBadge = !badge || product.badge === badge;
    return matchesCategory && matchesQuery && matchesSize && matchesColor && matchesBadge;
  });

  if (sortFilter.value === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
  if (sortFilter.value === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
  return result;
}

function renderProducts() {
  const visible = visibleProducts();
  count.textContent = `${visible.length} ${visible.length === 1 ? "товар" : visible.length < 5 ? "товара" : "товаров"}`;
  emptyState.hidden = visible.length > 0;
  grid.innerHTML = visible.map((product) => `
    <button class="product-card" type="button" data-product-id="${escapeHtml(product.id)}" aria-label="Открыть ${escapeHtml(product.name)}">
      <div class="product-card__media">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} — ${escapeHtml(product.color)}" loading="lazy" />
        <span class="product-card__badge ${product.badge === "SALE" ? "product-card__badge--sale" : ""}">${escapeHtml(product.badge)}</span>
        ${product.available ? "" : "<span class=\"product-card__soldout\">Нет в наличии</span>"}
        ${product.available && product.status !== "В наличии" ? `<span class="product-card__status">${escapeHtml(product.status)}</span>` : ""}
      </div>
      <div class="product-card__info">
        <p class="product-card__category">${escapeHtml(product.category)}</p>
        <p class="product-card__name">${escapeHtml(product.name)}</p>
        <p class="product-card__color">${escapeHtml(product.color)}</p>
        <div class="product-card__prices">
          <span class="product-card__price">${money(product.price)}</span>
          ${product.oldPrice ? `<span class="product-card__old-price">${money(product.oldPrice)}</span>` : ""}
        </div>
      </div>
    </button>
  `).join("");

  grid.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => image.remove(), {once: true});
  });
}

function openProduct(product) {
  const selected = {
    color: product.colors[0],
    size: product.sizes[0],
  };
  const options = [
    `<div><span class="sheet-option-label">Цвет</span><div class="option-pills">${product.colors.map((color, index) => `<button class="option-pill${index === 0 ? " is-selected" : ""}" type="button" data-option-group="color" data-option-value="${escapeHtml(color)}" aria-pressed="${index === 0}">${escapeHtml(color)}</button>`).join("")}</div></div>`,
    `<div><span class="sheet-option-label">Размер</span><div class="option-pills">${product.sizes.map((size, index) => `<button class="option-pill${index === 0 ? " is-selected" : ""}" type="button" data-option-group="size" data-option-value="${escapeHtml(size)}" aria-pressed="${index === 0}">${escapeHtml(size)}</button>`).join("")}</div></div>`,
  ].join("");

  productDetails.innerHTML = `
    <img class="sheet-image" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
    <div class="sheet-content">
      <p class="sheet-category">${escapeHtml(product.category)} · ${escapeHtml(product.badge)}</p>
      <h2 class="sheet-title" id="sheetTitle">${escapeHtml(product.name)}</h2>
      <div class="sheet-prices"><span class="sheet-price">${money(product.price)}</span>${product.oldPrice ? `<span class="sheet-old-price">${money(product.oldPrice)}</span>` : ""}</div>
      <p class="sheet-status">${escapeHtml(product.status)}</p>
      <div class="sheet-options">${options}</div>
      <p class="sheet-selected">Выбранный вариант: <strong>${escapeHtml(selected.color)} · ${escapeHtml(selected.size)}</strong></p>
      <p class="sheet-note">Перед отправкой заявки проверь выбранный вариант.</p>
      <div class="sheet-actions">
        <button class="sheet-primary sheet-primary-button" type="button" data-add-to-cart ${product.available ? "" : "disabled"}>${product.available ? "Добавить в корзину" : "Нет в наличии"}</button>
        <a class="sheet-secondary" href="${escapeHtml(product.url)}" target="_blank" rel="noreferrer">Подробнее на сайте</a>
      </div>
    </div>
  `;

  productDetails.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (telegram && typeof telegram.openLink === "function") {
        event.preventDefault();
        telegram.openLink(link.href);
      }
    });
  });
  productDetails.querySelectorAll(".option-pill").forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.dataset.optionGroup;
      selected[group] = button.dataset.optionValue;
      productDetails.querySelectorAll(`[data-option-group="${group}"]`).forEach((option) => {
        const isSelected = option === button;
        option.classList.toggle("is-selected", isSelected);
        option.setAttribute("aria-pressed", String(isSelected));
      });
      productDetails.querySelector(".sheet-selected strong").textContent = `${selected.color} · ${selected.size}`;
    });
  });
  productDetails.querySelector("[data-add-to-cart]").addEventListener("click", () => addToCart(product, selected));
  backdrop.hidden = false;
  document.body.classList.add("modal-open");
}

function closeProduct() {
  backdrop.hidden = true;
  document.body.classList.remove("modal-open");
}

document.getElementById("categoryTabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".category-tab").forEach((tab) => tab.classList.toggle("is-active", tab === button));
  renderProducts();
});

grid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-product-id]");
  if (!card) return;
  const product = products.find((item) => item.id === card.dataset.productId);
  if (product) openProduct(product);
});

[searchInput, sizeFilter, colorFilter, badgeFilter, sortFilter].forEach((control) => {
  control.addEventListener("input", renderProducts);
  control.addEventListener("change", renderProducts);
});

document.getElementById("showCatalog").addEventListener("click", () => {
  document.getElementById("catalog").scrollIntoView({behavior: "smooth", block: "start"});
});
document.getElementById("closeSheet").addEventListener("click", closeProduct);
backdrop.addEventListener("click", (event) => {
  if (event.target === backdrop) closeProduct();
});

document.getElementById("cartButton").addEventListener("click", () => {
  renderCart();
  cartBackdrop.hidden = false;
  document.body.classList.add("modal-open");
});
document.getElementById("closeCart").addEventListener("click", () => {
  cartBackdrop.hidden = true;
  document.body.classList.remove("modal-open");
});
cartDetails.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;
  const index = Number(button.dataset.cartIndex);
  const item = cart[index];
  if (!item) return;
  if (button.dataset.cartAction === "remove") cart.splice(index, 1);
  if (button.dataset.cartAction === "increase") item.quantity = Math.min(item.quantity + 1, 5);
  if (button.dataset.cartAction === "decrease") {
    item.quantity -= 1;
    if (item.quantity <= 0) cart.splice(index, 1);
  }
  saveCart();
  renderCart();
});
cartBackdrop.addEventListener("click", (event) => {
  if (event.target === cartBackdrop) {
    cartBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !backdrop.hidden) closeProduct();
  if (event.key === "Escape" && !cartBackdrop.hidden) {
    cartBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

populateColors();
saveCart();
renderProducts();
