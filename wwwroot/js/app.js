const translations = {
    EN: {
        topBar: "Free Express Shipping on Orders Over 50 AZN!",
        navHome: "Home",
        navShop: "Shop",
        navQuiz: "Skin Quiz",
        navAbout: "About Us",
        navContact: "Contact",
        searchPlaceholder: "Search...",
        heroTitle: "Unlock Your Skin's Natural Radiance",
        heroSubtitle: "GlowLab brings you organic formulations and aesthetic velvet tones designed to elevate your daily routine.",
        shopNow: "Shop Collection",
        takeQuiz: "Take Skin Quiz",
        categoriesTitle: "Curated Collections",
        categoriesSub: "Minimalist skincare & cosmetics tailored for your natural glow",
        bestSellersTitle: "Best Sellers",
        bestSellersSub: "Explore our most loved skincare & cosmetic essentials",
        quizBannerTitle: "Not Sure What Your Skin Needs?",
        quizBannerSub: "Complete our 2-minute Smart Quiz to get your custom skincare routine.",
        startQuiz: "Start Quiz →",
        trendingTitle: "Trending Now",
        trendingSub: "Top products everyone is talking about this week",
        addToCart: "Add to Cart",
        footerDesc: "GlowLab presents minimalist, premium cosmetics that highlight your skin's natural beauty.",
        footerCats: "Categories",
        footerCustomer: "Customer Care",
        footerNewsletter: "Join Newsletter",
        newsletterSub: "Be the first to receive exclusive offers.",
        joinBtn: "Join",
        rights: "2026 GlowLab Cosmetics. All rights reserved.",
        cartTitle: "Your Shopping Bag",
        cartTotal: "Total:",
        checkoutBtn: "Proceed to Checkout",
        reviewsHeader: "Customer Reviews",
        similarHeader: "You May Also Like",
        outOfStock: "Out of Stock",
        limitedStock: "Only {x} Left!",
        writeReviewBtn: "Write a Review",
        orderHistory: "Order History & Reviews",
        addedWishlistToast: "Item saved to your favorites wishlist!",
        removedWishlistToast: "Item removed from your favorites."
    },
    AZ: {
        topBar: "✨ 50 AZN və üzəri sifarişlərdə Pulsuz Ekspress Çatdırılma!",
        navHome: "Ana Səhifə",
        navShop: "Mağaza (Shop)",
        navQuiz: "Dəri Quizi",
        navAbout: "Haqqımızda",
        navContact: "Əlaqə",
        searchPlaceholder: "Axtarış...",
        heroTitle: "Dərinizin Təbii İşıltısını Kəşf Edin",
        heroSubtitle: "GlowLab dərinin sağlamlığını ön plana çıxaran orqanik formulalar və estetik çalarlarla sizə xüsusi qulluq təqdim edir.",
        shopNow: "İndi Alış-veriş Et",
        takeQuiz: "Dəri Analizi Et",
        categoriesTitle: "Eksklüziv Kolleksiyalar",
        categoriesSub: "Hər ehtiyaca uyğun minimalist və lüks kolleksiya",
        bestSellersTitle: "Ən Çox Bəyənilənlər",
        bestSellersSub: "Müştərilərimizin ən çox sevdiyi lüks məhsullar",
        quizBannerTitle: "Dərinizə Nə Lazımdır?",
        quizBannerSub: "2 dəqiqəlik Smart Quiz-i tamamlayın, sizə tam uyğun rutin məhsullarını seçək.",
        startQuiz: "Quiz-ə Başla →",
        trendingTitle: "Trendlərdə Olanlar",
        trendingSub: "Bu həftə ən çox satılan GlowLab məhsulları",
        addToCart: "Səbətə At",
        footerDesc: "GlowLab dərinin təbii gözəlliyini ön plana çıxaran minimalist və yüksək keyfiyyətli kosmetik məhsullar təqdim edir.",
        footerCats: "Kateqoriyalar",
        footerCustomer: "Müştəri Xidməti",
        footerNewsletter: "Bülletenə Qoşul",
        newsletterSub: "Xüsusi endirimlərdən ilk siz xəbərdar olun.",
        joinBtn: "Qoşul",
        rights: "2026 GlowLab Cosmetics. Bütün hüquqlar qorunur.",
        cartTitle: "Səbətim",
        cartTotal: "Cəmi:",
        checkoutBtn: "Sifarişi Rəsmiləşdir",
        reviewsHeader: "Müştəri Rəyləri",
        similarHeader: "Buna Oxşar Məhsullar",
        outOfStock: "Stokda Bitişib",
        limitedStock: "Son {x} ədəd!",
        writeReviewBtn: "Rəy Yaz",
        orderHistory: "Sifariş Tarixçəniz və Rəy Yazılması",
        addedWishlistToast: "Məhsul favoritlər siyahınıza əlavə edildi!",
        removedWishlistToast: "Məhsul favoritlərdən çıxarıldı."
    }
};

