export function renderProducts(products, container, onAdd) {
	container.innerHTML = '';

	products.forEach(({ id, name, price, category }) => {
		container.innerHTML += `
      <div class="dessert-card">
        <h2>${name}</h2>
        <p class="dessert-price">$${price}</p>
        <p class="product-category">Category: ${category}</p>
        <button class="btn add-to-cart-btn" data-id="${id}">
          Add to cart
        </button>
      </div>
    `;
	});

	container.addEventListener('click', (e) => {
		if (e.target.classList.contains('add-to-cart-btn')) {
			onAdd(Number(e.target.dataset.id));
		}
	});
}

export function renderCart(cart, products, dom) {
	const countMap = cart.getCountMap();
	const totals = cart.calculateTotal();

	dom.productsContainer.innerHTML = '';

	let html = '';

	products.forEach((p) => {
		if (!countMap[p.id]) return;

		html += `
      <div class="product" id="item-${p.id}">
        <p>${p.name}</p>

        <div class="cart-controls">
          <span>${countMap[p.id]}x</span>
          <button class="remove-one-btn" data-id="${p.id}">-</button>
        </div>
      </div>
    `;
	});

	dom.productsContainer.innerHTML = html;

	dom.totalItems.textContent = cart.getCounts();
	dom.subtotal.textContent = `$${totals.subtotal.toFixed(2)}`;
	dom.taxes.textContent = `$${totals.taxes.toFixed(2)}`;
	dom.total.textContent = `$${totals.total.toFixed(2)}`;
}
