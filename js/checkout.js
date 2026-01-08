// ============================================
// TIMELESS - CHECKOUT PAGE JAVASCRIPT
// ============================================

let checkoutData = {};
let selectedShippingMethod = 'standard';
const TAX_RATE = 0.08; // 8% sales tax

document.addEventListener('DOMContentLoaded', () => {
    initCheckoutPage();
});

function initCheckoutPage() {
    // Check if cart is empty
    if (cart.isEmpty()) {
        window.location.href = 'cart.html';
        return;
    }
    
    // Load checkout data from session storage
    loadCheckoutData();
    
    // Initialize components
    renderOrderSummary();
    initPromoCode();
    initShippingOptions();
    initFormValidation();
    initPaymentFormatting();
    
    // Set up event listeners
    document.getElementById('complete-order-btn')?.addEventListener('click', handleCompleteOrder);
}

function loadCheckoutData() {
    const stored = sessionStorage.getItem('checkout_data');
    if (stored) {
        checkoutData = JSON.parse(stored);
        selectedShippingMethod = checkoutData.shippingMethod || 'standard';
        
        // Select the shipping method radio
        const radio = document.querySelector(`input[name="shipping"][value="${selectedShippingMethod}"]`);
        if (radio) radio.checked = true;
    }
}

function renderOrderSummary() {
    const summaryItems = document.getElementById('summary-items');
    
    if (!summaryItems) {
        console.error('Summary items container not found');
        return;
    }
    
    // Render cart items
    summaryItems.innerHTML = cart.items.map(item => {
        // Get the display values, handling both regular and custom items
        const itemName = item.name || 'Product';
        const itemImage = item.image || '../images/placeholder.jpg';
        const itemSize = item.size || 'Standard';
        const itemFrame = item.frame || 'No Frame';
        const itemFinish = item.finish || 'Matte';
        const itemPrice = item.price || 0;
        const itemQuantity = item.quantity || 1;
        
        // Build options string
        let optionsText = `${itemSize} • ${itemFrame}`;
        if (itemFinish) {
            optionsText += ` • ${itemFinish}`;
        }
        if (item.customization) {
            optionsText += ` • Custom Text`;
        }
        
        return `
            <div class="summary-item">
                <div class="summary-item-image">
                    <img src="${itemImage}" alt="${itemName}" onerror="this.src='../images/placeholder.jpg'">
                    <span class="summary-item-quantity">${itemQuantity}</span>
                </div>
                <div class="summary-item-details">
                    <div class="summary-item-name">${itemName}</div>
                    <div class="summary-item-options">${optionsText}</div>
                    <div class="summary-item-price">${formatPrice(itemPrice * itemQuantity)}</div>
                </div>
            </div>
        `;
    }).join('');
    
    // Update totals
    updateCheckoutTotals();
}

function updateCheckoutTotals() {
    const subtotal = cart.getSubtotal();
    const discountCode = checkoutData.discountCode || null;
    const discount = discountCode ? cart.getDiscountAmount(discountCode) : 0;
    const shipping = cart.getShippingCost(selectedShippingMethod, discountCode);
    const subtotalAfterDiscount = subtotal - discount;
    const tax = subtotalAfterDiscount * TAX_RATE;
    const total = subtotalAfterDiscount + shipping + tax;
    
    // Update displays with error checking
    const subtotalEl = document.getElementById('checkout-subtotal');
    const shippingEl = document.getElementById('checkout-shipping');
    const taxEl = document.getElementById('checkout-tax');
    const totalEl = document.getElementById('checkout-total');
    
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
    if (taxEl) taxEl.textContent = formatPrice(tax);
    if (totalEl) totalEl.textContent = formatPrice(total);
    
    // Update discount row
    const discountRow = document.getElementById('discount-row');
    const discountEl = document.getElementById('checkout-discount');
    
    if (discount > 0 && discountRow && discountEl) {
        discountRow.style.display = 'flex';
        discountEl.textContent = `-${formatPrice(discount)}`;
    } else if (discountRow) {
        discountRow.style.display = 'none';
    }
    
    // Update standard shipping price display
    const standardPrice = document.getElementById('standard-shipping-price');
    if (standardPrice) {
        const standardShippingCost = cart.getShippingCost('standard', discountCode);
        standardPrice.textContent = standardShippingCost === 0 ? 'FREE' : formatPrice(standardShippingCost);
    }
    
    // Store for order completion
    checkoutData.subtotal = subtotal;
    checkoutData.discount = discount;
    checkoutData.shipping = shipping;
    checkoutData.tax = tax;
    checkoutData.total = total;
    
    console.log('Checkout totals updated:', { subtotal, discount, shipping, tax, total });
}

