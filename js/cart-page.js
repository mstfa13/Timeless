// ============================================
// TIMELESS - CART PAGE JAVASCRIPT
// ============================================

let appliedDiscount = null;
let selectedShipping = 'standard';

document.addEventListener('DOMContentLoaded', () => {
    initCartPage();
});

function initCartPage() {
    renderCartPage();
    initDiscountCode();
    initShippingOptions();
    
    // Listen for cart updates
    cart.addListener(renderCartPage);
}

function renderCartPage() {
    const emptyState = document.getElementById('empty-cart-state');
    const cartContent = document.getElementById('cart-content');
    const cartItemsList = document.getElementById('cart-items-list');
    const itemCount = document.getElementById('cart-item-count');
    
    if (cart.isEmpty()) {
        emptyState.style.display = 'block';
        cartContent.style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    cartContent.style.display = 'block';
    
    // Update item count
    const count = cart.getItemCount();
    itemCount.textContent = `${count} item${count !== 1 ? 's' : ''}`;
    
    // Render cart items
    cartItemsList.innerHTML = cart.items.map(item => createCartItemCard(item)).join('');
    
    // Add event listeners
    cartItemsList.querySelectorAll('.quantity-control button').forEach(btn => {
        btn.addEventListener('click', handleQuantityChange);
    });
    
    cartItemsList.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', handleRemoveItem);
    });
    
    cartItemsList.querySelectorAll('.save-btn').forEach(btn => {
        btn.addEventListener('click', handleSaveForLater);
    });
    
    // Update summary
    updateOrderSummary();
}

function createCartItemCard(item) {
    const product = getProductById(item.productId);
    
    return `
        <div class="cart-item-card" data-item-id="${item.itemId}">
            <div class="item-image">
                <a href="product.html?id=${item.productId}">
                    <img src="${item.image}" alt="${item.name}">
                </a>
            </div>
            <div class="item-details">
                <span class="item-category">${item.category}</span>
                <h3 class="item-name">
                    <a href="product.html?id=${item.productId}">${item.name}</a>
                </h3>
                <div class="item-options">
                    <span>${item.size}</span>
                    <span>${item.frame} Frame</span>
                    <span>${item.finish}</span>
                </div>
                <div class="item-actions-row">
                    <div class="quantity-control">
                        <button data-action="decrease" data-item-id="${item.itemId}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span>${item.quantity}</span>
                        <button data-action="increase" data-item-id="${item.itemId}">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <button class="remove-btn" data-item-id="${item.itemId}">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                    <button class="save-btn" data-product-id="${item.productId}">
                        <i class="far fa-heart"></i> Save
                    </button>
                </div>
            </div>
            <div class="item-price">
                <span class="unit-price">${formatPrice(item.price)} each</span>
                <span class="total-price">${formatPrice(item.price * item.quantity)}</span>
            </div>
        </div>
    `;
}

function handleQuantityChange(e) {
    const btn = e.currentTarget;
    const itemId = btn.dataset.itemId;
    const action = btn.dataset.action;
    const item = cart.items.find(i => i.itemId === itemId);
    
    if (item) {
        const newQuantity = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
        cart.updateQuantity(itemId, newQuantity);
    }
}

function handleRemoveItem(e) {
    const itemId = e.currentTarget.dataset.itemId;
    cart.removeItem(itemId);
}

function handleSaveForLater(e) {
    const productId = parseInt(e.currentTarget.dataset.productId);
    wishlist.toggle(productId);
    updateWishlistUI();
    cart.showNotification('Item saved to wishlist', 'success');
}

function initDiscountCode() {
    const applyBtn = document.getElementById('apply-discount');
    const input = document.getElementById('discount-code');
    const message = document.getElementById('discount-message');
    
    applyBtn?.addEventListener('click', () => {
        const code = input.value.trim();
        if (!code) {
            showDiscountMessage('Please enter a discount code', 'error');
            return;
        }
        
        const result = cart.applyDiscount(code);
        
        if (result.success) {
            appliedDiscount = { code, ...result.discount };
            showDiscountMessage(result.message, 'success');
            document.getElementById('discount-row').style.display = 'flex';
        } else {
            appliedDiscount = null;
            showDiscountMessage(result.message, 'error');
            document.getElementById('discount-row').style.display = 'none';
        }
        
        updateOrderSummary();
    });
    
    input?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            applyBtn.click();
        }
    });
}

function showDiscountMessage(text, type) {
    const message = document.getElementById('discount-message');
    message.textContent = text;
    message.className = `discount-message ${type}`;
}

function initShippingOptions() {
    const options = document.querySelectorAll('input[name="shipping"]');
    
    options.forEach(option => {
        option.addEventListener('change', () => {
            selectedShipping = option.value;
            updateOrderSummary();
        });
    });
}

function updateOrderSummary() {
    const subtotal = cart.getSubtotal();
    const discountCode = appliedDiscount?.code || null;
    const discount = discountCode ? cart.getDiscountAmount(discountCode) : 0;
    const shipping = cart.getShippingCost(selectedShipping, discountCode);
    const total = subtotal - discount + shipping;
    
    // Update subtotal
    document.getElementById('summary-subtotal').textContent = formatPrice(subtotal);
    
    // Update discount
    if (discount > 0) {
        document.getElementById('discount-amount').textContent = `-${formatPrice(discount)}`;
        document.getElementById('discount-row').style.display = 'flex';
    } else {
        document.getElementById('discount-row').style.display = 'none';
    }
    
    // Update shipping display
    const standardPrice = document.getElementById('standard-price');
    if (subtotal >= freeShippingThreshold) {
        standardPrice.textContent = 'FREE';
        standardPrice.style.color = 'var(--color-success)';
    } else {
        standardPrice.textContent = '$5.99';
        standardPrice.style.color = '';
    }
    
    // Update free shipping note
    const freeShippingNote = document.getElementById('free-shipping-note');
    const remaining = freeShippingThreshold - subtotal;
    
    if (remaining > 0 && shipping > 0) {
        freeShippingNote.classList.remove('hidden');
        document.getElementById('free-shipping-remaining').textContent = formatPrice(remaining);
    } else {
        freeShippingNote.classList.add('hidden');
    }
    
    // Update total
    document.getElementById('summary-total').textContent = formatPrice(total);
    
    // Store data for checkout
    sessionStorage.setItem('checkout_data', JSON.stringify({
        subtotal,
        discount,
        discountCode,
        shipping,
        shippingMethod: selectedShipping,
        total
    }));
}
