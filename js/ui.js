document.addEventListener("DOMContentLoaded", () => {
    renderShop();
    renderCart();

    // Search
    document.getElementById("shop-search").addEventListener("input", (e) => {
        renderShop(e.target.value);
    });

    // Sidebar Toggles
    const cartToggle = document.getElementById("cart-toggle");
    const cartPanel = document.getElementById("cart-panel");
    const closeBtn = document.getElementById("close-cart");

    cartToggle.addEventListener("click", () => cartPanel.classList.add("open"));
    closeBtn.addEventListener("click", () => cartPanel.classList.remove("open"));

    // Checkout
    document.getElementById("checkout-btn").addEventListener("click", checkout);
});

function switchTab(tabName) {
    document.getElementById('cart-tab').style.display = tabName === 'cart' ? 'block' : 'none';
    document.getElementById('orders-tab').style.display = tabName === 'orders' ? 'block' : 'none';
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText.toLowerCase().includes(tabName === 'cart' ? 'pouch' : 'scrolls'));
    });
}

// Update your renderCart in js/cart.js to use the new classes:
function renderCart() {
    const list = document.getElementById("cart-list");
    list.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const inv = inventory.find(i => i.id === item.id);
        total += inv.price * item.qty;
        list.innerHTML += `
            <div class="cart-item-row">
                <div>
                    <span class="item-name">${inv.name}</span>
                    <span class="item-qty"> (x${item.qty})</span>
                </div>
                <div>
                    <button onclick="changeQty(${item.id},-1)">-</button>
                    <button onclick="changeQty(${item.id},1)">+</button>
                </div>
            </div>`;
    });

    document.getElementById("total-cost").innerText = total;
    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("gold-display").innerText = gold;
}