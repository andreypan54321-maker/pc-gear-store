window.addEventListener('click', function (event) {

    // Перевіряємо, чи клікнули по кнопці "+" або "-"
    if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {

        const counterWrapper = event.target.closest('.counter-wrapper');

        const counter = counterWrapper.querySelector('[data-counter]');

        if (event.target.dataset.action === 'plus') {
            counter.innerText = ++counter.innerText;
        }

        if (event.target.dataset.action === 'minus') {
            if (parseInt(counter.innerText) > 1) {
                counter.innerText = --counter.innerText;
            } else if (event.target.closest('.cart-wrapper') && parseInt(counter.innerText) === 1) {
                // Видаляємо товар із кошика, якщо його кількість стала 0
                event.target.closest('.cart-item').remove();
                toggleCartStatus();
                calcCartPrice();
            }
        }

        // Перераховуємо вартість, якщо змінювали кількість усередині кошика
        if (event.target.hasAttribute('data-action') && event.target.closest('.cart-wrapper')) {
            calcCartPrice();
        }
    }
});