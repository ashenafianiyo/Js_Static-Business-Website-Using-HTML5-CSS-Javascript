// Cart.js
class Cart {
  constructor() {
    this.items = [];
    this.total = 0;
  }

  addItem(item) {
    this.items.push(item);
  }

  getCartCount() {
    return this.items.length;
  }

  displayCart() {
    let itemList = document.querySelector('#items');
    itemList.innerHTML = '';
    this.total = 0;

    // loop through cart items
    for (let i = 0; i < this.items.length; i++) {
      let lineItem = document.createElement('div');
      lineItem.classList.add('lineItem');

      let prodName = document.createElement('div');
      prodName.classList.add('nameItem');
      prodName.innerHTML = `<h2>${this.items[i].getName()}</h2>`;
      lineItem.appendChild(prodName);

      let prodPrice = document.createElement('div');
      prodPrice.classList.add('priceItem');
      prodPrice.innerHTML = `<h2>$${this.items[i].getPrice()}</h2>`;
      lineItem.appendChild(prodPrice);

      this.total += this.items[i].getPrice();
      itemList.appendChild(lineItem);
    }

    // show Total amount
    let cartTotal = document.createElement('div');
    cartTotal.classList.add('totalItem');
    cartTotal.innerHTML = `<h1>Total: $${this.total.toFixed(2)}</h1>`;
    itemList.appendChild(cartTotal);
  }
}
