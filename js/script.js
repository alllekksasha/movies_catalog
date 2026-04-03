

// глобальный массив товаров
let products = [
    {
        name: "Страх (Fear)",
        price: 299,
        category: "триллер"
    },
    {
        name: "Хороший год (A Good Year)",
        price: 349,
        category: "комедия"
    },
    {
        name: "Шерлок (Sherlock)",
        price: 499,
        category: "детектив"
    }
];

// глобальная корзина
let cart = [];
//загрузка корзины из localStorage при открытии страницы (добавлено)
const savedCart = localStorage.getItem("cart");
if (savedCart) {
    cart = JSON.parse(savedCart);
}
//  функция сохранения корзины в localStorage (добавлено)
function saveCartToLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

window.onload = () => { //после загрузки страницы
    let buttons = document.querySelectorAll('.add-to-cart-btn'); //поиск кнопок
    let clearBtn = document.getElementById('clear-cart-btn');
    let checkoutBtn = document.getElementById('checkout-btn');
    let filterSelect = document.getElementById('filter-category');

    // подсчет  суммы
    const calculateTotal = () => {
        let total = 0;
        for (let i = 0; i < cart.length; i++) {
            total += cart[i].price;
        }
        return total;
    };

    // обновление корзины
    const showCart = () => {
        let cartList = document.getElementById('cart-items');
        let totalElement = document.getElementById('cart-total');

        //очистить корзину
        cartList.innerHTML = '';

        // если корзина пустая
        if (cart.length === 0) {
            cartList.innerHTML = '<li>Корзина пуста</li>';
            totalElement.textContent = ' 0';
            return;
        }

        //  добавление  корзины
        for (let i = 0; i < cart.length; i++) {
            let li = document.createElement('li');
            li.innerHTML = cart[i].name + ' - ' + cart[i].price + ' руб. ' +
                '<button onclick="removeFromCart(' + i + ')">Удалить</button>';
            cartList.appendChild(li);
        }

        //  пересчитать сумму
        let total = calculateTotal();

        // обновить текст итоговой суммы
       totalElement.textContent =   total;
    };

    // добавление товара в корзину (цикл для кнопок)
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].onclick = () => {
            let name = buttons[i].dataset.name;
            let price = Number(buttons[i].dataset.price);

            cart.push({
                name: name,
                price: price
            });
            // сохраняем корзину после добавления товара (добавлено)
            saveCartToLocalStorage();

            showCart();
        };
    }

    // удаление одного товара из корзины
    window.removeFromCart = (index) => {
        cart.splice(index, 1);
        //  сохраняем корзину после удаления товара (добавлено)
        saveCartToLocalStorage();
        showCart();
    };

    // очистка всей корзины
    if (clearBtn) {
        clearBtn.onclick = () => {
            cart = [];
            // сохраняем корзину после очистки (добавлено)
            saveCartToLocalStorage();
            showCart();
        };
    }

    // оплата
    if (checkoutBtn) {
        checkoutBtn.onclick = () => {
            if (cart.length === 0) {
                alert('Корзина пуста');
            } else {
                alert('Покупка прошла успешно');
                cart = [];
                //  после оплаты сохраняем пустую корзину (добавлено)
                saveCartToLocalStorage();
                showCart();
            }
        };
    }

    // фильтр товаров
    if (filterSelect) {
        filterSelect.onchange = () => {
            let category = filterSelect.value;
            let cards = document.querySelectorAll('.product-card');

            for (let i = 0; i < cards.length; i++) {
                if (category === 'all' || cards[i].dataset.category === category) {
                    cards[i].style.display = 'block';
                } else {
                    cards[i].style.display = 'none';
                }
            }
        };
    }


    // корзина
    showCart();
};