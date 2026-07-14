// Checkout functionality
document.addEventListener('DOMContentLoaded', () => {
    loadOrderSummary();
    setupPaymentMethodToggle();
    setupCardFormatting();
    setupFormValidation();
});

// Load order summary
function loadOrderSummary() {
    const summaryItems = document.getElementById('summaryItems');
    const summarySubtotal = document.getElementById('summarySubtotal');
    const summaryShipping = document.getElementById('summaryShipping');
    const summaryTax = document.getElementById('summaryTax');
    const summaryTotal = document.getElementById('summaryTotal');
    
    if (cart.length === 0) {
        window.location.href = 'index.html';
        return;
    }
    
    // Display items
    summaryItems.innerHTML = cart.map(item => `
        <div class="summary-item">
            <div class="summary-item-info">
                <h4>${item.name}</h4>
                <p>Cantidad: ${item.quantity}</p>
            </div>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    // Display totals
    const totals = calculateTotals();
    summarySubtotal.textContent = `$${totals.subtotal}`;
    summaryShipping.textContent = `$${totals.shipping}`;
    summaryTax.textContent = `$${totals.tax}`;
    summaryTotal.textContent = `$${totals.total}`;
}

// Setup payment method toggle
function setupPaymentMethodToggle() {
    const paymentMethods = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('cardDetails');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', (e) => {
            if (e.target.value === 'card') {
                cardDetails.style.display = 'block';
            } else {
                cardDetails.style.display = 'none';
            }
        });
    });
}

// Setup card number formatting
function setupCardFormatting() {
    const cardNumber = document.getElementById('cardNumber');
    const expiry = document.getElementById('expiry');
    const cvv = document.getElementById('cvv');
    
    if (cardNumber) {
        cardNumber.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }
    
    if (expiry) {
        expiry.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
    
    if (cvv) {
        cvv.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }
}

// Setup form validation
function setupFormValidation() {
    const form = document.getElementById('checkoutForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            processOrder();
        }
    });
}

// Validate form
function validateForm() {
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const zipCode = document.getElementById('zipCode').value.trim();
    const country = document.getElementById('country').value;
    
    if (!fullName || !email || !phone || !address || !city || !zipCode || !country) {
        alert('Por favor, completa todos los campos obligatorios');
        return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, ingresa un email válido');
        return false;
    }
    
    // Card validation if card payment is selected
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    if (paymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;
        
        if (cardNumber.length < 13 || cardNumber.length > 19) {
            alert('Número de tarjeta inválido');
            return false;
        }
        
        if (!/^\d{2}\/\d{2}$/.test(expiry)) {
            alert('Fecha de expiración inválida');
            return false;
        }
        
        if (cvv.length < 3 || cvv.length > 4) {
            alert('CVV inválido');
            return false;
        }
    }
    
    return true;
}

// Process order
function processOrder() {
    // Show loading state
    const submitBtn = document.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
    submitBtn.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // Get order data
        const orderData = {
            customer: {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value,
                city: document.getElementById('city').value,
                zipCode: document.getElementById('zipCode').value,
                country: document.getElementById('country').value
            },
            shipping: document.querySelector('input[name="shipping"]:checked').value,
            payment: document.querySelector('input[name="payment"]:checked').value,
            items: cart,
            totals: calculateTotals(),
            orderDate: new Date().toISOString(),
            orderNumber: 'ORD-' + Date.now()
        };
        
        // Save order to localStorage
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.push(orderData);
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Clear cart
        cart = [];
        saveCartToStorage();
        
        // Redirect to confirmation page
        localStorage.setItem('lastOrder', JSON.stringify(orderData));
        window.location.href = 'order-confirmation.html';
    }, 2000);
}

// Update shipping cost when method changes
document.querySelectorAll('input[name="shipping"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        const summaryShipping = document.getElementById('summaryShipping');
        const summaryTotal = document.getElementById('summaryTotal');
        
        const shippingCost = e.target.value === 'express' ? 25.00 : 10.00;
        summaryShipping.textContent = `$${shippingCost.toFixed(2)}`;
        
        // Recalculate total
        const subtotal = parseFloat(document.getElementById('summarySubtotal').textContent.replace('$', ''));
        const tax = parseFloat(document.getElementById('summaryTax').textContent.replace('$', ''));
        const total = subtotal + shippingCost + tax;
        summaryTotal.textContent = `$${total.toFixed(2)}`;
    });
});
