// ============================================
// TIMELESS E-COMMERCE - CART SYSTEM
// ============================================

class Cart {
    constructor() {
        this.items = this.loadCart();
        this.listeners = [];
    }

    // Load cart from localStorage
    loadCart() {
        try {
            const saved = localStorage.getItem('timeless_cart');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading cart:', e);
            return [];
        }
    }

    // Save cart to localStorage
    saveCart() {
        try {
            localStorage.setItem('timeless_cart', JSON.stringify(this.items));
            this.notifyListeners();
        } catch (e) {
            console.error('Error saving cart:', e);
        }
    }

    // Add listener for cart updates
    addListener(callback) {
        this.listeners.push(callback);
    }

    // Notify all listeners of cart changes
    notifyListeners() {
        this.listeners.forEach(callback => callback(this));
    }

    // Generate unique cart item ID
    generateItemId(productId, options) {
        return `${productId}-${options.size}-${options.frame}-${options.finish}`;
    }

    // Add item to cart
    addItem(product, options = {}, quantity = 1) {
        const itemId = this.generateItemId(product.id, options);
        const existingItem = this.items.find(item => item.itemId === itemId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            const price = calculatePrice(
                product.price,
                options.size || product.sizes[0],
                options.frame || product.frames[0],
                options.finish || product.finishes[0]
            );

            this.items.push({
                itemId,
                productId: product.id,
                name: product.name,
                image: product.image,
                category: product.category,
                size: options.size || product.sizes[0],
                frame: options.frame || product.frames[0],
                finish: options.finish || product.finishes[0],
                customization: options.customization || null,
                price,
                quantity
            });
        }

        this.saveCart();
        this.showNotification(`${product.name} added to cart!`);
        return true;
    }

    // Remove item from cart
    removeItem(itemId) {
        const index = this.items.findIndex(item => item.itemId === itemId);
        if (index > -1) {
            const removedItem = this.items.splice(index, 1)[0];
            this.saveCart();
            this.showNotification(`${removedItem.name} removed from cart`);
        }
    }

