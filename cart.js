const cartWrapper = document.querySelector('.cart-wrapper');
const freeDeliveryLimit = 3000;
let activePromo = null;
let currentModalCard = null;

// Характеристики товарів для модального вікна
const productSpecs = {
    '01': [
        'Сенсор: PixArt PMW3389 (до 16 000 DPI)',
        'Вага: 52 г (ультралегкий перфорований корпус)',
        'Перемикачі: Kailh GM 8.0 (80 млн натискань)',
        'Кабель: надм’який паракорд 1.8 м, частота 1000 Гц'
    ],
    '02': [
        'Форм-фактор: TKL (87 клавіш без цифрового блоку)',
        'Перемикачі: механічні лінійні Red Switch',
        'Підсвітка: RGB (18 режимів налаштування)',
        'Корпус: металева верхня пластина, знімний USB Type-C'
    ],
    '03': [
        'Звук: віртуальний об’ємний 7.1 Surround',
        'Динаміки: 50 мм із неодимовими магнітами',
        'Мікрофон: знімний, всеспрямований із шумозаглушенням',
        'Амбушюри: екошкіра з ефектом пам’яті'
    ],
    '04': [
        'Розмір: 900 × 400 × 4 мм (формат XL)',
        'Поверхня: мікротекстурована тканина Speed/Control',
        'Основа: нековзний натуральний каучук',
        'Краї: посилений оверлок у колір поверхні'
    ]
};

// Доступні промокоди
const promoCodes = {
    'GEAR10': { type: 'percent', value: 10, label: 'Знижка 10% за промокодом GEAR10' },
    'SALE200': { type: 'fixed', value: 200, label: 'Знижка 200 грн за промокодом SALE200' }
};

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 1800);
}

// Збереження кошика в localStorage
function saveCartToStorage() {
    const items = [];
    document.querySelectorAll('.cart-item').forEach(item => {
        items.push({
            id: item.dataset.id,
            imgSrc: item.querySelector('img').getAttribute('src'),
            title: item.querySelector('.cart-item__title').innerText,
            price: item.querySelector('.cart-item__price').innerText,
            counter: item.querySelector('[data-counter]').innerText
        });
    });
    localStorage.setItem('pc_gear_cart', JSON.stringify(items));
}

// Відновлення кошика при завантаженні сторінки
function loadCartFromStorage() {
    const saved = localStorage.getItem('pc_gear_cart');
    if (!saved) return;

    const items = JSON.parse(saved);
    items.forEach(item => {
        renderCartItem(item);
    });
    toggleCartStatus();
    calcCartPrice();
}

