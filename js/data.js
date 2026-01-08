// ============================================
// TIMELESS E-COMMERCE - PRODUCT DATA
// ============================================

const products = [
    // Movies
    {
        id: 1,
        name: "Pulp Fiction",
        category: "movies",
        price: 39.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=1200&fit=crop",
            "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=1200&fit=crop"
        ],
        badge: "Best Seller",
        rating: 4.9,
        reviews: 342,
        description: "Iconic minimalist poster featuring the legendary Pulp Fiction. Perfect for any film enthusiast's collection.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["tarantino", "classic", "cult", "90s"]
    },
    {
        id: 2,
        name: "The Godfather",
        category: "movies",
        price: 39.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=800&h=1200&fit=crop"
        ],
        badge: null,
        rating: 4.8,
        reviews: 256,
        description: "A timeless tribute to the greatest mafia film ever made. The iconic puppet strings design.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["coppola", "classic", "mafia", "70s"]
    },
    {
        id: 3,
        name: "Interstellar",
        category: "movies",
        price: 44.99,
        originalPrice: 54.99,
        image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&h=1200&fit=crop"
        ],
        badge: "Sale",
        rating: 4.9,
        reviews: 428,
        description: "Journey through space and time with this stunning Interstellar poster. Features the iconic black hole.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["nolan", "space", "scifi", "2010s"]
    },
    {
        id: 4,
        name: "Blade Runner 2049",
        category: "movies",
        price: 42.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=1200&fit=crop"
        ],
        badge: null,
        rating: 4.7,
        reviews: 189,
        description: "Neo-noir cyberpunk aesthetic captured in this stunning Blade Runner 2049 poster.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["villeneuve", "cyberpunk", "scifi", "2010s"]
    },
    
    // Anime
    {
        id: 5,
        name: "Attack on Titan",
        category: "anime",
        price: 34.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=1200&fit=crop"
        ],
        badge: "Best Seller",
        rating: 4.9,
        reviews: 567,
        description: "Epic Attack on Titan poster featuring the iconic Survey Corps. Perfect for any anime fan.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["shonen", "action", "dark", "titans"]
    },
    {
        id: 6,
        name: "Studio Ghibli - Spirited Away",
        category: "anime",
        price: 37.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&h=1200&fit=crop"
        ],
        badge: null,
        rating: 5.0,
        reviews: 423,
        description: "Magical Spirited Away artwork capturing the wonder of Miyazaki's masterpiece.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["ghibli", "miyazaki", "fantasy", "classic"]
    },
    {
        id: 7,
        name: "Demon Slayer",
        category: "anime",
        price: 34.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=1200&fit=crop"
        ],
        badge: "New",
        rating: 4.8,
        reviews: 312,
        description: "Dynamic Demon Slayer poster featuring Tanjiro and the breathtaking water breathing technique.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["shonen", "action", "demons", "new"]
    },
    {
        id: 8,
        name: "Neon Genesis Evangelion",
        category: "anime",
        price: 36.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=800&h=1200&fit=crop"
        ],
        badge: null,
        rating: 4.9,
        reviews: 278,
        description: "Iconic Evangelion Unit-01 in all its glory. A must-have for any mecha anime fan.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["mecha", "psychological", "classic", "90s"]
    },
    
    // Spotify Playlists
    {
        id: 9,
        name: "Custom Spotify Playlist",
        category: "spotify",
        price: 29.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&h=1200&fit=crop",
            "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=1200&fit=crop"
        ],
        badge: "Most Popular",
        rating: 4.9,
        reviews: 2847,
        description: "Create a custom poster featuring your favorite Spotify playlist with a scannable code.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        isCustomizable: true,
        tags: ["music", "personalized", "gift", "scannable"]
    },
    {
        id: 10,
        name: "Album Cover Art",
        category: "spotify",
        price: 32.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1619983081563-430f63602796?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1619983081563-430f63602796?w=800&h=1200&fit=crop"
        ],
        badge: null,
        rating: 4.7,
        reviews: 156,
        description: "Transform your favorite album into a stunning wall art piece with scannable Spotify code.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        isCustomizable: true,
        tags: ["album", "music", "personalized", "scannable"]
    },
    {
        id: 11,
        name: "Song Lyric Poster",
        category: "spotify",
        price: 34.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&h=1200&fit=crop"
        ],
        badge: "New",
        rating: 4.8,
        reviews: 89,
        description: "Feature your favorite lyrics with a beautiful typography design and Spotify code.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        isCustomizable: true,
        tags: ["lyrics", "music", "personalized", "typography"]
    },
    
    // TV Shows
    {
        id: 12,
        name: "Stranger Things",
        category: "tv",
        price: 36.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&h=1200&fit=crop"
        ],
        badge: "Best Seller",
        rating: 4.8,
        reviews: 445,
        description: "Enter the Upside Down with this retro-styled Stranger Things poster.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["netflix", "80s", "retro", "horror"]
    },
    {
        id: 13,
        name: "Breaking Bad",
        category: "tv",
        price: 36.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=800&h=1200&fit=crop"
        ],
        badge: null,
        rating: 4.9,
        reviews: 367,
        description: "The iconic Heisenberg design. Say my name with this legendary Breaking Bad poster.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["amc", "drama", "crime", "iconic"]
    },
    {
        id: 14,
        name: "Game of Thrones",
        category: "tv",
        price: 39.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1545974452-caa517d2f68b?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1545974452-caa517d2f68b?w=800&h=1200&fit=crop"
        ],
        badge: null,
        rating: 4.7,
        reviews: 289,
        description: "Winter is coming. House sigils and the Iron Throne in stunning minimalist design.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["hbo", "fantasy", "medieval", "epic"]
    },
    {
        id: 15,
        name: "The Office",
        category: "tv",
        price: 32.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=1200&fit=crop"
        ],
        badge: "New",
        rating: 4.9,
        reviews: 523,
        description: "That's what she said! Iconic Office quotes and Dunder Mifflin designs.",
        sizes: ["A4", "A3", "A2", "50x70cm"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        tags: ["comedy", "sitcom", "quotes", "nbc"]
    },
    
    // Gift Sets
    {
        id: 16,
        name: "Movie Lovers Gift Set",
        category: "gifts",
        price: 89.99,
        originalPrice: 119.99,
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=1200&fit=crop"
        ],
        badge: "Gift Set",
        rating: 4.9,
        reviews: 134,
        description: "3 movie posters of your choice with matching frames. Perfect gift for film buffs.",
        sizes: ["A4", "A3"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        isGiftSet: true,
        includes: 3,
        tags: ["gift", "bundle", "movies", "value"]
    },
    {
        id: 17,
        name: "Anime Collection Gift Set",
        category: "gifts",
        price: 79.99,
        originalPrice: 104.99,
        image: "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800&h=1200&fit=crop"
        ],
        badge: "Gift Set",
        rating: 4.8,
        reviews: 98,
        description: "3 anime posters with premium frames. Curated for the ultimate anime fan.",
        sizes: ["A4", "A3"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        isGiftSet: true,
        includes: 3,
        tags: ["gift", "bundle", "anime", "value"]
    },
    {
        id: 18,
        name: "Music Lovers Gift Set",
        category: "gifts",
        price: 74.99,
        originalPrice: 99.99,
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=1200&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=1200&fit=crop"
        ],
        badge: "Gift Set",
        rating: 4.9,
        reviews: 156,
        description: "3 custom Spotify posters with scannable codes. Create the ultimate music gallery.",
        sizes: ["A4", "A3"],
        frames: ["Black", "White", "Wood", "Gold"],
        finishes: ["Matte", "Glossy"],
        inStock: true,
        isGiftSet: true,
        isCustomizable: true,
        includes: 3,
        tags: ["gift", "bundle", "spotify", "value", "personalized"]
    }
];

