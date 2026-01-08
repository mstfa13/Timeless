// ============================================
// TIMELESS E-COMMERCE - MAIN JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initSearch();
    initProductsGrid();
    initTestimonials();
    initNewsletter();
    initScrollAnimations();
});

// ============================================
// NAVIGATION
// ============================================

function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const announcementBar = document.querySelector('.announcement-bar');

    // Handle scroll - adjust navbar
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Hide/show announcement bar on scroll
        if (currentScroll > 50) {
            announcementBar?.classList.add('hidden');
            if (navbar) navbar.style.paddingTop = '0';
        } else {
            announcementBar?.classList.remove('hidden');
            if (navbar) navbar.style.paddingTop = '32px';
        }

        // Add background on scroll
        if (currentScroll > 100) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    mobileMenuBtn?.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        mobileMenu?.classList.toggle('active');
        document.body.style.overflow = mobileMenu?.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking a link
    mobileMenu?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn?.classList.remove('active');
            mobileMenu?.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ============================================
// SEARCH
// ============================================

function initSearch() {
    const searchBtn = document.querySelector('.search-btn');
    const searchModal = document.querySelector('.search-modal');
    const closeSearch = document.querySelector('.close-search');
    const searchForm = document.querySelector('.search-form');
    const searchInput = document.getElementById('search-input');

    // Open search modal
    searchBtn?.addEventListener('click', () => {
        searchModal?.classList.add('active');
        searchInput?.focus();
        document.body.style.overflow = 'hidden';
    });

    // Close search modal
    closeSearch?.addEventListener('click', closeSearchModal);
    
    searchModal?.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            closeSearchModal();
        }
    });

    // Handle escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSearchModal();
            closeCart();
        }
    });

    function closeSearchModal() {
        searchModal?.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Handle search form submission
    searchForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput?.value.trim();
        if (query) {
            window.location.href = `${getShopUrl('?search=' + encodeURIComponent(query))}`;
        }
    });

    // Live search suggestions
    let searchTimeout;
    searchInput?.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const query = searchInput.value.trim();
            if (query.length >= 2) {
                showSearchSuggestions(query);
            }
        }, 300);
    });
}

function showSearchSuggestions(query) {
    const results = searchProducts(query).slice(0, 5);
    const suggestionsContainer = document.querySelector('.search-suggestions');
    
    if (results.length > 0 && suggestionsContainer) {
        suggestionsContainer.innerHTML = `
            <h4>Search Results</h4>
            <div class="search-results">
                ${results.map(product => `
                    <a href="${getProductUrl(product.id)}" class="search-result-item">
                        <img src="${product.image}" alt="${product.name}">
                        <div>
                            <span class="result-name">${product.name}</span>
                            <span class="result-price">${formatPrice(product.price)}</span>
                        </div>
                    </a>
                `).join('')}
            </div>
        `;

        // Add styles for search results
        addSearchResultStyles();
    }
}

