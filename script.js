/* =========================================
   ДАННЫЕ РЕСТОРАНОВ
   ========================================= */
const restaurants = {
    pizzeria: {
        name: 'Итальянская пиццерия',
        emoji: '🍕',
        gradient: 'linear-gradient(135deg, #ff6b35, #f7c948)',
        rating: '4.8',
        time: '30–40 мин',
        minOrder: 400,
        dishes: [
            { name: 'Маргарита', price: 450, emoji: '🍕', desc: 'Классическая неаполитанская пицца на тонком тесте. Свежие томаты, тянущаяся моцарелла, ароматный базилик.' },
            { name: 'Пепперони', price: 550, emoji: '🍕', desc: 'Пикантная пицца с острыми колбасками пепперони, щедрым слоем сыра и фирменным томатным соусом.' },
            { name: 'Карбонара', price: 480, emoji: '🍝', desc: 'Паста аль денте с хрустящим беконом, сливочным соусом из желтков и пармезана.' }
        ]
    },
    sushi: {
        name: 'Суши-бар «Токио»',
        emoji: '🍣',
        gradient: 'linear-gradient(135deg, #1a936f, #88d498)',
        rating: '4.9',
        time: '40–50 мин',
        minOrder: 600,
        dishes: [
            { name: 'Филадельфия', price: 620, emoji: '🍣', desc: 'Нежнейший лосось, сливочный сыр Philadelphia и свежий огурец в рисе с нори. 8 кусочков.' },
            { name: 'Калифорния', price: 580, emoji: '🍣', desc: 'Ролл с крабом, авокадо и икрой тобико. 8 кусочков с ярким вкусом моря.' },
            { name: 'Мисо-суп', price: 280, emoji: '🍜', desc: 'Традиционный японский суп на основе пасты мисо с тофу и водорослями вакаме.' }
        ]
    },
    burger: {
        name: 'Бургерная «Мясо»',
        emoji: '🍔',
        gradient: 'linear-gradient(135deg, #c1121f, #ff7b00)',
        rating: '4.7',
        time: '25–35 мин',
        minOrder: 300,
        dishes: [
            { name: 'Чизбургер', price: 350, emoji: '🍔', desc: 'Сочная котлета из мраморной говядины, чеддер, свежие овощи и фирменный соус.' },
            { name: 'Двойной бургер', price: 490, emoji: '🍔', desc: 'Две говяжьи котлеты, хрустящий бекон, двойной чеддер и карамелизированный лук.' },
            { name: 'Картофель фри', price: 180, emoji: '🍟', desc: 'Золотистый хрустящий картофель с соусом на выбор: кетчуп, сырный или барбекю.' }
        ]
    }
};

/* =========================================
   СОСТОЯНИЕ
   ========================================= */
const cart = [];
let currentProduct = null;

/* =========================================
   DOM
   ========================================= */
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const closeSide = document.getElementById('closeSide');
const navItems = document.querySelectorAll('.nav-item');

const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItemsEl = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const orderBtn = document.getElementById('orderBtn');
const successModal = document.getElementById('successModal');
const orderDetails = document.getElementById('orderDetails');

const productModal = document.getElementById('productModal');
const closeProduct = document.getElementById('closeProduct');
const pmEmoji = document.getElementById('pmEmoji');
const pmName = document.getElementById('pmName');
const pmRest = document.getElementById('pmRest');
const pmDesc = document.getElementById('pmDesc');
const pmPrice = document.getElementById('pmPrice');
const pmAddBtn = document.getElementById('pmAddBtn');

const restaurantsList = document.getElementById('restaurantsList');
const restaurantMenu = document.getElementById('restaurantMenu');
const restMenuCover = document.getElementById('restMenuCover');
const restMenuTitle = document.getElementById('restMenuTitle');
const restMenuMeta = document.getElementById('restMenuMeta');
const menuGrid = document.getElementById('menuGrid');
const backBtn = document.getElementById('backBtn');
const redBanner = document.getElementById('redBanner');

const filterBtns = document.querySelectorAll('.filter-btn');

const storyBtn = document.getElementById('storyBtn');
const storyModal = document.getElementById('storyModal');
const closeStory = document.getElementById('closeStory');

// Форма оформления
const cityInput = document.getElementById('cityInput');
const addressInput = document.getElementById('addressInput');
const phoneInput = document.getElementById('phoneInput');
const commentInput = document.getElementById('commentInput');

/* =========================================
   БУРГЕР-МЕНЮ
   ========================================= */
function openSidebar() {
    sidebar.classList.add('show');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}
function closeSidebar() {
    sidebar.classList.remove('show');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
}
menuBtn.addEventListener('click', openSidebar);
closeSide.addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);

/* =========================================
   СКРОЛЛ
   ========================================= */