// Size pricing
const sizePricing = {
    "A4": 0,
    "A3": 10,
    "A2": 20,
    "50x70cm": 30
};

// Frame pricing
const framePricing = {
    "Black": 0,
    "White": 0,
    "Wood": 15,
    "Gold": 25
};

// Finish pricing
const finishPricing = {
    "Matte": 0,
    "Glossy": 5
};

// Size dimensions
const sizeDimensions = {
    "A4": "21 × 29.7 cm (8.3 × 11.7 in)",
    "A3": "29.7 × 42 cm (11.7 × 16.5 in)",
    "A2": "42 × 59.4 cm (16.5 × 23.4 in)",
    "50x70cm": "50 × 70 cm (19.7 × 27.6 in)"
};

// Categories
const categories = [
    { id: "all", name: "All Products", icon: "fas fa-th-large" },
    { id: "movies", name: "Movies", icon: "fas fa-film" },
    { id: "anime", name: "Anime & Manga", icon: "fas fa-dragon" },
    { id: "spotify", name: "Spotify Playlists", icon: "fab fa-spotify" },
    { id: "tv", name: "TV Shows", icon: "fas fa-tv" },
    { id: "custom", name: "Custom Orders", icon: "fas fa-magic" },
    { id: "gifts", name: "Gift Sets", icon: "fas fa-gift" }
];

