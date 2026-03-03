let cart = JSON.parse(localStorage.getItem("cart")) || [];
let gold = parseInt(localStorage.getItem("gold")) || 1000;

function saveState() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("gold", gold);
}

function addToCart(id) {
    const item = cart.find(i => i.id === id);
    const inv = inventory.find(i => i.id === id);
    if (item) {
        if (item.qty < inv.stock) item.qty++;
    } else {
        cart.push({ id, qty: 1 });
    }
    saveState();
    renderCart();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveState();
    renderCart();
}

function renderCart() {
    const list = document.getElementById("cart-list");
    list.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const inv = inventory.find(i => i.id === item.id);
        total += inv.price * item.qty;
        list.innerHTML += `
            <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                <span>${inv.name} x${item.qty}</span>
                <div>
                    <button onclick="changeQty(${item.id},-1)" style="width:25px; padding:2px;">-</button>
                    <button onclick="changeQty(${item.id},1)" style="width:25px; padding:2px;">+</button>
                </div>
            </div>`;
    });

    document.getElementById("total-cost").innerText = total;
    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("gold-display").innerText = gold;
}