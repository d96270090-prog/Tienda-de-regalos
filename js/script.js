// ============ DATA ============
const categories = [
  { id: 'cumpleanos', icon: '🎂', name: 'Cumpleaños', desc: 'Detalles para celebrar' },
  { id: 'aniversario', icon: '💐', name: 'Aniversario', desc: 'Momentos para recordar' },
  { id: 'personalizados', icon: '✏️', name: 'Personalizados', desc: 'Con nombre o foto' },
  { id: 'hogar', icon: '🏠', name: 'Hogar', desc: 'Decoración y detalles' },
  { id: 'ninos', icon: '🧸', name: 'Niños', desc: 'Peluches y juguetes' },
  { id: 'flores', icon: '🌸', name: 'Flores', desc: 'Ramos y arreglos' },
];

const products = [
  { id: 1, name: 'Taza personalizada', cat: 'personalizados', price: 12.99, oldPrice: 16.99, icon: '☕', badge: 'Oferta', desc: 'Cerámica con tu foto o mensaje favorito.' },
  { id: 2, name: 'Ramo de rosas rojas', cat: 'flores', price: 24.5, icon: '🌹', desc: 'Docena de rosas frescas seleccionadas.' },
  { id: 3, name: 'Oso de peluche gigante', cat: 'ninos', price: 32.0, icon: '🧸', badge: 'Popular', desc: 'Suave y grande, ideal para sorprender.' },
  { id: 4, name: 'Vela aromática', cat: 'hogar', price: 9.99, icon: '🕯️', desc: 'Aroma a vainilla y lavanda relajante.' },
  { id: 5, name: 'Set de globos', cat: 'cumpleanos', price: 14.0, icon: '🎈', desc: 'Globos metálicos para decorar tu fiesta.' },
  { id: 6, name: 'Marco de fotos grabado', cat: 'personalizados', price: 19.5, icon: '🖼️', desc: 'Madera grabada con fecha especial.' },
  { id: 7, name: 'Caja de chocolates', cat: 'aniversario', price: 15.75, icon: '🍫', badge: 'Nuevo', desc: 'Surtido premium de chocolates belgas.' },
  { id: 8, name: 'Llavero grabado', cat: 'personalizados', price: 8.5, icon: '🔑', desc: 'Acero inoxidable con grabado láser.' },
  { id: 9, name: 'Arreglo floral mixto', cat: 'flores', price: 28.0, icon: '💐', desc: 'Flores de temporada en jarrón decorativo.' },
  { id: 10, name: 'Kit de té gourmet', cat: 'hogar', price: 21.0, icon: '🍵', desc: 'Selección de tés finos con infusor.' },
  { id: 11, name: 'Peluche de unicornio', cat: 'ninos', price: 18.99, icon: '🦄', desc: 'Suave peluche multicolor para niños.' },
  { id: 12, name: 'Corona de globos', cat: 'cumpleanos', price: 22.0, icon: '🎉', desc: 'Arco de globos para fiestas temáticas.' },
  { id: 13, name: 'Álbum de fotos', cat: 'aniversario', price: 17.25, icon: '📖', desc: 'Álbum artesanal para guardar recuerdos.' },
  { id: 14, name: 'Difusor de aromas', cat: 'hogar', price: 26.5, icon: '🌿', badge: 'Popular', desc: 'Difusor eléctrico con esencias naturales.' },
  { id: 15, name: 'Camiseta personalizada', cat: 'personalizados', price: 13.0, icon: '👕', desc: 'Estampado a tu gusto, tallas disponibles.' },
  { id: 16, name: 'Cojín con foto', cat: 'personalizados', price: 16.0, icon: '🛋️', desc: 'Cojín suave impreso con tu imagen.' },
];

// ============ STATE ============
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
let currentFilter = 'todos';
let searchQuery = '';

// ============ DOM REFS ============
const categoriesGrid = document.getElementById('categoriesGrid');
const filtersEl = document.getElementById('filters');
const productsGrid = document.getElementById('productsGrid');
const emptyMsg = document.getElementById('emptyMsg');
const cartCountEl = document.getElementById('cartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartEmptyEl = document.getElementById('cartEmpty');
const toastEl = document.getElementById('toast');

// ============ RENDER CATEGORIES ============
function renderCategories() {
  categoriesGrid.innerHTML = categories.map(c => `
    <div class="category-card" data-cat="${c.id}">
      <span class="category-card__icon">${c.icon}</span>
      <h3>${c.name}</h3>
      <p>${c.desc}</p>
    </div>
  `).join('');

  categoriesGrid.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      currentFilter = card.dataset.cat;
      document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
      renderProducts();
      renderFilters();
    });
  });
}

// ============ RENDER FILTERS ============
function renderFilters() {
  const filterList = ['todos', ...categories.map(c => c.id)];
  filtersEl.innerHTML = filterList.map(f => {
    const label = f === 'todos' ? 'Todos' : categories.find(c => c.id === f).name;
    return `<button class="filter-btn ${f === currentFilter ? 'is-active' : ''}" data-filter="${f}">${label}</button>`;
  }).join('');

  filtersEl.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      renderFilters();
      renderProducts();
    });
  });
}

