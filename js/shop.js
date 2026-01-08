// ============================================
// TIMELESS - SHOP PAGE JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initShopPage();
});

// Current filters state
const filters = {
    category: 'all',
    search: '',
    minPrice: null,
    maxPrice: null,
    sizes: [],
    frames: [],
    rating: null,
    sort: 'featured'
};

// Pagination
let currentPage = 1;
const itemsPerPage = 12;

function initShopPage() {
    // Parse URL parameters
    parseUrlParams();
    
    // Initialize category list
    initCategoryList();
    
    // Initialize filter controls
    initFilterControls();
    
    // Initialize view toggle
    initViewToggle();
    
    // Initialize sort
    initSort();
    
    // Initialize mobile filter toggle
    initMobileFilters();
    
    // Load products
    loadProducts();
}

function parseUrlParams() {
    const params = new URLSearchParams(window.location.search);
    
    if (params.has('category')) {
        filters.category = params.get('category');
    }
    
    if (params.has('search')) {
        filters.search = params.get('search');
        document.getElementById('search-input')?.setAttribute('value', filters.search);
    }
    
    if (params.has('sort')) {
        filters.sort = params.get('sort');
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) sortSelect.value = filters.sort;
    }
}

function initCategoryList() {
    const categoryList = document.getElementById('category-list');
    if (!categoryList) return;
    
    categoryList.innerHTML = categories.map(cat => {
        const count = cat.id === 'all' 
            ? products.length 
            : products.filter(p => p.category === cat.id).length;
        
        return `
            <li>
                <a href="?category=${cat.id}" 
                   class="${filters.category === cat.id ? 'active' : ''}"
                   data-category="${cat.id}">
                    <i class="${cat.icon}"></i>
                    ${cat.name}
                    <span class="category-count">${count}</span>
                </a>
            </li>
        `;
    }).join('');
    
    // Add click handlers
    categoryList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            filters.category = link.dataset.category;
            currentPage = 1;
            updateUrl();
            loadProducts();
            
            // Update active state
            categoryList.querySelectorAll('a').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Update page title
            updatePageHeader();
            
            // Close mobile sidebar if open
            closeMobileFilters();
        });
    });
}

function initFilterControls() {
    // Price filter
    const applyPrice = document.getElementById('apply-price');
    applyPrice?.addEventListener('click', () => {
        const minPrice = document.getElementById('min-price').value;
        const maxPrice = document.getElementById('max-price').value;
        
        filters.minPrice = minPrice ? parseFloat(minPrice) : null;
        filters.maxPrice = maxPrice ? parseFloat(maxPrice) : null;
        
        currentPage = 1;
        loadProducts();
        updateActiveFilters();
    });
    
    // Size filters
    const sizeFilters = document.getElementById('size-filters');
    sizeFilters?.querySelectorAll('input').forEach(input => {
        input.addEventListener('change', () => {
            if (input.checked) {
                filters.sizes.push(input.value);
            } else {
                filters.sizes = filters.sizes.filter(s => s !== input.value);
            }
            currentPage = 1;
            loadProducts();
            updateActiveFilters();
        });
    });
    
    // Frame filters
    const frameFilters = document.getElementById('frame-filters');
    frameFilters?.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const color = btn.dataset.color;
            btn.classList.toggle('active');
            
            if (btn.classList.contains('active')) {
                filters.frames.push(color);
            } else {
                filters.frames = filters.frames.filter(f => f !== color);
            }
            currentPage = 1;
            loadProducts();
            updateActiveFilters();
        });
    });
    
    // Rating filters
    const ratingFilters = document.getElementById('rating-filters');
    ratingFilters?.querySelectorAll('input').forEach(input => {
        input.addEventListener('change', () => {
            filters.rating = input.checked ? parseFloat(input.value) : null;
            currentPage = 1;
            loadProducts();
            updateActiveFilters();
        });
    });
    
    // Clear filters
    document.getElementById('clear-filters')?.addEventListener('click', clearAllFilters);
    document.getElementById('reset-search')?.addEventListener('click', clearAllFilters);
}

