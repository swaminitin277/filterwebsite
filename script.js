const myProducts = [
    { name: "Phone", price: 500, rating: 5, category: "Electronics" },
    { name: "Laptop", price: 1000, rating: 4, category: "Electronics" },
    { name: "Headphones", price: 50, rating: 3, category: "Electronics" },
    { name: "Camera", price: 400, rating: 4, category: "Electronics" },
    { name: "Watch", price: 150, rating: 5, category: "Electronics" },
    { name: "T-Shirt", price: 20, rating: 4, category: "Fashion" },
    { name: "Jeans", price: 40, rating: 3, category: "Fashion" },
    { name: "Shoes", price: 60, rating: 5, category: "Fashion" },
    { name: "Hat", price: 15, rating: 2, category: "Fashion" },
    { name: "Jacket", price: 80, rating: 4, category: "Fashion" },
    { name: "Chair", price: 120, rating: 4, category: "Home" },
    { name: "Table", price: 200, rating: 3, category: "Home" },
    { name: "Lamp", price: 30, rating: 5, category: "Home" },
    { name: "Bed", price: 600, rating: 4, category: "Home" },
    { name: "Desk", price: 150, rating: 2, category: "Home" },
    { name: "Novel", price: 10, rating: 5, category: "Books" },
    { name: "Cookbook", price: 25, rating: 4, category: "Books" },
    { name: "Dictionary", price: 30, rating: 3, category: "Books" },
    { name: "Textbook", price: 90, rating: 2, category: "Books" },
    { name: "Comic", price: 5, rating: 5, category: "Books" }
];

const container = document.getElementById("productContainer");
const categorySelect = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortFilter");

function displayProducts() {
    container.innerHTML = "";

    let selectedCategory = categorySelect.value;
    let selectedSort = sortSelect.value;

    let filteredList = myProducts.filter(function(item) {
        if (selectedCategory === "all") return true;
        return item.category === selectedCategory;
    });

    filteredList.sort(function(a, b) {
        if (selectedSort === "price-asc") return a.price - b.price;
        if (selectedSort === "price-desc") return b.price - a.price;
        if (selectedSort === "rating-desc") return b.rating - a.rating;
        if (selectedSort === "name-asc") return a.name.localeCompare(b.name);
        if (selectedSort === "name-desc") return b.name.localeCompare(a.name);
        return 0;
    });

    for (let i = 0; i < filteredList.length; i++) {
        let product = filteredList[i];
        let card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <h3>${product.name}</h3>
            <p class="category-tag">${product.category}</p>
            <p class="rating">Rating: ${product.rating}/5</p>
            <p class="price">$${product.price}</p>
        `;
        container.appendChild(card);
    }
}

categorySelect.addEventListener("change", displayProducts);
sortSelect.addEventListener("change", displayProducts);

// Run on load
displayProducts();