let currentLang = localStorage.getItem('glowlab_lang') || 'EN';

const glowLabData = {
    products: [
        {
            id: 1,
            name: "Velvet Matte Lipstick - Crimson Touch",
            brand: "Clinique",
            brandSlug: "clinique",
            category: "Makeup",
            categorySlug: "makeup",
            price: 24.50,
            oldPrice: 32.00,
            rating: 4.9,
            reviewsCount: 128,
            tag: "BESTSELLER",
            stock: 3,
            description: "A rich, non-drying formula that delivers a smooth velvet matte finish. Long-lasting shade.",
            image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
            skinType: "All",
            topRated: true,
            mostLoved: true,
            colors: [
                {
                    key: "crimson",
                    name: "Crimson Red",
                    hex: "#c8102e",
                    images: [
                        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
                        "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80",
                        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
                    ]
                },
                {
                    key: "nude",
                    name: "Soft Nude",
                    hex: "#d19a86",
                    images: [
                        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80&sat=-50",
                        "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80&sat=-50",
                        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80&sat=-50"
                    ]
                },
                {
                    key: "pink",
                    name: "Blush Pink",
                    hex: "#e05282",
                    images: [
                        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80&hue=300",
                        "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80&hue=300",
                        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80&hue=300"
                    ]
                },
                {
                    key: "berry",
                    name: "Deep Berry",
                    hex: "#6b1d2f",
                    images: [
                        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80&hue=260",
                        "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80&hue=260",
                        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80&hue=260"
                    ]
                }
            ],
            reviews: [
                { author: "Aysel K.", rating: 5, date: "12 Jul 2026", text: "The crimson shade is amazingly rich and doesn't dry out my lips at all!" }
            ]
        },
        {
            id: 2,
            name: "Hyaluronic Acid Hydrating Serum",
            brand: "Nécessaire",
            brandSlug: "necessaire",
            category: "Face Care",
            categorySlug: "face-care",
            price: 38.00,
            oldPrice: null,
            rating: 4.8,
            reviewsCount: 245,
            tag: "TOP RATED",
            stock: 12,
            description: "Concentrated serum that deeply hydrates skin layers for a plump, healthy glow.",
            image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
            images: [
                "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
            ],
            skinType: "Dry",
            topRated: true,
            mostLoved: false,
            reviews: []
        },
        {
            id: 3,
            name: "Botanical Repair Hair Mask",
            brand: "GlowLab Organics",
            brandSlug: "glowlab-organics",
            category: "Hair Care",
            categorySlug: "hair-care",
            price: 29.90,
            oldPrice: 35.00,
            rating: 4.7,
            reviewsCount: 89,
            tag: "SALE",
            stock: 4,
            description: "Restorative hair mask enriched with organic oils to repair damaged cuticles.",
            image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80",
            images: [
                "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1608248597261-83325803d46f?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80"
            ],
            skinType: "All",
            topRated: true,
            mostLoved: true,
            reviews: []
        },
        {
            id: 4,
            name: "Nourishing Shea Body Butter",
            brand: "Nécessaire",
            brandSlug: "necessaire",
            category: "Body Care",
            categorySlug: "body-care",
            price: 22.00,
            oldPrice: null,
            rating: 4.9,
            reviewsCount: 164,
            tag: "POPULAR",
            stock: 2,
            description: "Ultra-rich body butter with organic Shea butter for 24-hour hydration.",
            image: "https://images.unsplash.com/photo-1608248597261-83325803d46f?auto=format&fit=crop&w=600&q=80",
            images: [
                "https://images.unsplash.com/photo-1608248597261-83325803d46f?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80"
            ],
            skinType: "Dry",
            topRated: true,
            mostLoved: true,
            reviews: []
        },
        {
            id: 5,
            name: "Vitamin C Radiance Glow Cleanser",
            brand: "Chanel",
            brandSlug: "chanel",
            category: "Face Care",
            categorySlug: "face-care",
            price: 27.00,
            oldPrice: 30.00,
            rating: 4.6,
            reviewsCount: 92,
            tag: "LIMITED",
            stock: 5,
            description: "Gentle foaming gel infused with Vitamin C to brighten skin complexion.",
            image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
            images: [
                "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80"
            ],
            skinType: "Oily",
            topRated: true,
            mostLoved: false,
            reviews: []
        },
        {
            id: 6,
            name: "Rosewater Refreshing Facial Mist",
            brand: "GlowLab Organics",
            brandSlug: "glowlab-organics",
            category: "Face Care",
            categorySlug: "face-care",
            price: 18.50,
            oldPrice: 22.00,
            rating: 4.8,
            reviewsCount: 110,
            tag: "FRESH",
            stock: 8,
            description: "Pure organic rosewater spray to hydrate and soothe skin throughout the day.",
            image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
            images: [
                "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80"
            ],
            skinType: "All",
            topRated: true,
            mostLoved: false,
            reviews: []
        },
        {
            id: 7,
            name: "Luminous Silk Foundation - Warm Beige",
            brand: "Chanel",
            brandSlug: "chanel",
            category: "Makeup",
            categorySlug: "makeup",
            price: 45.00,
            oldPrice: 52.00,
            rating: 4.9,
            reviewsCount: 310,
            tag: "BESTSELLER",
            stock: 6,
            description: "Weightless fluid foundation delivering buildable medium coverage and a satin finish.",
            image: "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&w=600&q=80",
            colors: [
                {
                    key: "beige",
                    name: "Warm Beige",
                    hex: "#e5b88f",
                    images: [
                        "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&w=600&q=80",
                        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
                        "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80"
                    ]
                },
                {
                    key: "ivory",
                    name: "Light Ivory",
                    hex: "#f4d0b5",
                    images: [
                        "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&w=600&q=80&sat=-40",
                        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80&sat=-40",
                        "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80&sat=-40"
                    ]
                },
                {
                    key: "tan",
                    name: "Warm Tan",
                    hex: "#c48c5d",
                    images: [
                        "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&w=600&q=80&sat=40",
                        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80&sat=40",
                        "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80&sat=40"
                    ]
                }
            ],
            skinType: "All",
            topRated: true,
            mostLoved: true,
            reviews: []
        }
    ],
    cart: JSON.parse(localStorage.getItem('glowlab_cart')) || [],
    wishlist: JSON.parse(localStorage.getItem('glowlab_wishlist')) || [],
    orders: JSON.parse(localStorage.getItem('glowlab_orders')) || [
        {
            id: "GL-9482",
            date: "25 Aug 2026",
            total: 62.50,
            status: "Delivered",
            canReview: true,
            items: [{ productId: 1, name: "Velvet Matte Lipstick - Crimson Touch" }]
        }
    ]
};

