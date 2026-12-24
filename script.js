// ========================================
// SAMI'S LOOK - COMPLETE JAVASCRIPT
// ========================================

// 1. PRODUCT COLLECTION

const products = [

    {
        id: 1,
        name: "Elegant Floral Dress",
        brand: "Fashion Studio",
        category: "Dresses",
        subcategory: "Western Dresses",
        price: 799,
        oldPrice: 1499,
        rating: 4.5,
        colors: ["Pink", "Blue", "Black"],
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
    },

    {
        id: 2,
        name: "Stylish Handbag",
        brand: "Luxury Collection",
        category: "Handbags",
        subcategory: "Western Dresses",
        price: 599,
        oldPrice: 999,
        rating: 4.6,
        colors: ["Black", "Brown", "White"],
        sizes: [],
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },

    {
        id: 3,
        name: "Classic Sneakers",
        brand: "Urban Style",
        category: "Shoes",
        price: 999,
        oldPrice: 1599,
        rating: 4.4,
        colors: ["White", "Black"],
        sizes: ["6", "7", "8", "9"],
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },

    {
        id: 4,
        name: "Fashion Sunglasses",
        brand: "Style Studio",
        category: "Sunglasses",
        price: 399,
        oldPrice: 799,
        rating: 4.3,
        colors: ["Black", "Brown"],
        sizes: [],
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },

    {
        id: 5,
        name: "Women's Party Dress",
        brand: "Fashion Studio",
        category: "Dresses",
        price: 899,
        oldPrice: 1799,
        rating: 4.7,
        colors: ["Red", "Black", "Blue"],
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
    },

    {
        id: 6,
        name: "Casual Women's Shoes",
        brand: "Urban Collection",
        category: "Shoes",
        price: 699,
        oldPrice: 1299,
        rating: 4.2,
        colors: ["White", "Pink"],
        sizes: ["6", "7", "8", "9"],
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
    },

    {
        id: 7,
        name: "Premium Shoulder Bag",
        brand: "Luxury Collection",
        category: "Handbags",
        price: 799,
        oldPrice: 1499,
        rating: 4.5,
        colors: ["Black", "Cream"],
        sizes: [],
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600"
    },

    {
        id: 8,
        name: "Trendy Sunglasses",
        brand: "Style Studio",
        category: "Sunglasses",
        price: 499,
        oldPrice: 999,
        rating: 4.4,
        colors: ["Black", "Brown"],
        sizes: [],
        image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=600"
    }

];


// 2. CART COLLECTION

let cart = [];

let selectedCategory = "All";


// 3. START SHOPPING

function startShopping() {

    document.getElementById("welcome-page").style.display = "none";

    document.getElementById("shop-app").style.display = "block";

    showProducts();

}


// 4. DISPLAY PRODUCTS

function displayProducts(list = products) {

    const container = document.getElementById("products");

    if (!container) return;

    if (list.length === 0) {

        container.innerHTML = "<h3>No products found!</h3>";

        return;

    }

    container.innerHTML = list.map(product => {

        const discount = Math.round(
            ((product.oldPrice - product.price) / product.oldPrice) * 100
        );

        return `

        <div class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.src='https://placehold.co/400x400?text=Product'"
            >

            <h3>${product.name}</h3>

            <p>${product.brand}</p>

            <p>⭐ ${product.rating} / 5</p>

            <p class="price">

                ₹${product.price}

                <del>₹${product.oldPrice}</del>

            </p>

            <p>${discount}% OFF</p>

            <p>Available Colours: ${product.colors.join(", ")}</p>

            ${product.sizes.length > 0
                ? `
                <label>Choose Size:</label>

                <select id="size-${product.id}">

                    ${product.sizes.map(size =>
                    `<option value="${size}">${size}</option>`
                ).join("")}

                </select>
                `
                : ""
            }

            <label>Choose Colour:</label>

            <select id="color-${product.id}">

                ${product.colors.map(color =>
                `<option value="${color}">${color}</option>`
            ).join("")}

            </select>

            <br><br>

            <button onclick="addToCart(${product.id})">

                Add to Cart

            </button>

            <button
                class="buy-button"
                onclick="buyNow(${product.id})"
            >

                Buy Now

            </button>

        </div>

        `;

    }).join("");

}


// 5. SHOW PRODUCTS

function showProducts() {

    document.getElementById("products-section").style.display = "block";

    document.getElementById("cart-section").style.display = "none";

    document.getElementById("checkout-section").style.display = "none";

    selectedCategory = "All";

    displayProducts(products);

}


// 6. SEARCH PRODUCTS

function searchProducts() {

    const searchInput =
        document.getElementById("search-input") ||
        document.getElementById("searchInput");

    if (!searchInput) return;

    const searchText = searchInput.value.toLowerCase();

    const filtered = products.filter(product => {

        return (

            product.name.toLowerCase().includes(searchText) ||

            product.category.toLowerCase().includes(searchText) ||

            product.brand.toLowerCase().includes(searchText)

        );

    });

    displayProducts(filtered);

}


// 7. FILTER PRODUCTS

function filterProducts(category) {

    selectedCategory = category;

    if (category === "All") {

        displayProducts(products);

    } else {

        const filtered = products.filter(product =>

            product.category === category

        );

        displayProducts(filtered);

    }

}


// 8. ADD TO CART

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const color = document.getElementById(`color-${id}`).value;

    const sizeElement = document.getElementById(`size-${id}`);

    const size = sizeElement ? sizeElement.value : "N/A";

    const existingItem = cart.find(item =>

        item.id === id &&

        item.color === color &&

        item.size === size

    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            ...product,

            color: color,

            size: size,

            quantity: 1

        });

    }

    updateCart();

    showNotification("Product added to cart!");

}


