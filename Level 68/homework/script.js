const productGrid = document.querySelector("#productGrid");
const cartContent = document.querySelector("#cartContent");
const cartCount = document.querySelector("#cartCount");
const modalBackdrop = document.querySelector("#modalBackdrop");
const confirmationItems = document.querySelector("#confirmationItems");
const newOrderButton = document.querySelector("#newOrderButton");

const cart = new Map();
let products = [];

const formatPrice = (price) => `$${price.toFixed(2)}`;

async function loadProducts() {
    const response = await fetch("data.json");
    products = await response.json();
    productGrid.innerHTML = products.map((product, index) => `
        <article class="product-card" data-index="${index}">
            <div class="product-image-wrap">
                <picture>
                    <source media="(max-width: 520px)" srcset="${product.image.mobile}">
                    <source media="(max-width: 980px)" srcset="${product.image.tablet}">
                    <img src="${product.image.desktop}" alt="${product.name}">
                </picture>
                <div class="cart-button">
                    <button class="add-button" type="button" data-action="add" aria-label="Add ${product.name} to cart">
                        <img src="assets/images/icon-add-to-cart.svg" alt="">
                        Add to Cart
                    </button>
                    <div class="quantity-control" aria-label="Quantity for ${product.name}">
                        <button type="button" data-action="decrement" aria-label="Decrease ${product.name} quantity">
                            <img src="assets/images/icon-decrement-quantity.svg" alt="">
                        </button>
                        <span class="quantity">0</span>
                        <button type="button" data-action="increment" aria-label="Increase ${product.name} quantity">
                            <img src="assets/images/icon-increment-quantity.svg" alt="">
                        </button>
                    </div>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <strong class="product-name">${product.name}</strong>
                <span class="product-price">${formatPrice(product.price)}</span>
            </div>
        </article>
    `).join("");
}

function updateCart() {
    const entries = [...cart.entries()];
    const itemCount = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
    const total = entries.reduce((sum, [index, quantity]) => sum + products[index].price * quantity, 0);
    cartCount.textContent = itemCount;

    document.querySelectorAll(".product-card").forEach((card) => {
        const index = Number(card.dataset.index);
        const quantity = cart.get(index) || 0;
        card.classList.toggle("selected", quantity > 0);
        card.querySelector(".quantity").textContent = quantity;
    });

    if (entries.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-cart">
                <img src="assets/images/illustration-empty-cart.svg" alt="">
                <span>Your added items will appear here</span>
            </div>`;
        return;
    }

    const itemsHtml = entries.map(([index, quantity]) => {
        const product = products[index];
        return `
            <div class="cart-item" data-index="${index}">
                <div>
                    <strong>${product.name}</strong>
                    <div class="cart-calculation">
                        <span class="quantity">${quantity}x</span>
                        <span>@ ${formatPrice(product.price)}</span>
                        <span class="line-price">${formatPrice(product.price * quantity)}</span>
                    </div>
                </div>
                <button class="remove-button" type="button" data-action="remove" aria-label="Remove ${product.name}">
                    <img src="assets/images/icon-remove-item.svg" alt="">
                </button>
            </div>`;
    }).join("");

    cartContent.innerHTML = `
        ${itemsHtml}
        <div class="cart-total">
            <span>Order Total</span>
            <strong>${formatPrice(total)}</strong>
        </div>
        <div class="carbon-note">
            <img src="assets/images/icon-carbon-neutral.svg" alt="">
            <span>This is a <strong>carbon-neutral</strong> delivery</span>
        </div>
        <button class="confirm-button" type="button" id="confirmButton">Confirm Order</button>`;

    document.querySelector("#confirmButton").addEventListener("click", showConfirmation);
}

function showConfirmation() {
    const entries = [...cart.entries()];
    const total = entries.reduce((sum, [index, quantity]) => sum + products[index].price * quantity, 0);

    confirmationItems.innerHTML = entries.map(([index, quantity]) => {
        const product = products[index];
        return `
            <div class="confirmation-item">
                <img src="${product.image.thumbnail}" alt="">
                <div>
                    <strong>${product.name}</strong>
                    <small><b>${quantity}x</b>&nbsp;&nbsp; @ ${formatPrice(product.price)}</small>
                </div>
                <b>${formatPrice(product.price * quantity)}</b>
            </div>`;
    }).join("") + `
        <div class="confirmation-total">
            <span>Order Total</span>
            <strong>${formatPrice(total)}</strong>
        </div>`;

    modalBackdrop.hidden = false;
    newOrderButton.focus();
}

productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const card = button.closest(".product-card");
    const index = Number(card.dataset.index);
    const action = button.dataset.action;
    const quantity = cart.get(index) || 0;

    if (action === "add" || action === "increment") cart.set(index, quantity + 1);
    if (action === "decrement") {
        if (quantity <= 1) cart.delete(index);
        else cart.set(index, quantity - 1);
    }
    updateCart();
});

cartContent.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action='remove']");
    if (!button) return;
    const index = Number(button.closest(".cart-item").dataset.index);
    cart.delete(index);
    updateCart();
});

newOrderButton.addEventListener("click", () => {
    cart.clear();
    modalBackdrop.hidden = true;
    updateCart();
});

modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) modalBackdrop.hidden = true;
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") modalBackdrop.hidden = true;
});

loadProducts().then(updateCart);
