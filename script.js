// Nav menu functionality
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// --- Admin Login Logic ---
const adminLoginForm = document.getElementById('admin-login-form');
if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (user === 'admin' && pass === '1234') { 
            alert('Login Successful!');
            window.location.href = 'admin-dashboard.html';
        } else {
            alert('Invalid Username or Password!');
        }
    });
}

// --- Admin Add Product Logic ---
const productForm = document.getElementById('product-form');
if (productForm) {
    productForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const productData = {
            name: document.getElementById('product-name').value,
            price: document.getElementById('product-price').value,
            image_path: document.getElementById('image-path').value
        };

        try {
            const response = await fetch('http://localhost:3000/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData)
            });

            if (response.ok) {
                alert('Product added successfully!');
                productForm.reset();
            } else {
                alert('Failed to add product.');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    });
}

// --- Cart functionality ---
let cart = JSON.parse(localStorage.getItem('vinuFloraCart')) || [];

function saveCart() {
    localStorage.setItem('vinuFloraCart', JSON.stringify(cart));
}

function addToCart(product) {
    const existing = cart.find(item => item.name === product.name);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    alert(`${product.name} added to cart!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
}

// Fetch products from Backend
async function fetchProducts() {
    try {
        const response = await fetch('http://localhost:3000/api/products');
        const products = await response.json();
        
        const productContainer = document.querySelector('.product-grid');
        if (!productContainer) return;

        productContainer.innerHTML = ''; 

        products.forEach(product => {
            const productObj = { 
                name: product.name, 
                price: parseFloat(product.price), 
                image: product.image_path 
            };
            const productStr = JSON.stringify(productObj).replace(/"/g, "'");

            productContainer.innerHTML += `
                <div class="product-card">
                    <img src="${product.image_path}" alt="${product.name}">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p class="price">$${product.price}</p>
                        <button class="btn add-to-cart" onclick="addToCart(${productStr})">Add to Cart</button>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error('Error fetching products:', error);
    }
}

// Display Cart items
function displayCart() {
    const cartContainer = document.getElementById('cart-items');
    const subtotalElement = document.getElementById('subtotal-amount');
    const totalElement = document.getElementById('cart-total');
    if (!cartContainer || !subtotalElement || !totalElement) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="empty-msg">Your cart is empty. <a href="shop.html">Browse flowers</a></div>';
        subtotalElement.textContent = '$0.00';
        totalElement.textContent = '$0.00';
        return;
    }

    let html = '';
    cart.forEach((item, index) => {
        html += `
            <div class="cart-item">
                <div class="item-details">
                    <img src="${item.image}" alt="${item.name}" style="width:50px;">
                    <div><h4>${item.name}</h4><p>$${item.price.toFixed(2)}</p></div>
                </div>
                <div>${item.quantity}</div>
                <button class="btn remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });
    cartContainer.innerHTML = html;
    subtotalElement.textContent = `$${getCartTotal()}`;
    totalElement.textContent = `$${getCartTotal()}`;
}

// Checkout Form Submission
const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Order placed successfully!');
        cart = [];
        saveCart();
        window.location.href = 'index.html';
    });
}

// Initializing
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.product-grid')) fetchProducts();
    if (document.getElementById('cart-items')) displayCart();
});