    // Add custom item to cart (for customize page)
    addCustomItem(customItem) {
        const itemId = `custom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        this.items.push({
            itemId,
            productId: customItem.id || itemId,
            name: customItem.name || 'Custom Poster',
            image: customItem.image,
            category: 'custom',
            size: customItem.size,
            frame: customItem.frame,
            finish: customItem.finish || 'Matte',
            customization: customItem.customText || null,
            price: customItem.price,
            quantity: customItem.quantity || 1,
            isCustom: true
        });

        this.saveCart();
        this.showNotification(`${customItem.name || 'Custom Poster'} added to cart!`);
        return true;
    }

    // Update item quantity
    updateQuantity(itemId, quantity) {
        const item = this.items.find(item => item.itemId === itemId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(itemId);
            } else {
                item.quantity = quantity;
                this.saveCart();
            }
        }
    }

    // Get cart total items count
    getItemCount() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    // Get cart subtotal
    getSubtotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Apply discount code
    applyDiscount(code) {
        const discount = discountCodes[code.toUpperCase()];
        if (!discount) {
            return { success: false, message: 'Invalid discount code' };
        }

        const subtotal = this.getSubtotal();
        if (subtotal < discount.minOrder) {
            return { 
                success: false, 
                message: `Minimum order of ${formatPrice(discount.minOrder)} required` 
            };
        }

        return { 
            success: true, 
            discount,
            message: discount.type === 'freeShipping' 
                ? 'Free shipping applied!' 
                : `${discount.value}% discount applied!`
        };
    }

    // Calculate discount amount
    getDiscountAmount(discountCode) {
        const result = this.applyDiscount(discountCode);
        if (!result.success) return 0;

        if (result.discount.type === 'percentage') {
            return this.getSubtotal() * (result.discount.value / 100);
        }
        return 0;
    }

    // Get shipping cost
    getShippingCost(shippingMethod = 'standard', discountCode = null) {
        const subtotal = this.getSubtotal();
        
        // Check for free shipping
        if (subtotal >= freeShippingThreshold) {
            return 0;
        }

        // Check for free shipping discount code
        if (discountCode) {
            const result = this.applyDiscount(discountCode);
            if (result.success && result.discount.type === 'freeShipping') {
                return 0;
            }
        }

        return shippingRates[shippingMethod]?.price || shippingRates.standard.price;
    }

    // Get total (subtotal - discount + shipping)
    getTotal(shippingMethod = 'standard', discountCode = null) {
        const subtotal = this.getSubtotal();
        const discount = discountCode ? this.getDiscountAmount(discountCode) : 0;
        const shipping = this.getShippingCost(shippingMethod, discountCode);
        
        return subtotal - discount + shipping;
    }

    // Clear cart
    clear() {
        this.items = [];
        this.saveCart();
    }

    // Check if cart is empty
    isEmpty() {
        return this.items.length === 0;
    }

    // Show notification
    showNotification(message, type = 'success') {
        const container = document.querySelector('.toast-container') || this.createToastContainer();
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    createToastContainer() {
        const container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    }
}

// ============================================
// WISHLIST SYSTEM
// ============================================

class Wishlist {
    constructor() {
        this.items = this.loadWishlist();
        this.listeners = [];
    }

    loadWishlist() {
        try {
            const saved = localStorage.getItem('timeless_wishlist');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading wishlist:', e);
            return [];
        }
    }

    saveWishlist() {
        try {
            localStorage.setItem('timeless_wishlist', JSON.stringify(this.items));
            this.notifyListeners();
        } catch (e) {
            console.error('Error saving wishlist:', e);
        }
    }

    addListener(callback) {
        this.listeners.push(callback);
    }

    notifyListeners() {
        this.listeners.forEach(callback => callback(this));
    }

    toggle(productId) {
        const index = this.items.indexOf(productId);
        if (index > -1) {
            this.items.splice(index, 1);
            this.saveWishlist();
            return false;
        } else {
            this.items.push(productId);
            this.saveWishlist();
            return true;
        }
    }

    isInWishlist(productId) {
        return this.items.includes(productId);
    }

    getItems() {
        return this.items.map(id => getProductById(id)).filter(Boolean);
    }

    getCount() {
        return this.items.length;
    }

    clear() {
        this.items = [];
        this.saveWishlist();
    }
}

// Initialize cart and wishlist
const cart = new Cart();
const wishlist = new Wishlist();

// ============================================
// CART UI FUNCTIONS
// ============================================

function updateCartUI() {
    // Update cart count
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(el => {
        el.textContent = cart.getItemCount();
        el.style.display = cart.getItemCount() > 0 ? 'flex' : 'none';
    });

    // Update cart sidebar
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartFooter = document.querySelector('.cart-footer');
    const emptyCart = document.querySelector('.empty-cart');

    if (cartItemsContainer) {
        if (cart.isEmpty()) {
            if (emptyCart) emptyCart.style.display = 'flex';
            if (cartFooter) cartFooter.style.display = 'none';
            
            // Remove any existing cart item elements
            const existingItems = cartItemsContainer.querySelectorAll('.cart-item');
            existingItems.forEach(item => item.remove());
        } else {
            if (emptyCart) emptyCart.style.display = 'none';
            if (cartFooter) cartFooter.style.display = 'block';

            // Clear and rebuild cart items
            const existingItems = cartItemsContainer.querySelectorAll('.cart-item');
            existingItems.forEach(item => item.remove());

            cart.items.forEach(item => {
                const cartItemEl = createCartItemElement(item);
                cartItemsContainer.appendChild(cartItemEl);
            });
        }
    }

    // Update subtotal
    const subtotalEl = document.querySelector('.subtotal-amount');
    if (subtotalEl) {
        subtotalEl.textContent = formatPrice(cart.getSubtotal());
    }
}

function createCartItemElement(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
            <h4 class="cart-item-title">${item.name}</h4>
            <p class="cart-item-options">${item.size} / ${item.frame} Frame / ${item.finish}</p>
            <p class="cart-item-price">${formatPrice(item.price)}</p>
            <div class="cart-item-actions">
                <div class="quantity-selector">
                    <button onclick="updateCartItemQuantity('${item.itemId}', ${item.quantity - 1})">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartItemQuantity('${item.itemId}', ${item.quantity + 1})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="remove-item" onclick="removeCartItem('${item.itemId}')">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        </div>
    `;
    return div;
}

function updateCartItemQuantity(itemId, quantity) {
    cart.updateQuantity(itemId, quantity);
    updateCartUI();
}

function removeCartItem(itemId) {
    cart.removeItem(itemId);
    updateCartUI();
}

function openCart() {
    document.querySelector('.cart-sidebar')?.classList.add('active');
    document.querySelector('.cart-overlay')?.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.querySelector('.cart-sidebar')?.classList.remove('active');
    document.querySelector('.cart-overlay')?.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// WISHLIST UI FUNCTIONS
// ============================================

function updateWishlistUI() {
    // Update wishlist count
    const wishlistCounts = document.querySelectorAll('.wishlist-count');
    wishlistCounts.forEach(el => {
        el.textContent = wishlist.getCount();
        el.style.display = wishlist.getCount() > 0 ? 'flex' : 'none';
    });

    // Update wishlist buttons
    document.querySelectorAll('[data-wishlist-btn]').forEach(btn => {
        const productId = parseInt(btn.dataset.productId);
        if (wishlist.isInWishlist(productId)) {
            btn.classList.add('active');
            btn.querySelector('i')?.classList.replace('far', 'fas');
        } else {
            btn.classList.remove('active');
            btn.querySelector('i')?.classList.replace('fas', 'far');
        }
    });
}

function toggleWishlist(productId) {
    const added = wishlist.toggle(productId);
    updateWishlistUI();
    
    const product = getProductById(productId);
    if (product) {
        cart.showNotification(
            added ? `${product.name} added to wishlist` : `${product.name} removed from wishlist`,
            'success'
        );
    }
}

// ============================================
// QUICK ADD TO CART
// ============================================

function quickAddToCart(productId) {
    const product = getProductById(productId);
    if (product) {
        cart.addItem(product, {
            size: product.sizes[0],
            frame: product.frames[0],
            finish: product.finishes[0]
        });
        updateCartUI();
        openCart();
    }
}

// ============================================
// INITIALIZE CART LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initial UI update
    updateCartUI();
    updateWishlistUI();

    // Cart button click
    document.querySelectorAll('.cart-btn').forEach(btn => {
        btn.addEventListener('click', openCart);
    });

    // Close cart button
    document.querySelectorAll('.close-cart').forEach(btn => {
        btn.addEventListener('click', closeCart);
    });

    // Cart overlay click
    document.querySelector('.cart-overlay')?.addEventListener('click', closeCart);

    // Listen for cart updates
    cart.addListener(updateCartUI);
    wishlist.addListener(updateWishlistUI);
});

// Add toast slide out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);
