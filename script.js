    // Mobile menu toggle
    function toggleMobileMenu() {
      const nav = document.getElementById('main-nav');
      nav.classList.toggle('mobile-open');
    }

    // Auto-close menu on link click
    document.querySelectorAll('#main-nav a').forEach(link => {
      link.addEventListener('click', () => {
        document.getElementById('main-nav').classList.remove('mobile-open');
      });
    });

    // Tab switching
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        tabs.forEach(t => { t.classList.remove('active'); t.classList.add('text-slate-500'); });
        contents.forEach(c => c.classList.add('hidden'));

        btn.classList.add('active');
        btn.classList.remove('text-slate-500');
        document.getElementById('tab-' + btn.dataset.tab).classList.remove('hidden');
      });
    });

    // See more toggle
    function setupSeeMore(btnId, extraId, wrapId) {
      const btn = document.getElementById(btnId);
      const extra = document.getElementById(extraId);
      let expanded = false;

      btn.addEventListener('click', () => {
        expanded = !expanded;

        if (expanded) {
          extra.classList.remove('hidden');
          const cards = extra.querySelectorAll('.service-card');
          cards.forEach((card, i) => {
            card.style.animation = 'none';
            card.offsetHeight;
            card.style.animation = '';
            card.style.animationDelay = (0.04 + i * 0.08) + 's';
          });
          btn.innerHTML = 'See less <span>↑</span>';
        } else {
          extra.classList.add('hidden');
          btn.innerHTML = 'See more <span>→</span>';
        }
      });
    }

    setupSeeMore('aircon-see-more', 'aircon-extra', 'aircon-see-more-wrap');
    setupSeeMore('kitchen-see-more', 'kitchen-extra', 'kitchen-see-more-wrap');





       // Carousel Functionality
    const slidesContainer = document.getElementById('carousel-slides');
    const slides = slidesContainer.querySelectorAll('.carousel-slide');
    const dotsContainer = document.getElementById('carousel-dots');
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoplayInterval;

    // Update slide position
    function updateSlide(index) {
      currentSlide = index;
      slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
      
      // Update dots
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    // Next slide
    function nextSlide() {
      const next = (currentSlide + 1) % totalSlides;
      updateSlide(next);
    }

    // Previous slide
    function prevSlide() {
      const prev = (currentSlide - 1 + totalSlides) % totalSlides;
      updateSlide(prev);
    }

    // Autoplay
    function startAutoplay() {
      autoplayInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function stopAutoplay() {
      clearInterval(autoplayInterval);
    }

    // Event Listeners
    nextBtn.addEventListener('click', () => {
      nextSlide();
      stopAutoplay();
      startAutoplay(); // Restart autoplay after manual navigation
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      stopAutoplay();
      startAutoplay();
    });

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        updateSlide(index);
        stopAutoplay();
        startAutoplay();
      });
    });

    // Pause autoplay on hover
    slidesContainer.addEventListener('mouseenter', stopAutoplay);
    slidesContainer.addEventListener('mouseleave', startAutoplay);

    // Start autoplay on load
    startAutoplay();

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    slidesContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });

    slidesContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    });

    function handleSwipe() {
      if (touchEndX < touchStartX - 50) {
        // Swipe left
        nextSlide();
        stopAutoplay();
        startAutoplay();
      }
      if (touchEndX > touchStartX + 50) {
        // Swipe right
        prevSlide();
        stopAutoplay();
        startAutoplay();
      }
    }