const products = [
  {
    id: 1,
    name: "Laptop",
    price: 2000,
    stock: true
  },
  {
    id: 2,
    name: "Mouse",
    price: 20,
    stock: false
  }
];

products.forEach(product => {

  const status = product.stock ? "Còn hàng" : "Hết hàng";
  
  console.log(`Sản phẩm: ${product.name} | Giá: ${product.price}$ | Trạng thái: ${status}`);
});