function toggleLanguage() {
    const nextLang = currentLang === 'AZ' ? 'EN' : 'AZ';
    setLanguage(nextLang);
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('glowlab_lang', lang);

    const toggleWrap = document.getElementById('lang-toggle-wrap');
    const optAZ = document.getElementById('opt-az');
    const optEN = document.getElementById('opt-en');

    if (toggleWrap && optAZ && optEN) {
        if (lang === 'EN') {
            toggleWrap.classList.add('eng');
            optEN.classList.add('active');
            optAZ.classList.remove('active');
        } else {
            toggleWrap.classList.remove('eng');
            optAZ.classList.add('active');
            optEN.classList.remove('active');
        }
    }

    const t = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            if (el.tagName === 'INPUT' && el.type === 'text') {
                el.placeholder = t[key];
            } else {
                el.innerText = t[key];
            }
        }
    });

    if (typeof renderAllGrids === 'function') {
        renderAllGrids();
    }
}

function saveCart() {
    localStorage.setItem('glowlab_cart', JSON.stringify(glowLabData.cart));
    updateCartUI();
}

function saveWishlist() {
    localStorage.setItem('glowlab_wishlist', JSON.stringify(glowLabData.wishlist));
    updateWishlistUI();
}

function showToast(message, iconBadge = "💖") {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<div class="toast-badge">${iconBadge}</div><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

function addToCart(productId) {
    const prod = glowLabData.products.find(p => p.id === productId);
    if (!prod) return;

    const existingIndex = glowLabData.cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        glowLabData.cart[existingIndex].qty += 1;
    } else {
        glowLabData.cart.push({
            id: prod.id,
            name: prod.name,
            price: prod.price,
            image: prod.image,
            qty: 1
        });
    }
    saveCart();
    showToast(`${prod.name} added to cart!`, "🛒");
    openCartDrawer();
}

function removeFromCart(index) {
    glowLabData.cart.splice(index, 1);
    saveCart();
}

