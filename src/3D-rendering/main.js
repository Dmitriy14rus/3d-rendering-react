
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
    hSlides[hCur].classList.remove('active');
    hDots[hCur].classList.remove('active');
    hCur = i;
    hSlides[hCur].classList.add('active');
    hDots[hCur].classList.add('active');
}
function hNext() { hShow((hCur + 1) % hSlides.length); }
function hStart() { hTimer = setInterval(hNext, HERO_MS); }
hStart();

hDots.forEach(function (d) {
    d.addEventListener('click', function () {
        clearInterval(hTimer);
        hShow(Number(d.dataset.idx));
        hStart();
    });
});

/* -------------------------------------------------------
   SWIPER — ПРИМЕРЫ РАБОТ
   Количество слайдов на десктопе (>= 992px): 3
   Автопереключение: ВЫКЛЮЧЕНО.
   Чтобы ВКЛЮЧИТЬ — раскомментируйте блок autoplay.
------------------------------------------------------- */
new Swiper('.portfolioSwiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,

    // autoplay: {
    //   delay: 4000,           // <- задержка авто-переключения (мс)
    //   disableOnInteraction: false,
    // },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {
        600: { slidesPerView: 2 },  // планшеты: 2 слайда
        992: { slidesPerView: 3 },  // десктоп:  3 слайда
    },
});

/* -------------------------------------------------------
   БУРГЕР-МЕНЮ
------------------------------------------------------- */
var burger = document.getElementById('burger');
var mobNav = document.getElementById('mobNav');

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
