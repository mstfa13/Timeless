// ============================================
// TIMELESS - PRODUCT PAGE JAVASCRIPT
// ============================================

let currentProduct = null;
let selectedOptions = {
    size: null,
    frame: null,
    finish: null
};
let quantity = 1;

document.addEventListener('DOMContentLoaded', () => {
    loadProduct();
});

function loadProduct() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    
    if (!productId) {
        window.location.href = 'shop.html';
        return;
    }
    
    currentProduct = getProductById(productId);
    
    if (!currentProduct) {
        window.location.href = 'shop.html';
        return;
    }
    
    // Initialize options with defaults
    selectedOptions.size = currentProduct.sizes[0];
    selectedOptions.frame = currentProduct.frames[0];
    selectedOptions.finish = currentProduct.finishes[0];
    
    renderProduct();
    initProductInteractions();
    loadRelatedProducts();
}

function renderProduct() {
    // Update page title
    document.title = `${currentProduct.name} | Timeless`;
    
    // Update breadcrumb
    document.getElementById('category-link').textContent = 
        currentProduct.category.charAt(0).toUpperCase() + currentProduct.category.slice(1);
    document.getElementById('category-link').href = `shop.html?category=${currentProduct.category}`;
    document.getElementById('product-name').textContent = currentProduct.name;
    
    // Main image
    const mainImage = document.getElementById('main-image');
    mainImage.src = currentProduct.image;
    mainImage.alt = currentProduct.name;
    
    // Thumbnails
    const thumbnailList = document.getElementById('thumbnail-list');
    thumbnailList.innerHTML = currentProduct.images.map((img, i) => `
        <img src="${img}" alt="${currentProduct.name} - Image ${i + 1}" 
             class="${i === 0 ? 'active' : ''}" data-image="${img}">
    `).join('');
    
    // Product info
    document.getElementById('product-category').textContent = currentProduct.category;
    document.getElementById('product-title').textContent = currentProduct.name;
    document.getElementById('product-description').textContent = currentProduct.description;
    
    // Rating
    const ratingContainer = document.getElementById('product-rating');
    ratingContainer.querySelector('.stars').innerHTML = generateStars(currentProduct.rating);
    ratingContainer.querySelector('.rating-text').textContent = 
        `${currentProduct.rating} (${currentProduct.reviews} reviews)`;
    
    // Price
    updatePrice();
    
    // Size options
    const sizeOptions = document.getElementById('size-options');
    sizeOptions.innerHTML = currentProduct.sizes.map(size => {
        const priceDiff = sizePricing[size];
        return `
            <button class="${size === selectedOptions.size ? 'active' : ''}" data-size="${size}">
                ${size}
                ${priceDiff > 0 ? `<span class="price-diff">+$${priceDiff}</span>` : ''}
            </button>
        `;
    }).join('');
    
    updateSizeDimensions();
    
    // Frame options
    const frameOptions = document.getElementById('frame-options');
    const frameColors = {
        'Black': '#000000',
        'White': '#ffffff',
        'Wood': '#8B4513',
        'Gold': '#C9A961'
    };
    
    frameOptions.innerHTML = currentProduct.frames.map(frame => {
        const priceDiff = framePricing[frame];
        return `
            <button class="frame-option ${frame === selectedOptions.frame ? 'active' : ''}" data-frame="${frame}">
                <span class="frame-swatch" style="background: ${frameColors[frame]}"></span>
                <span>${frame}</span>
                ${priceDiff > 0 ? `<span class="price-diff">+$${priceDiff}</span>` : ''}
            </button>
        `;
    }).join('');
    
    // Finish options
    const finishOptions = document.getElementById('finish-options');
    finishOptions.innerHTML = currentProduct.finishes.map(finish => {
        const priceDiff = finishPricing[finish];
        return `
            <button class="finish-option ${finish === selectedOptions.finish ? 'active' : ''}" data-finish="${finish}">
                <span>${finish}</span>
                ${priceDiff > 0 ? `<span class="price-diff">+$${priceDiff}</span>` : ''}
            </button>
        `;
    }).join('');
    
    // Update wishlist button
    updateWishlistButton();
}

