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
const languageMenu = document.getElementById("languageMenu");
const languageButton = document.getElementById("languageButton");
const suggestionBackdrop = document.getElementById("suggestionBackdrop");
const suggestionText = document.getElementById("suggestionText");
const suggestionConsent = document.getElementById("suggestionConsent");
const suggestionLength = document.getElementById("suggestionLength");
const suggestionStatus = document.getElementById("suggestionStatus");
const sendSuggestionButton = document.getElementById("sendSuggestion");
let cart = [];
try { cart = JSON.parse(localStorage.getItem("silentium-cart-v1") || "[]"); } catch { cart = []; }
let activeCategory = "all";
const translations = {
  ru: {
    brandCaption: "Мужская одежда и аксессуары", channel: "Канал", languageAria: "Выбрать язык", searchDone: "Готово",
    selected: "ВЫБРАННОЕ", catalog: "Каталог", cart: "Корзина", search: "Найти товар", categoriesAria: "Категории товаров",
    all: "Все", tshirts: "Футболки", outerwear: "Верхняя одежда", accessories: "Аксессуары", filters: "Фильтры", size: "Размер", any: "Любой", color: "Цвет", tag: "Метка", anyF: "Любая",
    bestSeller: "Бестселлер", newIn: "Новинка", sale: "Скидка", sort: "Сортировка", popular: "Сначала популярные", priceLow: "Сначала дешевле", priceHigh: "Сначала дороже",
    empty: "По этому запросу товаров нет.", footerNote: "Снимок каталога от 14.12.2026. Наличие и оформление заказа — на сайте магазина.", close: "Закрыть",
    soldOut: "Нет в наличии", inStock: "В наличии", preorder: "Предзаказ · около 5 дней", fewLeft: "Осталось мало", colorLabel: "Цвет", sizeLabel: "Размер",
    selectedVariant: "Выбранный вариант:", checkVariant: "Перед отправкой заявки проверь выбранный вариант.", addCart: "Добавить в корзину", details: "Подробнее на сайте",
    cartTitle: "Корзина", emptyCart: "Корзина пока пустая.", decrease: "Уменьшить количество", increase: "Увеличить количество", remove: "Убрать", total: "Итого",
    consent: "Отправить магазину список товаров и мой Telegram‑профиль, чтобы менеджер связался со мной.", submit: "Отправить заявку",
    footnote: "Телефон, адрес и оплата здесь не запрашиваются. После заявки менеджер уточнит детали.", openInTelegram: "Открой каталог кнопкой «Открыть каталог» в чате с ботом, чтобы отправить заявку.",
    suggestionIntro: "Хочешь видеть в каталоге что-то ещё? Напиши нам идею.", suggestionButton: "Предложить товар", suggestionTitle: "Предложи товар или идею",
    suggestionDescription: "Напиши, какую одежду, аксессуар или вещь ты хотел бы увидеть в продаже.", suggestionLabel: "Твоё пожелание", suggestionPlaceholder: "Например: хочу видеть больше ...",
    suggestionConsent: "Отправить магазину моё пожелание и Telegram‑профиль, чтобы команда могла ответить.", suggestionSubmit: "Отправить пожелание", suggestionTooShort: "Напиши хотя бы 3 символа.",
    suggestionTooLong: "Сообщение слишком длинное. Сократи его и попробуй снова.", suggestionOpenInTelegram: "Открой каталог кнопкой «Открыть каталог» в чате с ботом, чтобы отправить пожелание.",
    count: (n) => `${n} ${n === 1 ? "товар" : n < 5 ? "товара" : "товаров"}`,
    names: {"sample-clutch":"Клатч Sample", "tee-tutto-white":"Футболка Tutto Passa", "hoodie-tutto-navy":"Худи Tutto Passa", "bond-gloves":"Кожаные перчатки \"Bond\"", "heyn-bracelet":"Браслет Heyn", "tee-sttropez-navy":"Футболка St.Tropez", "tee-tutto-navy":"Футболка Tutto Passa", "clase-azul-lamp":"Лампа Clase Azul", "tee-sttropez-white":"Футболка St.Tropez"},
    categories: {"Футболки":"Футболки", "Верхняя одежда":"Верхняя одежда", "Аксессуары":"Аксессуары"},
    colors: {"Чёрный":"Чёрный", "Белый":"Белый", "Тёмно-синий":"Тёмно-синий", "Коричневый":"Коричневый"},
  },
  en: {
    brandCaption: "Men’s clothing & accessories", channel: "Channel", languageAria: "Choose language", searchDone: "Done",
    selected: "SELECTED PIECES", catalog: "Collection", cart: "Cart", search: "Search products", categoriesAria: "Product categories",
    all: "All", tshirts: "T-shirts", outerwear: "Outerwear", accessories: "Accessories", filters: "Filters", size: "Size", any: "Any", color: "Color", tag: "Label", anyF: "Any",
    bestSeller: "Bestseller", newIn: "New in", sale: "Sale", sort: "Sort by", popular: "Featured", priceLow: "Price: low to high", priceHigh: "Price: high to low",
    empty: "No products match your search.", footerNote: "Catalog snapshot dated Dec 14, 2026. Check availability and place orders on the store website.", close: "Close",
    soldOut: "Sold out", inStock: "In stock", preorder: "Pre-order · about 5 days", fewLeft: "Low stock", colorLabel: "Color", sizeLabel: "Size",
    selectedVariant: "Selected option:", checkVariant: "Check your selected option before sending a request.", addCart: "Add to cart", details: "View on website",
    cartTitle: "Your cart", emptyCart: "Your cart is empty.", decrease: "Decrease quantity", increase: "Increase quantity", remove: "Remove", total: "Total",
    consent: "Send the item list and my Telegram profile to the store so a manager can contact me.", submit: "Send request",
    footnote: "No phone number, address, or payment details are requested here. The manager will confirm the details.", openInTelegram: "Open the catalog using the “Open catalog” button in your bot chat to send a request.",
    suggestionIntro: "Want to see something else in the collection? Send us an idea.", suggestionButton: "Suggest a product", suggestionTitle: "Suggest a product or idea",
    suggestionDescription: "Tell us what clothing, accessory, or other item you would like to see in the store.", suggestionLabel: "Your suggestion", suggestionPlaceholder: "For example: I’d like to see more ...",
    suggestionConsent: "Send my suggestion and Telegram profile to the store so the team can reply.", suggestionSubmit: "Send suggestion", suggestionTooShort: "Please write at least 3 characters.",
    suggestionTooLong: "This message is too long. Shorten it and try again.", suggestionOpenInTelegram: "Open the catalog using the “Open catalog” button in your bot chat to send a suggestion.",
    count: (n) => `${n} ${n === 1 ? "product" : "products"}`,
    names: {"sample-clutch":"Sample clutch", "tee-tutto-white":"Tutto Passa T-shirt", "hoodie-tutto-navy":"Tutto Passa hoodie", "bond-gloves":"Bond leather gloves", "heyn-bracelet":"Heyn bracelet", "tee-sttropez-navy":"St.Tropez T-shirt", "tee-tutto-navy":"Tutto Passa T-shirt", "clase-azul-lamp":"Clase Azul lamp", "tee-sttropez-white":"St.Tropez T-shirt"},
    categories: {"Футболки":"T-shirts", "Верхняя одежда":"Outerwear", "Аксессуары":"Accessories"},
    colors: {"Чёрный":"Black", "Белый":"White", "Тёмно-синий":"Navy", "Коричневый":"Brown"},
  },
};
let language = "ru";
try {
  const savedLanguage = localStorage.getItem("silentium-language");
  const telegramLanguage = window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code?.slice(0, 2);
  language = savedLanguage === "en" || savedLanguage === "ru" ? savedLanguage : (telegramLanguage === "en" ? "en" : "ru");
} catch { language = "ru"; }
const t = (key) => translations[language][key];
const productName = (product) => translations[language].names[product.id] || product.name;
const localizedCategory = (category) => translations[language].categories[category] || category;
const localizedColor = (color) => translations[language].colors[color] || color;
const localizedStatus = (status) => ({"Нет в наличии": t("soldOut"), "В наличии": t("inStock"), "Предзаказ · около 5 дней": t("preorder"), "Осталось мало": t("fewLeft")})[status] || status;