// Discount codes
const discountCodes = {
    "TIMELESS10": { type: "percentage", value: 10, minOrder: 0 },
    "WELCOME15": { type: "percentage", value: 15, minOrder: 50 },
    "FREESHIP": { type: "freeShipping", value: 0, minOrder: 0 },
    "SAVE20": { type: "percentage", value: 20, minOrder: 100 }
};

// Shipping rates
const shippingRates = {
    standard: { name: "Standard Shipping", price: 5.99, days: "5-7 business days" },
    express: { name: "Express Shipping", price: 12.99, days: "2-3 business days" },
    overnight: { name: "Overnight Shipping", price: 24.99, days: "1 business day" }
};

// Free shipping threshold
const freeShippingThreshold = 75;

// Helper functions
function getProductById(id) {
    return products.find(p => p.id === parseInt(id));
}

function getProductsByCategory(category) {
    if (category === "all") return products;
    return products.filter(p => p.category === category);
}

function searchProducts(query) {
    const searchTerm = query.toLowerCase();
    return products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
}

function sortProducts(productList, sortBy) {
    const sorted = [...productList];
    switch(sortBy) {
        case "price-low":
            return sorted.sort((a, b) => a.price - b.price);
        case "price-high":
            return sorted.sort((a, b) => b.price - a.price);
        case "rating":
            return sorted.sort((a, b) => b.rating - a.rating);
        case "bestsellers":
            return sorted.sort((a, b) => b.reviews - a.reviews);
        case "newest":
            return sorted.filter(p => p.badge === "New").concat(sorted.filter(p => p.badge !== "New"));
        default:
            return sorted;
    }
}

function calculatePrice(basePrice, size, frame, finish) {
    return basePrice + 
           (sizePricing[size] || 0) + 
           (framePricing[frame] || 0) + 
           (finishPricing[finish] || 0);
}

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function getBestSellers(limit = 8) {
    return [...products]
        .sort((a, b) => b.reviews - a.reviews)
        .slice(0, limit);
}

function getNewArrivals(limit = 8) {
    return products
        .filter(p => p.badge === "New")
        .slice(0, limit);
}

function getSaleItems(limit = 8) {
    return products
        .filter(p => p.originalPrice !== null)
        .slice(0, limit);
}

function getRelatedProducts(product, limit = 4) {
    return products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, limit);
}

// Path helper - detects if we're in pages folder and adjusts paths accordingly
function getBasePath() {
    const path = window.location.pathname;
    const isInPagesFolder = path.includes('/pages/');
    return isInPagesFolder ? '' : 'pages/';
}

function getProductUrl(productId) {
    return `${getBasePath()}product.html?id=${productId}`;
}

function getShopUrl(params = '') {
    return `${getBasePath()}shop.html${params}`;
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        products,
        sizePricing,
        framePricing,
        finishPricing,
        sizeDimensions,
        categories,
        discountCodes,
        shippingRates,
        freeShippingThreshold,
        getProductById,
        getProductsByCategory,
        searchProducts,
        sortProducts,
        calculatePrice,
        formatPrice,
        getBestSellers,
        getNewArrivals,
        getSaleItems,
        getRelatedProducts
    };
}
