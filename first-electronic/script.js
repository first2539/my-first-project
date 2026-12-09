const products = [
  { name: "หูฟังไร้สาย", category: "เสียงคมชัด เชื่อมต่อง่าย", price: 590, icon: "🎧" },
  { name: "คีย์บอร์ดเกมมิ่ง", category: "พิมพ์สนุก ใช้งานสะดวก", price: 890, icon: "⌨️" },
  { name: "เมาส์ไร้สาย", category: "จับถนัดมือ คล่องตัว", price: 350, icon: "🖱️" },
  { name: "ลำโพง Bluetooth", category: "เสียงดังฟังชัด", price: 790, icon: "🔊" },
  { name: "สายชาร์จ USB-C", category: "สายชาร์จสำหรับอุปกรณ์", price: 159, icon: "🔌" },
  { name: "เว็บแคม HD", category: "เหมาะสำหรับเรียนออนไลน์", price: 650, icon: "📷" },
  { name: "แฟลชไดรฟ์", category: "จัดเก็บข้อมูลพกพา", price: 220, icon: "💾" },
  { name: "สมาร์ตวอทช์", category: "นาฬิกาอัจฉริยะ", price: 1290, icon: "⌚" }
];

let cart = [];

function money(value) {
  return value.toLocaleString("th-TH") + " บาท";
}

function renderProducts() {
  const keyword = document.getElementById("search").value.trim().toLowerCase();
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(keyword) ||
    product.category.toLowerCase().includes(keyword)
  );

  document.getElementById("product-grid").innerHTML = filtered.map((product) => {
    const index = products.indexOf(product);
    return `
      <article class="product-card">
        <div class="product-picture">${product.icon}</div>
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <div class="product-bottom">
          <span class="price">${money(product.price)}</span>
          <button class="add-button" onclick="addToCart(${index})">เพิ่มลงตะกร้า</button>
        </div>
      </article>
    `;
  }).join("") || "<p>ไม่พบสินค้าที่ค้นหา</p>";
}

function addToCart(index) {
  cart.push(products[index]);
  document.getElementById("cart-count").textContent = cart.length;
  alert("เพิ่ม " + products[index].name + " ลงตะกร้าแล้ว");
}

function showCart() {
  if (cart.length === 0) {
    alert("ตะกร้าสินค้ายังว่างอยู่");
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const lines = cart.map((item, i) => `${i + 1}. ${item.name} - ${money(item.price)}`);
  alert("สินค้าในตะกร้า\n" + lines.join("\n") + "\n\nรวมทั้งหมด: " + money(total));
}

renderProducts();
