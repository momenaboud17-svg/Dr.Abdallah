/**
 * Gallery JavaScript File - Dr. Abdullah Safwat Clinic
 * Version: 1.0.0
 */

 (function() {
    'use strict';

    // ============================================
    // Gallery Module
    // ============================================
    const Gallery = {
        // Gallery configuration
        config: {
            itemsPerPage: 12,
            currentPage: 1,
            currentCategory: 'all',
            lightboxActive: false,
            touchEnabled: true,
            autoplaySpeed: 3000,
            animationSpeed: 300
        },

        // Gallery data
        data: {
            categories: [
                { id: 'all', name: 'الكل', icon: 'fa-th-large' },
                { id: 'clinic', name: 'العيادة', icon: 'fa-hospital' },
                { id: 'surgery', name: 'عمليات', icon: 'fa-syringe' },
                { id: 'team', name: 'الفريق الطبي', icon: 'fa-users' },
                { id: 'equipment', name: 'الأجهزة', icon: 'fa-microscope' },
                { id: 'patients', name: 'مرضى', icon: 'fa-user-md' }
            ],
            
            images: [
                {
                    id: 1,
                    src: 'images/gallery/clinic-1.jpg',
                    thumbnail: 'images/gallery/thumb/clinic-1.jpg',
                    title: 'عيادة الدكتور عبدالله صفوت',
                    description: 'واجهة العيادة الخارجية - العاشر من رمضان',
                    category: 'clinic',
                    date: '2024-01-15',
                    featured: true
                },
                {
                    id: 2,
                    src: 'images/gallery/clinic-2.jpg',
                    thumbnail: 'images/gallery/thumb/clinic-2.jpg',
                    title: 'غرفة الكشف',
                    description: 'غرفة الكشف المجهزة بأحدث الأجهزة',
                    category: 'clinic',
                    date: '2024-01-15',
                    featured: true
                },
                {
                    id: 3,
                    src: 'images/gallery/surgery-1.jpg',
                    thumbnail: 'images/gallery/thumb/surgery-1.jpg',
                    title: 'غرفة العمليات',
                    description: 'غرفة العمليات المجهزة بأحدث التقنيات',
                    category: 'surgery',
                    date: '2024-02-10',
                    featured: true
                },
                {
                    id: 4,
                    src: 'images/gallery/surgery-2.jpg',
                    thumbnail: 'images/gallery/thumb/surgery-2.jpg',
                    title: 'عملية مياه بيضاء',
                    description: 'أثناء إجراء عملية المياه البيضاء باستخدام الفاكو',
                    category: 'surgery',
                    date: '2024-02-15'
                },
                {
                    id: 5,
                    src: 'images/gallery/team-1.jpg',
                    thumbnail: 'images/gallery/thumb/team-1.jpg',
                    title: 'الفريق الطبي',
                    description: 'الفريق الطبي للعيادة',
                    category: 'team',
                    date: '2024-01-20'
                },
                {
                    id: 6,
                    src: 'images/gallery/team-2.jpg',
                    thumbnail: 'images/gallery/thumb/team-2.jpg',
                    title: 'الدكتور مع الفريق',
                    description: 'الدكتور عبدالله صفوت مع الفريق الطبي',
                    category: 'team',
                    date: '2024-01-20'
                },
                {
                    id: 7,
                    src: 'images/gallery/equipment-1.jpg',
                    thumbnail: 'images/gallery/thumb/equipment-1.jpg',
                    title: 'جهاز الفيمتو ليزك',
                    description: 'أحدث جهاز فيمتو ليزك لتصحيح الإبصار',
                    category: 'equipment',
                    date: '2024-03-01'
                },
                {
                    id: 8,
                    src: 'images/gallery/equipment-2.jpg',
                    thumbnail: 'images/gallery/thumb/equipment-2.jpg',
                    title: 'جهاز الفاكو',
                    description: 'جهاز الفاكو لجراحات المياه البيضاء',
                    category: 'equipment',
                    date: '2024-03-01'
                },
                {
                    id: 9,
                    src: 'images/gallery/patients-1.jpg',
                    thumbnail: 'images/gallery/thumb/patients-1.jpg',
                    title: 'مريض بعد العملية',
                    description: 'مريض بعد إجراء عملية ناجحة',
                    category: 'patients',
                    date: '2024-02-20'
                },
                {
                    id: 10,
                    src: 'images/gallery/patients-2.jpg',
                    thumbnail: 'images/gallery/thumb/patients-2.jpg',
                    title: 'متابعة مريض',
                    description: 'متابعة حالة مريض بعد العملية',
                    category: 'patients',
                    date: '2024-02-22'
                }
            ]
        },

        // DOM elements
        elements: {
            galleryGrid: null,
            categoryFilters: null,
            loadMoreBtn: null,
            lightbox: null,
            lightboxImg: null,
            lightboxCaption: null,
            lightboxClose: null,
            lightboxPrev: null,
            lightboxNext: null,
            counter: null
        },

        // Current state
        state: {
            currentImageIndex: 0,
            filteredImages: [],
            visibleImages: []
        },

        // Initialize gallery
        init: function() {
            this.cacheElements();
            this.renderCategories();
            this.filterImages('all');
            this.renderGallery();
            this.initEventListeners();
            this.initLightbox();
            this.initInfiniteScroll();
        },

        // Cache DOM elements
        cacheElements: function() {
            this.elements.galleryGrid = document.querySelector('.gallery-grid');
            this.elements.categoryFilters = document.querySelector('.gallery-filters');
            this.elements.loadMoreBtn = document.querySelector('.load-more-btn');
            this.elements.counter = document.querySelector('.gallery-counter');
        },

        // Render category filters
        renderCategories: function() {
            if (!this.elements.categoryFilters) return;

            const filtersHtml = this.data.categories.map(cat => `
                <button class="filter-btn ${cat.id === 'all' ? 'active' : ''}" data-category="${cat.id}">
                    <i class="fas ${cat.icon}"></i>
                    <span>${cat.name}</span>
                    <span class="count">(${this.getCategoryCount(cat.id)})</span>
                </button>
            `).join('');

            this.elements.categoryFilters.innerHTML = filtersHtml;
        },

        // Get category count
        getCategoryCount: function(categoryId) {
            if (categoryId === 'all') {
                return this.data.images.length;
            }
            return this.data.images.filter(img => img.category === categoryId).length;
        },

        // Filter images by category
        filterImages: function(category) {
            this.config.currentCategory = category;
            
            this.state.filteredImages = category === 'all' 
                ? this.data.images 
                : this.data.images.filter(img => img.category === category);

            this.config.currentPage = 1;
            this.updateVisibleImages();
            this.updateCounter();
        },

        // Update visible images based on pagination
        updateVisibleImages: function() {
            const start = 0;
            const end = this.config.currentPage * this.config.itemsPerPage;
            this.state.visibleImages = this.state.filteredImages.slice(start, end);
        },

        // Render gallery grid
        renderGallery: function() {
            if (!this.elements.galleryGrid) return;

            if (this.state.visibleImages.length === 0) {
                this.elements.galleryGrid.innerHTML = `
                    <div class="no-results">
                        <i class="fas fa-images"></i>
                        <h3>لا توجد صور</h3>
                        <p>لا توجد صور في هذه الفئة</p>
                    </div>
                `;
                return;
            }

            const galleryHtml = this.state.visibleImages.map((image, index) => `
                <div class="gallery-item" data-id="${image.id}" data-index="${index}" data-category="${image.category}">
                    <div class="gallery-item-inner">
                        <img 
                            src="${image.thumbnail}" 
                            data-src="${image.src}"
                            alt="${image.title}"
                            class="gallery-image lazy"
                            loading="lazy"
                        >
                        <div class="gallery-overlay">
                            <h3>${image.title}</h3>
                            <p>${image.description}</p>
                            <div class="gallery-meta">
                                <span><i class="fas fa-calendar"></i> ${image.date}</span>
                                <span><i class="fas fa-folder"></i> ${this.getCategoryName(image.category)}</span>
                            </div>
                            <button class="view-btn" onclick="Gallery.openLightbox(${image.id})">
                                <i class="fas fa-search-plus"></i>
                                <span>عرض</span>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');

            this.elements.galleryGrid.innerHTML = galleryHtml;

            // Lazy load images
            this.initLazyLoading();

            // Check if load more button should be visible
            this.toggleLoadMore();
        },

        // Get category name by ID
        getCategoryName: function(categoryId) {
            const category = this.data.categories.find(c => c.id === categoryId);
            return category ? category.name : '';
        },

        // Update gallery counter
        updateCounter: function() {
            if (!this.elements.counter) return;

            this.elements.counter.innerHTML = `
                عرض ${this.state.visibleImages.length} من ${this.state.filteredImages.length} صورة
            `;
        },

        // Toggle load more button
        toggleLoadMore: function() {
            if (!this.elements.loadMoreBtn) return;

            const hasMore = this.state.visibleImages.length < this.state.filteredImages.length;
            this.elements.loadMoreBtn.style.display = hasMore ? 'block' : 'none';
        },

        // Load more images
        loadMore: function() {
            this.config.currentPage++;
            this.updateVisibleImages();
            this.renderGallery();
        },

        // Initialize lazy loading
        initLazyLoading: function() {
            const images = document.querySelectorAll('.gallery-image.lazy');
            
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        },

        // Initialize infinite scroll
        initInfiniteScroll: function() {
            if (!this.elements.loadMoreBtn) return;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const hasMore = this.state.visibleImages.length < this.state.filteredImages.length;
                        if (hasMore) {
                            this.loadMore();
                        }
                    }
                });
            });

            observer.observe(this.elements.loadMoreBtn);
        },

        // Initialize lightbox
        initLightbox: function() {
            // Create lightbox HTML if it doesn't exist
            if (!document.querySelector('.gallery-lightbox')) {
                const lightboxHtml = `
                    <div class="gallery-lightbox">
                        <div class="lightbox-content">
                            <button class="lightbox-close">&times;</button>
                            <button class="lightbox-nav lightbox-prev">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                            <button class="lightbox-nav lightbox-next">
                                <i class="fas fa-chevron-left"></i>
                            </button>
                            <div class="lightbox-image-container">
                                <img src="" alt="" class="lightbox-image">
                            </div>
                            <div class="lightbox-caption"></div>
                            <div class="lightbox-counter"></div>
                        </div>
                    </div>
                `;
                document.body.insertAdjacentHTML('beforeend', lightboxHtml);
            }

            // Cache lightbox elements
            this.elements.lightbox = document.querySelector('.gallery-lightbox');
            this.elements.lightboxImg = document.querySelector('.lightbox-image');
            this.elements.lightboxCaption = document.querySelector('.lightbox-caption');
            this.elements.lightboxCounter = document.querySelector('.lightbox-counter');
            this.elements.lightboxClose = document.querySelector('.lightbox-close');
            this.elements.lightboxPrev = document.querySelector('.lightbox-prev');
            this.elements.lightboxNext = document.querySelector('.lightbox-next');

            // Add event listeners
            this.elements.lightboxClose.addEventListener('click', () => this.closeLightbox());
            this.elements.lightboxPrev.addEventListener('click', () => this.navigateLightbox(-1));
            this.elements.lightboxNext.addEventListener('click', () => this.navigateLightbox(1));

            // Close on overlay click
            this.elements.lightbox.addEventListener('click', (e) => {
                if (e.target === this.elements.lightbox) {
                    this.closeLightbox();
                }
            });

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (!this.config.lightboxActive) return;

                switch(e.key) {
                    case 'Escape':
                        this.closeLightbox();
                        break;
                    case 'ArrowLeft':
                        this.navigateLightbox(1);
                        break;
                    case 'ArrowRight':
                        this.navigateLightbox(-1);
                        break;
                }
            });

            // Touch navigation for mobile
            let touchStartX = 0;
            this.elements.lightbox.addEventListener('touchstart', (e) => {
                touchStartX = e.touches[0].clientX;
            });

            this.elements.lightbox.addEventListener('touchend', (e) => {
                if (!this.config.touchEnabled) return;
                
                const touchEndX = e.changedTouches[0].clientX;
                const diff = touchStartX - touchEndX;

                if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                        this.navigateLightbox(1);
                    } else {
                        this.navigateLightbox(-1);
                    }
                }
            });
        },

        // Open lightbox
        openLightbox: function(imageId) {
            const image = this.data.images.find(img => img.id === imageId);
            if (!image) return;

            this.state.currentImageIndex = this.state.filteredImages.findIndex(img => img.id === imageId);
            this.config.lightboxActive = true;

            this.updateLightboxImage();
            this.elements.lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        },

        // Update lightbox image
        updateLightboxImage: function() {
            const image = this.state.filteredImages[this.state.currentImageIndex];
            if (!image) return;

            this.elements.lightboxImg.src = image.src;
            this.elements.lightboxImg.alt = image.title;
            
            this.elements.lightboxCaption.innerHTML = `
                <h3>${image.title}</h3>
                <p>${image.description}</p>
                <div class="lightbox-meta">
                    <span><i class="fas fa-calendar"></i> ${image.date}</span>
                    <span><i class="fas fa-folder"></i> ${this.getCategoryName(image.category)}</span>
                </div>
            `;

            this.elements.lightboxCounter.innerHTML = `
                ${this.state.currentImageIndex + 1} / ${this.state.filteredImages.length}
            `;

            // Update navigation buttons visibility
            this.elements.lightboxPrev.style.display = this.state.currentImageIndex > 0 ? 'flex' : 'none';
            this.elements.lightboxNext.style.display = 
                this.state.currentImageIndex < this.state.filteredImages.length - 1 ? 'flex' : 'none';
        },

        // Navigate lightbox
        navigateLightbox: function(direction) {
            const newIndex = this.state.currentImageIndex + direction;
            
            if (newIndex >= 0 && newIndex < this.state.filteredImages.length) {
                this.state.currentImageIndex = newIndex;
                this.updateLightboxImage();
            }
        },

        // Close lightbox
        closeLightbox: function() {
            this.config.lightboxActive = false;
            this.elements.lightbox.classList.remove('active');
            document.body.style.overflow = '';
        },

        // Initialize event listeners
        initEventListeners: function() {
            // Category filters
            if (this.elements.categoryFilters) {
                this.elements.categoryFilters.addEventListener('click', (e) => {
                    const filterBtn = e.target.closest('.filter-btn');
                    if (!filterBtn) return;

                    const category = filterBtn.dataset.category;
                    
                    // Update active state
                    document.querySelectorAll('.filter-btn').forEach(btn => {
                        btn.classList.toggle('active', btn.dataset.category === category);
                    });

                    this.filterImages(category);
                    this.renderGallery();
                });
            }

            // Load more button
            if (this.elements.loadMoreBtn) {
                this.elements.loadMoreBtn.addEventListener('click', () => {
                    this.loadMore();
                });
            }

            // Gallery item click
            if (this.elements.galleryGrid) {
                this.elements.galleryGrid.addEventListener('click', (e) => {
                    const viewBtn = e.target.closest('.view-btn');
                    if (!viewBtn) return;

                    const galleryItem = e.target.closest('.gallery-item');
                    if (galleryItem) {
                        const imageId = parseInt(galleryItem.dataset.id);
                        this.openLightbox(imageId);
                    }
                });
            }
        }
    };

    // ============================================
    // Add gallery styles
    // ============================================
    const style = document.createElement('style');
    style.textContent = `
        .gallery-section {
            padding: 60px 0;
        }

        .gallery-filters {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
            margin-bottom: 40px;
        }

        .filter-btn {
            padding: 12px 25px;
            border: 2px solid var(--medium-gray);
            background: white;
            color: var(--text-primary);
            border-radius: 50px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }

        .filter-btn i {
            color: var(--accent-gold);
        }

        .filter-btn .count {
            color: var(--text-muted);
            font-size: 12px;
        }

        .filter-btn:hover,
        .filter-btn.active {
            background: var(--gradient-primary);
            color: white;
            border-color: var(--accent-gold);
        }

        .filter-btn:hover i,
        .filter-btn.active i {
            color: var(--accent-gold);
        }

        .gallery-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 25px;
            margin-bottom: 40px;
        }

        .gallery-item {
            position: relative;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: var(--shadow-md);
            cursor: pointer;
        }

        .gallery-item-inner {
            position: relative;
            aspect-ratio: 4/3;
        }

        .gallery-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
        }

        .gallery-item:hover img {
            transform: scale(1.1);
        }

        .gallery-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(to top, rgba(15,23,42,0.95), rgba(15,23,42,0.5));
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            padding: 20px;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .gallery-item:hover .gallery-overlay {
            opacity: 1;
        }

        .gallery-overlay h3 {
            color: white;
            font-size: 18px;
            margin-bottom: 5px;
            transform: translateY(20px);
            transition: transform 0.3s ease;
        }

        .gallery-overlay p {
            color: rgba(255,255,255,0.8);
            font-size: 14px;
            margin-bottom: 10px;
            transform: translateY(20px);
            transition: transform 0.3s ease 0.1s;
        }

        .gallery-meta {
            display: flex;
            gap: 15px;
            margin-bottom: 15px;
            transform: translateY(20px);
            transition: transform 0.3s ease 0.2s;
        }

        .gallery-meta span {
            color: var(--accent-gold);
            font-size: 12px;
        }

        .gallery-meta i {
            margin-left: 5px;
        }

        .view-btn {
            background: var(--accent-gold);
            border: none;
            padding: 10px 20px;
            border-radius: 50px;
            color: var(--primary-dark);
            font-weight: 700;
            cursor: pointer;
            transform: translateY(20px);
            transition: all 0.3s ease 0.3s;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            width: fit-content;
        }

        .view-btn:hover {
            background: white;
            transform: translateY(15px);
        }

        .gallery-item:hover .gallery-overlay h3,
        .gallery-item:hover .gallery-overlay p,
        .gallery-item:hover .gallery-meta,
        .gallery-item:hover .view-btn {
            transform: translateY(0);
        }

        /* Lightbox Styles */
        .gallery-lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.95);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }

        .gallery-lightbox.active {
            opacity: 1;
            visibility: visible;
        }

        .lightbox-content {
            position: relative;
            width: 90%;
            height: 90%;
            display: flex;
            flex-direction: column;
        }

        .lightbox-image-container {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .lightbox-image {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            border-radius: 10px;
        }

        .lightbox-caption {
            text-align: center;
            color: white;
            padding: 20px;
        }

        .lightbox-caption h3 {
            color: var(--accent-gold);
            margin-bottom: 5px;
        }

        .lightbox-caption p {
            color: rgba(255,255,255,0.8);
        }

        .lightbox-meta {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-top: 10px;
        }

        .lightbox-meta span {
            color: var(--accent-gold);
            font-size: 14px;
        }

        .lightbox-counter {
            position: absolute;
            top: 20px;
            right: 20px;
            color: white;
            font-size: 14px;
            background: rgba(0,0,0,0.5);
            padding: 5px 15px;
            border-radius: 20px;
        }

        .lightbox-close {
            position: absolute;
            top: 20px;
            left: 20px;
            width: 40px;
            height: 40px;
            background: rgba(255,255,255,0.1);
            border: none;
            color: white;
            font-size: 24px;
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 10;
        }

        .lightbox-close:hover {
            background: var(--accent-gold);
            color: var(--primary-dark);
            transform: rotate(90deg);
        }

        .lightbox-nav {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 50px;
            height: 50px;
            background: rgba(255,255,255,0.1);
            border: 2px solid var(--accent-gold);
            color: white;
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10;
        }

        .lightbox-nav:hover {
            background: var(--accent-gold);
            color: var(--primary-dark);
        }

        .lightbox-prev {
            right: 20px;
        }

        .lightbox-next {
            left: 20px;
        }

        .load-more-btn {
            text-align: center;
            margin-top: 40px;
        }

        .no-results {
            text-align: center;
            padding: 60px;
            color: var(--text-muted);
        }

        .no-results i {
            font-size: 60px;
            color: var(--accent-gold);
            margin-bottom: 20px;
        }

        /* Responsive */
        @media (max-width: 768px) {
            .gallery-filters {
                gap: 5px;
            }

            .filter-btn {
                padding: 8px 15px;
                font-size: 12px;
            }

            .gallery-grid {
                grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                gap: 15px;
            }

            .lightbox-nav {
                width: 40px;
                height: 40px;
            }

            .lightbox-prev {
                right: 10px;
            }

            .lightbox-next {
                left: 10px;
            }
        }

        @media (max-width: 480px) {
            .gallery-grid {
                grid-template-columns: 1fr;
            }

            .lightbox-meta {
                flex-direction: column;
                gap: 5px;
            }
        }
    `;

    document.head.appendChild(style);

    // Export Gallery to global scope
    window.Gallery = Gallery;

    // Initialize gallery when DOM is ready
    document.addEventListener('DOMContentLoaded', () => {
        if (document.querySelector('.gallery-grid')) {
            Gallery.init();
        }
    });

})();