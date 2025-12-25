function showSection(id) {
    document.querySelectorAll(".section").forEach(sec =>
        sec.classList.remove("active")
    );
    document.getElementById(id).classList.add("active");
}


let products = [
    { name: "Portfolio Site", category: "web", price: 0, rating: 4.8 },
    { name: "To-Do App", category: "app", price: 10, rating: 4.5 },
    { name: "E-Commerce UI", category: "web", price: 20, rating: 4.7 }
];


function displayProducts(items) {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    items.forEach(p => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>Category: ${p.category}</p>
            <p>Price: $${p.price}</p>
            <p>⭐ ${p.rating}</p>
        `;
        container.appendChild(div);
    });
}


function filterProducts(cat) {
    displayProducts(
        cat === "all" ? products : products.filter(p => p.category === cat)
    );
}


function sortProducts(type) {
    const sorted = [...products].sort((a,b) =>
        type === "price" ? a.price - b.price : b.rating - a.rating
    );
    displayProducts(sorted);
}


function saveMessage(e) {
    e.preventDefault();
    localStorage.setItem("contact", JSON.stringify({
        name: name.value,
        email: email.value
    }));
    document.getElementById("msg").textContent = "Message saved locally!";
}


displayProducts(products);
