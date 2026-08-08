document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Product Data ---------- */
  const products = [
    {
      name: 'Classic Round Sunglasses',
      price: 89,
      badge: null,
      svg: `<svg viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="190" fill="#eee5d5"/>
        <rect x="20" y="150" width="160" height="14" rx="7" fill="#d8cbb0"/>
        <ellipse cx="65" cy="95" rx="34" ry="26" fill="none" stroke="#2b2b2b" stroke-width="6"/>
        <ellipse cx="135" cy="95" rx="34" ry="26" fill="none" stroke="#2b2b2b" stroke-width="6"/>
        <line x1="99" y1="90" x2="101" y2="90" stroke="#2b2b2b" stroke-width="6"/>
        <line x1="31" y1="90" x2="8" y2="82" stroke="#2b2b2b" stroke-width="5"/>
        <line x1="169" y1="90" x2="192" y2="82" stroke="#2b2b2b" stroke-width="5"/>
      </svg>`
    },
    {
      name: 'Minimalist White Sneakers',
      price: 120,
      badge: { text: '-20%', class: 'badge-sale' },
      svg: `<svg viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="190" fill="#e9e1d0"/>
        <path d="M30 130 q0 -35 40 -40 q20 -3 30 8 q10 -6 30 4 q30 4 40 28 q4 12 -8 12 h-120 q-16 0 -12 -12z" fill="#f7f7f5" stroke="#ccc" stroke-width="2"/>
        <path d="M30 130 h132" stroke="#ddd" stroke-width="4"/>
      </svg>`
    },
    {
      name: 'Automatic Leather Watch',
      price: 245,
      badge: null,
      svg: `<svg viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="190" fill="#efe6d6"/>
        <rect x="90" y="20" width="20" height="45" rx="4" fill="#3a2c22"/>
        <rect x="90" y="125" width="20" height="45" rx="4" fill="#3a2c22"/>
        <circle cx="100" cy="95" r="44" fill="#1c1c1c"/>
        <circle cx="100" cy="95" r="35" fill="#f2ede2"/>
        <line x1="100" y1="95" x2="100" y2="70" stroke="#1c1c1c" stroke-width="3"/>
        <line x1="100" y1="95" x2="118" y2="95" stroke="#1c1c1c" stroke-width="3"/>
      </svg>`
    },
    {
      name: 'Structured Tote Bag',
      price: 168,
      badge: { text: 'New', class: 'badge-new' },
      svg: `<svg viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="190" fill="#e7dbc7"/>
        <path d="M78 70 q0 -30 22 -30 q22 0 22 30" fill="none" stroke="#5a4632" stroke-width="6"/>
        <rect x="55" y="70" width="90" height="80" rx="10" fill="#a9734a"/>
        <rect x="55" y="70" width="90" height="16" fill="#8f5f3c"/>
      </svg>`
    },
    {
      name: 'Vintage Cat-eye Sunglasses',
      price: 95,
      badge: { text: '-15%', class: 'badge-sale' },
      svg: `<svg viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="190" fill="#e3d9c6"/>
        <path d="M35 90 q10 -20 40 -14 q22 4 20 24 q-2 18 -28 16 q-30 -2 -32 -26z" fill="none" stroke="#4a3627" stroke-width="6"/>
        <path d="M105 100 q-2 -20 20 -24 q30 -6 40 14 q-2 24 -32 26 q-26 2 -28 -16z" fill="none" stroke="#4a3627" stroke-width="6"/>
        <line x1="97" y1="96" x2="103" y2="96" stroke="#4a3627" stroke-width="6"/>
      </svg>`
    }
  ];

  const grid = document.getElementById('productGrid');
  products.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      ${p.badge ? `<span class="product-badge ${p.badge.class}">${p.badge.text}</span>` : ''}
      <button class="product-wishlist" data-index="${i}" aria-label="Add to wishlist">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.9-10-9.5C.4 8 2 4 6 4c2.2 0 3.7 1.2 4.5 2.4C11.3 5.2 12.8 4 15 4c4 0 5.6 4 4 7.5C19.5 16.1 12 21 12 21z"/></svg>
      </button>
      <div class="product-img-wrap">${p.svg}</div>
    `;
    grid.appendChild(card);
  });

  /* ---------- Wishlist toggle on product cards ---------- */
  let wishlistCount = 0;
  let cartCount = 0;
  const wishlistCountEl = document.getElementById('wishlistCount');
  const cartCountEl = document.getElementById('cartCount');

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.product-wishlist');
    if (!btn) return;
    btn.classList.toggle('active');
    wishlistCount += btn.classList.contains('active') ? 1 : -1;
    wishlistCountEl.textContent = wishlistCount;
  });

  /* ---------- Pages dropdown ---------- */
  const pagesToggle = document.getElementById('pagesToggle');
  const pagesMenu = document.getElementById('pagesMenu');
  pagesToggle.addEventListener('click', (e) => {
    e.preventDefault();
    pagesMenu.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!pagesToggle.contains(e.target) && !pagesMenu.contains(e.target)) {
      pagesMenu.classList.remove('open');
    }
  });

  /* ---------- Mobile menu ---------- */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('mobile-open');
  });

  /* ---------- Search panel ---------- */
  const searchBtn = document.getElementById('searchBtn');
  const searchPanel = document.getElementById('searchPanel');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');

  searchBtn.addEventListener('click', () => {
    searchPanel.classList.add('open');
    searchInput.focus();
  });
  searchClose.addEventListener('click', () => {
    searchPanel.classList.remove('open');
  });
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && searchInput.value.trim()) {
      alert('Searching for: ' + searchInput.value.trim());
    }
  });

  /* ---------- Cart button ---------- */
  document.getElementById('cartBtn').addEventListener('click', () => {
    alert(cartCount === 0 ? 'Your cart is empty.' : `You have ${cartCount} item(s) in your cart.`);
  });

  document.getElementById('accountBtn').addEventListener('click', () => {
    alert('Sign in to your account.');
  });

  /* ---------- Hero buttons ---------- */
  document.getElementById('shopNowBtn').addEventListener('click', () => {
    document.querySelector('.trending').scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('viewCollectionBtn').addEventListener('click', () => {
    document.querySelector('.categories').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Category click ---------- */
  document.querySelectorAll('.category-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelector('.trending').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------- Promo buttons ---------- */
  document.querySelectorAll('.promo-card .btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.trending').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------- Add-to-cart on product click ---------- */
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    if (!card || e.target.closest('.product-wishlist')) return;
    cartCount += 1;
    cartCountEl.textContent = cartCount;
  });

});