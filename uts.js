const product = [
  { id: 1, name: "Swedish Meatballs", price: 60000, image: "images/swedishmeatballs.png" },
  { id: 2, name: "Ayam Rica-Rica", price: 50000, image: "images/ayamrica.png" },
  { id: 3, name: "Fish & Chips", price: 75000, image: "images/fish&chips.png" },
  { id: 4, name: "Salmon & Cod Balls", price: 55000, image: "images/salmon&codballs.png" },
  { id: 5, name: "Sup Bola Udang", price: 18000, image: "images/supbolaudang.png" },
  { id: 6, name: "Fish Finger", price: 12000, image: "images/fishfinger.png" },
  { id: 7, name: "Plant-based Pastrami Salad", price: 30000, image: "images/pastrami-salad.png" },
  { id: 8, name: "Smoked Salmon Platter", price: 50000, image: "images/smoked.png" },
  { id: 9, name: "Mixed Berry Cheesecake", price: 30000, image: "images/mixed.png" },
  { id: 10, name: "Coklat mousse", price: 30000, image: "images/mousse.png" },
  { id: 11, name: "Swedish Roll Cake", price: 20000, image: "images/roll.png" },
  { id: 12, name: "Summer Osmanthus Tea", price: 20000, image: "images/summer-drink.png" },
  { id: 13, name: "Mix Berry Tea", price: 20000, image: "images/mix-berry-drink.png" },
  { id: 14, name: "Mint choco", price: 25000, image: "images/mint.png" },
  { id: 15, name: "Green tea latte", price: 20000, image: "images/green-tea-latte.png" },
  { id: 16, name: "Hot chocolate", price: 25000, image: "images/hot-chocolate.png" }
];

let cart = [];
const PHONE_WHATSAPP = "6281234567890"; 

const cardList = document.getElementById('card-list');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEls = document.querySelectorAll('.cart-total');
const cartIconValue = document.querySelector('.cart-value');
const cartPanel = document.getElementById('cart-panel');

function loadCart() {
  const saved = localStorage.getItem('ikea_cart');
  cart = saved ? JSON.parse(saved) : [];
}

function saveCart() {
  localStorage.setItem('ikea_cart', JSON.stringify(cart));
}

function renderProducts() {
  cardList.innerHTML = '';
  products.forEach(p => {
      const div = document.createElement('div');
      div.className = 'order-card';
      div.innerHTML = `
<div class="card-image"><img src="${p.image}" alt="${p.name}"></div>
<h4>${p.name}</h4>
<h4 class="price">Rp ${p.price.toLocaleString('id-ID')}</h4>
<a href="#" class="btn add-to-cart" data-id="${p.id}">Add to Cart</a>
`;
      cardList.appendChild(div);
  });
}

function updateCartDisplay() {
  cartItemsContainer.innerHTML = '';
  if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
      cartTotalEls.forEach(el => el.innerText = 'Rp 0');
      cartIconValue.innerText = '0';
      return;
  }

  let total = 0;
  cart.forEach((item, index) => {
      total += item.price * item.qty;
      const div = document.createElement('div');
      div.className = 'item';
      div.innerHTML = `
<div class="item-image"><img src="${item.image}" alt="${item.name}"></div>
<div class="detail">
<h4>${item.name}</h4>
<h4 class="item-total">Rp ${(item.price * item.qty).toLocaleString('id-ID')}</h4>
</div>
<div class="flex" style="gap:.35rem; align-items:center;">
<a href="#" class="quantity-btn decrease" data-index="${index}"><i class="fa-solid fa-minus"></i></a>
<div class="quantity-value">${item.qty}</div>
<a href="#" class="quantity-btn increase" data-index="${index}"><i class="fa-solid fa-plus"></i></a>
<a href="#" class="quantity-btn remove" data-index="${index}"><i class="fa-solid fa-trash"></i></a>
</div>
`;
      cartItemsContainer.appendChild(div);
  });

  cartTotalEls.forEach(el => el.innerText = 'Rp ' + total.toLocaleString('id-ID'));
  cartIconValue.innerText = cart.reduce((s, i) => s + i.qty, 0);
}

function findProduct(id) {
  return products.find(p => p.id === Number(id));
}

function addToCart(productId) {
  const prod = findProduct(productId);
  if (!prod) return;
  const existing = cart.find(i => i.id === prod.id);
  if (existing) existing.qty++;
  else cart.push({ id: prod.id, name: prod.name, price: prod.price, image: prod.image, qty: 1 });
  saveCart();
  updateCartDisplay();
}

function setupListeners() {
  
  document.addEventListener('click', e => {
      const addBtn = e.target.closest('.add-to-cart');
      if (addBtn) {
          e.preventDefault();
          addToCart(addBtn.dataset.id);
      }
  });

  cartItemsContainer.addEventListener('click', e => {
      e.preventDefault();
      const target = e.target.closest('.increase, .decrease, .remove');
      if (!target) return;
      const index = Number(target.dataset.index);
      if (target.classList.contains('increase')) cart[index].qty++;
      else if (target.classList.contains('decrease')) {
          if (cart[index].qty > 1) cart[index].qty--;
          else cart.splice(index, 1);
      } else if (target.classList.contains('remove')) {
          cart.splice(index, 1);
      }
      saveCart();
      updateCartDisplay();
  });

  const cartIcon = document.querySelector('.cart-icon');
  cartIcon.addEventListener('click', e => {
      e.preventDefault();
      cartPanel.classList.toggle('open');
  });

  const closeCart = document.querySelector('.close-cart');
  if (closeCart) closeCart.addEventListener('click', e => { e.preventDefault(); cartPanel.classList.remove('open'); });

  const checkoutBtn = document.querySelector('.checkout-btn');
  if (checkoutBtn) checkoutBtn.addEventListener('click', e => {
      e.preventDefault();
      if (cart.length === 0) return alert('Cart masih kosong!');

      const messageLines = cart.map(item => `${item.name} (${item.qty}x) - Rp ${(item.price * item.qty).toLocaleString('id-ID')}`);
      const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
      const finalMessage = `Halo! Saya mau pesan:%0A${encodeURIComponent(messageLines.join('%0A'))}%0A%0ATotal: Rp ${total.toLocaleString('id-ID')}`;

     
      window.open(`https://wa.me/${PHONE_WHATSAPP}?text=${finalMessage}`, '_blank');
  });
}


function init() {
  loadCart();
  renderProducts();
  setupListeners();
  updateCartDisplay();
}

init();