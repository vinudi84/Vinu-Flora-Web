const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Cart functionality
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

function displayCart() {
    const cartContainer = document.getElementById('cart-items');
    const subtotalElement = document.getElementById('subtotal-amount');
    const totalElement = document.getElementById('cart-total');
    if (!cartContainer || !subtotalElement || !totalElement) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="empty-msg">Your cart is currently empty. <a href="shop.html">Go shopping?</a></div>';
        subtotalElement.textContent = '$0.00';
        totalElement.textContent = '$0.00';
        return;
    }

    let html = '';
    cart.forEach((item, index) => {
        html += `
            <div class="cart-item">
                <div class="item-details">
                    <div class="item-top">
                        <img src="${item.image}" alt="${item.name}">
                        <div>
                            <h4>${item.name}</h4>
                            <p>$${item.price.toFixed(2)} each</p>
                        </div>
                    </div>
                </div>
                <div>$${item.price.toFixed(2)}</div>
                <div>${item.quantity}</div>
                <div class="item-actions">
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                    <button class="btn remove-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `;
    });

    cartContainer.innerHTML = html;
    subtotalElement.textContent = `$${getCartTotal()}`;
    totalElement.textContent = `$${getCartTotal()}`;
}

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            navLinks.classList.remove('active');
        }
    });
}

// Use event delegation for Add to Cart buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart')) {
        e.preventDefault();
        const button = e.target;
        const productCard = button.closest('.product-card');
        
        if (!productCard) {
            alert('Error: Could not find product card');
            return;
        }
        
        const productName = button.dataset.product;
        const priceElement = productCard.querySelector('.price');
        const productImage = productCard.querySelector('img');
        
        if (!productName || !priceElement || !productImage) {
            console.log('Missing: name=', productName, 'price=', priceElement, 'img=', productImage);
            alert('Error: Missing product information');
            return;
        }
        
        const productPrice = parseFloat(priceElement.textContent.replace('$', '').trim());
        const imageUrl = productImage.src;
        
        if (isNaN(productPrice)) {
            alert('Error: Invalid price');
            return;
        }
        
        const product = { 
            name: productName, 
            price: productPrice, 
            image: imageUrl 
        };
        
        addToCart(product);
    }
});

// Also attach to buttons on page load as backup
document.addEventListener('DOMContentLoaded', () => {
    const addButtons = document.querySelectorAll('.add-to-cart');
    addButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const productCard = button.closest('.product-card');
            if (!productCard) return;
            
            const productName = button.dataset.product;
            const priceElement = productCard.querySelector('.price');
            const productImage = productCard.querySelector('img');
            
            if (!productName || !priceElement || !productImage) return;
            
            const productPrice = parseFloat(priceElement.textContent.replace('$', '').trim());
            const imageUrl = productImage.src;
            
            if (isNaN(productPrice)) return;
            
            const product = { 
                name: productName, 
                price: productPrice, 
                image: imageUrl 
            };
            
            addToCart(product);
        });
    });
});

function displayCheckoutSummary() {
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');
    const checkoutTotalFinal = document.getElementById('checkout-total-final');
    if (!checkoutItems || !checkoutTotal) return;

    if (cart.length === 0) {
        checkoutItems.innerHTML = '<div class="empty-msg">No items in your cart. <a href="shop.html">Browse bouquets</a>.</div>';
        checkoutTotal.textContent = '$0.00';
        if (checkoutTotalFinal) checkoutTotalFinal.textContent = '$0.00';
        return;
    }

    let html = '';
    cart.forEach(item => {
        html += `
            <div class="checkout-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>${item.quantity} x $${item.price.toFixed(2)}</p>
                </div>
                <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
        `;
    });
    checkoutItems.innerHTML = html;
    checkoutTotal.textContent = `$${getCartTotal()}`;
    if (checkoutTotalFinal) checkoutTotalFinal.textContent = `$${getCartTotal()}`;
}

