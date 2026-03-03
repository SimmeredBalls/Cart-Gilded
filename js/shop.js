function renderShop(filter = "") {
    const floor = document.getElementById("shop-floor");
    if (!floor) return;
    
    floor.innerHTML = "";

    const filteredItems = inventory.filter(item => 
        item.name.toLowerCase().includes(filter.toLowerCase())
    );

    filteredItems.forEach(item => {
        const isOutOfStock = item.stock <= 0;
        
        const card = document.createElement('div');
        card.className = "item-card";
        card.innerHTML = `
            <div class="item-image" style="background-image:url('${item.image}')"></div>
            <div class="item-content">
                <h3>${item.name}</h3>
                <p style="color:var(--muted); font-size:0.9rem;">${item.description}</p>
                <div class="price">${item.price}G</div>
                <p style="font-size:0.8rem; margin-bottom:10px;">Stock: ${item.stock}</p>
                <button 
                    onclick="addToCart(${item.id})" 
                    ${isOutOfStock ? 'disabled style="background:#555; cursor:not-allowed;"' : ''}>
                    ${isOutOfStock ? 'Sold Out' : 'Add to Pouch'}
                </button>
            </div>
        `;
        floor.appendChild(card);
    });
}