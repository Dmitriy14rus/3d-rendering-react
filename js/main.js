
/* -------------------------------------------------------
   КОРРЕКЦИЯ МОБИЛЬНОЙ ШАПКИ ДЛЯ СТРАНИЦ С PHP-ШАПКОЙ
------------------------------------------------------- */
var siteHeader = document.querySelector('header');
var headerViewport = window.visualViewport;
var lastHeaderViewportOffset = null;

function updateHeaderViewportOffset() {
    if (!siteHeader || !headerViewport) {
        return;
    }

    var viewportOffset = window.matchMedia('(max-width: 768px)').matches
        ? (headerViewport.offsetTop || 0)
        : 0;

    if (viewportOffset === lastHeaderViewportOffset) {
        return;
    }

    siteHeader.style.transform = viewportOffset > 0
        ? 'translate3d(0, ' + viewportOffset + 'px, 0)'
        : '';
    lastHeaderViewportOffset = viewportOffset;
}

if (siteHeader && headerViewport) {
    headerViewport.addEventListener('scroll', updateHeaderViewportOffset, { passive: true });
    headerViewport.addEventListener('resize', updateHeaderViewportOffset);
    window.addEventListener('resize', updateHeaderViewportOffset);
    updateHeaderViewportOffset();
}

/* -------------------------------------------------------
   HERO СЛАЙДЕР ФОНОВ
   Задержка переключения: HERO_MS = 6000 мс (6 секунд)
   Чтобы изменить — поправьте значение HERO_MS ниже
------------------------------------------------------- */
var HERO_MS = 6000; // <- ЗАДЕРЖКА СЛАЙДЕРА ФОН (мс)

var hSlides = document.querySelectorAll('.hero-slide');
var hDots = document.querySelectorAll('.hero-dot');
var hCur = 0;
var hTimer;

function hShow(i) {
    if (!hSlides.length || i < 0 || i >= hSlides.length) {
        return;
    }

    if (hSlides[hCur]) {
        hSlides[hCur].classList.remove('active');
    }
    if (hDots[hCur]) {
        hDots[hCur].classList.remove('active');
    }
    hCur = i;
    hSlides[hCur].classList.add('active');
    if (hDots[hCur]) {
        hDots[hCur].classList.add('active');
    }
}
function hNext() {
    if (hSlides.length > 1) {
        hShow((hCur + 1) % hSlides.length);
    }
}
function hStart() {
    if (hSlides.length > 1) {
        hTimer = setInterval(hNext, HERO_MS);
    }
}
hStart();

hDots.forEach(function (d) {
    d.addEventListener('click', function () {
        clearInterval(hTimer);
        var index = Number(d.dataset.idx);
        hShow(Number.isInteger(index) ? index : Array.prototype.indexOf.call(hDots, d));
        hStart();
    });
});

/* -------------------------------------------------------
   SWIPER — ПРИМЕРЫ РАБОТ
   Количество слайдов на десктопе (>= 992px): 3
   Автопереключение: ВЫКЛЮЧЕНО.
   Чтобы ВКЛЮЧИТЬ — раскомментируйте блок autoplay.
------------------------------------------------------- */
if (window.Swiper && document.querySelector('.portfolioSwiper')) {
    new Swiper('.portfolioSwiper', {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            600: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
        },
    });
}

/* -------------------------------------------------------
   БУРГЕР-МЕНЮ
------------------------------------------------------- */
var burger = document.getElementById('burger');
var mobNav = document.getElementById('mobNav');

if (burger && mobNav) {
    burger.addEventListener('click', function () {
        burger.classList.toggle('open');
        mobNav.classList.toggle('open');
        document.body.style.overflow = mobNav.classList.contains('open') ? 'hidden' : '';
    });

    document.querySelectorAll('.mob-link').forEach(function (a) {
        a.addEventListener('click', function () {
            burger.classList.remove('open');
            mobNav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

/* -------------------------------------------------------
   ПОЯВЛЕНИЕ КАРТОЧЕК УСЛУГ ПРИ ПРОКРУТКЕ
------------------------------------------------------- */
var serviceCards = document.querySelectorAll('.srv-card--reveal');

if (serviceCards.length && !('IntersectionObserver' in window)) {
    serviceCards.forEach(function (card) {
        card.classList.add('is-visible');
    });
} else if (serviceCards.length) {
    var serviceObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            entry.target.classList.toggle(
                'is-visible',
                entry.isIntersecting && entry.intersectionRatio >= 0.15
            );
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -24px 0px' });

    serviceCards.forEach(function (card, index) {
        card.style.setProperty('--reveal-delay', (index * 110) + 'ms');
        serviceObserver.observe(card);
    });
}

/* -------------------------------------------------------
   LIGHTBOX ДЛЯ ГАЛЕРЕИ
------------------------------------------------------- */
let currentIndex = 0;
let galleryImages = [];

function openLightbox(index) {
    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-img');
    const images = document.querySelectorAll('.work-gallery a img');
    galleryImages = Array.from(images).map(img => ({
        src: img.parentElement.href,
        alt: img.alt
    }));

    currentIndex = index;
    modalImg.src = galleryImages[currentIndex].src;
    modalImg.alt = galleryImages[currentIndex].alt;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

function nextImage() {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    const modalImg = document.getElementById('lightbox-img');
    modalImg.src = galleryImages[currentIndex].src;
    modalImg.alt = galleryImages[currentIndex].alt;
}

function prevImage() {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    const modalImg = document.getElementById('lightbox-img');
    modalImg.src = galleryImages[currentIndex].src;
    modalImg.alt = galleryImages[currentIndex].alt;
}

// Обработчики событий
document.addEventListener('DOMContentLoaded', function() {
    var modal = document.getElementById('lightbox-modal');
    var modalImg = document.getElementById('lightbox-img');
    var closeButton = document.getElementById('lightbox-close');
    var previousButton = document.getElementById('lightbox-prev');
    var nextButton = document.getElementById('lightbox-next');

    if (!modal || !modalImg || !closeButton || !previousButton || !nextButton) {
        return;
    }

    // Открытие по клику на изображение
    document.querySelectorAll('.work-gallery a').forEach(function(link, index) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            openLightbox(index);
        });
    });

    // Закрытие по крестику
    closeButton.addEventListener('click', closeLightbox);

    // Закрытие по клику на overlay
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeLightbox();
        }
    });

    // Стрелочки
    previousButton.addEventListener('click', prevImage);
    nextButton.addEventListener('click', nextImage);

    // Клавиатура
    document.addEventListener('keydown', function(e) {
        if (modal.style.display === 'flex') {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                prevImage();
            } else if (e.key === 'ArrowRight') {
                nextImage();
            }
        }
    });

    // Свайпы для мобильных
    let startX = 0;
    let endX = 0;

    modal.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
    });

    modal.addEventListener('touchend', function(e) {
        endX = e.changedTouches[0].clientX;
        if (startX - endX > 50) {
            nextImage(); // Свайп влево - следующее
        } else if (endX - startX > 50) {
            prevImage(); // Свайп вправо - предыдущее
        }
    });
});
