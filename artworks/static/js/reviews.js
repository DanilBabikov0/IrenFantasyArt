/* ============================================
   Страница «Отзывы» — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
    initReadMore();
    initLightbox();
    initScrollAnimations();
});

/* --- «Читать полностью» --- */
function initReadMore() {
    var blocks = document.querySelectorAll('.review-text');
    blocks.forEach(function (block) {
        var text = block.textContent.trim();
        if (text.length > 400) {
            var fullText = text;
            var truncatedText = text.substring(0, 400) + '…';
            
            block.innerHTML = '<span class="review-text-full">' + truncatedText + '</span><span class="review-text-truncated">' + fullText + '</span>';
            
            var btn = document.createElement('button');
            btn.className = 'review-read-more';
            btn.textContent = 'Читать полностью';
            btn.setAttribute('aria-expanded', 'false');
            
            btn.addEventListener('click', function () {
                var isExpanded = btn.getAttribute('aria-expanded') === 'true';
                if (isExpanded) {
                    block.classList.remove('show-truncated');
                    btn.textContent = 'Читать полностью';
                    btn.setAttribute('aria-expanded', 'false');
                } else {
                    block.classList.add('show-truncated');
                    btn.textContent = 'Свернуть';
                    btn.setAttribute('aria-expanded', 'true');
                }
            });
            
            block.appendChild(btn);
        }
    });
}

/* --- Lightbox --- */
function initLightbox() {
    var modal = document.getElementById('lightboxModal');
    if (!modal) return;
    
    var overlay = document.getElementById('lightboxOverlay');
    var closeBtn = document.getElementById('lightboxClose');
    var prevBtn = document.getElementById('lightboxPrev');
    var nextBtn = document.getElementById('lightboxNext');
    var lightboxImg = document.getElementById('lightboxImage');
    var caption = document.getElementById('lightboxCaption');
    
    var cards = document.querySelectorAll('.review-photo-wrapper');
    var images = [];
    var currentIndex = 0;
    
    cards.forEach(function (card, index) {
        var img = card.querySelector('.review-photo');
        if (img) {
            images.push({
                src: img.src,
                alt: img.alt || ''
            });
            
            card.addEventListener('click', function () {
                currentIndex = index;
                openLightbox(images[currentIndex].src, images[currentIndex].alt);
            });
        }
    });
    
    function openLightbox(src, altText) {
        lightboxImg.src = src;
        lightboxImg.alt = altText;
        caption.textContent = altText;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function showNext() {
        currentIndex = (currentIndex + 1) % images.length;
        lightboxImg.src = images[currentIndex].src;
        lightboxImg.alt = images[currentIndex].alt;
        caption.textContent = images[currentIndex].alt;
    }
    
    function showPrev() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentIndex].src;
        lightboxImg.alt = images[currentIndex].alt;
        caption.textContent = images[currentIndex].alt;
    }
    
    if (overlay) overlay.addEventListener('click', closeLightbox);
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (nextBtn) nextBtn.addEventListener('click', showNext);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    
    // Клавиатурная навигация
    document.addEventListener('keydown', function (e) {
        if (!modal.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });
}

/* --- Анимации при скролле --- */
function initScrollAnimations() {
    var cards = document.querySelectorAll('.review-card');
    if (!cards.length) return;
    
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    cards.forEach(function (card, index) {
        card.style.transitionDelay = (index % 3) * 0.1 + 's';
        observer.observe(card);
    });
}
