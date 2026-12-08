
let allProducts = [];
let selectedCategory = "All";

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");
const resultCount = document.getElementById("result-count");
const statusMessage = document.getElementById("status");

// Load products from JSON
async function loadProducts() {
    statusMessage.textContent = "Loading products...";

    try {
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error("Unable to load product data.");
        }

        allProducts = await response.json();

        statusMessage.textContent = "";
        displayProducts();

    } catch (error) {
        productGrid.innerHTML = "";
        resultCount.textContent = "Showing 0 products";
        statusMessage.textContent =
            "Sorry, products could not be loaded. Please try again.";
        console.error("Product loading error:", error);
    }
}

// Display product cards
function displayProducts() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredProducts = allProducts.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category.toLowerCase() === selectedCategory.toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    resultCount.textContent =
        `Showing ${filteredProducts.length} products`;

    if (filteredProducts.length === 0) {
        statusMessage.textContent = "No matching products found.";
        return;
    }

    statusMessage.textContent = "";

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = `Category: ${product.category}`;

        const price = document.createElement("p");
        price.textContent = `Price: ${product.price.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        })}`;

        const button = document.createElement("button");
        button.type = "button";

        if (product.inStock) {
            button.textContent = "Add to cart";
            button.addEventListener("click", () => {
                addToCart(product);
            });
        } else {
            button.textContent = "Out of Stock";
            button.disabled = true;
        }

        card.append(image, name, category, price, button);
        productGrid.appendChild(card);
    });
}

// Search products
searchInput.addEventListener("input", displayProducts);

// Filter products by category
filterButtons.addEventListener("click", event => {
    if (event.target.tagName !== "BUTTON") {
        return;
    }

    selectedCategory = event.target.textContent.trim();

    displayProducts();
});

// Start loading products
loadProducts();