// 9. UPDATE CART

function updateCart() {

    const cartCount = document.getElementById("cart-count");

    const totalItems = cart.reduce((total, item) =>

        total + item.quantity, 0

    );

    if (cartCount) {

        cartCount.innerText = totalItems;

    }

    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty!</p>";

    } else {

        cartItems.innerHTML = cart.map(item => `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    width="80"
                >

                <h3>${item.name}</h3>

                <p>Colour: ${item.color}</p>

                <p>Size: ${item.size}</p>

                <p>Price: ₹${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <p>Subtotal: ₹${item.price * item.quantity}</p>

                <button onclick="changeQuantity(${item.id}, '${item.color}', '${item.size}', -1)">

                    -

                </button>

                <button onclick="changeQuantity(${item.id}, '${item.color}', '${item.size}', 1)">

                    +

                </button>

                <button onclick="removeFromCart(${item.id}, '${item.color}', '${item.size}')">

                    Remove

                </button>

            </div>

            <hr>

        `).join("");

    }

    const total = cart.reduce((sum, item) =>

        sum + item.price * item.quantity, 0

    );

    document.getElementById("cart-total").innerText = total;

}


// 10. CHANGE QUANTITY

function changeQuantity(id, color, size, amount) {

    const item = cart.find(product =>

        product.id === id &&

        product.color === color &&

        product.size === size

    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(product => product !== item);

    }

    updateCart();

}


// 11. REMOVE PRODUCT

function removeFromCart(id, color, size) {

    cart = cart.filter(item =>

        !(item.id === id &&

            item.color === color &&

            item.size === size)

    );

    updateCart();

    showNotification("Product removed!");

}


// 12. SHOW CART

function showCart() {

    document.getElementById("products-section").style.display = "none";

    document.getElementById("cart-section").style.display = "block";

    document.getElementById("checkout-section").style.display = "none";

    updateCart();

}


// 13. BUY NOW

function buyNow(id) {

    addToCart(id);

    checkout();

}


// 14. CHECKOUT

function checkout() {

    if (cart.length === 0) {

        showNotification("Your cart is empty!");

        return;

    }

    document.getElementById("products-section").style.display = "none";

    document.getElementById("cart-section").style.display = "none";

    document.getElementById("checkout-section").style.display = "block";

    const summary = document.getElementById("checkout-summary");

    const total = cart.reduce((sum, item) =>

        sum + item.price * item.quantity, 0

    );

    summary.innerHTML = `

        <h3>Order Summary</h3>

        ${cart.map(item => `

            <p>

                ${item.name} × ${item.quantity}

                = ₹${item.price * item.quantity}

            </p>

        `).join("")}

        <h3>Total Amount: ₹${total}</h3>

    `;

}


// 15. PLACE ORDER
// 15. PLACE ORDER THROUGH WHATSAPP

function placeOrder() {

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    if (!name || !phone || !address) {
        alert("Please fill all details!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Enter a valid 10-digit mobile number!");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    let message = `
🛍️ SAMI'S LOOK - NEW ORDER!

Customer Name: ${name}
Customer Phone: ${phone}

Delivery Address: ${address}

ORDER DETAILS:
`;

    cart.forEach(item => {

        message += `
${item.name}
Colour: ${item.color}
Size: ${item.size}
Quantity: ${item.quantity}
Price: ₹${item.price * item.quantity}
`;

    });

    message += `
TOTAL AMOUNT: ₹${total}

Thank you for shopping with SAMI'S LOOK ❤️
`;

    const storeNumber = "91YOUR_NUMBER_HERE";

    const whatsappURL =
        "https://wa.me/" + storeNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

}

// 16. NOTIFICATION

function showNotification(message) {

    let notification = document.getElementById("notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "notification";

        document.body.appendChild(notification);

    }

    notification.innerHTML = `
        <span>✓</span> ${message}
        <br>
        <small>Continue Shopping with Sami's Look ❤️</small>
    `;

    notification.style.display = "block";

    notification.style.position = "fixed";

    notification.style.top = "20px";

    notification.style.right = "20px";

    notification.style.zIndex = "9999";

    notification.style.background = "#222";

    notification.style.color = "white";

    notification.style.padding = "15px 22px";

    notification.style.borderRadius = "10px";

    notification.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";

    setTimeout(() => {

        notification.style.display = "none";

    }, 2500);

}


// 17. INITIAL DISPLAY

document.addEventListener("DOMContentLoaded", function () {

    displayProducts(products);

    updateCart();

});

// CLOSE DRESS NOTIFICATION

function closeDressCategories() {

    document.getElementById("dress-notification")
        .style.display = "none";

}


// SHOW SELECTED DRESS SUBCATEGORY

function showDressProducts(subcategory) {

    document.getElementById("dress-notification")
        .style.display = "none";

    document.getElementById("products-section")
        .style.display = "block";

    document.getElementById("cart-section")
        .style.display = "none";

    document.getElementById("checkout-section")
        .style.display = "none";

    const filtered = products.filter(product =>
        product.category === "Dresses" &&
        product.subcategory === subcategory
    );

    displayProducts(filtered);

    document.querySelector(".section-heading h2").innerText =
        subcategory.toUpperCase() + " COLLECTION";

    document.getElementById("products-section")
        .scrollIntoView({ behavior: "smooth" });

}

// NEWSLETTER SUBSCRIPTION

function subscribeNewsletter() {

    const email = document.getElementById("newsletter-email").value.trim();

    const message = document.getElementById("newsletter-message");

    if (!email) {

        message.innerText = "Please enter your email!";

        return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        message.innerText = "Please enter a valid email!";

        return;

    }

    message.innerText = "Thank you for joining SAMI'S LOOK! ❤️";

    document.getElementById("newsletter-email").value = "";

}