document.querySelectorAll('[data-scroll]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.dataset.scroll;
        if (link.classList.contains('nav-item')) {
            navItems.forEach(n => n.classList.remove('active'));
            link.classList.add('active');
        }
        if (targetId === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const el = document.getElementById(targetId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
        if (window.innerWidth <= 900) closeSidebar();
    });
});

/* =========================================
   ФИЛЬТРЫ
   ========================================= */
function applyFilter(filter) {
    filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
    document.querySelectorAll('.restaurant-card').forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
    showRestaurantsList();
}
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});
document.querySelectorAll('[data-filter-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navItems.forEach(n => n.classList.remove('active'));
        link.classList.add('active');
        applyFilter(link.dataset.filterNav);
        if (window.innerWidth <= 900) closeSidebar();
    });
});

/* =========================================
   НАВИГАЦИЯ ИЗ ШАПКИ
   ========================================= */
document.querySelectorAll('[data-open-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        openRestaurant(link.dataset.openNav);
    });
});

/* =========================================
   ПОКАЗ СПИСКА РЕСТОРАНОВ
   ========================================= */
function showRestaurantsList() {
    restaurantsList.style.display = '';
    restaurantMenu.classList.remove('show');
    redBanner.style.display = '';
}

/* =========================================
   ОТКРЫТИЕ МЕНЮ РЕСТОРАНА
   ========================================= */
function openRestaurant(restId) {
    const rest = restaurants[restId];
    if (!rest) return;

    restaurantsList.style.display = 'none';
    redBanner.style.display = 'none';
    restaurantMenu.classList.add('show');

    restMenuCover.textContent = rest.emoji;
    restMenuCover.style.background = rest.gradient;
    restMenuTitle.textContent = rest.name;
    restMenuMeta.innerHTML = `
        <span class="rating">⭐ ${rest.rating}</span>
        <span class="dot">•</span>
        <span>⏱ ${rest.time}</span>
        <span class="dot">•</span>
        <span>Мин. заказ: ${rest.minOrder} ₽</span>
    `;

    menuGrid.innerHTML = rest.dishes.map((dish, i) => `
        <div class="menu-item" data-dish-index="${i}">
            <div class="menu-item-img">${dish.emoji}</div>
            <h4>${dish.name}</h4>
            <p class="menu-item-desc">${dish.desc}</p>
            <div class="menu-item-bottom">
                <span class="menu-item-price">${dish.price} ₽</span>
                <button class="add-btn" data-add-index="${i}">В корзину</button>
            </div>
        </div>
    `).join('');

    menuGrid.querySelectorAll('.menu-item').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('[data-add-index]')) return;
            openDishModal(restId, Number(card.dataset.dishIndex));
        });
    });

    menuGrid.querySelectorAll('[data-add-index]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(restId, Number(btn.dataset.addIndex));
        });
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* =========================================
   МОДАЛКА БЛЮДА
   ========================================= */
function openDishModal(restId, dishIndex) {
    const rest = restaurants[restId];
    const dish = rest.dishes[dishIndex];
    currentProduct = { ...dish, rest: rest.name };
    pmEmoji.textContent = dish.emoji;
    pmName.textContent = dish.name;
    pmRest.textContent = rest.name;
    pmDesc.textContent = dish.desc;
    pmPrice.textContent = dish.price + ' ₽';
    productModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}
function closeProductModal() {
    productModal.classList.remove('show');
    document.body.style.overflow = '';
}
closeProduct.addEventListener('click', closeProductModal);
productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeProductModal();
});

pmAddBtn.addEventListener('click', () => {
    if (!currentProduct) return;
    addToCartByName(currentProduct);
    pmAddBtn.textContent = 'ДОБАВЛЕНО ✓';
    pmAddBtn.style.background = '#2e7d32';
    pmAddBtn.style.borderColor = '#2e7d32';
    setTimeout(() => {
        pmAddBtn.textContent = 'В КОРЗИНУ';
        pmAddBtn.style.background = '';
        pmAddBtn.style.borderColor = '';
        closeProductModal();
    }, 700);
});

/* =========================================
   КОРЗИНА
   ========================================= */
