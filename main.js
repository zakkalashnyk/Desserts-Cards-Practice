import { products } from './products.js';
import { ShoppingCart } from './cart.js';
import { renderProducts, renderCart } from './ui.js';

const cart = new ShoppingCart();

// DOM
const dessertCards = document.getElementById('dessert-card-container');
const productsContainer = document.getElementById('products-container');

const totalItems = document.getElementById('total-items');
const subtotal = document.getElementById('subtotal');
const taxes = document.getElementById('taxes');
const total = document.getElementById('total');

const cartBtn = document.getElementById('cart-btn');
const showHideCartSpan = document.getElementById('show-hide-cart');
const cartContainer = document.getElementById('cart-container');

let isCartShowing = false;

// render products
renderProducts(products, dessertCards, (id) => {
	const product = products.find((p) => p.id === id);
	cart.addItem(product);
	renderCart(cart, products, {
		productsContainer,
		totalItems,
		subtotal,
		taxes,
		total,
	});
});

// remove item (event delegation)
productsContainer.addEventListener('click', (e) => {
	if (e.target.classList.contains('remove-one-btn')) {
		cart.removeOneItem(Number(e.target.dataset.id));

		renderCart(cart, products, {
			productsContainer,
			totalItems,
			subtotal,
			taxes,
			total,
		});
	}
});

// clear cart
document.getElementById('clear-cart-btn').addEventListener('click', () => {
	cart.clearCart();

	renderCart(cart, products, {
		productsContainer,
		totalItems,
		subtotal,
		taxes,
		total,
	});
});

cartBtn.addEventListener('click', () => {
	isCartShowing = !isCartShowing;
	showHideCartSpan.textContent = isCartShowing ? 'Hide' : 'Show';
	cartContainer.style.display = isCartShowing ? 'block' : 'none';
});
