function shopNow() {
    alert("Redirecting to shop page...");
}
function shopNow() {
    alert("Welcome! Browse our flower collection 🌸");
}

// Smooth scroll function
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}
function addToCart(productName) {
    alert(productName + " added to cart 🛒");
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}
function addReview() {
    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    if (name === "" || message === "") {
        alert("Please fill all fields!");
        return;
    }

    let reviewList = document.getElementById("review-list");

    let newReview = document.createElement("div");
    newReview.classList.add("review-card");

    newReview.innerHTML = `
        <h3>${name}</h3>
        <p>${message}</p>
    `;

    reviewList.appendChild(newReview);

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("message").value = "";
}
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

function sendMessage() {
    let name = document.getElementById("userName").value;
    let email = document.getElementById("userEmail").value;
    let message = document.getElementById("userMessage").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
        return;
    }

    alert("Message sent successfully! 😊");

    // Clear form
    document.getElementById("userName").value = "";
    document.getElementById("userEmail").value = "";
    document.getElementById("userMessage").value = "";
}
function addReview() {
    let name = document.getElementById("name").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || message === "") {
        alert("Please enter your name and review!");
        return;
    }

    let reviewList = document.getElementById("review-list");

    let newReview = document.createElement("div");
    newReview.classList.add("review-card");

    newReview.innerHTML = `
        <h3>${name}</h3>
        <p>${message}</p>
    `;

    reviewList.appendChild(newReview);

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("message").value = "";
}
function addReview() {
    let name = document.getElementById("name").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || message === "") {
        alert("Please enter your name and review!");
        return;
    }

    let reviewList = document.getElementById("review-list");

    let newReview = document.createElement("div");
    newReview.classList.add("review-card");

    newReview.innerHTML = `
        <h3>${name}</h3>
        <p>${message}</p>
    `;

    reviewList.appendChild(newReview);

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("message").value = "";
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Toggle Panels
function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("active");
    renderCart();
}

function toggleWishlist() {
    document.getElementById("wishlist-panel").classList.toggle("active");
    renderWishlist();
}

function toggleUser() {
    document.getElementById("user-panel").classList.toggle("active");
}

// CART FUNCTION
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCounts();
    alert(name + " added to cart!");
}

// WISHLIST FUNCTION
function addToWishlist(name) {
    wishlist.push(name);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateCounts();
    alert(name + " added to wishlist!");
}

// RENDER CART
function renderCart() {
    let list = document.getElementById("cart-items");
    let total = 0;
    list.innerHTML = "";

    cart.forEach(item => {
        total += item.price;
        list.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
    });

    document.getElementById("cart-total").innerText = total;
}

// RENDER WISHLIST
function renderWishlist() {
    let list = document.getElementById("wishlist-items");
    list.innerHTML = "";

    wishlist.forEach(item => {
        list.innerHTML += `<li>${item}</li>`;
    });
}

// USER SAVE
function saveUser() {
    let name = document.getElementById("username").value;
    localStorage.setItem("user", name);
    document.getElementById("welcome-msg").innerText = "Welcome, " + name;
}

// UPDATE COUNTS
function updateCounts() {
    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("wishlist-count").innerText = wishlist.length;
}

// LOAD ON START
window.onload = function () {
    updateCounts();
    let user = localStorage.getItem("user");
    if (user) {
        document.getElementById("welcome-msg").innerText = "Welcome, " + user;
    }
};
function shopNow() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}
function shopNow() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}