function updateCartUI() {
    const badge = document.querySelector('.cart-badge');
    const totalQty = glowLabData.cart.reduce((sum, item) => sum + item.qty, 0);
    if (badge) badge.innerText = totalQty;

    const cartContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    if (!cartContainer) return;

    cartContainer.innerHTML = '';
    let total = 0;

    if (glowLabData.cart.length === 0) {
        cartContainer.innerHTML = `<p style="text-align:center; color:#888; margin-top:30px;">Your bag is empty.</p>`;
    } else {
        glowLabData.cart.forEach((item, idx) => {
            total += item.price * item.qty;
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <img src="${item.image}" class="cart-item-img" alt="${item.name}">
                <div style="flex-grow:1;">
                    <div style="font-weight:600; font-size:0.9rem;">${item.name}</div>
                    <div style="font-size:0.85rem; color:#D48C70; font-weight:700; margin-top:4px;">${item.qty} x ${item.price.toFixed(2)} AZN</div>
                </div>
                <button onclick="removeFromCart(${idx})" style="color:#e06c53; font-size:1.1rem;">&times;</button>
            `;
            cartContainer.appendChild(div);
        });
    }

    if (cartTotalPrice) cartTotalPrice.innerText = total.toFixed(2) + " AZN";
}

function toggleWishlist(productId, btnElement) {
    const idx = glowLabData.wishlist.indexOf(productId);
    if (idx > -1) {
        glowLabData.wishlist.splice(idx, 1);
        if (btnElement) btnElement.classList.remove('active');
        showToast(translations[currentLang].removedWishlistToast, "🤍");
    } else {
        glowLabData.wishlist.push(productId);
        if (btnElement) btnElement.classList.add('active');
        showToast(translations[currentLang].addedWishlistToast, "💖");
    }
    saveWishlist();
}

function updateWishlistUI() {
    const badge = document.querySelector('.wishlist-badge');
    if (badge) badge.innerText = glowLabData.wishlist.length;
}

function getProductDetailPath() {
    return '/Home/ProductDetail';
}

function renderProductCard(product) {
    const isFav = glowLabData.wishlist.includes(product.id);
    const stockWarning = product.stock <= 5
        ? `<span class="badge-tag badge-stock">${translations[currentLang].limitedStock.replace('{x}', product.stock)}</span>`
        : (product.oldPrice ? `<span class="badge-tag badge-sale">SALE</span>` : '');

    const detailUrl = `${getProductDetailPath()}?id=${product.id}`;

    return `
        <div class="product-card">
            <div class="card-image-wrap">
                ${stockWarning}
                <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleWishlist(${product.id}, this)" title="Wishlist">
                    <svg viewBox="0 0 24 24" class="svg-icon"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </button>
                <a href="${detailUrl}">
                    <img src="${product.image}" class="card-img" alt="${product.name}">
                </a>
            </div>
            <div class="card-content">
                <span class="card-category">${product.brand || product.category}</span>
                <a href="${detailUrl}" class="card-title">${product.name}</a>
                <div class="rating-stars">
                    ★ ${product.rating} <span class="rating-count">(${product.reviewsCount})</span>
                </div>
                <div class="card-bottom">
                    <div class="price-box">
                        <span class="current-price">${product.price.toFixed(2)} AZN</span>
                        ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toFixed(2)} AZN</span>` : ''}
                    </div>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">${translations[currentLang].addToCart}</button>
                </div>
            </div>
        </div>
    `;
}

let carouselIndex = 0;

function moveCarousel(direction) {
    const track = document.getElementById('bestseller-carousel-track');
    const prevBtn = document.getElementById('bestseller-prev-btn');
    const nextBtn = document.getElementById('bestseller-next-btn');
    if (!track) return;

    const totalCards = glowLabData.products.filter(p => p.topRated).length;

    let visibleCards = 4;
    if (window.innerWidth <= 992) visibleCards = 2;
    if (window.innerWidth <= 576) visibleCards = 1;

    const maxIndex = Math.max(0, totalCards - visibleCards);

    carouselIndex += direction;
    if (carouselIndex < 0) carouselIndex = 0;
    if (carouselIndex > maxIndex) carouselIndex = maxIndex;

    const shift = carouselIndex * (100 / visibleCards + 2.5);
    track.style.transform = `translateX(-${shift}%)`;

    if (prevBtn) {
        if (carouselIndex === 0) prevBtn.classList.add('disabled');
        else prevBtn.classList.remove('disabled');
    }
    if (nextBtn) {
        if (carouselIndex >= maxIndex) nextBtn.classList.add('disabled');
        else nextBtn.classList.remove('disabled');
    }
}

function openCartDrawer() {
    document.getElementById('cart-drawer')?.classList.add('open');
    document.getElementById('drawer-overlay')?.classList.add('open');
}

function closeCartDrawer() {
    document.getElementById('cart-drawer')?.classList.remove('open');
    document.getElementById('drawer-overlay')?.classList.remove('open');
}

document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);
    updateCartUI();
    updateWishlistUI();

    document.getElementById('drawer-overlay')?.addEventListener('click', closeCartDrawer);
    document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);
});