const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "electronics",
    price: 2999,
    image: "https://www.boat-lifestyle.com/cdn/shop/files/R460-FI_Black01_50c5e7a4-053f-423d-888c-8daad8bf6b56.png?v=1733826338"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "electronics",
    price: 4999,
    image: "https://www.aviationkart.com/cdn/shop/products/Sc0f9d788987f4bc69b44c1f9e5582ce22_2048x2048.jpg?v=1691223409"
  },
  {
    id: 3,
    name: "Hoodie",
    category: "clothing",
    price: 899,
    image: "https://thalasiknitfab.com/cdn/shop/files/07590563800-A2M_copy3_copy_490x.progressive.png.jpg?v=1731755737"
  },
  {
    id: 4,
    name: "Sneakers",
    category: "clothing",
    price: 1299,
    image: "https://v2brand.it/cdn/shop/collections/IMG_COLLECTION.jpg?v=1739525037"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-products");
  const list = document.getElementById("product-list");
  const cartEl = document.getElementById("cart-items");

  if (featured) {
    const selected = products.slice(0, 2);
    featured.innerHTML = selected.map(product => renderProduct(product)).join("");
  }

  if (list) {
    renderProductList(products);
    document.getElementById("categoryFilter").addEventListener("change", filterProducts);
    document.getElementById("sortPrice").addEventListener("change", filterProducts);
  }

  if (cartEl) {
    renderCart();
  }

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      alert("Message sent!");
      form.reset();
    });
  }
});

function renderProduct(product) {
  return `
    <div class="product">
      <img loading="lazy" src="${product.image}" alt="${product.name}">
      <h4>${product.name}</h4>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    </div>`;
}

function renderProductList(productList) {
  const list = document.getElementById("product-list");
  list.innerHTML = productList.map(renderProduct).join("");
}

function filterProducts() {
  let filtered = [...products];
  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortPrice").value;

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProductList(filtered);
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItems = document.getElementById("cart-items");

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("total").textContent = "Total: ₹0";
    return;
  }

  const items = cart.map(id => products.find(p => p.id === id));
  let total = 0;
  cartItems.innerHTML = items.map((item, index) => {
    total += item.price;
    return `
      <div class="product">
        <h4>${item.name} - ₹${item.price}</h4>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>`;
  }).join("");
  document.getElementById("total").textContent = "Total: ₹" + total;
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}