// ============ RENDER PRODUCTS ============
function renderProducts() {
  const filtered = products.filter(p => {
    const matchesCat = currentFilter === 'todos' || p.cat === currentFilter;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  emptyMsg.hidden = filtered.length !== 0;

  productsGrid.innerHTML = filtered.map(p => `
    <div class="product-card">
      ${p.badge ? `<span class="product-card__badge">${p.badge}</span>` : ''}
      <button class="product-card__fav ${favorites.includes(p.id) ? 'is-active' : ''}" data-fav="${p.id}">
        ${favorites.includes(p.id) ? '❤️' : '🤍'}
      </button>
      <div class="product-card__image">${p.icon}</div>
      <div class="product-card__body">
        <span class="product-card__cat">${categories.find(c => c.id === p.cat)?.name || ''}</span>
        <h3 class="product-card__title">${p.name}</h3>
        <p class="product-card__desc">${p.desc}</p>
        <div class="product-card__footer">
          <span class="product-card__price">
            $${p.price.toFixed(2)}
            ${p.oldPrice ? `<small>$${p.oldPrice.toFixed(2)}</small>` : ''}
          </span>
          <button class="add-btn" data-add="${p.id}" aria-label="Agregar al carrito">+</button>
        </div>
      </div>
    </div>
  `).join('');

  productsGrid.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => addToCart(Number(btn.dataset.add)));
  });
  productsGrid.querySelectorAll('[data-fav]').forEach(btn => {
    btn.addEventListener('click', () => toggleFavorite(Number(btn.dataset.fav)));
  });
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
  } else {
    favorites.push(id);
    showToast('Añadido a favoritos ❤️');
  }
  localStorage.setItem('favorites', JSON.stringify(favorites));
  renderProducts();
}

// ============ CART ============
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, icon: product.icon, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`${product.name} añadido al carrito 🛒`);
  openCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  cartCountEl.textContent = totalItems;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Tu carrito está vacío.</p>';
    cartTotalEl.textContent = '$0.00';
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item__img">${item.icon}</div>
      <div class="cart-item__info">
        <h4>${item.name}</h4>
        <span class="cart-item__price">$${(item.price * item.qty).toFixed(2)}</span>
        <div class="cart-item__qty">
          <button data-decr="${item.id}">−</button>
          <span>${item.qty}</span>
          <button data-incr="${item.id}">+</button>
        </div>
      </div>
      <button class="cart-item__remove" data-remove="${item.id}">🗑️</button>
    </div>
  `).join('');

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  cartTotalEl.textContent = `$${total.toFixed(2)}`;

  cartItemsEl.querySelectorAll('[data-incr]').forEach(btn => btn.addEventListener('click', () => updateQty(Number(btn.dataset.incr), 1)));
  cartItemsEl.querySelectorAll('[data-decr]').forEach(btn => btn.addEventListener('click', () => updateQty(Number(btn.dataset.decr), -1)));
  cartItemsEl.querySelectorAll('[data-remove]').forEach(btn => btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.remove))));
}

// ============ CART PANEL TOGGLE ============
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');

function openCart() {
  cartPanel.classList.add('is-open');
  cartOverlay.classList.add('is-open');
}
function closeCart() {
  cartPanel.classList.remove('is-open');
  cartOverlay.classList.remove('is-open');
}

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('Tu carrito está vacío');
    return;
  }
  showToast('¡Compra realizada con éxito! 🎉');
  cart = [];
  saveCart();
  renderCart();
  closeCart();
});

// ============ SEARCH ============
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');

searchToggle.addEventListener('click', () => {
  searchBar.classList.toggle('is-open');
  if (searchBar.classList.contains('is-open')) searchInput.focus();
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
  document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
});

// ============ MOBILE NAV ============
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('is-open');
  nav.classList.toggle('is-open');
});

nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('is-open');
    nav.classList.remove('is-open');
  });
});

// ============ TOAST ============
let toastTimeout;
function showToast(message) {
  clearTimeout(toastTimeout);
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  toastTimeout = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
}

// ============ CONTACT FORM ============
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formSuccess').hidden = false;
  e.target.reset();
  setTimeout(() => { document.getElementById('formSuccess').hidden = true; }, 4000);
});

// ============ NEWSLETTER FORM ============
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('¡Gracias por suscribirte! 🎁');
  e.target.reset();
});

// ============ BACK TO TOP ============
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('is-visible', window.scrollY > 500);
  document.getElementById('header').style.boxShadow = window.scrollY > 10
    ? '0 4px 20px rgba(43,33,64,0.1)'
    : 'none';
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ============ FOOTER YEAR ============
document.getElementById('year').textContent = new Date().getFullYear();

// ============ INIT ============
renderCategories();
renderFilters();
renderProducts();
renderCart();
