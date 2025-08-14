// Smooth scrolling for navigation links
        document.querySelectorAll('nav a').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Mobile navigation toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const mainNav = document.getElementById('main-nav');

        if (menuToggle && mainNav) {
            menuToggle.addEventListener('click', () => {
                const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
                menuToggle.setAttribute('aria-expanded', !isExpanded);
                mainNav.classList.toggle('active');
            });

            // Close menu when a link is clicked
            mainNav.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    if (mainNav.classList.contains('active')) {
                        menuToggle.setAttribute('aria-expanded', 'false');
                        mainNav.classList.remove('active');
                    }
                });
            });

            // Close menu on Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && mainNav.classList.contains('active')) {
                    menuToggle.setAttribute('aria-expanded', 'false');
                    mainNav.classList.remove('active');
                }
            });
        }

        // --- Gallery Filtering Logic ---
        document.addEventListener('DOMContentLoaded', () => {
            const galleryItems = document.querySelectorAll('#gallery-grid-container .gallery-item');
            const eventPhotoSlots = document.querySelectorAll('#events .event-photo-slot');
            const filterButtons = document.querySelectorAll('#gallery-filter-buttons .filter-btn');

            function filterGallery(filterTag) {
                galleryItems.forEach(item => {
                    const tags = item.dataset.eventTags ? item.dataset.eventTags.split(',').map(tag => tag.trim()) : [];
                    const isAddCard = item.classList.contains('add-photo-card');

                    // Delay removing/adding 'hidden' class to allow CSS transitions to play
                    setTimeout(() => {
                        if (filterTag === 'all' || isAddCard || tags.includes(filterTag)) {
                            item.classList.remove('hidden');
                        } else {
                            item.classList.add('hidden');
                        }
                    }, 0); // Small delay to ensure display property changes before transition
                });

                // Scroll to gallery after filtering
                document.getElementById('gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
            }

            // Click listener for event photos (to filter gallery)
            eventPhotoSlots.forEach(slot => {
                slot.addEventListener('click', function() {
                    const eventName = this.dataset.eventName;
                    if (eventName) {
                        filterGallery(eventName);

                        // Update active state of filter buttons
                        filterButtons.forEach(btn => btn.classList.remove('active'));
                        const targetBtn = document.querySelector(`.filter-btn[data-filter="${eventName}"]`);
                        if (targetBtn) {
                            targetBtn.classList.add('active');
                            targetBtn.setAttribute('aria-pressed', 'true');
                        }
                        // Set 'all' button to false if another filter is active
                        const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
                        if (allBtn && targetBtn !== allBtn) {
                            allBtn.setAttribute('aria-pressed', 'false');
                        }
                    }
                });
                 // Add keyboard support for event photo slots
                slot.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.click();
                    }
                });
            });

            // Click listeners for filter buttons
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const filter = this.dataset.filter;
                    filterGallery(filter);

                    // Update active state and aria-pressed
                    filterButtons.forEach(btn => {
                        btn.classList.remove('active');
                        btn.setAttribute('aria-pressed', 'false');
                    });
                    this.classList.add('active');
                    this.setAttribute('aria-pressed', 'true');
                });
                 // Add keyboard support for filter buttons
                button.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.click();
                    }
                });
            });

            // Initial filter to ensure 'all' is active and visible on load
            filterGallery('all');
        });

        // Image Lightbox Logic
        const lightbox = document.getElementById('image-lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const closeBtn = document.querySelector('.close-btn');
        const galleryImgs = document.querySelectorAll('.gallery-item:not(.add-photo-card) .gallery-img');

        galleryImgs.forEach(img => {
            img.addEventListener('click', function() {
                lightbox.classList.add('active');
                lightboxImg.src = this.src;
                lightboxImg.alt = this.alt;
                lightbox.focus(); // Move focus to lightbox
            });
             // Add keyboard support for gallery images
            img.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });

        closeBtn.addEventListener('click', () => {
            lightbox.classList.remove('active');
            lightboxImg.src = ''; // Clear image src
            // Optionally return focus to the element that opened the lightbox
        });

        // Keyboard support for closing lightbox
        closeBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                closeBtn.click();
            }
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) { // Close if clicked outside the image
                lightbox.classList.remove('active');
                lightboxImg.src = '';
            }
        });

        // Close lightbox on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
                lightboxImg.src = '';
            }
        });


        // Back to Top Button Logic
        const backToTopButton = document.getElementById('back-to-top');

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) { // Show button after scrolling 300px
                backToTopButton.style.display = 'block';
            } else {
                backToTopButton.style.display = 'none';
            }
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Dynamic year in footer
        const currentYearSpan = document.getElementById('current-year');
        if (currentYearSpan) {
            currentYearSpan.textContent = new Date().getFullYear();
        }

        // Intersection Observer for section animations
        document.addEventListener('DOMContentLoaded', () => {
            const sections = document.querySelectorAll('.section');

            const observerOptions = {
                root: null, // relative to the viewport
                rootMargin: '0px',
                threshold: 0.1 // Trigger when 10% of the item is visible
            };

            const sectionObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in-visible');
                        observer.unobserve(entry.target); // Stop observing once animated
                    }
                });
            }, observerOptions);

            sections.forEach(section => {
                // Add the initial hidden state. The CSS already sets opacity and transform.
                // section.classList.add('fade-in-hidden'); // Not strictly needed if CSS default is hidden
                sectionObserver.observe(section);
            });
        });