// Display checkout summary on checkout page
if (document.getElementById('checkout-items')) {
    displayCheckoutSummary();
}

// Checkout form submission
const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(checkoutForm);
        const name = formData.get('name');
        const address = formData.get('address');
        const phone = formData.get('phone');

        if (!name || !address || !phone) {
            alert('Please fill in all fields.');
            return;
        }

        if (cart.length === 0) {
            alert('Your cart is empty.');
            return;
        }

        alert(`Thank you, ${name}! Your order has been placed. We'll deliver to ${address}.`);
        cart = [];
        saveCart();
        window.location.href = 'index.html';
    });
}

// Checkout button functionality (for cart page)
const checkoutBtn = document.querySelector('.checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            window.location.href = 'checkout.html';
        } else {
            alert('Your cart is empty.');
        }
    });
}

// Admin dashboard functionality
const adminNavLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

if (adminNavLinks.length > 0) {
    adminNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const sectionId = link.dataset.section;
            if (!sectionId) return;

            e.preventDefault();

            // Remove active class from all links and sections
            adminNavLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked link and corresponding section
            link.classList.add('active');
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
}

// Product form submission
const productForm = document.getElementById('product-form');
if (productForm) {
    productForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const productName = document.getElementById('product-name').value;
        const productPrice = document.getElementById('product-price').value;
        const productDescription = document.getElementById('product-description').value;

        if (!productName || !productPrice) {
            alert('Please fill in all required fields.');
            return;
        }

        const tableBody = document.getElementById('products-table-body');
        const rowCount = tableBody.rows.length + 1;

        const newRow = tableBody.insertRow();
        newRow.innerHTML = `
            <td>${rowCount}</td>
            <td>${productName}</td>
            <td>$${parseFloat(productPrice).toFixed(2)}</td>
            <td>${productDescription}</td>
            <td><button class="btn delete-btn" onclick="deleteProduct(this)">Delete</button></td>
        `;

        productForm.reset();
        alert('Product added successfully!');

        // Update total products count
        updateDashboardStats();
    });
}

function deleteProduct(button) {
    if (confirm('Are you sure you want to delete this product?')) {
        button.closest('tr').remove();
        updateDashboardStats();
    }
}

function updateOrderStatus(button) {
    const statusCell = button.closest('tr').querySelector('.status');
    const statuses = ['pending', 'processing', 'completed'];
    const currentStatus = statusCell.className.split(' ')[1];
    const currentIndex = statuses.indexOf(currentStatus);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];

    statusCell.className = `status ${nextStatus}`;
    statusCell.textContent = nextStatus.charAt(0).toUpperCase() + nextStatus.slice(1);
}

function updateDashboardStats() {
    const productsTable = document.getElementById('products-table-body');
    const ordersTable = document.getElementById('orders-table-body');

    const totalProducts = productsTable ? productsTable.rows.length : 0;
    const totalOrders = ordersTable ? ordersTable.rows.length : 0;

    let totalRevenue = 0;
    if (ordersTable) {
        Array.from(ordersTable.rows).forEach(row => {
            const totalCell = row.cells[3].textContent;
            const amount = parseFloat(totalCell.replace('$', ''));
            if (!isNaN(amount)) {
                totalRevenue += amount;
            }
        });
    }

    const totalProductsElement = document.getElementById('total-products');
    const totalOrdersElement = document.getElementById('total-orders');
    const totalRevenueElement = document.getElementById('total-revenue');

    if (totalProductsElement) totalProductsElement.textContent = totalProducts;
    if (totalOrdersElement) totalOrdersElement.textContent = totalOrders;
    if (totalRevenueElement) totalRevenueElement.textContent = `$${totalRevenue.toFixed(2)}`;
}

// Initialize dashboard stats on load
document.addEventListener('DOMContentLoaded', () => {
    updateDashboardStats();
});
