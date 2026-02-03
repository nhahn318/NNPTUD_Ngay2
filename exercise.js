/**
 * Ngôn ngữ: JavaScript
 */

// Câu 1: Khai báo constructor function Product để tạo đối tượng sản phẩm.
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products gồm ít nhất 6 sản phẩm, thuộc tối thiểu 2 danh mục khác nhau.
const products = [
    new Product(1, "iPhone 15 Pro Max", 34000000, 10, "Smartphone", true),
    new Product(2, "Samsung Galaxy S24 Ultra", 29000000, 5, "Smartphone", true),
    new Product(3, "MacBook Pro M3", 45000000, 0, "Laptop", false),
    new Product(4, "Sony WH-1000XM5", 8000000, 15, "Accessories", true),
    new Product(5, "AirPods Pro 2", 5500000, 0, "Accessories", true),
    new Product(6, "Dell XPS 13", 32000000, 3, "Laptop", true)
];

console.log("--- Mảng sản phẩm ban đầu ---");
console.log(products);

// Câu 3: Tạo mảng mới chỉ chứa: name, price của mỗi sản phẩm.
const nameAndPrice = products.map(p => ({ name: p.name, price: p.price }));
console.log("\n--- Câu 3: Tên và giá sản phẩm ---");
console.log(nameAndPrice);

// Câu 4: Lọc ra các sản phẩm còn hàng trong kho (quantity > 0).
const productsInStock = products.filter(p => p.quantity > 0);
console.log("\n--- Câu 4: Sản phẩm còn hàng (quantity > 0) ---");
console.log(productsInStock);

// Câu 5: Kiểm tra xem có ít nhất một sản phẩm có giá trên 30.000.000 hay không.
const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log(`\n--- Câu 5: Có sản phẩm > 30tr không? ${hasExpensiveProduct}`);

// Câu 6: Kiểm tra xem tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán (isAvailable = true) hay không.
const allAccessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);
console.log(`\n--- Câu 6: Tất cả Accessories đang bán? ${allAccessoriesAvailable}`);

// Câu 7: Tính tổng giá trị kho hàng. Giá trị kho = price * quantity
const totalValue = products.reduce((total, p) => total + (p.price * p.quantity), 0);
console.log(`\n--- Câu 7: Tổng giá trị kho hàng: ${totalValue.toLocaleString('vi-VN')} VND`);

// Câu 8: Dùng for...of Duyệt mảng products và in ra: Tên sản phẩm - Danh mục - Trạng thái
console.log("\n--- Câu 8: Duyệt bằng for...of ---");
for (const p of products) {
    const status = p.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${p.name} - ${p.category} - ${status}`);
}

// Câu 9: dùng for...in để: In ra tên thuộc tính, In ra giá trị tương ứng
console.log("\n--- Câu 9: Duyệt thuộc tính bằng for...in (Ví dụ sản phẩm đầu tiên) ---");
const firstProduct = products[0];
for (const key in firstProduct) {
    if (typeof firstProduct[key] !== 'function') {
        console.log(`${key}: ${firstProduct[key]}`);
    }
}

// Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
const availableAndInStockNames = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);
console.log("\n--- Câu 10: Tên sản phẩm đang bán và còn hàng ---");
console.log(availableAndInStockNames);
