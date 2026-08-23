const products = [
  {id:1,name:'The Wildflower',category:'minimal',price:24,tag:'Bestseller',image:'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=700&q=80'},
  {id:2,name:'Moon Garden',category:'statement',price:28,tag:'New',image:'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=700&q=80'},
  {id:3,name:'The Keepsake',category:'bridal',price:36,tag:'Bridal edit',image:'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=700&q=80'},
  {id:4,name:'Soft Geometry',category:'minimal',price:22,tag:'',image:'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=700&q=80'},
  {id:5,name:'Desert Bloom',category:'statement',price:30,tag:'Limited',image:'https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?auto=format&fit=crop&w=700&q=80'},
  {id:6,name:'The Promise',category:'bridal',price:42,tag:'Bridal edit',image:'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=700&q=80'}
];
let cart = [];
const $ = (selector) => document.querySelector(selector);
const productGrid = $('#productGrid');

function renderProducts(filter = 'all') {
  const visible = filter === 'all' ? products : products.filter((product) => product.category === filter);
  $('#resultCount').textContent = `${String(visible.length).padStart(2, '0')} designs`;
  productGrid.innerHTML = visible.map((product) => `<article class="product-card"><div class="product-image">${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}<img src="${product.image}" alt="${product.name} henna design" loading="lazy"></div><div class="product-info"><div><p>${product.name}</p><p class="product-meta">${product.category} · transfer set</p></div><button class="add-button" data-add="${product.id}">$${product.price} +</button></div></article>`).join('');
}
function updateCart() {
  const count = cart.length;
  $('#cartCount').textContent = count;
  $('#drawerCount').textContent = `(${count})`;
  $('#subtotal').textContent = `$${cart.reduce((sum, item) => sum + item.price, 0)}`;
  $('#cartItems').innerHTML = count ? cart.map((item, index) => `<div class="cart-item"><img src="${item.image}" alt=""><div class="cart-item-info"><p>${item.name}</p><span>$${item.price} · transfer set</span><br><button class="remove-item" data-remove="${index}">Remove</button></div></div>`).join('') : '<p class="empty-cart">Your bag is waiting for a little wonder.</p>';
}
function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2600); }
function toggleCart(open) { $('#cartDrawer').classList.toggle('open', open); $('#overlay').classList.toggle('open', open); }
renderProducts();
document.addEventListener('click', (event) => {
  const add = event.target.closest('[data-add]');
  if (add) { const product = products.find((item) => item.id === Number(add.dataset.add)); cart.push(product); updateCart(); showToast(`${product.name} added to your bag`); }
  const remove = event.target.closest('[data-remove]');
  if (remove) { cart.splice(Number(remove.dataset.remove), 1); updateCart(); }
});
document.querySelectorAll('.filter').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  renderProducts(button.dataset.filter);
}));
$('#openCart').addEventListener('click', () => toggleCart(true));
$('#closeCart').addEventListener('click', () => toggleCart(false));
$('#overlay').addEventListener('click', () => toggleCart(false));
$('#startCustom').addEventListener('click', () => $('#customDialog').showModal());
$('#closeDialog').addEventListener('click', () => $('#customDialog').close());
$('#customForm').addEventListener('submit', (event) => { event.preventDefault(); $('#customDialog').close(); event.target.reset(); showToast('Your idea is on its way. Thank you.'); });
$('#checkout').addEventListener('click', () => { if (!cart.length) { showToast('Add a design to your bag first'); return; } showToast('Checkout is ready for your details'); });