/*************** PRODUCT DATA *****************/
const products = [
    { id: 1, name: "Men T-Shirt", category: "Mens Wear", price: 499 },
    { id: 2, name: "Women Kurti", category: "Womens Wear", price: 899 },
    { id: 3, name: "Kids Dress", category: "Kids Wear", price: 699 },
    { id: 4, name: "Running Shoes", category: "foot Wear", price: 1999 },
    { id: 5, name: "Wall Decor", category: "home decor", price: 1299 },
    { id: 6, name: "Face Wash", category: "health & personal care", price: 299 }
];

/*************** CART (LOCAL STORAGE) *****************/
let cart = JSON.parse(localStorage.getItem("makeme-cart")) || [];

const cartText = document.querySelector(".carting");
updateCartCount();

function updateCartCount() {
    cartText.innerText = `Cart (${cart.length})`;
}

function addToCart(productName) {
    const item = products.find(p => p.name === productName);
    cart.push(item);
    localStorage.setItem("makeme-cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${productName} added to cart`);
}

/*************** SEARCH FUNCTION *****************/
const searchInput = document.querySelector(".searching-box");
const searchBtn = document.querySelector(".search-icon");

searchBtn.addEventListener("click", () => {
    const value = searchInput.value.toLowerCase().trim();
    if (!value) {
        alert("Please enter product name");
        return;
    }

    const result = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );

    if (result.length === 0) {
        alert("No product found");
    } else {
        alert(`Found: ${result.map(p => p.name).join(", ")}`);
    }
});

/*************** CATEGORY CLICK (SEE MORE) *****************/
const seeMoreBtns = document.querySelectorAll(".p-see");

seeMoreBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const category = btn.previousElementSibling.previousElementSibling.innerText;
        const filtered = products.filter(p => p.category === category);

        if (filtered.length === 0) {
            alert("Products coming soon 🚀");
        } else {
            alert(
                `${category}:\n` +
                filtered.map(p => `${p.name} - ₹${p.price}`).join("\n")
            );
        }
    });
});

/*************** HERO SECTION AUTO MESSAGE *****************/
setTimeout(() => {
    const heroMsg = document.querySelector(".hero-msg");
    heroMsg.innerText = "Welcome to MaKeMe – Smart Shopping Starts Here 🛍️";
}, 3000);

/*************** BACK TO TOP *****************/
document.querySelector(".foot-panel1").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/*************** SIGN IN / ORDERS *****************/
document.querySelectorAll(".nav-signin").forEach(item => {
    item.addEventListener("click", () => {
        alert("Login / Orders page coming soon 🔐");
    });
});

/*************** CART ICON CLICK *****************/
document.querySelector(".nav-cart").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty");
    } else {
        alert(
            "Cart Items:\n" +
            cart.map(i => `${i.name} - ₹${i.price}`).join("\n")
        );
    }
});