function addSearchResultStyles() {
    if (document.getElementById('search-result-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'search-result-styles';
    style.textContent = `
        .search-results {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        .search-result-item {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 0.75rem;
            background: var(--color-bg-tertiary);
            border-radius: var(--radius-sm);
            transition: background var(--transition-fast);
        }
        .search-result-item:hover {
            background: var(--color-border);
        }
        .search-result-item img {
            width: 50px;
            height: 60px;
            object-fit: cover;
            border-radius: var(--radius-sm);
        }
        .search-result-item .result-name {
            display: block;
            font-weight: 500;
            margin-bottom: 0.25rem;
        }
        .search-result-item .result-price {
            color: var(--color-accent);
            font-size: 0.9rem;
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// PRODUCTS GRID
// ============================================

function initProductsGrid() {
    const bestsellersGrid = document.getElementById('bestsellers-grid');
    
    if (bestsellersGrid) {
        const bestSellers = getBestSellers(8);
        renderProducts(bestsellersGrid, bestSellers);
    }

    // Initialize carousel buttons
    initCarousel();
}

function renderProducts(container, products) {
    container.innerHTML = products.map(product => createProductCard(product)).join('');
    
    // Add event listeners for quick actions
    container.querySelectorAll('.quick-add button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = btn.closest('.product-card').dataset.productId;
            quickAddToCart(parseInt(productId));
        });
    });

    container.querySelectorAll('[data-wishlist-btn]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = parseInt(btn.dataset.productId);
            toggleWishlist(productId);
        });
    });

    // Update wishlist UI
    updateWishlistUI();
}

function createProductCard(product) {
    const isInWishlist = wishlist.isInWishlist(product.id);
    const hasDiscount = product.originalPrice !== null;
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <a href="${getProductUrl(product.id)}">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </a>
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button data-wishlist-btn data-product-id="${product.id}" class="${isInWishlist ? 'active' : ''}" aria-label="Add to wishlist">
                        <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button aria-label="Quick view" onclick="openQuickView(${product.id})">
                        <i class="far fa-eye"></i>
                    </button>
                </div>
                <div class="quick-add">
                    <button>Add to Cart</button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">
                    <a href="${getProductUrl(product.id)}">${product.name}</a>
                </h3>
                <div class="product-price">
                    ${hasDiscount ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                    <span class="${hasDiscount ? 'sale-price' : ''}">${formatPrice(product.price)}</span>
                </div>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="count">(${product.reviews})</span>
                </div>
            </div>
        </div>
    `;
}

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

// ============================================
// CAROUSEL
// ============================================

function initCarousel() {
    const carousels = document.querySelectorAll('.products-carousel');
    
    carousels.forEach(carousel => {
        const grid = carousel.querySelector('.products-grid');
        const prevBtn = carousel.querySelector('.carousel-btn.prev');
        const nextBtn = carousel.querySelector('.carousel-btn.next');
        
        if (!grid || !prevBtn || !nextBtn) return;

        let scrollAmount = 0;
        const scrollStep = 320; // Card width + gap
        
        nextBtn.addEventListener('click', () => {
            scrollAmount = Math.min(scrollAmount + scrollStep, grid.scrollWidth - grid.clientWidth);
            grid.scrollTo({ left: scrollAmount, behavior: 'smooth' });
        });
        
        prevBtn.addEventListener('click', () => {
            scrollAmount = Math.max(scrollAmount - scrollStep, 0);
            grid.scrollTo({ left: scrollAmount, behavior: 'smooth' });
        });

        // Update button visibility
        grid.addEventListener('scroll', () => {
            prevBtn.style.opacity = grid.scrollLeft > 0 ? '1' : '0.5';
            nextBtn.style.opacity = grid.scrollLeft < grid.scrollWidth - grid.clientWidth - 10 ? '1' : '0.5';
        });

        // Initial button state
        prevBtn.style.opacity = '0.5';
    });
}

// ============================================
// QUICK VIEW MODAL
// ============================================

function openQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;

    // Create modal if it doesn't exist
    let modal = document.querySelector('.quick-view-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.className = 'quick-view-modal';
        document.body.appendChild(modal);
        addQuickViewStyles();
    }

    modal.innerHTML = `
        <div class="quick-view-content">
            <button class="close-quick-view"><i class="fas fa-times"></i></button>
            <div class="quick-view-grid">
                <div class="quick-view-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="quick-view-info">
                    <span class="product-category">${product.category}</span>
                    <h2>${product.name}</h2>
                    <div class="product-rating">
                        <div class="stars">${generateStars(product.rating)}</div>
                        <span>(${product.reviews} reviews)</span>
                    </div>
                    <p class="quick-view-description">${product.description}</p>
                    <div class="quick-view-price">
                        ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                        <span class="price">${formatPrice(product.price)}</span>
                    </div>
                    
                    <div class="quick-view-options">
                        <div class="option-group">
                            <label>Size</label>
                            <div class="option-buttons" id="qv-size">
                                ${product.sizes.map((size, i) => `
                                    <button class="${i === 0 ? 'active' : ''}" data-value="${size}">${size}</button>
                                `).join('')}
                            </div>
                        </div>
                        <div class="option-group">
                            <label>Frame</label>
                            <div class="option-buttons" id="qv-frame">
                                ${product.frames.map((frame, i) => `
                                    <button class="${i === 0 ? 'active' : ''}" data-value="${frame}">${frame}</button>
                                `).join('')}
                            </div>
                        </div>
                        <div class="option-group">
                            <label>Finish</label>
                            <div class="option-buttons" id="qv-finish">
                                ${product.finishes.map((finish, i) => `
                                    <button class="${i === 0 ? 'active' : ''}" data-value="${finish}">${finish}</button>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                    
                    <div class="quick-view-actions">
                        <div class="quantity-selector">
                            <button id="qv-qty-minus"><i class="fas fa-minus"></i></button>
                            <span id="qv-qty">1</span>
                            <button id="qv-qty-plus"><i class="fas fa-plus"></i></button>
                        </div>
                        <button class="btn btn-primary" id="qv-add-to-cart">Add to Cart</button>
                    </div>
                    
                    <a href="${getProductUrl(product.id)}" class="view-full-details">
                        View Full Details <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Event listeners
    modal.querySelector('.close-quick-view').addEventListener('click', closeQuickView);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeQuickView();
    });

    // Option buttons
    modal.querySelectorAll('.option-buttons').forEach(group => {
        group.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                group.querySelectorAll('button').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                updateQuickViewPrice(product);
            });
        });
    });

    // Quantity controls
    let quantity = 1;
    const qtyEl = modal.querySelector('#qv-qty');
    
    modal.querySelector('#qv-qty-minus').addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            qtyEl.textContent = quantity;
        }
    });
    
    modal.querySelector('#qv-qty-plus').addEventListener('click', () => {
        quantity++;
        qtyEl.textContent = quantity;
    });

    // Add to cart
    modal.querySelector('#qv-add-to-cart').addEventListener('click', () => {
        const size = modal.querySelector('#qv-size .active').dataset.value;
        const frame = modal.querySelector('#qv-frame .active').dataset.value;
        const finish = modal.querySelector('#qv-finish .active').dataset.value;
        
        cart.addItem(product, { size, frame, finish }, quantity);
        updateCartUI();
        closeQuickView();
        openCart();
    });
}