function renderCartItem(productInfo) {
    const cartItemHTML = `
        <div class="cart-item" data-id="${productInfo.id}">
            <div class="cart-item__top">
                <div class="cart-item__img">
                    <img src="${productInfo.imgSrc}" alt="${productInfo.title}">
                </div>
                <div class="cart-item__desc">
                    <div class="cart-item__head">
                        <div class="cart-item__title">${productInfo.title}</div>
                        <button type="button" class="cart-item__remove" data-remove title="Видалити">&times;</button>
                    </div>
                    <div class="cart-item__details">
                        <div class="items items--small counter-wrapper">
                            <div class="items__control" data-action="minus">-</div>
                            <div class="items__current" data-counter>${productInfo.counter}</div>
                            <div class="items__control" data-action="plus">+</div>
                        </div>
                        <div class="cart-item__price">${productInfo.price}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
}

function toggleCartStatus() {
    const cartEmptyBadge = document.querySelector('[data-cart-empty]');
    const checkoutBlock = document.getElementById('checkout-block');
    const promoBox = document.getElementById('promo-box');
    const clearBtn = document.getElementById('clear-cart-btn');

    if (cartWrapper.children.length > 0) {
        if (cartEmptyBadge) cartEmptyBadge.classList.add('hidden');
        if (checkoutBlock) checkoutBlock.classList.remove('hidden');
        if (promoBox) promoBox.classList.remove('hidden');
        if (clearBtn) clearBtn.classList.remove('hidden');
    } else {
        if (cartEmptyBadge) cartEmptyBadge.classList.remove('hidden');
        if (checkoutBlock) checkoutBlock.classList.add('hidden');
        if (promoBox) promoBox.classList.add('hidden');
        if (clearBtn) clearBtn.classList.add('hidden');
        activePromo = null;
        const promoStatus = document.getElementById('promo-status');
        if (promoStatus) promoStatus.classList.add('hidden');
    }
}

function calcCartPrice() {
    const cartItems = document.querySelectorAll('.cart-item');
    const totalPriceEl = document.querySelector('.total-price');
    const headerCountEl = document.getElementById('header-count');
    const deliveryText = document.getElementById('delivery-text');
    const deliveryBar = document.getElementById('delivery-bar');
    const discountRow = document.getElementById('discount-row');
    const discountAmountEl = document.getElementById('discount-amount');

    let subtotal = 0;
    let totalCount = 0;

    cartItems.forEach(function (item) {
        const amount = parseInt(item.querySelector('[data-counter]').innerText);
        const priceEl = item.querySelector('.cart-item__price');
        const currentPrice = parseInt(priceEl.innerText.replace(/\s+/g, ''));

        totalCount += amount;
        subtotal += amount * currentPrice;
    });

    // Розрахунок знижки за промокодом
    let discount = 0;
    if (activePromo && subtotal > 0) {
        if (activePromo.type === 'percent') {
            discount = Math.round(subtotal * (activePromo.value / 100));
        } else {
            discount = Math.min(activePromo.value, subtotal);
        }
        discountRow.classList.remove('hidden');
        discountAmountEl.innerText = `-${discount.toLocaleString('uk-UA')} грн`;
    } else if (discountRow) {
        discountRow.classList.add('hidden');
    }

    const finalPrice = Math.max(subtotal - discount, 0);

    if (totalPriceEl) totalPriceEl.innerText = finalPrice.toLocaleString('uk-UA') + ' грн';
    if (headerCountEl) headerCountEl.innerText = totalCount;

    if (deliveryText && deliveryBar) {
        if (finalPrice >= freeDeliveryLimit) {
            deliveryText.innerHTML = 'Вітаємо! <strong>Доставка безкоштовна</strong>';
            deliveryBar.style.width = '100%';
        } else {
            const left = freeDeliveryLimit - finalPrice;
            const percent = Math.min((finalPrice / freeDeliveryLimit) * 100, 100);
            deliveryText.innerHTML = `До безкоштовної доставки: <strong>${left.toLocaleString('uk-UA')} грн</strong>`;
            deliveryBar.style.width = percent + '%';
        }
    }

    saveCartToStorage();
}

function addCardToCart(card, customQty = null) {
    const orderSuccess = document.getElementById('order-success');
    if (orderSuccess) orderSuccess.classList.add('hidden');

    const imgEl = card.querySelector('.product-img') || card.querySelector('img');
    const qtyToAdd = customQty ? customQty : parseInt(card.querySelector('[data-counter]').innerText);

    const productInfo = {
        id: card.dataset.id,
        imgSrc: imgEl ? imgEl.getAttribute('src') : '',
        title: card.querySelector('.card__title').innerText,
        price: card.querySelector('.price').innerText,
        counter: qtyToAdd
    };

    console.log(productInfo);

    const itemInCart = cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);

    if (itemInCart) {
        const counterElement = itemInCart.querySelector('[data-counter]');
        counterElement.innerText = parseInt(counterElement.innerText) + qtyToAdd;
    } else {
        renderCartItem(productInfo);
    }

    card.querySelector('[data-counter]').innerText = '1';
    toggleCartStatus();
    calcCartPrice();
    showToast(`Додано: ${productInfo.title}`);
}

// Обробка кліків (додавання у кошик, видалення з кошика, відкриття модального вікна)
window.addEventListener('click', function (event) {
    // Кнопка "+ у кошик"
    if (event.target.hasAttribute('data-cart')) {
        const card = event.target.closest('.card');
        if (card) addCardToCart(card);
    }

    // Видалення одного товару з кошика (хрестик)
    if (event.target.hasAttribute('data-remove')) {
        event.target.closest('.cart-item').remove();
        toggleCartStatus();
        calcCartPrice();
    }

    // Відкриття модального вікна при кліку на фото або назву товару
    if (event.target.closest('[data-modal-open]')) {
        const card = event.target.closest('.card');
        if (!card) return;
        currentModalCard = card;

        const id = card.dataset.id;
        document.getElementById('modal-img-src').src = card.querySelector('img').getAttribute('src');
        document.getElementById('modal-title').innerText = card.querySelector('.card__title').innerText;
        document.getElementById('modal-desc').innerText = card.querySelector('.card__desc').innerText;
        document.getElementById('modal-price').innerText = card.querySelector('.price').innerText;

        const specsList = document.getElementById('modal-specs');
        specsList.innerHTML = '';
        (productSpecs[id] || []).forEach(spec => {
            const li = document.createElement('li');
            li.innerText = spec;
            specsList.appendChild(li);
        });

        document.getElementById('product-modal').classList.remove('hidden');
    }
});

// Керування модальним вікном
const modalOverlay = document.getElementById('product-modal');
document.getElementById('modal-close').addEventListener('click', () => modalOverlay.classList.add('hidden'));
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.add('hidden');
});
document.getElementById('modal-add-btn').addEventListener('click', () => {
    if (currentModalCard) {
        addCardToCart(currentModalCard, 1);
        modalOverlay.classList.add('hidden');
    }
});

// Очищення всього кошика
document.getElementById('clear-cart-btn').addEventListener('click', () => {
    cartWrapper.innerHTML = '';
    toggleCartStatus();
    calcCartPrice();
    showToast('Кошик очищено');
});

// Застосування промокоду
document.getElementById('promo-btn').addEventListener('click', () => {
    const input = document.getElementById('promo-input');
    const status = document.getElementById('promo-status');
    const code = input.value.trim().toUpperCase();

    status.classList.remove('hidden');
    if (promoCodes[code]) {
        activePromo = promoCodes[code];
        status.style.color = '#22c55e';
        status.innerText = activePromo.label;
        calcCartPrice();
        showToast('Промокод застосовано!');
    } else {
        activePromo = null;
        status.style.color = '#ef4444';
        status.innerText = 'Невірний промокод (спробуйте GEAR10 або SALE200)';
        calcCartPrice();
    }
});

// Спільна фільтрація за категорією та пошуком
let currentCategory = 'all';
let currentSearch = '';

function filterCards() {
    document.querySelectorAll('.card').forEach(card => {
        const matchCategory = currentCategory === 'all' || card.dataset.category === currentCategory;
        const title = card.querySelector('.card__title').innerText.toLowerCase();
        const matchSearch = title.includes(currentSearch);

        if (matchCategory && matchSearch) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.filter;
        filterCards();
    });
});

document.getElementById('search-input').addEventListener('input', function (e) {
    currentSearch = e.target.value.toLowerCase().trim();
    filterCards();
});

// Сортування карток за ціною
document.getElementById('sort-select').addEventListener('change', function (e) {
    const grid = document.getElementById('products-grid');
    const cardsArray = Array.from(grid.querySelectorAll('.card'));
    const mode = e.target.value;

    cardsArray.sort((a, b) => {
        if (mode === 'default') {
            return parseInt(a.dataset.order) - parseInt(b.dataset.order);
        }
        const priceA = parseInt(a.querySelector('.price').innerText.replace(/\s+/g, ''));
        const priceB = parseInt(b.querySelector('.price').innerText.replace(/\s+/g, ''));
        return mode === 'asc' ? priceA - priceB : priceB - priceA;
    });

    cardsArray.forEach(card => grid.appendChild(card));
});

// Оформлення замовлення
document.getElementById('order-btn').addEventListener('click', function () {
    const nameInput = document.getElementById('client-name');
    const phoneInput = document.getElementById('client-phone');
    const successBox = document.getElementById('order-success');

    const name = nameInput.value.trim() || 'Покупець';
    const phone = phoneInput.value.trim();

    if (!phone) {
        phoneInput.focus();
        showToast('Введіть номер телефону!');
        return;
    }

    const totalSum = document.querySelector('.total-price').innerText;
    successBox.innerHTML = `<strong>Замовлення оформлено!</strong><br>Дякуємо, ${name}. Сума до сплати: ${totalSum}. Очікуйте дзвінок на ${phone}.`;
    successBox.classList.remove('hidden');

    cartWrapper.innerHTML = '';
    nameInput.value = '';
    phoneInput.value = '';
    document.getElementById('promo-input').value = '';
    toggleCartStatus();
    calcCartPrice();
});

// Відновлюємо кошик при відкритті сторінки
loadCartFromStorage();