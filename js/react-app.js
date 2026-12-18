(function () {
    var React = window.wp && window.wp.element;
    var appRoot = document.getElementById('rendering-app');
    var scrollRoot = document.getElementById('rendering-scroll-root');

    if (!appRoot && !scrollRoot) {
        return;
    }

    if (!React || !window.renderingAppData) {
        console.error('The React interface could not start: WordPress React or page data is unavailable.');
        return;
    }

    var h = React.createElement;
    var useEffect = React.useEffect;
    var useRef = React.useRef;
    var useState = React.useState;
    var data = window.renderingAppData;
    var themeUrl = data.themeUrl;
    var links = [
        { href: '#about', label: 'О нас' },
        { href: '#portfolio', label: 'Примеры работ' },
        { href: '#services', label: 'Услуги' },
        { href: '#contacts', label: 'Контакты' }
    ];

    function Header() {
        var menu = useState(false);
        var isOpen = menu[0];
        var setIsOpen = menu[1];

        useEffect(function () {
            document.body.style.overflow = isOpen ? 'hidden' : '';
            return function () {
                document.body.style.overflow = '';
            };
        }, [isOpen]);

        return h(React.Fragment, null,
            h('header', null,
                h('div', { className: 'container' },
                    h('div', { className: 'header-inner' },
                        h('div', { className: 'logo' },
                            h('a', { href: data.homeUrl }, '3D-', h('span', null, 'Rendering'))
                        ),
                        h('nav', { className: 'site-nav' },
                            h('ul', null, links.map(function (link) {
                                return h('li', { key: link.href },
                                    h('a', {
                                        href: link.href
                                    }, link.label)
                                );
                            }))
                        ),
                        h('button', {
                            className: 'burger' + (isOpen ? ' open' : ''),
                            type: 'button',
                            'aria-label': isOpen ? 'Закрыть меню' : 'Открыть меню',
                            'aria-expanded': isOpen,
                            onClick: function () { setIsOpen(!isOpen); }
                        },
                            h('span'), h('span'), h('span')
                        )
                    )
                )
            ),
            h('div', { className: 'mob-nav' + (isOpen ? ' open' : '') },
                links.map(function (link) {
                    return h('a', {
                        className: 'mob-link',
                        href: link.href,
                        key: link.href,
                        onClick: function () { setIsOpen(false); }
                    }, link.label);
                })
            )
        );
    }

    function Hero() {
        var slideState = useState(0);
        var activeSlide = slideState[0];
        var setActiveSlide = slideState[1];
        var entranceState = useState(false);
        var hasEntered = entranceState[0];
        var setHasEntered = entranceState[1];
        var sectionRef = useRef(null);
        var backgrounds = [0, 1, 2];

        useEffect(function () {
            var timer = window.setInterval(function () {
                setActiveSlide(function (current) { return (current + 1) % backgrounds.length; });
            }, 6000);
            return function () { window.clearInterval(timer); };
        }, []);

        useEffect(function () {
            if (!sectionRef.current || !('IntersectionObserver' in window)) {
                setHasEntered(true);
                return undefined;
            }

            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    setHasEntered(entry.isIntersecting && entry.intersectionRatio >= 0.1);
                });
            }, { threshold: 0.1 });

            observer.observe(sectionRef.current);
            return function () { observer.disconnect(); };
        }, []);

        return h('section', { id: 'about', ref: sectionRef },
            h('div', { className: 'hero-slides' },
                backgrounds.map(function (slide, index) {
                    return h('div', {
                        className: 'hero-slide' + (activeSlide === index ? ' active' : ''),
                        key: slide
                    });
                })
            ),
            h('div', { className: 'container' },
                h('div', { className: 'hero-body' },
                    h('div', { className: 'hero-text' + (hasEntered ? ' hero-entered' : '') },
                        h('h1', null, 'Привет! Меня зовут Мария и я', h('br'), h('span', null, '3D визуализатор.')),
                        h('p', null, '3D-визуализация интерьера — это создание фотореалистичных трёхмерных изображений будущих помещений на основе чертежей и планов. Она позволяет точно увидеть расстановку мебели, освещение, отделочные материалы и текстуры до начала ремонта. Визуализация экономит бюджет, предотвращая ошибки в дизайне, и помогает выбрать идеальный стиль.'),
                        h('p', null, 'Визуализация является частью дизайн-проекта и помогает согласовать все детали с заказчиком до начала закупа материалов для будущего ремонта.')
                    ),
                    h('div', { className: 'hero-avatar' + (hasEntered ? ' hero-entered' : '') },
                        h('picture', null,
                            h('source', {
                                srcSet: themeUrl + '/img/avatar/maria-300_300-bg.png',
                                media: '(max-width: 768px)'
                            }),
                            h('img', {
                                src: themeUrl + '/img/avatar/maria-500_500-bg.png',
                                alt: 'Мария'
                            })
                        )
                    )
                )
            ),
            h('div', { className: 'hero-dots' },
                backgrounds.map(function (slide, index) {
                    return h('button', {
                        type: 'button',
                        className: 'hero-dot' + (activeSlide === index ? ' active' : ''),
                        'aria-label': 'Показать слайд ' + (index + 1),
                        'aria-current': activeSlide === index ? 'true' : undefined,
                        key: slide,
                        onClick: function () { setActiveSlide(index); }
                    });
                })
            )
        );
    }

    function Portfolio() {
        var swiperElement = useRef(null);
        var previousButton = useRef(null);
        var nextButton = useRef(null);
        var works = Array.isArray(data.portfolio) ? data.portfolio : [];

        useEffect(function () {
            if (!swiperElement.current || !window.Swiper || !works.length) {
                return undefined;
            }

            var swiper = new window.Swiper(swiperElement.current, {
                slidesPerView: 1,
                spaceBetween: 24,
                loop: works.length > 3,
                navigation: {
                    nextEl: nextButton.current,
                    prevEl: previousButton.current
                },
                breakpoints: {
                    600: { slidesPerView: 2 },
                    992: { slidesPerView: 3 }
                }
            });

            return function () { swiper.destroy(true, true); };
        }, []);

        return h('section', { id: 'portfolio' },
            h('div', { className: 'container' },
                h('h2', { className: 'sec-title' }, 'Галерея работ'),
                works.length
                    ? h('div', { className: 'swiper-outer' },
                        h('div', { className: 'swiper portfolioSwiper', ref: swiperElement },
                            h('div', { className: 'swiper-wrapper' },
                                works.map(function (work) {
                                    return h('div', { className: 'swiper-slide', key: work.url },
                                        h('div', { className: 'slide-inner' },
                                            work.image ? h('img', { src: work.image, alt: work.alt || work.title }) : null,
                                            h('div', { className: 'slide-cap' }, work.title),
                                            h('a', { href: work.url, className: 'btn-view' }, 'Смотреть')
                                        )
                                    );
                                })
                            )
                        ),
                        h('div', { className: 'swiper-nav-mobile' },
                            h('div', { className: 'swiper-button-prev', ref: previousButton }),
                            h('div', { className: 'swiper-button-next', ref: nextButton })
                        )
                    )
                    : null
            )
        );
    }

    function Services() {
        var services = [
            { icon: 'icons8-монитор-64.png', name: '3D-визуализация интерьера', price: '400 ₽/кв.м' },
            { icon: 'icons8-палитра-64.png', name: '3D-визуализация частично (подбор цветов и текстур)', price: '200 ₽/кв.м' },
            { icon: 'icons8-линейка-64.png', name: 'Выезд на замеры', price: '3 000 ₽' },
            { icon: 'icons8-тележка-64.png', name: 'Выезд в магазин для помощи в подборе материала', price: '3 000 ₽' }
        ];

        useEffect(function () {
            var cards = document.querySelectorAll('.srv-card--reveal');
            if (!('IntersectionObserver' in window)) {
                cards.forEach(function (card) { card.classList.add('is-visible'); });
                return undefined;
            }

            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    entry.target.classList.toggle(
                        'is-visible',
                        entry.isIntersecting && entry.intersectionRatio >= 0.15
                    );
                });
            }, { threshold: 0.15, rootMargin: '0px 0px -24px 0px' });

            cards.forEach(function (card) { observer.observe(card); });
            return function () { observer.disconnect(); };
        }, []);

        return h('section', { id: 'services' },
            h('div', { className: 'container' },
                h('h2', { className: 'sec-title' }, 'Услуги'),
                h('div', { className: 'srv-grid' },
                    services.map(function (service, index) {
                        return h('div', {
                            className: 'srv-card srv-card--reveal',
                            key: service.icon,
                            style: { '--reveal-delay': (index * 110) + 'ms' }
                        },
                            h('img', {
                                className: 'srv-icon',
                                src: themeUrl + '/img/icon/' + service.icon,
                                alt: '',
                                'aria-hidden': 'true'
                            }),
                            h('div', { className: 'srv-name' }, service.name),
                            h('div', { className: 'srv-price' }, service.price)
                        );
                    })
                )
            )
        );
    }

    function ContactIcon(props) {
        return h('svg', {
            xmlns: 'http://www.w3.org/2000/svg',
            width: '16',
            height: '16',
            viewBox: '0 0 24 24',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: '2',
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            'aria-hidden': 'true'
        }, props.children);
    }

    function Footer() {
        return h('footer', { id: 'contacts' },
            h('div', { className: 'container' },
                h('h2', { className: 'sec-title' }, 'Контакты'),
                h('div', { className: 'contacts-grid' },
                    h('div', { className: 'contacts-col' },
                        h('div', { className: 'col-title' }, 'Связь'),
                        h('a', { href: 'tel:+79526366655' },
                            h(ContactIcon, null,
                                h('path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 13.5 19.79 19.79 0 0 1 1 4.82 2 2 0 0 1 2.96 2.6h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.09 10.1a16 16 0 0 0 6.29 6.29l1.36-1.36a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7a2 2 0 0 1 1.74 2.14z' })
                            ),
                            '+7 (952) 636-66-55'
                        ),
                        h('a', { href: 'mailto:badmaeva.94@inbox.ru' },
                            h(ContactIcon, null,
                                h('rect', { x: '2', y: '4', width: '20', height: '16', rx: '2' }),
                                h('path', { d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' })
                            ),
                            'badmaeva.94@inbox.ru'
                        )
                    ),
                    h('div', { className: 'contacts-col' },
                        h('div', { className: 'col-title' }, 'Соцсети'),
                        h('div', { className: 'socials' },
                            h('a', {
                                href: 'https://max.ru/u/f9LHodD0cOKU_GPCLH0MM6iQI7AF9PfgwPhVlEkA2jKNxFmILISTaYF2ZS8',
                                target: '_blank',
                                rel: 'noopener',
                                className: 'soc-link',
                                title: 'Макс (MAX)',
                                'aria-label': 'Макс (MAX)'
                            }, h('img', { src: themeUrl + '/img/icon/MAX-24x24.png', alt: 'MAX' }))
                        )
                    )
                ),
                h('div', { className: 'footer-copy' }, '2026 3D-визуализация. Все права защищены. ИНН: 850200789435')
            )
        );
    }

    function BackToTop() {
        function scrollToTop() {
            var reduceMotion = window.matchMedia &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? 'auto' : 'smooth'
            });
        }

        return h('button', {
            className: 'back-to-top',
            type: 'button',
            'aria-label': 'Наверх',
            'aria-hidden': 'true',
            tabIndex: -1,
            onClick: scrollToTop
        },
            h('svg', {
                xmlns: 'http://www.w3.org/2000/svg',
                width: '22',
                height: '22',
                viewBox: '0 0 24 24',
                fill: 'none',
                stroke: 'currentColor',
                strokeWidth: '2',
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
                'aria-hidden': 'true'
            },
                h('path', { d: 'm18 15-6-6-6 6' }),
                h('path', { d: 'M12 9v12' })
            )
        );
    }

    function App() {
        return h(React.Fragment, null,
            h(Header),
            h('main', null, h(Hero), h(Portfolio), h(Services)),
            h(Footer),
            h(ScrollExperience)
        );
    }

    function ScrollExperience() {
        useEffect(function () {
            var animationFrame = 0;
            var header = document.querySelector('header');
            var visualViewport = window.visualViewport;
            var lastViewportOffset = null;

            function updateScrollUI() {
                if (animationFrame) {
                    return;
                }

                animationFrame = window.requestAnimationFrame(function () {
                    animationFrame = 0;
                    if (appRoot && header && visualViewport) {
                        var viewportOffset = window.matchMedia('(max-width: 768px)').matches
                            ? (visualViewport.offsetTop || 0)
                            : 0;
                        if (viewportOffset !== lastViewportOffset) {
                            header.style.transform = viewportOffset > 0
                                ? 'translate3d(0, ' + viewportOffset + 'px, 0)'
                                : '';
                            lastViewportOffset = viewportOffset;
                        }
                    }

                    var scrollTop = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);
                    var activeSection = null;
                    var activationLine = window.innerHeight * 0.35;
                    var topButton = document.querySelector('.back-to-top');

                    links.forEach(function (link) {
                        var sectionId = link.href.substring(1);
                        var section = document.getElementById(sectionId);
                        if (section && section.getBoundingClientRect().top <= activationLine) {
                            activeSection = sectionId;
                        }
                    });

                    document.querySelectorAll('header nav a, .mob-nav a').forEach(function (anchor) {
                        var target = new URL(anchor.href, window.location.href);
                        var isCurrentPage = target.origin === window.location.origin &&
                            target.pathname === window.location.pathname &&
                            target.search === window.location.search;
                        var isActive = isCurrentPage && target.hash.substring(1) === activeSection;

                        anchor.classList.toggle('is-active', isActive);
                        if (isActive) {
                            anchor.setAttribute('aria-current', 'location');
                        } else {
                            anchor.removeAttribute('aria-current');
                        }
                    });

                    if (topButton) {
                        var isVisible = scrollTop > 400;
                        topButton.classList.toggle('is-visible', isVisible);
                        topButton.setAttribute('aria-hidden', isVisible ? 'false' : 'true');
                        topButton.tabIndex = isVisible ? 0 : -1;
                    }
                });
            }

            window.addEventListener('scroll', updateScrollUI, { passive: true });
            window.addEventListener('resize', updateScrollUI);
            if (appRoot && visualViewport) {
                visualViewport.addEventListener('scroll', updateScrollUI, { passive: true });
                visualViewport.addEventListener('resize', updateScrollUI);
            }
            updateScrollUI();

            return function () {
                window.removeEventListener('scroll', updateScrollUI);
                window.removeEventListener('resize', updateScrollUI);
                if (appRoot && visualViewport) {
                    visualViewport.removeEventListener('scroll', updateScrollUI);
                    visualViewport.removeEventListener('resize', updateScrollUI);
                }
                if (animationFrame) {
                    window.cancelAnimationFrame(animationFrame);
                }
                if (header) {
                    header.style.removeProperty('transform');
                }
            };
        }, []);

        return h(React.Fragment, null,
            h(BackToTop)
        );
    }

    var mountNode = appRoot || scrollRoot;
    var component = appRoot ? h(App) : h(ScrollExperience);

    if (typeof React.createRoot === 'function') {
        React.createRoot(mountNode).render(component);
    } else if (typeof React.render === 'function') {
        React.render(component, mountNode);
    } else {
        console.error('The React interface could not start: no supported renderer is available.');
    }
}());
