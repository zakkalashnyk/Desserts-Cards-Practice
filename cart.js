export class ShoppingCart {
	constructor() {
		this.items = [];
		this.taxRate = 8.25;
	}

	addItem(product) {
		this.items.push(product);
	}

	removeOneItem(id) {
		const index = this.items.findIndex((item) => item.id === id);
		if (index === -1) return;
		this.items.splice(index, 1);
	}

	clearCart() {
		this.items = [];
	}

	getCounts() {
		return this.items.length;
	}

	calculateSubtotal() {
		return this.items.reduce((total, item) => total + item.price, 0);
	}

	calculateTaxes(subtotal) {
		return parseFloat(((this.taxRate / 100) * subtotal).toFixed(2));
	}

	calculateTotal() {
		const subtotal = this.calculateSubtotal();
		const taxes = this.calculateTaxes(subtotal);
		return {
			subtotal,
			taxes,
			total: subtotal + taxes,
		};
	}

	getCountMap() {
		const map = {};
		this.items.forEach((item) => {
			map[item.id] = (map[item.id] || 0) + 1;
		});
		return map;
	}
}