function applyLanguage() {
  document.documentElement.lang = language;
  document.title = language === "en" ? "SILENTIUM — collection" : "SILENTIUM — каталог";
  document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => { element.setAttribute("aria-label", t(element.dataset.i18nAria)); });
  languageMenu.querySelectorAll("[data-language]").forEach((option) => option.setAttribute("aria-checked", String(option.dataset.language === language)));
  renderColors();
  renderProducts();
  if (!cartBackdrop.hidden) renderCart();
  if (!backdrop.hidden) {
    const productId = productDetails.dataset.productId;
    const product = products.find((entry) => entry.id === productId);
    if (product) {
      const selected = {};
      productDetails.querySelectorAll(".option-pill.is-selected").forEach((option) => { selected[option.dataset.optionGroup] = option.dataset.optionValue; });
      openProduct(product, selected);
    }
  }
}

function renderColors() {
  const selectedColor = colorFilter.value;
  colorFilter.innerHTML = `<option value="">${t("any")}</option>` + [...new Set(products.flatMap((product) => product.colors))]
    .map((color) => `<option value="${escapeHtml(color)}">${escapeHtml(localizedColor(color))}</option>`).join("");
  colorFilter.value = selectedColor;
}

languageButton.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = !languageMenu.hidden;
  languageMenu.hidden = isOpen;
  languageButton.setAttribute("aria-expanded", String(!isOpen));
});
languageMenu.addEventListener("click", (event) => {
  event.stopPropagation();
  const option = event.target.closest("[data-language]");
  if (!option) return;
  language = option.dataset.language;
  try { localStorage.setItem("silentium-language", language); } catch {}
  languageMenu.hidden = true;
  languageButton.setAttribute("aria-expanded", "false");
  applyLanguage();
});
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
      <div><p class="cart-line__name">${escapeHtml(productName(product))}</p><p class="cart-line__variant">${escapeHtml(localizedColor(item.color))} · ${escapeHtml(item.size)}</p></div>
      <strong class="cart-line__price">${money(product.price * item.quantity)}</strong>
      <div class="cart-line__controls">
        <button type="button" data-cart-action="decrease" data-cart-index="${index}" aria-label="${t("decrease")}">−</button>
        <span>${item.quantity}</span>
        <button type="button" data-cart-action="increase" data-cart-index="${index}" aria-label="${t("increase")}">＋</button>
        <button class="cart-line__remove" type="button" data-cart-action="remove" data-cart-index="${index}">${t("remove")}</button>
      </div>
    </article>`;
  }).join("");
  const total = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  cartDetails.innerHTML = `<h2 class="cart-title" id="cartTitle">${t("cartTitle")}</h2>
    ${cart.length ? `<div class="cart-lines">${lines}</div>
      <p class="cart-total"><span>${t("total")}</span><span>${money(total)}</span></p>
      <label class="order-consent"><input id="orderConsent" type="checkbox" />
        <span>${t("consent")}</span>
      </label>
      <button class="order-submit" id="submitOrder" type="button" disabled>${t("submit")}</button>
      <p class="cart-footnote">${t("footnote")}</p>`
      : `<p class="cart-empty">${t("emptyCart")}</p>`}`;

  const consent = cartDetails.querySelector("#orderConsent");
  const submit = cartDetails.querySelector("#submitOrder");
  if (consent && submit) consent.addEventListener("change", () => { submit.disabled = !consent.checked; });
  if (submit) submit.addEventListener("click", submitOrder);
}

function submitOrder() {
  if (!telegram || typeof telegram.sendData !== "function") {
    const note = cartDetails.querySelector(".cart-footnote");
    if (note) note.textContent = t("openInTelegram");
    return;
  }
  const payload = {
    type: "order",
    consent: true,
    items: cart.map(({id, color, size, quantity}) => ({id, color, size, quantity})),
  };
  telegram.sendData(JSON.stringify(payload));
}

function updateSuggestionState() {
  const length = suggestionText.value.trim().length;
  suggestionLength.textContent = String(suggestionText.value.length);
  sendSuggestionButton.disabled = length < 3 || !suggestionConsent.checked;
  suggestionStatus.textContent = "";
}

document.getElementById("openSuggestion").addEventListener("click", () => {
  suggestionBackdrop.hidden = false;
  document.body.classList.add("modal-open");
  suggestionText.focus();
});
document.getElementById("closeSuggestion").addEventListener("click", () => {
  suggestionBackdrop.hidden = true;
  document.body.classList.remove("modal-open");
});
suggestionBackdrop.addEventListener("click", (event) => {
  if (event.target === suggestionBackdrop) {
    suggestionBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
  }
});
suggestionText.addEventListener("input", updateSuggestionState);
suggestionConsent.addEventListener("change", updateSuggestionState);
sendSuggestionButton.addEventListener("click", () => {
  const text = suggestionText.value.trim();
  if (text.length < 3) {
    suggestionStatus.textContent = t("suggestionTooShort");
    return;
  }
  if (!suggestionConsent.checked) return;
  if (!telegram || typeof telegram.sendData !== "function") {
    suggestionStatus.textContent = t("suggestionOpenInTelegram");
    return;
  }
  const payload = {type: "suggestion", consent: true, text};
  if (new TextEncoder().encode(JSON.stringify(payload)).length > 4000) {
    suggestionStatus.textContent = t("suggestionTooLong");
    return;
  }
  telegram.sendData(JSON.stringify(payload));
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function visibleProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("ru-RU");
  const size = sizeFilter.value;
  const color = colorFilter.value;
  const badge = badgeFilter.value;
  let result = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesQuery = !query || `${productName(product)} ${product.name} ${localizedCategory(product.category)} ${product.category} ${localizedColor(product.color)} ${product.color}`.toLocaleLowerCase(language === "en" ? "en" : "ru-RU").includes(query);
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
  count.textContent = t("count")(visible.length);
  emptyState.hidden = visible.length > 0;
  grid.innerHTML = visible.map((product) => `
    <button class="product-card" type="button" data-product-id="${escapeHtml(product.id)}" aria-label="${language === "en" ? "Open" : "Открыть"} ${escapeHtml(productName(product))}">
      <div class="product-card__media">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(productName(product))} — ${escapeHtml(localizedColor(product.color))}" loading="lazy" />
        <span class="product-card__badge ${product.badge === "SALE" ? "product-card__badge--sale" : ""}">${escapeHtml(product.badge)}</span>
        ${product.available ? "" : `<span class="product-card__soldout">${t("soldOut")}</span>`}
        ${product.available && product.status !== "В наличии" ? `<span class="product-card__status">${escapeHtml(localizedStatus(product.status))}</span>` : ""}
      </div>
      <div class="product-card__info">
        <p class="product-card__category">${escapeHtml(localizedCategory(product.category))}</p>
        <p class="product-card__name">${escapeHtml(productName(product))}</p>
        <p class="product-card__color">${escapeHtml(localizedColor(product.color))}</p>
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

