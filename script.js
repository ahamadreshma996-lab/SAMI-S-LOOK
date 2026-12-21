const products = [
    {
        id: 1,
        name: "Elegant Fashion Dress",
        price: 599,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
    },
    {
        id: 2,
        name: "Stylish Women's Outfit",
        price: 699,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
    },
    {
        id: 3,
        name: "Casual Fashion Look",
        price: 499,
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600"
    },
    {
        id: 4,
        name: "Trendy Summer Outfit",
        price: 599,
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600"
    },
    {
        id: 5,
        name: "Modern Women's Style",
        price: 799,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600"
    },
    {
        id: 6,
        name: "Beautiful Party Wear",
        price: 899,
        image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=600"
    }
];

let cart = [];

function displayProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
            <button class="buy-button" onclick="buyNow(${product.id})">Buy Now</button>
        </div>
    `).join("");
}

function showProducts() {
    document.getElementById("products-section").style.display = "block";
    document.getElementById("cart-section").style.display = "none";
    document.getElementById("checkout-section").style.display = "none";
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCartCount();
    showNotification();
}

function showNotification() {
    const notification = document.getElementById("notification");

    notification.style.display = "block";

    clearTimeout(window.notificationTimer);

    window.notificationTimer = setTimeout(() => {
        notification.style.display = "none";
    }, 3500);
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cart-count").innerText = count;
}

function showCart() {
    document.getElementById("products-section").style.display = "none";
    document.getElementById("cart-section").style.display = "block";
    document.getElementById("checkout-section").style.display = "none";

    const container = document.getElementById("cart-items");

    if (cart.length === 0) {
        container.innerHTML = "<h3>Your cart is empty!</h3>";
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>₹${item.price}</span>
                <span>Quantity: ${item.quantity}</span>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join("");
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById("cart-total").innerText = "Total: ₹" + total;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartCount();
    showCart();
}

function buyNow(id) {
    const product = products.find(item => item.id === id);

    cart = [{...product, quantity: 1}];

    updateCartCount();
    checkout();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("products-section").style.display = "none";
    document.getElementById("cart-section").style.display = "none";
    document.getElementById("checkout-section").style.display = "block";

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById("checkout-summary").innerHTML = `
        <h3>Order Total: ₹${total}</h3>
    `;
}

function placeOrder() {
    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    if (!name || !phone || !address) {
        alert("Please fill in all delivery details.");
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    alert("Thank you, " + name + "! Your demo order has been placed with Sami's Look.");

    cart = [];
    updateCartCount();
    showProducts();
}

displayProducts();