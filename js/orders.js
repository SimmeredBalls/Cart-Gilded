function checkout() {
    const total = parseInt(document.getElementById("total-cost").innerText);
    if (total > gold) return alert("Insufficient gold!");
    if (cart.length === 0) return alert("Pouch is empty!");

    gold -= total;
    cart.forEach(c => {
        const inv = inventory.find(i => i.id === c.id);
        inv.stock -= c.qty;
    });

    createOrder(Date.now(), total);
    cart = [];
    saveState();
    renderCart();
    renderShop();
}

function createOrder(id, total) {
    const list = document.getElementById("order-list");
    const div = document.createElement("div");
    div.innerHTML = `<p>Order #${id} - ${total}G</p><div style="height:4px; background:var(--accent); width:0%; transition:2s;" id="p-${id}"></div>`;
    list.appendChild(div);
    setTimeout(() => document.getElementById(`p-${id}`).style.width = "100%", 100);
}