// Главная функция для трансформации футера в хедер
function handleFooterTransformation() {
    const footer = document.getElementById('main-footer');
    if (!footer) return;

    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;

    const scrollPosition = window.scrollY;
    const heroHeight = heroSection.offsetHeight;
    const footerHeight = footer.offsetHeight;

    const triggerPoint = heroHeight - footerHeight;

    if (scrollPosition > triggerPoint) {
        if (!footer.classList.contains('fixed-header')) {
            footer.classList.add('fixed-header');
            footer.classList.remove('absolute-footer');
            document.body.classList.add('has-fixed-header');

            footer.style.position = 'fixed';
            footer.style.top = '0';
            footer.style.bottom = 'auto';
            footer.style.left = '0';
            footer.style.width = '100%';
        }
    } else {
        if (!footer.classList.contains('absolute-footer')) {
            footer.classList.remove('fixed-header');
            footer.classList.add('absolute-footer');
            document.body.classList.remove('has-fixed-header');

            footer.style.position = 'absolute';
            footer.style.top = 'auto';
            footer.style.bottom = '0';
            footer.style.left = '0';
            footer.style.width = '100%';
        }
    }

    updateActiveMenuOnScroll();
}

// Обработчик прокрутки
function initScrollHandler() {
    let ticking = false;

    function update() {
        handleFooterTransformation();
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(update);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick);
    window.addEventListener('touchmove', requestTick, { passive: true });
}

// Обновление активного меню при прокрутке
function updateActiveMenuOnScroll() {
    const sections = document.querySelectorAll('.page-section');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollPosition = window.scrollY + 100;

    let currentSection = 'home-section';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = sectionId;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Плавная прокрутка
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#' || targetId === '#!' ||
                targetId.startsWith('http') || targetId.startsWith('www') ||
                targetId.startsWith('mailto') || targetId.startsWith('tel')) {
                return;
            }

            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            const headerHeight = document.body.classList.contains('has-fixed-header') ?
                document.getElementById('main-footer').offsetHeight : 0;

            const targetPosition = targetElement.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            if (history.pushState) {
                history.pushState(null, null, targetId);
            }

            updateActiveMenu(targetId);
        });
    });
}

// Обновление активного пункта меню
function updateActiveMenu(targetId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetId) {
            link.classList.add('active');
        }
    });
}

// Мобильное меню
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const hasDropdownItems = document.querySelectorAll('.has-dropdown');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }

    if (hasDropdownItems) {
        hasDropdownItems.forEach(item => {
            item.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    this.classList.toggle('active');
                    hasDropdownItems.forEach(otherItem => {
                        if (otherItem !== this) otherItem.classList.remove('active');
                    });
                }
            });
        });
    }

    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
                if (mainNav) mainNav.classList.remove('active');
                document.body.classList.remove('no-scroll');
                hasDropdownItems.forEach(item => item.classList.remove('active'));
            }
        });
    });
}

// Адаптация видео
function adjustVideoSize() {
    const video = document.getElementById('video-bg');
    if (!video) return;

    const windowAspectRatio = window.innerHeight / window.innerWidth;
    const videoAspectRatio = 16 / 9;

    if (windowAspectRatio > videoAspectRatio) {
        video.style.width = '100%';
        video.style.height = 'auto';
    } else {
        video.style.width = 'auto';
        video.style.height = '100%';
    }
}

// Поддержка видео
function initVideoSupport() {
    const video = document.getElementById('video-bg');
    if (!video) return;

    video.addEventListener('error', function() {
        const overlay = document.querySelector('.video-overlay');
        if (overlay) {
            overlay.style.background = 'url("/static/images/fallback-bg.jpg") center/cover no-repeat';
        }
        video.style.display = 'none';
    });

    if (video.canPlayType) {
        const canPlayMP4 = video.canPlayType('video/mp4');
        const canPlayWebM = video.canPlayType('video/webm');

        if ((canPlayMP4 === '' || canPlayMP4 === 'no') && (canPlayWebM === '' || canPlayWebM === 'no')) {
            const overlay = document.querySelector('.video-overlay');
            if (overlay) {
                overlay.style.background = 'url("/static/images/fallback-bg.jpg") center/cover no-repeat';
            }
            video.style.display = 'none';
        }
    }
}

// Обработчик resize
function initResizeHandler() {
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
            const mainNav = document.querySelector('.main-nav');
            const hasDropdownItems = document.querySelectorAll('.has-dropdown');

            if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
            if (mainNav) mainNav.classList.remove('active');
            document.body.classList.remove('no-scroll');

            if (hasDropdownItems) {
                hasDropdownItems.forEach(item => item.classList.remove('active'));
            }
        }

        handleFooterTransformation();
        adjustVideoSize();
    });
}

// Контактная форма
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Сообщение отправлено! Я свяжусь с вами в ближайшее время.');
            this.reset();
        });
    }
}

// Основная инициализация
document.addEventListener('DOMContentLoaded', function() {
    const footer = document.getElementById('main-footer');
    if (footer) {
        footer.classList.add('absolute-footer');
        footer.style.position = 'absolute';
        footer.style.bottom = '0';
        footer.style.top = 'auto';
        footer.style.left = '0';
        footer.style.width = '100%';
    }

    initMobileMenu();
    initSmoothScrolling();
    initScrollHandler();
    initVideoSupport();
    initResizeHandler();
    initContactForm();
    adjustVideoSize();

    setTimeout(() => {
        handleFooterTransformation();
    }, 100);

    const hash = window.location.hash;
    if (hash) updateActiveMenu(hash);
});

// Загрузка страницы
window.addEventListener('load', function() {
    handleFooterTransformation();
    adjustVideoSize();
    document.body.classList.add('loaded');
});

// Дебаг функция
function testFooterTransformation() {
    const footer = document.getElementById('main-footer');
    const heroSection = document.querySelector('.hero-section');

    if (!footer || !heroSection) return;

    console.log('Footer classes:', footer.classList.toString());
    console.log('Hero height:', heroSection.offsetHeight);
    console.log('Footer height:', footer.offsetHeight);
    console.log('Scroll position:', window.scrollY);
}