function initPromoCode() {
    const promoToggle = document.getElementById('promo-toggle');
    const promoWrapper = document.getElementById('promo-input-wrapper');
    const applyBtn = document.getElementById('apply-promo-btn');
    const input = document.getElementById('checkout-promo-code');
    
    promoToggle?.addEventListener('click', () => {
        promoToggle.classList.toggle('active');
        promoWrapper.classList.toggle('active');
    });
    
    applyBtn?.addEventListener('click', () => {
        const code = input.value.trim();
        if (!code) {
            showPromoMessage('Please enter a promo code', 'error');
            return;
        }
        
        const result = cart.applyDiscount(code);
        
        if (result.success) {
            checkoutData.discountCode = code;
            sessionStorage.setItem('checkout_data', JSON.stringify(checkoutData));
            showPromoMessage(result.message, 'success');
            updateCheckoutTotals();
        } else {
            showPromoMessage(result.message, 'error');
        }
    });
    
    input?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            applyBtn.click();
        }
    });
}

function showPromoMessage(text, type) {
    const message = document.getElementById('promo-message');
    message.textContent = text;
    message.className = `promo-message ${type}`;
}

function initShippingOptions() {
    const shippingInputs = document.querySelectorAll('input[name="shipping"]');
    
    shippingInputs.forEach(input => {
        input.addEventListener('change', () => {
            selectedShippingMethod = input.value;
            checkoutData.shippingMethod = selectedShippingMethod;
            sessionStorage.setItem('checkout_data', JSON.stringify(checkoutData));
            updateCheckoutTotals();
        });
    });
}

function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            // Add focus class to parent for styling
            input.addEventListener('focus', () => {
                input.closest('.form-group')?.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                input.closest('.form-group')?.classList.remove('focused');
                validateField(input);
            });
            
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    validateField(input);
                }
                // Add valid class when field has content
                if (input.value.trim()) {
                    input.classList.add('has-value');
                } else {
                    input.classList.remove('has-value');
                }
            });
        });
    });
    
    // Also handle email input outside forms
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('focus', () => {
            emailInput.closest('.form-group')?.classList.add('focused');
        });
        emailInput.addEventListener('blur', () => {
            emailInput.closest('.form-group')?.classList.remove('focused');
            validateField(emailInput);
        });
        emailInput.addEventListener('input', () => {
            if (emailInput.classList.contains('error')) {
                validateField(emailInput);
            }
        });
    }
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Required field check
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation (flexible - accepts international formats)
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\-\+\(\)]{8,20}$/;
        if (!phoneRegex.test(value.replace(/\s/g, ''))) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    // ZIP/Postal code validation (flexible - accepts international formats)
    if (field.id === 'zip' && value) {
        const zipRegex = /^[\w\d\s\-]{3,10}$/;
        if (!zipRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid postal code';
        }
    }
    
    // Display validation result
    if (!isValid) {
        field.classList.add('error');
        field.classList.remove('valid');
        showFieldError(field, errorMessage);
    } else {
        field.classList.remove('error');
        if (value) {
            field.classList.add('valid');
        } else {
            field.classList.remove('valid');
        }
        removeFieldError(field);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    removeFieldError(field);
    const error = document.createElement('div');
    error.className = 'field-error';
    error.textContent = message;
    // Append to form-group, not input parent (which might be input-wrapper)
    const formGroup = field.closest('.form-group');
    if (formGroup) {
        formGroup.appendChild(error);
    } else {
        field.parentElement.appendChild(error);
    }
}

function removeFieldError(field) {
    const formGroup = field.closest('.form-group');
    const error = formGroup?.querySelector('.field-error') || field.parentElement.querySelector('.field-error');
    if (error) error.remove();
}

function initPaymentFormatting() {
    const cardNumber = document.getElementById('card-number');
    const expiry = document.getElementById('expiry');
    const cvv = document.getElementById('cvv');
    
    // Format card number
    cardNumber?.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
    
    // Format expiry date
    expiry?.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + ' / ' + value.slice(2, 4);
        }
        e.target.value = value;
    });
    
    // Restrict CVV to numbers only
    cvv?.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '');
    });
}