function addToCart(restId, dishIndex) {
    const rest = restaurants[restId];
    const dish = rest.dishes[dishIndex];
    addToCartByName({ ...dish, rest: rest.name });
    const btn = menuGrid.querySelector(`[data-add-index="${dishIndex}"]`);
    if (btn) {
        const orig = btn.textContent;
        btn.textContent = '✓';
        btn.style.background = '#2e7d32';
        setTimeout(() => {
            btn.textContent = orig;
            btn.style.background = '';
        }, 700);
    }
}
function addToCartByName(product) {
    const key = product.name + '|' + product.rest;
    const existing = cart.find(i => i.name + '|' + i.rest === key);
    if (existing) existing.qty++;
    else cart.push({ ...product, qty: 1 });
    updateCart();
}
function updateCart() {
    const totalCount = cart.reduce((s, i) => s + i.qty, 0);
    const totalPrice = cart.reduce((s, i) => s + i.qty * i.price, 0);
    cartCount.textContent = totalCount;
    cartTotal.textContent = totalPrice + ' ₽';

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty">Корзина пуста</p>';
        return;
    }
    cartItemsEl.innerHTML = cart.map((item, i) => `
        <div class="cart-item">
            <div style="font-size:28px">${item.emoji}</div>
            <div class="cart-item-info">
                <b>${item.name}</b>
                <small>${item.rest}</small>
            </div>
            <div class="qty-controls">
                <button data-action="minus" data-i="${i}">−</button>
                <span>${item.qty}</span>
                <button data-action="plus" data-i="${i}">+</button>
            </div>
            <div class="item-price">${item.qty * item.price} ₽</div>
        </div>
    `).join('');
    cartItemsEl.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', () => {
            const i = Number(b.dataset.i);
            if (b.dataset.action === 'plus') cart[i].qty++;
            else { cart[i].qty--; if (cart[i].qty <= 0) cart.splice(i, 1); }
            updateCart();
        });
    });
}

cartBtn.addEventListener('click', () => {
    cartModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});
closeCart.addEventListener('click', () => {
    cartModal.classList.remove('show');
    document.body.style.overflow = '';
});
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('show');
        document.body.style.overflow = '';
    }
});

/* =========================================
   ЗАКАЗ (С ПРОВЕРКОЙ ФОРМЫ)
   ========================================= */
orderBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Корзина пуста! Добавьте товары.');
        return;
    }

    // Валидация формы
    const city = cityInput.value.trim();
    const address = addressInput.value.trim();
    const phone = phoneInput.value.trim();
    const comment = commentInput.value.trim();

    let hasError = false;
    [cityInput, addressInput, phoneInput].forEach(el => el.classList.remove('error'));

    if (!city) { cityInput.classList.add('error'); hasError = true; }
    if (!address) { addressInput.classList.add('error'); hasError = true; }
    if (!phone || phone.replace(/\D/g, '').length < 10) {
        phoneInput.classList.add('error');
        hasError = true;
    }

    if (hasError) {
        // Прокрутить к первому ошибочному полю
        const firstErr = document.querySelector('.form-group input.error');
        if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    // Формируем заказ
    const totalPrice = cart.reduce((s, i) => s + i.qty * i.price, 0);
    const orderNum = Math.floor(Math.random() * 9000) + 1000;
    const itemsList = cart.map(i => `${i.name} × ${i.qty}`).join(', ');
    const byRest = {};
    cart.forEach(i => { byRest[i.rest] = (byRest[i.rest] || 0) + i.qty; });
    const restList = Object.entries(byRest).map(([r, q]) => `${r} (${q})`).join(', ');

    orderDetails.textContent =
        `Номер заказа: #${orderNum}\n` +
        `Рестораны: ${restList}\n` +
        `Состав: ${itemsList}\n` +
        `Сумма: ${totalPrice} ₽\n\n` +
        `📍 Город: ${city}\n` +
        `🏠 Адрес: ${address}\n` +
        `📞 Телефон: ${phone}\n` +
        (comment ? `💬 Комментарий: ${comment}\n` : '') +
        `\nДоставка в течение 45 минут 🚀`;

    cartModal.classList.remove('show');
    successModal.classList.add('show');
    document.body.style.overflow = 'hidden';

    // Очистка
    cart.length = 0;
    updateCart();
    cityInput.value = '';
    addressInput.value = '';
    phoneInput.value = '';
    commentInput.value = '';
});

successModal.addEventListener('click', (e) => {
    if (e.target === successModal || e.target.tagName === 'BUTTON') {
        successModal.classList.remove('show');
        document.body.style.overflow = '';
    }
});

/* =========================================
   КАРТОЧКИ РЕСТОРАНОВ
   ========================================= */
document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openRestaurant(btn.dataset.open);
    });
});
document.querySelectorAll('.restaurant-card').forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target.closest('[data-open]')) return;
        openRestaurant(card.dataset.restId);
    });
});
backBtn.addEventListener('click', () => {
    showRestaurantsList();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================
   ИСТОРИЯ
   ========================================= */
storyBtn.addEventListener('click', () => {
    storyModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});
function closeStoryModal() {
    storyModal.classList.remove('show');
    document.body.style.overflow = '';
}
closeStory.addEventListener('click', closeStoryModal);
storyModal.addEventListener('click', (e) => {
    if (e.target === storyModal) closeStoryModal();
});

/* =========================================
   ИНИЦИАЛИЗАЦИЯ
   ========================================= */
updateCart();