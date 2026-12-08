
let cart = [];

// Add a product to the cart
function addToCart(product) {
    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    renderCart();
}

// Remove one quantity of a product from the cart
function removeFromCart(productId) {
    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.quantity--;

        if (existingProduct.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
    }

    renderCart();
}

// Calculate the total cart price
function getCartTotal() {
    return cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);
}

function renderCart() {
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    const cartItems = document.getElementById("cart-items");

    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = getCartTotal().toFixed(2);

    cartItems.innerHTML = "";

    cart.forEach(item => {
        const product = document.createElement("p");

        product.textContent =
            `${item.name} × ${item.quantity} — ₹${(item.price * item.quantity).toFixed(2)}`;

        cartItems.appendChild(product);
    });
}
// Initial cart display
renderCart();