function handleCompleteOrder(e) {
    e.preventDefault();
    
    const btn = document.getElementById('complete-order-btn');
    
    // Validate shipping form only (payment is optional)
    const isShippingValid = validateForm('shipping-form');
    const email = document.getElementById('email')?.value.trim();
    
    // Validate email separately
    const emailInput = document.getElementById('email');
    let isEmailValid = true;
    if (!email) {
        isEmailValid = false;
        if (emailInput) {
            emailInput.classList.add('error');
            showFieldError(emailInput, 'Email address is required');
            // Add shake animation
            emailInput.closest('.form-group')?.classList.add('shake');
            setTimeout(() => {
                emailInput.closest('.form-group')?.classList.remove('shake');
            }, 500);
        }
    }
    
    if (!isEmailValid || !isShippingValid) {
        showNotification('Please fill in all required fields correctly', 'error');
        
        // Highlight all empty required fields
        const allRequiredInputs = document.querySelectorAll('input[required], select[required]');
        allRequiredInputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('error');
                const formGroup = input.closest('.form-group');
                if (formGroup && !formGroup.querySelector('.field-error')) {
                    showFieldError(input, 'This field is required');
                    // Add shake animation
                    formGroup.classList.add('shake');
                    setTimeout(() => formGroup.classList.remove('shake'), 500);
                }
            }
        });
        
        // Scroll to first error
        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => firstError.focus(), 500);
        }
        return;
    }
    
    // Show loading state
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Processing...</span>';
    
    // Simulate processing delay (in production, this would be an API call)
    setTimeout(() => {
        // Collect order data
        const orderData = {
            orderId: generateOrderId(),
            date: new Date().toISOString(),
            customer: {
                email: email,
                firstName: document.getElementById('first-name').value,
                lastName: document.getElementById('last-name').value,
                phone: document.getElementById('phone').value
            },
            shipping: {
                address: document.getElementById('address').value,
                apartment: document.getElementById('apartment').value,
                city: document.getElementById('city').value,
                state: document.getElementById('state').value,
                zip: document.getElementById('zip').value,
                method: selectedShippingMethod
            },
            items: cart.items,
            totals: {
                subtotal: checkoutData.subtotal,
                discount: checkoutData.discount,
                discountCode: checkoutData.discountCode,
                shipping: checkoutData.shipping,
                tax: checkoutData.tax,
                total: checkoutData.total
            }
        };
        
        // Store order in localStorage (in production, send to server)
        const orders = JSON.parse(localStorage.getItem('timeless_orders') || '[]');
        orders.push(orderData);
        localStorage.setItem('timeless_orders', JSON.stringify(orders));
        
        // Clear cart
        cart.clear();
        
        // Store order for confirmation page
        sessionStorage.setItem('last_order', JSON.stringify(orderData));
        
        // Show success message and redirect
        showOrderConfirmation(orderData.orderId);
    }, 1500); // 1.5 second simulated processing time
}

function showNotification(message, type = 'error') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `checkout-notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'var(--color-success)' : 'var(--color-error)'};
        color: white;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;
    
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function generateOrderId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `TM${timestamp}${random}`.slice(0, 16);
}

function showOrderConfirmation(orderId) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: var(--border-radius);
            padding: 3rem;
            max-width: 500px;
            text-align: center;
            animation: slideUp 0.4s ease;
        ">
            <div style="
                width: 80px;
                height: 80px;
                background: var(--color-success);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 1.5rem;
            ">
                <i class="fas fa-check" style="font-size: 2.5rem; color: white;"></i>
            </div>
            <h2 style="font-size: 2rem; margin-bottom: 1rem; color: var(--color-text);">Order Confirmed!</h2>
            <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">
                Thank you for your order. Your order number is:
            </p>
            <p style="
                font-size: 1.25rem;
                font-weight: 600;
                color: var(--color-gold);
                margin-bottom: 1.5rem;
                font-family: monospace;
            ">${orderId}</p>
            <p style="color: var(--color-text-secondary); margin-bottom: 2rem;">
                We've sent a confirmation email with your order details.
            </p>
            <button onclick="window.location.href='../index.html'" class="btn btn-primary" style="width: 100%;">
                Continue Shopping
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Add CSS animations
(function() {
    const checkoutStyles = document.createElement('style');
    checkoutStyles.id = 'checkout-styles';
    checkoutStyles.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        .form-group.shake {
            animation: shake 0.5s ease-in-out;
        }
        
        input.error,
        select.error {
            border-color: var(--color-error) !important;
            box-shadow: 0 0 0 4px rgba(244, 67, 54, 0.1) !important;
            animation: shake 0.5s ease-in-out;
        }
        
        input.valid,
        select.valid {
            border-color: var(--color-success) !important;
        }
        
        #complete-order-btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
            transform: none !important;
        }
    `;
    document.head.appendChild(checkoutStyles);
})();
