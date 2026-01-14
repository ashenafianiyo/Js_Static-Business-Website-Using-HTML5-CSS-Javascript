// Item.js
class Item {
  constructor(name, price, image) {
    this.name = name;
    this.price = price;
    this.image = image;
  }

  getName() {
    return this.name;
  }
  getPrice() {
    return this.price;
  }
  getImage() {
    return this.image;
  }
}