function clearAllFilters() {
    filters.category = 'all';
    filters.search = '';
    filters.minPrice = null;
    filters.maxPrice = null;
    filters.sizes = [];
    filters.frames = [];
    filters.rating = null;
    filters.sort = 'featured';
    currentPage = 1;
    
    // Reset UI
    document.getElementById('min-price').value = '';
    document.getElementById('max-price').value = '';
    document.getElementById('sort-select').value = 'featured';
    
    document.querySelectorAll('#size-filters input').forEach(i => i.checked = false);
    document.querySelectorAll('#rating-filters input').forEach(i => i.checked = false);
    document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('#category-list a').forEach(a => a.classList.remove('active'));
    document.querySelector('#category-list a[data-category="all"]')?.classList.add('active');
    
    updateUrl();
    loadProducts();
    updateActiveFilters();
    updatePageHeader();
}

function initViewToggle() {
    const viewBtns = document.querySelectorAll('.view-btn');
    const grid = document.getElementById('products-grid');
    
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (btn.dataset.view === 'list') {
                grid?.classList.add('list-view');
            } else {
                grid?.classList.remove('list-view');
            }
        });
    });
}

function initSort() {
    const sortSelect = document.getElementById('sort-select');
    
    sortSelect?.addEventListener('change', () => {
        filters.sort = sortSelect.value;
        currentPage = 1;
        loadProducts();
    });
}

function initMobileFilters() {
    const filterToggle = document.getElementById('filter-toggle');
    const sidebar = document.querySelector('.shop-sidebar');
    
    // Add close button to sidebar
    if (sidebar && !sidebar.querySelector('.close-sidebar')) {
        const closeBtn = document.createElement('div');
        closeBtn.className = 'close-sidebar';
        closeBtn.innerHTML = `
            <h3>Filters</h3>
            <button><i class="fas fa-times"></i></button>
        `;
        sidebar.insertBefore(closeBtn, sidebar.firstChild);
        
        closeBtn.querySelector('button').addEventListener('click', closeMobileFilters);
    }
    
    // Add overlay
    if (!document.querySelector('.sidebar-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', closeMobileFilters);
    }
    
    filterToggle?.addEventListener('click', () => {
        sidebar?.classList.add('active');
        document.querySelector('.sidebar-overlay')?.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

function closeMobileFilters() {
    document.querySelector('.shop-sidebar')?.classList.remove('active');
    document.querySelector('.sidebar-overlay')?.classList.remove('active');
    document.body.style.overflow = '';
}

function loadProducts() {
    let filteredProducts = [...products];
    
    // Apply category filter
    if (filters.category && filters.category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === filters.category);
    }
    
    // Apply search filter
    if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm) ||
            p.tags.some(t => t.toLowerCase().includes(searchTerm))
        );
    }
    
    // Apply price filter
    if (filters.minPrice !== null) {
        filteredProducts = filteredProducts.filter(p => p.price >= filters.minPrice);
    }
    if (filters.maxPrice !== null) {
        filteredProducts = filteredProducts.filter(p => p.price <= filters.maxPrice);
    }
    
    // Apply size filter
    if (filters.sizes.length > 0) {
        filteredProducts = filteredProducts.filter(p => 
            filters.sizes.some(s => p.sizes.includes(s))
        );
    }
    
    // Apply frame filter
    if (filters.frames.length > 0) {
        filteredProducts = filteredProducts.filter(p => 
            filters.frames.some(f => p.frames.includes(f))
        );
    }
    
    // Apply rating filter
    if (filters.rating !== null) {
        filteredProducts = filteredProducts.filter(p => p.rating >= filters.rating);
    }
    
    // Apply sorting
    filteredProducts = sortProducts(filteredProducts, filters.sort);
    
    // Update results count
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        resultsCount.textContent = `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''}`;
    }
    
    // Show/hide no results
    const noResults = document.getElementById('no-results');
    const grid = document.getElementById('products-grid');
    
    if (filteredProducts.length === 0) {
        if (noResults) noResults.style.display = 'block';
        if (grid) grid.style.display = 'none';
        document.getElementById('pagination').style.display = 'none';
    } else {
        if (noResults) noResults.style.display = 'none';
        if (grid) grid.style.display = '';
        
        // Paginate
        const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
        const start = (currentPage - 1) * itemsPerPage;
        const paginatedProducts = filteredProducts.slice(start, start + itemsPerPage);
        
        // Render products
        renderProducts(grid, paginatedProducts);
        
        // Render pagination
        renderPagination(totalPages, filteredProducts.length);
    }
}

