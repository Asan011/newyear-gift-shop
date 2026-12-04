'use strict';

const boxes = [
  {
    id: 'snow', name: 'Снежный атлас', price: 690, tag: 'Бестселлер',
    description: 'Матовая молочная фактура, алый атлас и ощущение первого снега.',
    front: '#f4f0e9', side: '#d8d1c7', deep: '#c5bbaf', ribbon: '#bd3547', swatch: '#eee8dd'
  },
  {
    id: 'ruby', name: 'Рубиновый вечер', price: 790, tag: 'Праздничный выбор',
    description: 'Глубокий винный оттенок и тёплое золотое сияние.',
    front: '#9e2637', side: '#681b2c', deep: '#771e30', ribbon: '#d8b575', swatch: '#9e2637'
  },
  {
    id: 'midnight', name: 'Полночное небо', price: 850, tag: 'Особенная',
    description: 'Полуночный синий, серебристая лента и немного звёздной магии.',
    front: '#354a6a', side: '#25334c', deep: '#2a3a55', ribbon: '#d7dce5', swatch: '#354a6a'
  },
  {
    id: 'blush', name: 'Пудровая нежность', price: 740, tag: 'Нежный оттенок',
    description: 'Пудрово-розовая бумага и деликатная лента цвета шампань.',
    front: '#e8c8c4', side: '#c99e9b', deep: '#d4aaa6', ribbon: '#b99061', swatch: '#dfbdb9'
  },
  {
    id: 'champagne', name: 'Золотой час', price: 890, tag: 'Премиум',
    description: 'Светлый оттенок шампань, мягкое сияние и золотой бант.',
    front: '#d8c7a8', side: '#b59c76', deep: '#c4ae88', ribbon: '#f4eee2', swatch: '#cfbb96'
  }
];

const products = [
  { id: 'truffles', name: 'Трюфели ручной работы', description: 'Нежный шоколад, 6 конфет', price: 390, category: 'sweet', emoji: '🍫', bg: '#f5e8e2', label: 'Сладкое' },
  { id: 'cocoa', name: 'Какао с маршмеллоу', description: 'Зимний вечер в одной кружке', price: 290, category: 'sweet', emoji: '☕', bg: '#eee5dc', label: 'Тёплый выбор' },
  { id: 'cookies', name: 'Имбирное печенье', description: 'Пряное, ароматное, праздничное', price: 240, category: 'sweet', emoji: '🍪', bg: '#f4ebd8', label: 'Сладкое' },
  { id: 'candle', name: 'Свеча «Тихий вечер»', description: 'Ваниль и корица, 120 мл', price: 480, category: 'cozy', emoji: '🕯️', bg: '#f1e9dd', label: 'Уют' },
  { id: 'socks', name: 'Мягкие носочки', description: 'Тёплая пара для зимних дней', price: 350, category: 'cozy', emoji: '🧦', bg: '#e8edf3', label: 'Уют' },
  { id: 'mug', name: 'Керамическая кружка', description: 'Для самого вкусного какао', price: 550, category: 'cozy', emoji: '🥛', bg: '#e8eef0', label: 'Популярное' },
  { id: 'cream', name: 'Набор для заботы', description: 'Крем для рук и бальзам', price: 620, category: 'care', emoji: '🧴', bg: '#eee8ed', label: 'Забота' },
  { id: 'ornament', name: 'Ёлочная игрушка', description: 'Стеклянная звёздочка ручной работы', price: 320, category: 'decor', emoji: '⭐', bg: '#e9edf5', label: 'Детали' },
  { id: 'postcard', name: 'Открытка с пожеланием', description: 'Тёплые слова от твоего имени', price: 120, category: 'decor', emoji: '💌', bg: '#f5e9e6', label: 'Детали' }
];

