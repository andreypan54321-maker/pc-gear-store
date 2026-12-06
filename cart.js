const cartWrapper = document.querySelector('.cart-wrapper');
const freeDeliveryLimit = 3000;

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 1800);
}

function toggleCartStatus() {
    const cartEmptyBadge = document.querySelector('[data-cart-empty]');
    const checkoutBlock = document.getElementById('checkout-block');

    if (cartWrapper.children.length > 0) {
        cartEmptyBadge.classList.add('hidden');
        checkoutBlock.classList.remove('hidden');
    } else {
        cartEmptyBadge.classList.remove('hidden');
        checkoutBlock.classList.add('hidden');
    }
}

function calcCartPrice() {
    const cartItems = document.querySelectorAll('.cart-item');
    const totalPriceEl = document.querySelector('.total-price');
    const headerCountEl = document.getElementById('header-count');
    const deliveryText = document.getElementById('delivery-text');
    const deliveryBar = document.getElementById('delivery-bar');

    let totalPrice = 0;
    let totalCount = 0;

    cartItems.forEach(function (item) {
        const amount = parseInt(item.querySelector('[data-counter]').innerText);
        const priceEl = item.querySelector('.cart-item__price');
        const currentPrice = parseInt(priceEl.innerText.replace(/\s+/g, ''));

        totalCount += amount;
        totalPrice += amount * currentPrice;
    });

    totalPriceEl.innerText = totalPrice.toLocaleString('uk-UA') + ' грн';
    headerCountEl.innerText = totalCount;

    if (totalPrice >= freeDeliveryLimit) {
        deliveryText.innerHTML = 'Вітаємо! <strong>Доставка безкоштовна</strong>';
        deliveryBar.style.width = '100%';
    } else {
        const left = freeDeliveryLimit - totalPrice;
        const percent = Math.min((totalPrice / freeDeliveryLimit) * 100, 100);
        deliveryText.innerHTML = `До безкоштовної доставки: <strong>${left.toLocaleString('uk-UA')} грн</strong>`;
        deliveryBar.style.width = percent + '%';
    }
}

window.addEventListener('click', function (event) {
    if (event.target.hasAttribute('data-cart')) {
        const card = event.target.closest('.card');
        document.getElementById('order-success').classList.add('hidden');

        const productInfo = {
            id: card.dataset.id,
            title: card.querySelector('.card__title').innerText,
            price: card.querySelector('.price').innerText,
            counter: card.querySelector('[data-counter]').innerText
        };

        const itemInCart = cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);

        if (itemInCart) {
            const counterElement = itemInCart.querySelector('[data-counter]');
            counterElement.innerText = parseInt(counterElement.innerText) + parseInt(productInfo.counter);
        } else {
            const cartItemHTML = `
                <div class="cart-item" data-id="${productInfo.id}">
                    <div class="cart-item__title">${productInfo.title}</div>
                    <div class="cart-item__details">
                        <div class="items counter-wrapper">
                            <div class="items__control" data-action="minus">-</div>
                            <div class="items__current" data-counter>${productInfo.counter}</div>
                            <div class="items__control" data-action="plus">+</div>
                        </div>
                        <div class="cart-item__price">${productInfo.price}</div>
                    </div>
                </div>
            `;
            cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
        }

        card.querySelector('[data-counter]').innerText = '1';
        toggleCartStatus();
        calcCartPrice();
        showToast(`Додано: ${productInfo.title}`);
    }
});

const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.filter;
        cards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

document.getElementById('search-input').addEventListener('input', function (e) {
    const query = e.target.value.toLowerCase().trim();
    cards.forEach(card => {
        const title = card.querySelector('.card__title').innerText.toLowerCase();
        if (title.includes(query)) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
});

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
    toggleCartStatus();
    calcCartPrice();
});