function renderPagination(totalPages, totalItems) {
    const pagination = document.getElementById('pagination');
    if (!pagination || totalPages <= 1) {
        if (pagination) pagination.style.display = 'none';
        return;
    }
    
    pagination.style.display = 'flex';
    
    let html = `
        <button ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}">
            <i class="fas fa-chevron-left"></i>
        </button>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (
            i === 1 ||
            i === totalPages ||
            (i >= currentPage - 1 && i <= currentPage + 1)
        ) {
            html += `
                <button class="${i === currentPage ? 'active' : ''}" data-page="${i}">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            html += `<span>...</span>`;
        }
    }
    
    html += `
        <button ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">
            <i class="fas fa-chevron-right"></i>
        </button>
    `;
    
    pagination.innerHTML = html;
    
    // Add click handlers
    pagination.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!btn.disabled) {
                currentPage = parseInt(btn.dataset.page);
                loadProducts();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
}

function updateActiveFilters() {
    const container = document.getElementById('active-filters');
    if (!container) return;
    
    const tags = [];
    
    if (filters.search) {
        tags.push({ label: `Search: "${filters.search}"`, type: 'search' });
    }
    
    if (filters.minPrice !== null || filters.maxPrice !== null) {
        const min = filters.minPrice !== null ? `$${filters.minPrice}` : '$0';
        const max = filters.maxPrice !== null ? `$${filters.maxPrice}` : '+';
        tags.push({ label: `Price: ${min} - ${max}`, type: 'price' });
    }
    
    filters.sizes.forEach(size => {
        tags.push({ label: `Size: ${size}`, type: 'size', value: size });
    });
    
    filters.frames.forEach(frame => {
        tags.push({ label: `Frame: ${frame}`, type: 'frame', value: frame });
    });
    
    if (filters.rating !== null) {
        tags.push({ label: `${filters.rating}+ Stars`, type: 'rating' });
    }
    
    container.innerHTML = tags.map(tag => `
        <span class="filter-tag">
            ${tag.label}
            <button data-type="${tag.type}" data-value="${tag.value || ''}">
                <i class="fas fa-times"></i>
            </button>
        </span>
    `).join('');
    
    // Add remove handlers
    container.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.type;
            const value = btn.dataset.value;
            
            switch(type) {
                case 'search':
                    filters.search = '';
                    break;
                case 'price':
                    filters.minPrice = null;
                    filters.maxPrice = null;
                    document.getElementById('min-price').value = '';
                    document.getElementById('max-price').value = '';
                    break;
                case 'size':
                    filters.sizes = filters.sizes.filter(s => s !== value);
                    document.querySelector(`#size-filters input[value="${value}"]`).checked = false;
                    break;
                case 'frame':
                    filters.frames = filters.frames.filter(f => f !== value);
                    document.querySelector(`.color-btn[data-color="${value}"]`)?.classList.remove('active');
                    break;
                case 'rating':
                    filters.rating = null;
                    document.querySelectorAll('#rating-filters input').forEach(i => i.checked = false);
                    break;
            }
            
            currentPage = 1;
            loadProducts();
            updateActiveFilters();
        });
    });
}

function updatePageHeader() {
    const title = document.getElementById('page-title');
    const description = document.getElementById('page-description');
    const currentCategory = document.getElementById('current-category');
    
    const category = categories.find(c => c.id === filters.category) || categories[0];
    
    if (title) title.textContent = category.name;
    if (currentCategory) currentCategory.textContent = category.name;
    
    const descriptions = {
        all: 'Discover our collection of premium framed posters',
        movies: 'Classic and contemporary cinema, beautifully framed',
        anime: 'Iconic anime and manga art for your walls',
        spotify: 'Custom scannable playlist posters',
        tv: 'Your favorite TV moments, preserved forever',
        custom: 'Create your own unique poster design',
        gifts: 'Perfect gift sets for every occasion'
    };
    
    if (description) description.textContent = descriptions[filters.category] || descriptions.all;
}

function updateUrl() {
    const params = new URLSearchParams();
    
    if (filters.category !== 'all') {
        params.set('category', filters.category);
    }
    
    if (filters.search) {
        params.set('search', filters.search);
    }
    
    if (filters.sort !== 'featured') {
        params.set('sort', filters.sort);
    }
    
    const newUrl = params.toString() 
        ? `${window.location.pathname}?${params.toString()}`
        : window.location.pathname;
    
    window.history.pushState({}, '', newUrl);
}