const state = {
  boxIndex: 0,
  cart: new Map(),
  category: 'all',
  search: ''
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const formatPrice = value => `${new Intl.NumberFormat('ru-RU').format(value)} сом`;
const activeBox = () => boxes[state.boxIndex];
const cartItems = () => products.filter(product => state.cart.has(product.id)).map(product => ({ ...product, quantity: state.cart.get(product.id) }));
const productTotal = () => cartItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
const totalPrice = () => activeBox().price + productTotal();

function giftMarkup(box) {
  return `
    <div class="gift-object" style="--box-main:${box.front};--box-side:${box.side};--box-deep:${box.deep};--box-ribbon:${box.ribbon}">
      <div class="gift-body">
        <span class="gift-ribbon-v"></span>
        <span class="gift-ribbon-h"></span>
        <span class="gift-stamp">✦</span>
      </div>
      <div class="gift-lid">
        <span class="gift-lid-ribbon"></span>
        <span class="gift-bow"><i class="gift-bow-knot"></i><i class="gift-bow-tail"></i></span>
      </div>
    </div>`;
}

function setGift(container, box) {
  container.innerHTML = giftMarkup(box);
}

function renderBox() {
  const box = activeBox();
  const previous = boxes[(state.boxIndex - 1 + boxes.length) % boxes.length];
  const next = boxes[(state.boxIndex + 1) % boxes.length];

  setGift($('#featuredGift'), box);
  setGift($('#prevGift'), previous);
  setGift($('#nextGift'), next);
  $('#prevName').textContent = previous.name;
  $('#nextName').textContent = next.name;
  $('#selectedName').textContent = box.name;
  $('#selectedTag').textContent = box.tag;
  $('#selectedDescription').textContent = box.description;
  $('#selectedPrice').textContent = formatPrice(box.price);
  $('#summaryBoxName').textContent = box.name;
  $('#summaryBoxPrice').textContent = formatPrice(box.price);
  setGift($('#summaryGift'), box);
  $('#boxDots').innerHTML = boxes.map((item, index) => `
    <button type="button" class="swatch-dot ${index === state.boxIndex ? 'active' : ''}" data-box-index="${index}" style="--swatch:${item.swatch}" aria-label="${item.name}" aria-pressed="${index === state.boxIndex}"></button>
  `).join('');
  $('#headerCount').textContent = [...state.cart.values()].reduce((sum, qty) => sum + qty, 0);
}

function switchBox(direction) {
  const stage = $('#featuredSlide');
  stage.classList.add('is-switching');
  window.setTimeout(() => {
    state.boxIndex = (state.boxIndex + direction + boxes.length) % boxes.length;
    renderBox();
    stage.classList.remove('is-switching');
    stage.classList.add('is-arriving');
    window.setTimeout(() => stage.classList.remove('is-arriving'), 680);
    updateSummary();
  }, 170);
}

function selectBox(index) {
  const stage = $('#featuredSlide');
  stage.classList.add('is-switching');
  window.setTimeout(() => {
    state.boxIndex = (index + boxes.length) % boxes.length;
    renderBox();
    stage.classList.remove('is-switching');
    stage.classList.add('is-arriving');
    window.setTimeout(() => stage.classList.remove('is-arriving'), 680);
    updateSummary();
  }, 150);
}

function openBuilder() {
  if (!$('#builderScreen').classList.contains('hidden')) {
    $('#giftSummary').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const feature = $('#featuredSlide');
  const lid = $('.gift-lid', feature);
  if (lid) lid.classList.add('opening');
  feature.classList.add('is-opening');
  document.body.classList.add('box-transition');
  document.body.classList.add('is-building');
  window.setTimeout(() => {
    $('#selectionScreen').classList.add('hidden');
    $('#builderScreen').classList.remove('hidden');
    document.body.classList.remove('box-transition');
    feature.classList.remove('is-opening');
    updateSummary();
    renderProducts();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, 720);
}

function backToBoxes() {
  document.body.classList.remove('is-building');
  const lid = $('.gift-lid', $('#featuredSlide'));
  if (lid) lid.classList.remove('opening');
  $('#builderScreen').classList.add('hidden');
  $('#selectionScreen').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderProducts() {
  const filtered = products.filter(product => {
    const matchCategory = state.category === 'all' || product.category === state.category;
    const text = `${product.name} ${product.description}`.toLocaleLowerCase('ru');
    const matchSearch = text.includes(state.search.toLocaleLowerCase('ru'));
    return matchCategory && matchSearch;
  });

  if (!filtered.length) {
    $('#productGrid').innerHTML = '<div class="no-products">Ничего не нашлось. Попробуй другой запрос ✧</div>';
    return;
  }

  $('#productGrid').innerHTML = filtered.map(product => {
    const quantity = state.cart.get(product.id) || 0;
    return `
      <article class="product-card">
        <div class="product-art" style="--art-bg:${product.bg}">
          <span class="product-label">${product.label}</span>
          <span class="product-emoji" aria-hidden="true">${product.emoji}</span>
        </div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-bottom">
            <strong class="product-price">${formatPrice(product.price)}</strong>
            <button class="add-product ${quantity ? 'added' : ''}" type="button" data-add="${product.id}">${quantity ? `Добавлено · ${quantity}` : '+ Добавить'}</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

function updateSummary() {
  const items = cartItems();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  $('#headerCount').textContent = count;
  $('#itemsCount').textContent = count ? `${count} шт.` : 'Пока пусто';
  $('#totalPrice').textContent = formatPrice(totalPrice());
  $('#mobileTotalPrice').textContent = formatPrice(totalPrice());
  $('#summaryBoxName').textContent = activeBox().name;
  $('#summaryBoxPrice').textContent = formatPrice(activeBox().price);
  $('#checkoutButton').disabled = count === 0;
  setGift($('#summaryGift'), activeBox());

  if (!items.length) {
    $('#summaryItems').innerHTML = '<div class="empty-summary"><span>✧</span><p>Здесь появятся выбранные подарки</p></div>';
  } else {
    $('#summaryItems').innerHTML = items.map(item => `
      <div class="summary-row">
        <span class="summary-emoji">${item.emoji}</span>
        <span class="summary-row-copy"><b>${item.name}</b><small>${formatPrice(item.price * item.quantity)}</small></span>
        <span class="quantity-control">
          <button type="button" data-qty="${item.id}" data-change="-1" aria-label="Уменьшить">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-qty="${item.id}" data-change="1" aria-label="Добавить ещё">+</button>
        </span>
      </div>`).join('');
  }
  renderProducts();
}

function addProduct(id) {
  state.cart.set(id, (state.cart.get(id) || 0) + 1);
  updateSummary();
  const product = products.find(item => item.id === id);
  showToast(`${product.name} добавлено в подарок`);
}

function changeQuantity(id, amount) {
  const next = (state.cart.get(id) || 0) + amount;
  if (next <= 0) state.cart.delete(id);
  else state.cart.set(id, next);
  updateSummary();
}

let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2300);
}

function openCheckout() {
  if (!state.cart.size) return;
  $('#modalTotal').textContent = formatPrice(totalPrice());
  $('#checkoutModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  window.setTimeout(() => $('input[name="name"]', $('#checkoutForm')).focus(), 60);
}

function closeCheckout() {
  $('#checkoutModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function createSnow() {
  const layer = $('#snowLayer');
  const count = window.matchMedia('(max-width: 650px)').matches ? 28 : 52;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('span');
    const size = 3 + Math.random() * (window.innerWidth < 650 ? 4 : 5.5);
    flake.className = 'snowflake';
    flake.style.setProperty('--x', `${Math.random() * 100}%`);
    flake.style.setProperty('--size', `${size.toFixed(1)}px`);
    flake.style.setProperty('--duration', `${10 + Math.random() * 15}s`);
    flake.style.setProperty('--delay', `${-Math.random() * 22}s`);
    flake.style.setProperty('--drift', `${-45 + Math.random() * 90}px`);
    flake.style.setProperty('--opacity', `${0.28 + Math.random() * 0.58}`);
    fragment.appendChild(flake);
  }
  layer.appendChild(fragment);
}

// Carousel controls and touch gestures
$('#prevBox').addEventListener('click', () => switchBox(-1));
$('#nextBox').addEventListener('click', () => switchBox(1));
$('#prevPreview').addEventListener('click', () => switchBox(-1));
$('#nextPreview').addEventListener('click', () => switchBox(1));
$('#boxDots').addEventListener('click', event => {
  const button = event.target.closest('[data-box-index]');
  if (button) selectBox(Number(button.dataset.boxIndex));
});
$('#carouselStage').addEventListener('touchstart', event => {
  state.touchStartX = event.changedTouches[0].clientX;
}, { passive: true });
$('#carouselStage').addEventListener('touchend', event => {
  if (state.touchStartX == null) return;
  const diff = event.changedTouches[0].clientX - state.touchStartX;
  if (Math.abs(diff) > 45) switchBox(diff < 0 ? 1 : -1);
  state.touchStartX = null;
}, { passive: true });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeCheckout();
  if (!$('#selectionScreen').classList.contains('hidden') && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
    switchBox(event.key === 'ArrowRight' ? 1 : -1);
  }
});

$('#chooseBox').addEventListener('click', openBuilder);
$('#catalogNav').addEventListener('click', () => {
  if ($('#builderScreen').classList.contains('hidden')) openBuilder();
  else $('#productGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('#headerBag').addEventListener('click', () => {
  if ($('#builderScreen').classList.contains('hidden')) openBuilder();
  else $('#giftSummary').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
$('#backToBoxes').addEventListener('click', backToBoxes);
$('#categoryFilters').addEventListener('click', event => {
  const chip = event.target.closest('[data-category]');
  if (!chip) return;
  state.category = chip.dataset.category;
  $$('.filter-chip').forEach(button => button.classList.toggle('active', button === chip));
  renderProducts();
});
$('#productSearch').addEventListener('input', event => {
  state.search = event.target.value.trim();
  renderProducts();
});
$('#productGrid').addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (button) addProduct(button.dataset.add);
});
$('#summaryItems').addEventListener('click', event => {
  const button = event.target.closest('[data-qty]');
  if (button) changeQuantity(button.dataset.qty, Number(button.dataset.change));
});
$('#checkoutButton').addEventListener('click', openCheckout);
$('#mobileCheckoutButton').addEventListener('click', openCheckout);
$('#checkoutModal').addEventListener('click', event => {
  if (event.target.matches('[data-close-modal]')) closeCheckout();
});
$('#checkoutForm').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get('name') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  if (name.length < 2 || phone.length < 7) return;
  const selected = cartItems().map(item => `${item.name} × ${item.quantity}`).join(', ');
  const note = String(formData.get('note') || '').trim();
  const orderText = `Заявка Noël\nИмя: ${name}\nТелефон: ${phone}\nКоробка: ${activeBox().name}\nНаполнение: ${selected}\nИтого: ${formatPrice(totalPrice())}${note ? `\nПожелание: ${note}` : ''}`;
  const card = $('.modal-card');
  card.innerHTML = `
    <button class="modal-close" type="button" data-close-modal aria-label="Закрыть">×</button>
    <div class="modal-sparkle">✧</div>
    <span class="step-kicker">ЗАЯВКА СОБРАНА</span>
    <h2>Пусть начинается <em>волшебство!</em></h2>
    <p class="modal-intro">Спасибо, ${escapeHtml(name)}! Твой подарок готов к следующему шагу. Сейчас это демонстрационная версия — данные не отправлены в магазин.</p>
    <div class="order-review"><b>${escapeHtml(activeBox().name)}</b><span>${escapeHtml(selected)}</span><strong>${formatPrice(totalPrice())}</strong></div>
    <button class="primary-button modal-submit" id="copyOrder" type="button">Скопировать заявку <span class="button-arrow">↗</span></button>
    <p class="demo-note">Когда подключим Telegram, заявки будут приходить владельцу магазина автоматически.</p>`;
  $('#copyOrder').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      showToast('Текст заявки скопирован');
    } catch {
      showToast('Браузер не разрешил копирование');
    }
  });
  $('.modal-close', card).addEventListener('click', closeCheckout);
  $('.modal-backdrop', $('#checkoutModal')).addEventListener('click', closeCheckout, { once: true });
});

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

renderBox();
renderProducts();
updateSummary();
createSnow();