function openProduct(product, selectedValues = {}) {
  productDetails.dataset.productId = product.id;
  const selected = {
    color: product.colors.includes(selectedValues.color) ? selectedValues.color : product.colors[0],
    size: product.sizes.includes(selectedValues.size) ? selectedValues.size : product.sizes[0],
  };
  const options = [
    `<div><span class="sheet-option-label">${t("colorLabel")}</span><div class="option-pills">${product.colors.map((color) => { const isSelected = color === selected.color; return `<button class="option-pill${isSelected ? " is-selected" : ""}" type="button" data-option-group="color" data-option-value="${escapeHtml(color)}" aria-pressed="${isSelected}">${escapeHtml(localizedColor(color))}</button>`; }).join("")}</div></div>`,
    `<div><span class="sheet-option-label">${t("sizeLabel")}</span><div class="option-pills">${product.sizes.map((size) => { const isSelected = size === selected.size; return `<button class="option-pill${isSelected ? " is-selected" : ""}" type="button" data-option-group="size" data-option-value="${escapeHtml(size)}" aria-pressed="${isSelected}">${escapeHtml(size)}</button>`; }).join("")}</div></div>`,
  ].join("");

  productDetails.innerHTML = `
    <img class="sheet-image" src="${escapeHtml(product.image)}" alt="${escapeHtml(productName(product))}" />
    <div class="sheet-content">
      <p class="sheet-category">${escapeHtml(localizedCategory(product.category))} · ${escapeHtml(product.badge)}</p>
      <h2 class="sheet-title" id="sheetTitle">${escapeHtml(productName(product))}</h2>
      <div class="sheet-prices"><span class="sheet-price">${money(product.price)}</span>${product.oldPrice ? `<span class="sheet-old-price">${money(product.oldPrice)}</span>` : ""}</div>
      <p class="sheet-status">${escapeHtml(localizedStatus(product.status))}</p>
      <div class="sheet-options">${options}</div>
      <p class="sheet-selected">${t("selectedVariant")} <strong>${escapeHtml(localizedColor(selected.color))} · ${escapeHtml(selected.size)}</strong></p>
      <p class="sheet-note">${t("checkVariant")}</p>
      <div class="sheet-actions">
        <button class="sheet-primary sheet-primary-button" type="button" data-add-to-cart ${product.available ? "" : "disabled"}>${product.available ? t("addCart") : t("soldOut")}</button>
        <a class="sheet-secondary" href="${escapeHtml(product.url)}" target="_blank" rel="noreferrer">${t("details")}</a>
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
      productDetails.querySelector(".sheet-selected strong").textContent = `${localizedColor(selected.color)} · ${selected.size}`;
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

const searchBox = searchInput.closest(".search-box");
searchInput.addEventListener("focus", () => searchBox.classList.add("is-focused"));
searchInput.addEventListener("blur", () => searchBox.classList.remove("is-focused"));
const searchDoneButton = document.getElementById("searchDoneButton");
searchDoneButton.addEventListener("pointerdown", (event) => event.preventDefault());
searchDoneButton.addEventListener("click", () => searchInput.blur());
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
  if (event.key === "Escape" && !languageMenu.hidden) {
    languageMenu.hidden = true;
    languageButton.setAttribute("aria-expanded", "false");
  }
  if (event.key === "Escape" && document.activeElement === searchInput) searchInput.blur();
  if (event.key === "Escape" && !backdrop.hidden) closeProduct();
  if (event.key === "Escape" && !cartBackdrop.hidden) {
    cartBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
  }
  if (event.key === "Escape" && !suggestionBackdrop.hidden) {
    suggestionBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

renderColors();
saveCart();
applyLanguage();
renderProducts();