function closeQuickView() {
    const modal = document.querySelector('.quick-view-modal');
    modal?.classList.remove('active');
    document.body.style.overflow = '';
}

function updateQuickViewPrice(product) {
    const modal = document.querySelector('.quick-view-modal');
    if (!modal) return;

    const size = modal.querySelector('#qv-size .active')?.dataset.value || product.sizes[0];
    const frame = modal.querySelector('#qv-frame .active')?.dataset.value || product.frames[0];
    const finish = modal.querySelector('#qv-finish .active')?.dataset.value || product.finishes[0];
    
    const price = calculatePrice(product.price, size, frame, finish);
    modal.querySelector('.price').textContent = formatPrice(price);
}

function addQuickViewStyles() {
    if (document.getElementById('quick-view-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'quick-view-styles';
    style.textContent = `
        .quick-view-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            padding: 2rem;
        }
        .quick-view-modal.active {
            opacity: 1;
            visibility: visible;
        }
        .quick-view-content {
            background: var(--color-bg-secondary);
            border-radius: var(--radius-lg);
            max-width: 1000px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
        }
        .close-quick-view {
            position: absolute;
            top: 1rem;
            right: 1rem;
            font-size: 1.5rem;
            z-index: 10;
            background: var(--color-bg);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .quick-view-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
        }
        .quick-view-image {
            padding: 2rem;
        }
        .quick-view-image img {
            width: 100%;
            border-radius: var(--radius-md);
        }
        .quick-view-info {
            padding: 2rem 2rem 2rem 0;
        }
        .quick-view-info h2 {
            margin: 0.5rem 0;
        }
        .quick-view-info .product-rating {
            margin-bottom: 1rem;
        }
        .quick-view-description {
            color: var(--color-text-secondary);
            margin-bottom: 1.5rem;
            line-height: 1.7;
        }
        .quick-view-price {
            font-size: 1.5rem;
            margin-bottom: 1.5rem;
        }
        .quick-view-price .original-price {
            color: var(--color-text-muted);
            text-decoration: line-through;
            font-size: 1rem;
            margin-right: 0.5rem;
        }
        .quick-view-price .price {
            color: var(--color-accent);
            font-weight: 500;
        }
        .quick-view-options {
            margin-bottom: 1.5rem;
        }
        .option-group {
            margin-bottom: 1rem;
        }
        .option-group label {
            display: block;
            font-size: 0.85rem;
            font-weight: 500;
            margin-bottom: 0.5rem;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .option-buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .option-buttons button {
            padding: 0.5rem 1rem;
            border: 1px solid var(--color-border);
            border-radius: var(--radius-sm);
            font-size: 0.85rem;
            transition: all 0.2s ease;
        }
        .option-buttons button:hover {
            border-color: var(--color-text-secondary);
        }
        .option-buttons button.active {
            background: var(--color-text);
            color: var(--color-bg);
            border-color: var(--color-text);
        }
        .quick-view-actions {
            display: flex;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .quick-view-actions .quantity-selector {
            display: flex;
            align-items: center;
            border: 1px solid var(--color-border);
            border-radius: var(--radius-sm);
        }
        .quick-view-actions .quantity-selector button {
            padding: 0.75rem 1rem;
        }
        .quick-view-actions .quantity-selector span {
            padding: 0 1rem;
            min-width: 40px;
            text-align: center;
        }
        .quick-view-actions .btn {
            flex: 1;
        }
        .view-full-details {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--color-accent);
            font-size: 0.9rem;
        }
        .view-full-details:hover {
            gap: 0.75rem;
        }
        
        @media (max-width: 768px) {
            .quick-view-grid {
                grid-template-columns: 1fr;
            }
            .quick-view-info {
                padding: 0 2rem 2rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// TESTIMONIALS CAROUSEL
// ============================================

function initTestimonials() {
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    const cards = document.querySelectorAll('.testimonial-card');
    
    if (dots.length === 0 || cards.length === 0) return;

    let currentSlide = 0;
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
        // Show only one testimonial at a time on mobile
        cards.forEach((card, index) => {
            card.style.display = index === 0 ? 'block' : 'none';
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateTestimonialSlide();
            });
        });

        // Auto-rotate testimonials
        setInterval(() => {
            currentSlide = (currentSlide + 1) % cards.length;
            updateTestimonialSlide();
        }, 5000);

        function updateTestimonialSlide() {
            cards.forEach((card, index) => {
                card.style.display = index === currentSlide ? 'block' : 'none';
            });
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }
    }
}

// ============================================
// NEWSLETTER
// ============================================

function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        
        if (validateEmail(email)) {
            // Simulate subscription
            cart.showNotification('Thank you for subscribing!', 'success');
            form.reset();
        } else {
            cart.showNotification('Please enter a valid email address', 'error');
        }
    });
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animateElements = document.querySelectorAll(
        '.collection-card, .product-card, .step, .testimonial-card, .gallery-item'
    );

    animateElements.forEach(el => {
        el.classList.add('animate-element');
        observer.observe(el);
    });

    // Add animation styles
    addAnimationStyles();
}

function addAnimationStyles() {
    if (document.getElementById('animation-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'animation-styles';
    style.textContent = `
        .animate-element {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .animate-element.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        .announcement-bar {
            transition: transform 0.3s ease;
        }
        .announcement-bar.hidden {
            transform: translateY(-100%);
            position: absolute;
        }
        .navbar {
            transition: padding-top 0.3s ease, background-color 0.3s ease;
        }
        .navbar.scrolled {
            background-color: rgba(10, 10, 10, 0.98);
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Format date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Generate unique ID
function generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Smooth scroll to element
function scrollToElement(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Copy to clipboard
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        cart.showNotification('Copied to clipboard!', 'success');
    } catch (err) {
        cart.showNotification('Failed to copy', 'error');
    }
}