function initProductInteractions() {
    // Thumbnail clicks
    document.getElementById('thumbnail-list').addEventListener('click', (e) => {
        if (e.target.tagName === 'IMG') {
            const mainImage = document.getElementById('main-image');
            mainImage.src = e.target.dataset.image;
            
            document.querySelectorAll('#thumbnail-list img').forEach(img => {
                img.classList.remove('active');
            });
            e.target.classList.add('active');
        }
    });
    
    // Zoom functionality
    const zoomBtn = document.getElementById('zoom-btn');
    const mainImage = document.getElementById('main-image');
    const zoomModal = document.getElementById('zoom-modal');
    const zoomImage = document.getElementById('zoom-image');
    
    const openZoom = () => {
        zoomImage.src = mainImage.src;
        zoomModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    zoomBtn?.addEventListener('click', openZoom);
    mainImage?.addEventListener('click', openZoom);
    
    zoomModal?.querySelector('.close-zoom')?.addEventListener('click', () => {
        zoomModal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    zoomModal?.addEventListener('click', (e) => {
        if (e.target === zoomModal) {
            zoomModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Size selection
    document.getElementById('size-options').addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (btn) {
            selectedOptions.size = btn.dataset.size;
            document.querySelectorAll('#size-options button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updatePrice();
            updateSizeDimensions();
        }
    });
    
    // Frame selection
    document.getElementById('frame-options').addEventListener('click', (e) => {
        const btn = e.target.closest('.frame-option');
        if (btn) {
            selectedOptions.frame = btn.dataset.frame;
            document.querySelectorAll('.frame-option').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updatePrice();
        }
    });
    
    // Finish selection
    document.getElementById('finish-options').addEventListener('click', (e) => {
        const btn = e.target.closest('.finish-option');
        if (btn) {
            selectedOptions.finish = btn.dataset.finish;
            document.querySelectorAll('.finish-option').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updatePrice();
        }
    });
    
    // Quantity controls
    const qtyInput = document.getElementById('quantity');
    
    document.getElementById('qty-minus')?.addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            qtyInput.value = quantity;
        }
    });
    
    document.getElementById('qty-plus')?.addEventListener('click', () => {
        if (quantity < 10) {
            quantity++;
            qtyInput.value = quantity;
        }
    });
    
    qtyInput?.addEventListener('change', () => {
        quantity = Math.min(10, Math.max(1, parseInt(qtyInput.value) || 1));
        qtyInput.value = quantity;
    });
    
    // Add to cart
    document.getElementById('add-to-cart')?.addEventListener('click', () => {
        cart.addItem(currentProduct, selectedOptions, quantity);
        updateCartUI();
        openCart();
    });
    
    // Wishlist toggle
    document.getElementById('wishlist-toggle')?.addEventListener('click', () => {
        toggleWishlist(currentProduct.id);
        updateWishlistButton();
    });
    
    // Share button
    document.getElementById('share-btn')?.addEventListener('click', () => {
        document.getElementById('share-modal').classList.add('active');
    });
    
    // Share modal
    const shareModal = document.getElementById('share-modal');
    
    shareModal?.querySelector('.close-share')?.addEventListener('click', () => {
        shareModal.classList.remove('active');
    });
    
    shareModal?.addEventListener('click', (e) => {
        if (e.target === shareModal) {
            shareModal.classList.remove('active');
        }
    });
    
    // Share options
    shareModal?.querySelectorAll('.share-option[data-platform]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            shareProduct(btn.dataset.platform);
        });
    });
    
    document.getElementById('copy-link')?.addEventListener('click', () => {
        copyToClipboard(window.location.href);
        shareModal.classList.remove('active');
    });
    
    // Accordions
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const isOpen = header.classList.contains('active');
            
            // Close all
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.classList.remove('active');
                h.nextElementSibling.classList.remove('open');
            });
            
            // Open clicked if it was closed
            if (!isOpen) {
                header.classList.add('active');
                content.classList.add('open');
            }
        });
    });
}

function updatePrice() {
    const price = calculatePrice(
        currentProduct.price,
        selectedOptions.size,
        selectedOptions.frame,
        selectedOptions.finish
    );
    
    document.getElementById('current-price').textContent = formatPrice(price);
    
    const originalPriceEl = document.getElementById('original-price');
    if (currentProduct.originalPrice) {
        const originalTotal = calculatePrice(
            currentProduct.originalPrice,
            selectedOptions.size,
            selectedOptions.frame,
            selectedOptions.finish
        );
        originalPriceEl.textContent = formatPrice(originalTotal);
        originalPriceEl.style.display = 'inline';
    } else {
        originalPriceEl.style.display = 'none';
    }
}

function updateSizeDimensions() {
    const dimensionsEl = document.getElementById('size-dimensions');
    if (dimensionsEl && selectedOptions.size) {
        dimensionsEl.textContent = sizeDimensions[selectedOptions.size] || '';
    }
}

function updateWishlistButton() {
    const btn = document.getElementById('wishlist-toggle');
    if (btn && currentProduct) {
        const isInWishlist = wishlist.isInWishlist(currentProduct.id);
        btn.classList.toggle('active', isInWishlist);
        btn.innerHTML = isInWishlist
            ? '<i class="fas fa-heart"></i> In Wishlist'
            : '<i class="far fa-heart"></i> Add to Wishlist';
    }
}

function shareProduct(platform) {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(currentProduct.name);
    const text = encodeURIComponent(`Check out this amazing ${currentProduct.name} poster from Timeless!`);
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
            break;
        case 'pinterest':
            const image = encodeURIComponent(currentProduct.image);
            shareUrl = `https://pinterest.com/pin/create/button/?url=${url}&media=${image}&description=${text}`;
            break;
        case 'email':
            shareUrl = `mailto:?subject=${title}&body=${text}%0A%0A${url}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
    
    document.getElementById('share-modal').classList.remove('active');
}

function loadRelatedProducts() {
    const relatedGrid = document.getElementById('related-products');
    if (!relatedGrid || !currentProduct) return;
    
    const related = getRelatedProducts(currentProduct, 4);
    renderProducts(relatedGrid, related);
}

// Helper function to generate star ratings
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}
