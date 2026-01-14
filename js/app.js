// app.js

let cart = new Cart(); 
let productsList = document.querySelector('#products');

//Creating  TWO CATEGORY OPTIONS Clothes and Electronics
const categories = {
  clothes: [
    ['Shirt', 100.99, 'assets/images/shirt.png'],
    ['Pants', 150.99, 'assets/images/pants.png'],
    ['Hat', 70.99, 'assets/images/hat.png'],
    ['Jacket', 250.99, 'assets/images/jacket.png']
  ],
  electronics: [
    ['Headphones', 99.99, 'assets/images/headphones.png'],
    ['Phone', 699.99, 'assets/images/phone.png'],
    ['Laptop', 1199.99, 'assets/images/laptop.png'],
    ['Mouse', 29.99, 'assets/images/mouse.png']
  ]
};

// Creating  DROPDOWN
function buildDropdown() {
  let dropdown = document.createElement('select');
  dropdown.setAttribute('id', 'categorySelect');
  dropdown.style.width = "200px";
  dropdown.style.height = "40px";
  dropdown.style.marginBottom = "30px";
  dropdown.style.fontSize = "0.8em";
//  to replace the HTML inside an element.
  dropdown.innerHTML = `
    <option value="">Select Category</option>
    <option value="clothes">Clothes</option>
    <option value="electronics">Electronics</option>
  `;
//  this Adds an event listener that runs whenever the user selects a different option from the above catagory
  dropdown.addEventListener('change', function () {
    loadProducts(this.value);
  });

  productsList.appendChild(dropdown);
}

// Loading  PRODUCTS Based on Catagory
function loadProducts(category) {
  productsList.innerHTML = ''; 
  buildDropdown(); 

  if (!category) return;

  let products = categories[category];

  for (let r = 0; r < products.length; r++) {
    let card = document.createElement('div');
    card.classList.add('card');

    let img = document.createElement('img');
    img.src = products[r][2];
    img.classList.add('prodImage');
    card.appendChild(img);

    let name = document.createElement('h1');
    name.innerText = products[r][0];
    card.appendChild(name);

    let price = document.createElement('h2');
    price.innerText = '$' + products[r][1];
    card.appendChild(price);

    let btn = document.createElement('button');
    btn.innerText = "Add to Cart";
    btn.classList.add('cartButton');
    btn.setAttribute('onclick', `addProduct('${category}', ${r})`);
    card.appendChild(btn);

    productsList.appendChild(card);
  }
}

// Adding  PRODUCT TO CART
function addProduct(category, index) {
  let prod = categories[category][index];
  let item = new Item(prod[0], prod[1], prod[2]);

  cart.addItem(item);
  cart.displayCart();
}

// Initialize page
buildDropdown();
