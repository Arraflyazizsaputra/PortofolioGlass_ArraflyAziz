//============================================================
// JAVASCRIPT LOGIC — LIQUID GLASS WHITE & BLUE EDITION
//============================================================

// 0. Smooth Refresh & Page Preloader Lifecycle (Ultra-Smooth Entry)
(function initSmoothRefreshAndLoader() {
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const preloader = document.getElementById('page-preloader');
    const progressBar = document.getElementById('preloader-progress-bar');
    if (progressBar) progressBar.style.width = '75%';

    function dismissPreloader() {
        if (!preloader || preloader.classList.contains('loaded')) return;
        if (progressBar) progressBar.style.width = '100%';
        setTimeout(() => {
            preloader.classList.add('loaded');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 420);
        }, 120);
    }

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        dismissPreloader();
    } else {
        window.addEventListener('load', dismissPreloader);
        document.addEventListener('DOMContentLoaded', dismissPreloader);
        setTimeout(dismissPreloader, 600);
    }
})();

// 1. Initialize Lucide Icons
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// 2. Dynamic Year
const yearCopyEl = document.getElementById('year-copy');
if (yearCopyEl) yearCopyEl.textContent = new Date().getFullYear();

// 3. Web Audio API Synthesizer (Refined Liquid Glass Soft Crystal Tap)
let sfxEnabled = true;
const sfxBtn = document.getElementById('sfx-toggle');

function playGlassTapSound() {
    if (!sfxEnabled) return;
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const _now = performance.now();
        if (_now - (window.__lastSfx || 0) < 120) return;
        window.__lastSfx = _now;
        if (!window.__sfxCtx) window.__sfxCtx = new AudioContext();
        const ctx = window.__sfxCtx;
        if (ctx.state === 'suspended') ctx.resume();

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(980, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.085);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.095);
    } catch (e) { }
}

if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
        sfxEnabled = !sfxEnabled;
        if (sfxEnabled) {
            sfxBtn.classList.remove('opacity-40');
            playGlassTapSound();
        } else {
            sfxBtn.classList.add('opacity-40');
        }
    });
}

document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', () => {
        if (sfxEnabled) playGlassTapSound();
    });
});

// 4. Solid & Bug-Free Light (White & Blue) / Dark (Sapphire Glass) Mode System
const htmlElement = document.documentElement;
const themeBtnDesktop = document.getElementById('theme-toggle-btn');
const themeBtnMobile = document.getElementById('theme-toggle-mobile');

function applyTheme(theme) {
    try {
        if (theme === 'dark') {
            htmlElement.classList.add('dark');
            localStorage.setItem('glass_theme', 'dark');
        } else {
            htmlElement.classList.remove('dark');
            localStorage.setItem('glass_theme', 'light');
        }
    } catch (e) {
        htmlElement.classList.toggle('dark', theme === 'dark');
    }
    updateThemeIcons(theme);
}

function updateThemeIcons(theme) {
    const isDark = theme === 'dark';
    document.querySelectorAll('.theme-sun-icon').forEach(el => {
        el.style.display = isDark ? 'inline-flex' : 'none';
    });
    document.querySelectorAll('.theme-moon-icon').forEach(el => {
        el.style.display = isDark ? 'none' : 'inline-flex';
    });
}

function toggleTheme() {
    const isCurrentlyDark = htmlElement.classList.contains('dark');
    const targetTheme = isCurrentlyDark ? 'light' : 'dark';
    applyTheme(targetTheme);
}

let savedTheme = 'light';
try {
    savedTheme = localStorage.getItem('glass_theme') || 'light';
} catch (e) { }
applyTheme(savedTheme);

if (themeBtnDesktop) themeBtnDesktop.addEventListener('click', toggleTheme);
if (themeBtnMobile) themeBtnMobile.addEventListener('click', toggleTheme);

// 5. BULLETPROOF MOBILE DRAWER MENU LOGIC
const hamburgerBtn = document.getElementById('hamburger-btn');
const closeDrawerBtn = document.getElementById('close-drawer-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileOverlay = document.getElementById('mobile-overlay');
const mobileLinks = document.querySelectorAll('.mobile-link');

function openDrawer() {
    mobileOverlay.classList.remove('hidden');
    void mobileOverlay.offsetWidth;
    void mobileDrawer.offsetWidth;
    mobileOverlay.classList.remove('opacity-0');
    mobileOverlay.classList.add('opacity-100');
    mobileDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
}

function closeDrawer() {
    mobileDrawer.classList.remove('open');
    mobileOverlay.classList.remove('opacity-100');
    mobileOverlay.classList.add('opacity-0');
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
    setTimeout(() => {
        mobileOverlay.classList.add('hidden');
    }, 300);
}

if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openDrawer();
    });
}

if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeDrawer();
    });
}

if (mobileOverlay) {
    mobileOverlay.addEventListener('click', function (e) {
        e.preventDefault();
        closeDrawer();
    });
}

mobileLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            closeDrawer();

            setTimeout(() => {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const navbarOffset = 72;
                    const elementTop = targetSection.getBoundingClientRect().top + window.pageYOffset;
                    if (window.__smoothScrollTo) {
                        window.__smoothScrollTo(elementTop - navbarOffset);
                    } else {
                        window.scrollTo({ top: elementTop - navbarOffset, behavior: 'smooth' });
                    }
                }
            }, 120);
        }
    });
});

// 6. Typing Effect for Hero Subheadline
const typedElement = document.getElementById('typed-text');
const wordsToType = [
    'Web Development Modern',
    'Desain UI/UX Ramah Pengguna',
    'Full-Stack CodeIgniter',
    'Jaringan CISCO',
    'Penggemar Lagu Taylor Swift'
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 75;

function typeLoop() {
    if (!typedElement) return;
    const currentWord = wordsToType[wordIndex];

    if (isDeleting) {
        typedElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = 35;
    } else {
        typedElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 75;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typingDelay = 1800;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % wordsToType.length;
        typingDelay = 400;
    }

    setTimeout(typeLoop, typingDelay);
}
setTimeout(typeLoop, 800);

// 7A. Buttery-Smooth Inertia Scroll Engine (Desktop Wheel + Custom Eased Anchor Scroll)
(function initSilkySmoothScroll() {
    const prefersReduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let isPaused = false;
    let currentY = window.scrollY || 0;
    let targetY = currentY;
    let rafId = null;
    let lastTime = 0;
    let anchorAnimId = null;

    function getMaxScroll() {
        return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function stopAnchorAnim() {
        if (anchorAnimId) {
            cancelAnimationFrame(anchorAnimId);
            anchorAnimId = null;
        }
    }

    function stopWheelLoop() {
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    function tickWheel(now) {
        if (isPaused) {
            stopWheelLoop();
            return;
        }
        const dt = Math.min((now - lastTime) / 1000, 0.05) || 0.016;
        lastTime = now;
        const maxY = getMaxScroll();
        targetY = Math.max(0, Math.min(maxY, targetY));

        const factor = 1 - Math.exp(-9.5 * dt);
        currentY += (targetY - currentY) * factor;

        if (Math.abs(targetY - currentY) < 0.45) {
            currentY = targetY;
            window.scrollTo(0, Math.round(currentY));
            rafId = null;
            return;
        }

        window.scrollTo(0, currentY);
        rafId = requestAnimationFrame(tickWheel);
    }

    function smoothScrollTo(destY, duration) {
        const maxY = getMaxScroll();
        const clampedDest = Math.max(0, Math.min(maxY, destY));
        stopWheelLoop();
        stopAnchorAnim();

        if (prefersReduced) {
            window.scrollTo(0, clampedDest);
            currentY = clampedDest;
            targetY = clampedDest;
            return;
        }

        const startY = window.scrollY || 0;
        const diff = clampedDest - startY;
        if (Math.abs(diff) < 2) return;

        const dur = duration || Math.min(950, Math.max(520, Math.abs(diff) * 0.42));
        const startTime = performance.now();

        function stepAnchor(now) {
            const elapsed = now - startTime;
            const t = Math.min(1, elapsed / dur);
            const ease = 1 - Math.pow(1 - t, 4);
            const nextY = startY + diff * ease;
            window.scrollTo(0, nextY);
            currentY = nextY;
            targetY = nextY;
            if (t < 1 && !isPaused) {
                anchorAnimId = requestAnimationFrame(stepAnchor);
            } else {
                anchorAnimId = null;
            }
        }
        anchorAnimId = requestAnimationFrame(stepAnchor);
    }

    window.addEventListener('wheel', function (e) {
        if (prefersReduced || isPaused || e.ctrlKey || document.body.style.overflow === 'hidden') return;
        const scrollable = e.target && e.target.closest && e.target.closest('.custom-scrollbar');
        if (scrollable && scrollable.scrollWidth > scrollable.clientWidth && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

        e.preventDefault();
        stopAnchorAnim();
        if (!rafId) {
            currentY = window.scrollY || 0;
            targetY = currentY;
        }
        const delta = e.deltaMode === 1 ? e.deltaY * 32 : (e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY);
        targetY = Math.max(0, Math.min(getMaxScroll(), targetY + delta * 0.92));

        if (!rafId) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(tickWheel);
        }
    }, { passive: false });

    window.addEventListener('touchstart', function () {
        stopWheelLoop();
        stopAnchorAnim();
    }, { passive: true });

    window.addEventListener('keydown', function (e) {
        if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
            stopWheelLoop();
            stopAnchorAnim();
        }
    }, { passive: true });

    window.addEventListener('scroll', function () {
        if (!rafId && !anchorAnimId) {
            currentY = window.scrollY || 0;
            targetY = currentY;
        }
    }, { passive: true });

    window.__smoothScrollTo = smoothScrollTo;
    window.__lenis = {
        stop: function () { isPaused = true; stopWheelLoop(); stopAnchorAnim(); },
        start: function () { isPaused = false; currentY = window.scrollY || 0; targetY = currentY; }
    };
})();

// 7B. Ultra-Smooth Staggered Grid Scroll Reveal (IntersectionObserver 60FPS)
(function initGridScrollReveal() {
    const revealElements = Array.from(document.querySelectorAll('.reveal, .reveal-left, .reveal-right'));
    if (!revealElements.length) return;

    function markRevealed(el) {
        if (el.classList.contains('active')) return;
        el.classList.add('active');
        const delayStr = getComputedStyle(el).getPropertyValue('--d').trim();
        const delayMs = delayStr.endsWith('ms')
            ? parseFloat(delayStr)
            : (delayStr.endsWith('s') ? parseFloat(delayStr) * 1000 : 0);
        setTimeout(() => {
            el.classList.add('reveal-done');
        }, Math.round(880 + (isNaN(delayMs) ? 0 : delayMs)));
    }

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    markRevealed(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.12,
            rootMargin: '0px 0px -60px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));

        requestAnimationFrame(() => {
            revealElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 40 && rect.bottom > 0) {
                    markRevealed(el);
                    revealObserver.unobserve(el);
                }
            });
        });
    } else {
        function checkScrollReveal() {
            const windowHeight = window.innerHeight;
            revealElements.forEach(el => {
                if (el.getBoundingClientRect().top < windowHeight - 50) {
                    markRevealed(el);
                }
            });
        }
        window.addEventListener('scroll', checkScrollReveal, { passive: true });
        checkScrollReveal();
    }
})();

// Smooth in-page anchor navigation with fixed navbar offset compensation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    if (anchor.classList.contains('mobile-link')) return;
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            e.preventDefault();
            const navbarOffset = 72;
            const targetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - navbarOffset;
            if (window.__smoothScrollTo) {
                window.__smoothScrollTo(targetTop);
            } else {
                window.scrollTo({ top: targetTop, behavior: 'smooth' });
            }
            if (typeof playGlassTapSound === 'function') playGlassTapSound();
        }
    });
});

// 8. Back to Top Button Visibility
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }, { passive: true });
}

// 9. Gallery Data & Multi-Photo Lightbox Logic (Disinkronkan dengan g1.jpg .. g6.jpg)
const galleryData = [
    {
        src: 'assets/images/g1.jpg',
        badge: 'MOMEN #1 • ALMAMATER',
        title: 'Almamater Tercinta',
        desc: 'Arrafly Aziz Saputra — Bangga membawa almamater dan antusiasme tinggi dalam riset teknologi, pengembangan web modern, dan kepemimpinan tim.'
    },
    {
        src: 'assets/images/g2.jpg',
        badge: 'MOMEN #2 • DESIGN',
        title: 'Mendesign',
        desc: 'Fokus penuh merajut baris kode dan antarmuka modern yang responsif serta estetis.'
    },
    {
        src: 'assets/images/g3.jpg',
        badge: 'MOMEN #3 • BRAINSTORMING',
        title: 'Nongkrong',
        desc: 'Merancang diagram alur, wireframe interaktif, dan bertukar ide kreatif bersama rekan.'
    },
    {
        src: 'assets/images/g4.jpg',
        badge: 'MOMEN #4 • NETWORKING',
        title: 'Ngebakso',
        desc: 'Momen santai untuk mempererat kolaborasi dan diskusi inovasi di luar rutinitas.'
    },
    {
        src: 'assets/images/g5.jpg',
        badge: 'MOMEN #5 • FORMAL',
        title: 'Pelatihan Magang',
        desc: 'Menjunjung tinggi etika profesional dan identitas budaya nusantara dalam forum resmi.'
    },
    {
        src: 'assets/images/g6.jpg',
        badge: 'MOMEN #6 • ORGANISASI',
        title: 'HIMPUNAN Pride',
        desc: 'Tangguh beradaptasi dan berkontribusi aktif bersama Himpunan Mahasiswa Sistem Informasi.'
    }
];

let currentLightboxIndex = 0;
let isLightboxZoomed = false;
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxDotsContainer = document.getElementById('lightbox-dots');

function openLightboxByIndex(index) {
    currentLightboxIndex = (index + galleryData.length) % galleryData.length;
    const item = galleryData[currentLightboxIndex];
    if (!item || !lightboxImg) return;

    resetLightboxZoom();

    lightboxImg.style.opacity = '0';
    lightboxImg.style.transform = 'scale(0.96)';

    setTimeout(() => {
        lightboxImg.src = item.src;
        lightboxImg.alt = item.title || 'Galeri Foto Arrafly';
        lightboxImg.onload = () => {
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'scale(1)';
        };
    }, 70);

    updateLightboxDots();

    if (lightboxModal) {
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (window.__lenis) window.__lenis.stop();
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
    if (typeof playGlassTapSound === 'function') playGlassTapSound();
}

function nextLightbox(e) {
    if (e) e.stopPropagation();
    openLightboxByIndex(currentLightboxIndex + 1);
}

function prevLightbox(e) {
    if (e) e.stopPropagation();
    openLightboxByIndex(currentLightboxIndex - 1);
}

function closeLightbox() {
    if (lightboxModal) lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
    resetLightboxZoom();
    if (typeof playGlassTapSound === 'function') playGlassTapSound();
}

function toggleLightboxZoom(e) {
    if (e) e.stopPropagation();
    if (!lightboxImg) return;
    isLightboxZoomed = !isLightboxZoomed;
    const zoomIcon = document.getElementById('lightbox-zoom-icon');
    if (isLightboxZoomed) {
        lightboxImg.style.transform = 'scale(1.75)';
        lightboxImg.classList.remove('cursor-zoom-in');
        lightboxImg.classList.add('cursor-zoom-out');
        if (zoomIcon) zoomIcon.setAttribute('data-lucide', 'zoom-out');
    } else {
        lightboxImg.style.transform = 'scale(1)';
        lightboxImg.classList.remove('cursor-zoom-out');
        lightboxImg.classList.add('cursor-zoom-in');
        if (zoomIcon) zoomIcon.setAttribute('data-lucide', 'zoom-in');
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
    if (typeof playGlassTapSound === 'function') playGlassTapSound();
}

function resetLightboxZoom() {
    isLightboxZoomed = false;
    if (lightboxImg) {
        lightboxImg.style.transform = 'scale(1)';
        lightboxImg.classList.remove('cursor-zoom-out');
        lightboxImg.classList.add('cursor-zoom-in');
    }
    const zoomIcon = document.getElementById('lightbox-zoom-icon');
    if (zoomIcon) zoomIcon.setAttribute('data-lucide', 'zoom-in');
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function updateLightboxDots() {
    if (!lightboxDotsContainer) return;
    const dots = lightboxDotsContainer.querySelectorAll('.lb-dot');
    dots.forEach((dot, idx) => {
        if (idx === currentLightboxIndex) {
            dot.className = 'lb-dot w-7 h-2 rounded-full bg-gradient-to-r from-[#0071e3] to-[#38bdf8] shadow-[0_0_14px_rgba(56,189,248,0.65)] transition-all duration-300';
        } else {
            dot.className = 'lb-dot w-2 h-2 rounded-full bg-white/35 hover:bg-white/80 transition-all duration-300 cursor-pointer';
        }
    });
}

let lbTouchStartX = 0;
if (lightboxModal) {
    lightboxModal.addEventListener('touchstart', (e) => {
        lbTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxModal.addEventListener('touchend', (e) => {
        const diff = lbTouchStartX - e.changedTouches[0].screenX;
        if (!isLightboxZoomed) {
            if (diff > 45) nextLightbox();
            else if (diff < -45) prevLightbox();
        }
    }, { passive: true });
}

window.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextLightbox();
    if (e.key === 'ArrowLeft') prevLightbox();
    if (e.key === 'z' || e.key === 'Z') toggleLightboxZoom();
});

// 10. True Seamless Infinite Auto-Sliding Carousel Engine
const carouselTrack = document.getElementById('carousel-track');
const carouselViewport = document.getElementById('carousel-viewport');
const carouselProgressBar = document.getElementById('carousel-progress-bar');
const carouselCounterText = document.getElementById('carousel-counter-text');
const carouselDots = document.querySelectorAll('.carousel-dot');
const totalRealSlides = galleryData.length;
let currentIndex = totalRealSlides;
let isCarouselPaused = false;
let isTransitioning = false;
let autoSlideTimer = null;
let progressPercent = 0;
const slideDuration = 3500;
const progressTick = 70;

function getCardStep() {
    if (!carouselTrack || !carouselTrack.firstElementChild) return 0;
    const firstCard = carouselTrack.firstElementChild;
    const secondCard = firstCard.nextElementSibling;
    if (secondCard) {
        return secondCard.offsetLeft - firstCard.offsetLeft;
    }
    return firstCard.offsetWidth;
}

function initInfiniteCarousel() {
    if (!carouselTrack) return;
    const originalCards = Array.from(carouselTrack.children);
    if (originalCards.length !== totalRealSlides) return;

    originalCards.forEach((card, idx) => {
        card.setAttribute('data-real-index', idx);
    });

    const prependFragment = document.createDocumentFragment();
    originalCards.forEach((card, idx) => {
        const clone = card.cloneNode(true);
        clone.setAttribute('data-clone', 'prepend');
        clone.setAttribute('data-real-index', idx);
        prependFragment.appendChild(clone);
    });
    carouselTrack.insertBefore(prependFragment, originalCards[0]);

    const appendFragment = document.createDocumentFragment();
    originalCards.forEach((card, idx) => {
        const clone = card.cloneNode(true);
        clone.setAttribute('data-clone', 'append');
        clone.setAttribute('data-real-index', idx);
        appendFragment.appendChild(clone);
    });
    carouselTrack.appendChild(appendFragment);

    if (typeof lucide !== 'undefined') lucide.createIcons();

    currentIndex = totalRealSlides;
    carouselTrack.style.transition = 'none';
    carouselTrack.style.transform = `translate3d(-${currentIndex * getCardStep()}px, 0, 0)`;
    carouselTrack.offsetHeight;
    carouselTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';

    updateCarouselUI();
}

function updateCarouselUI() {
    const realIndex = ((currentIndex % totalRealSlides) + totalRealSlides) % totalRealSlides;

    if (carouselCounterText) {
        carouselCounterText.textContent = `SLIDE ${realIndex + 1} DARI ${totalRealSlides}`;
    }

    carouselDots.forEach((dot, idx) => {
        if (idx === realIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function nextCarouselSlide() {
    if (!carouselTrack || isTransitioning) return;
    isTransitioning = true;
    currentIndex++;
    progressPercent = 0;
    if (carouselProgressBar) carouselProgressBar.style.width = '0%';

    carouselTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
    carouselTrack.style.transform = `translate3d(-${currentIndex * getCardStep()}px, 0, 0)`;
    updateCarouselUI();
    setTimeout(() => { isTransitioning = false; }, 700);
}

function prevCarouselSlide() {
    if (!carouselTrack || isTransitioning) return;
    isTransitioning = true;
    currentIndex--;
    progressPercent = 0;
    if (carouselProgressBar) carouselProgressBar.style.width = '0%';

    carouselTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
    carouselTrack.style.transform = `translate3d(-${currentIndex * getCardStep()}px, 0, 0)`;
    updateCarouselUI();
    setTimeout(() => { isTransitioning = false; }, 700);
}

function goToCarouselSlide(targetRealIndex) {
    if (!carouselTrack || isTransitioning) return;
    const currentRealIndex = ((currentIndex % totalRealSlides) + totalRealSlides) % totalRealSlides;
    let diff = targetRealIndex - currentRealIndex;
    if (diff > totalRealSlides / 2) diff -= totalRealSlides;
    if (diff < -totalRealSlides / 2) diff += totalRealSlides;
    if (diff === 0) return;

    isTransitioning = true;
    currentIndex += diff;
    progressPercent = 0;
    if (carouselProgressBar) carouselProgressBar.style.width = '0%';

    carouselTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
    carouselTrack.style.transform = `translate3d(-${currentIndex * getCardStep()}px, 0, 0)`;
    updateCarouselUI();
    if (typeof playGlassTapSound === 'function') playGlassTapSound();
    setTimeout(() => { isTransitioning = false; }, 700);
}

if (carouselTrack) {
    carouselTrack.addEventListener('transitionend', (e) => {
        if (e.target !== carouselTrack) return;
        isTransitioning = false;

        if (currentIndex >= totalRealSlides * 2) {
            carouselTrack.style.transition = 'none';
            currentIndex -= totalRealSlides;
            carouselTrack.style.transform = `translate3d(-${currentIndex * getCardStep()}px, 0, 0)`;
            carouselTrack.offsetHeight;
        } else if (currentIndex < totalRealSlides) {
            carouselTrack.style.transition = 'none';
            currentIndex += totalRealSlides;
            carouselTrack.style.transform = `translate3d(-${currentIndex * getCardStep()}px, 0, 0)`;
            carouselTrack.offsetHeight;
        }
    });
}

function startAutoSlide() {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => {
        if (!isCarouselPaused) {
            progressPercent += (progressTick / slideDuration) * 100;
            if (progressPercent >= 100) {
                progressPercent = 0;
                nextCarouselSlide();
            }
            if (carouselProgressBar) {
                carouselProgressBar.style.width = `${Math.min(100, progressPercent)}%`;
            }
        }
    }, progressTick);
}

if (carouselViewport) {
    carouselViewport.addEventListener('mouseenter', () => {
        if (window.matchMedia('(pointer: fine)').matches) isCarouselPaused = true;
    });
    carouselViewport.addEventListener('mouseleave', () => { isCarouselPaused = false; });
    carouselViewport.addEventListener('touchstart', () => { isCarouselPaused = true; }, { passive: true });
    carouselViewport.addEventListener('touchend', () => {
        setTimeout(() => { isCarouselPaused = false; }, 2000);
    }, { passive: true });
    carouselViewport.addEventListener('touchcancel', () => {
        setTimeout(() => { isCarouselPaused = false; }, 1000);
    }, { passive: true });
}

let touchStartX = 0;
let touchStartY = 0;
let touchEndX = 0;
let touchEndY = 0;
if (carouselViewport) {
    carouselViewport.addEventListener('touchstart', (e) => {
        if (e.changedTouches && e.changedTouches[0]) {
            touchStartX = e.changedTouches[0].clientX;
            touchStartY = e.changedTouches[0].clientY;
        }
    }, { passive: true });
    carouselViewport.addEventListener('touchend', (e) => {
        if (e.changedTouches && e.changedTouches[0]) {
            touchEndX = e.changedTouches[0].clientX;
            touchEndY = e.changedTouches[0].clientY;
            const diffX = touchStartX - touchEndX;
            const diffY = touchStartY - touchEndY;
            if (Math.abs(diffX) > 35 && Math.abs(diffX) > Math.abs(diffY)) {
                if (diffX > 0) nextCarouselSlide();
                else prevCarouselSlide();
                if (typeof playGlassTapSound === 'function') playGlassTapSound();
            }
        }
    }, { passive: true });
}

window.addEventListener('resize', () => {
    if (!carouselTrack) return;
    carouselTrack.style.transition = 'none';
    carouselTrack.style.transform = `translate3d(-${currentIndex * getCardStep()}px, 0, 0)`;
    carouselTrack.offsetHeight;
    carouselTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
});

initInfiniteCarousel();
startAutoSlide();

// ============================================================
// 10B. TRUE SEAMLESS INFINITE AUTO-SLIDING ENGINE UNTUK SERTIFIKAT
// ============================================================
const certTrack = document.getElementById('cert-track');
const certViewport = document.getElementById('cert-viewport');
const certProgressBar = document.getElementById('cert-progress-bar');
const certCounterText = document.getElementById('cert-counter-text');
const certDotsContainer = document.getElementById('cert-dots-container');
let totalRealCertSlides = 5;
let currentCertIndex = 5;
let isCertTransitioning = false;
let isCertPaused = false;
let certAutoSlideTimer = null;
let certProgressPercent = 0;
const certSlideDuration = 3500;
const certProgressTick = 50;
let certResumeTimer = null;

function pauseCertAutoSlide() {
    isCertPaused = true;
    if (certResumeTimer) clearTimeout(certResumeTimer);
}

function resumeCertAutoSlide(delay = 0) {
    if (certResumeTimer) clearTimeout(certResumeTimer);
    if (delay > 0) {
        certResumeTimer = setTimeout(() => { isCertPaused = false; }, delay);
    } else {
        isCertPaused = false;
    }
}

function getCertCardStep() {
    if (!certTrack || !certTrack.firstElementChild) return 0;
    const firstCard = certTrack.firstElementChild;
    const secondCard = firstCard.nextElementSibling;
    if (secondCard && secondCard.offsetLeft > firstCard.offsetLeft) {
        return secondCard.offsetLeft - firstCard.offsetLeft;
    }
    const firstWidth = firstCard.getBoundingClientRect().width || firstCard.offsetWidth || (certViewport ? certViewport.clientWidth : 300);
    const gap = window.innerWidth >= 640 ? 24 : 16;
    return firstWidth + gap;
}

function initInfiniteCertCarousel() {
    if (!certTrack) return;
    if (certTrack.querySelector('[data-cert-clone]')) return;

    const originalCards = Array.from(certTrack.children);
    totalRealCertSlides = originalCards.length;
    if (totalRealCertSlides === 0) return;

    originalCards.forEach((card, idx) => {
        card.setAttribute('data-cert-real-index', idx);
    });

    const prependFragment = document.createDocumentFragment();
    originalCards.forEach((card, idx) => {
        const clone = card.cloneNode(true);
        clone.setAttribute('data-cert-clone', 'prepend');
        clone.setAttribute('data-cert-real-index', idx);
        prependFragment.appendChild(clone);
    });
    certTrack.insertBefore(prependFragment, originalCards[0]);

    const appendFragment = document.createDocumentFragment();
    originalCards.forEach((card, idx) => {
        const clone = card.cloneNode(true);
        clone.setAttribute('data-cert-clone', 'append');
        clone.setAttribute('data-cert-real-index', idx);
        appendFragment.appendChild(clone);
    });
    certTrack.appendChild(appendFragment);

    if (typeof lucide !== 'undefined') lucide.createIcons();

    currentCertIndex = totalRealCertSlides;
    certTrack.style.transition = 'none';
    certTrack.style.transform = `translate3d(-${currentCertIndex * getCertCardStep()}px, 0, 0)`;
    certTrack.offsetHeight;
    certTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';

    updateCertCarouselUI();
}

function updateCertCarouselUI() {
    if (totalRealCertSlides === 0) return;
    const realIndex = ((currentCertIndex % totalRealCertSlides) + totalRealCertSlides) % totalRealCertSlides;

    if (certCounterText) {
        certCounterText.textContent = `SERTIFIKAT ${realIndex + 1} DARI ${totalRealCertSlides}`;
    }

    if (certDotsContainer) {
        const dots = certDotsContainer.querySelectorAll('.cert-dot');
        dots.forEach((dot, idx) => {
            if (idx === realIndex) {
                dot.className = 'cert-dot active w-9 h-2.5 rounded-full bg-gradient-to-r from-[#0071e3] to-[#38bdf8] shadow-[0_0_12px_rgba(0,113,227,0.45)] transition-all duration-300';
            } else {
                dot.className = 'cert-dot w-2.5 h-2.5 rounded-full bg-blue-200 dark:bg-slate-700 hover:bg-blue-400 transition-all duration-300 cursor-pointer';
            }
        });
    }
}

function nextCertSlide() {
    if (!certTrack || isCertTransitioning) return;
    isCertTransitioning = true;
    currentCertIndex++;
    certProgressPercent = 0;
    if (certProgressBar) certProgressBar.style.width = '0%';

    certTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
    certTrack.style.transform = `translate3d(-${currentCertIndex * getCertCardStep()}px, 0, 0)`;
    updateCertCarouselUI();
    setTimeout(() => { isCertTransitioning = false; }, 700);
}

function prevCertSlide() {
    if (!certTrack || isCertTransitioning) return;
    isCertTransitioning = true;
    currentCertIndex--;
    certProgressPercent = 0;
    if (certProgressBar) certProgressBar.style.width = '0%';

    certTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
    certTrack.style.transform = `translate3d(-${currentCertIndex * getCertCardStep()}px, 0, 0)`;
    updateCertCarouselUI();
    setTimeout(() => { isCertTransitioning = false; }, 700);
}

function goToCertSlide(targetRealIndex) {
    if (!certTrack || isCertTransitioning) return;
    const currentRealIndex = ((currentCertIndex % totalRealCertSlides) + totalRealCertSlides) % totalRealCertSlides;
    let diff = targetRealIndex - currentRealIndex;
    if (diff > totalRealCertSlides / 2) diff -= totalRealCertSlides;
    if (diff < -totalRealCertSlides / 2) diff += totalRealCertSlides;
    if (diff === 0) return;

    isCertTransitioning = true;
    currentCertIndex += diff;
    certProgressPercent = 0;
    if (certProgressBar) certProgressBar.style.width = '0%';

    certTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
    certTrack.style.transform = `translate3d(-${currentCertIndex * getCertCardStep()}px, 0, 0)`;
    updateCertCarouselUI();
    if (typeof playGlassTapSound === 'function') playGlassTapSound();
    setTimeout(() => { isCertTransitioning = false; }, 700);
}

if (certTrack) {
    certTrack.addEventListener('transitionend', (e) => {
        if (e.target !== certTrack) return;
        isCertTransitioning = false;

        if (currentCertIndex >= totalRealCertSlides * 2) {
            certTrack.style.transition = 'none';
            currentCertIndex -= totalRealCertSlides;
            certTrack.style.transform = `translate3d(-${currentCertIndex * getCertCardStep()}px, 0, 0)`;
            certTrack.offsetHeight;
        } else if (currentCertIndex < totalRealCertSlides) {
            certTrack.style.transition = 'none';
            currentCertIndex += totalRealCertSlides;
            certTrack.style.transform = `translate3d(-${currentCertIndex * getCertCardStep()}px, 0, 0)`;
            certTrack.offsetHeight;
        }
    });
}

function startCertAutoSlide() {
    if (certAutoSlideTimer) clearInterval(certAutoSlideTimer);
    certProgressPercent = 0;
    certAutoSlideTimer = setInterval(() => {
        if (!isCertPaused) {
            certProgressPercent += (certProgressTick / certSlideDuration) * 100;
            if (certProgressPercent >= 100) {
                certProgressPercent = 0;
                nextCertSlide();
            }
            if (certProgressBar) {
                certProgressBar.style.width = `${Math.min(100, certProgressPercent)}%`;
            }
        }
    }, certProgressTick);
}

if (certViewport) {
    certViewport.addEventListener('mouseenter', () => {
        if (window.matchMedia('(pointer: fine)').matches) pauseCertAutoSlide();
    });
    certViewport.addEventListener('mouseleave', () => { resumeCertAutoSlide(); });
    certViewport.addEventListener('touchstart', () => { pauseCertAutoSlide(); }, { passive: true });
    certViewport.addEventListener('touchend', () => { resumeCertAutoSlide(2000); }, { passive: true });
    certViewport.addEventListener('touchcancel', () => { resumeCertAutoSlide(1000); }, { passive: true });
}

let certTouchStartX = 0;
let certTouchStartY = 0;
let certTouchEndX = 0;
let certTouchEndY = 0;
if (certViewport) {
    certViewport.addEventListener('touchstart', (e) => {
        if (e.changedTouches && e.changedTouches[0]) {
            certTouchStartX = e.changedTouches[0].clientX;
            certTouchStartY = e.changedTouches[0].clientY;
        }
    }, { passive: true });

    certViewport.addEventListener('touchend', (e) => {
        if (e.changedTouches && e.changedTouches[0]) {
            certTouchEndX = e.changedTouches[0].clientX;
            certTouchEndY = e.changedTouches[0].clientY;
            const diffX = certTouchStartX - certTouchEndX;
            const diffY = certTouchStartY - certTouchEndY;

            if (Math.abs(diffX) > 35 && Math.abs(diffX) > Math.abs(diffY)) {
                if (diffX > 0) nextCertSlide();
                else prevCertSlide();
                if (typeof playGlassTapSound === 'function') playGlassTapSound();
            }
        }
    }, { passive: true });
}

window.addEventListener('resize', () => {
    if (!certTrack) return;
    certTrack.style.transition = 'none';
    certTrack.style.transform = `translate3d(-${currentCertIndex * getCertCardStep()}px, 0, 0)`;
    certTrack.offsetHeight;
    certTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
});

window.addEventListener('load', () => {
    if (certTrack) {
        certTrack.style.transition = 'none';
        certTrack.style.transform = `translate3d(-${currentCertIndex * getCertCardStep()}px, 0, 0)`;
        certTrack.offsetHeight;
        certTrack.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
    }
});

document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        isCertTransitioning = false;
        resumeCertAutoSlide(500);
    } else {
        pauseCertAutoSlide();
    }
});

// Sertifikat Lightbox Modal Functions
const certLightbox = document.getElementById('cert-lightbox');
const certLightboxImg = document.getElementById('cert-lightbox-img');
const certLightboxTitle = document.getElementById('cert-lightbox-title');
const certLightboxSubtitle = document.getElementById('cert-lightbox-subtitle');
const certLightboxId = document.getElementById('cert-lightbox-id');

function openCertLightbox(target, title, subtitle, certId) {
    if (!certLightbox || !certLightboxImg) return;

    let src = '';
    if (target && typeof target === 'object' && target.nodeType) {
        const item = target.closest('.cert-carousel-item') || target;
        const img = item.querySelector('img');
        if (img) src = img.getAttribute('src') || img.src;
        const h4 = item.querySelector('h4');
        if (h4) title = h4.innerText.trim();
        const issuerEl = item.querySelector('p.font-semibold') || item.querySelector('h4 + p');
        const yearEl = item.querySelector('[data-lucide="calendar"]')?.closest('div')?.querySelector('span') ||
            item.querySelector('.aspect-\\[16\\/10\\] div:last-child span');
        const issuerText = issuerEl ? issuerEl.innerText.trim() : '';
        const yearText = yearEl ? yearEl.innerText.trim() : '';
        subtitle = (issuerText && yearText) ? `${issuerText} • ${yearText}` : (issuerText || yearText || 'Kredensial Terverifikasi');

        const idEl = item.querySelector('.font-mono') || item.querySelector('[data-cert-id]');
        if (idEl) certId = idEl.innerText.trim().replace(/^ID:\s*/i, '');
    } else if (typeof target === 'string') {
        src = target;
    }

    if (!src) return;

    certLightboxImg.src = src;
    if (certLightboxTitle) certLightboxTitle.textContent = title || 'Sertifikat';
    if (certLightboxSubtitle) certLightboxSubtitle.textContent = subtitle || 'Kredensial Terverifikasi';
    if (certLightboxId) certLightboxId.textContent = certId ? (certId.startsWith('ID:') ? certId : `ID: ${certId}`) : 'TERVERIFIKASI';

    certLightbox.classList.remove('opacity-0', 'pointer-events-none');
    certLightbox.classList.add('opacity-100', 'pointer-events-auto');
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
    if (typeof playGlassTapSound === 'function') playGlassTapSound();
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeCertLightbox() {
    if (!certLightbox) return;
    certLightbox.classList.remove('opacity-100', 'pointer-events-auto');
    certLightbox.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
    if (typeof playGlassTapSound === 'function') playGlassTapSound();
}

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (certLightbox && certLightbox.classList.contains('opacity-100')) {
            closeCertLightbox();
        }
    }
});

initInfiniteCertCarousel();
startCertAutoSlide();

// ============================================================
// 11. DYNAMIC & RESPONSIVE SPOTIFY MUSIC ENGINE
// ============================================================
function parseSpotifyUrl(input) {
    if (!input || typeof input !== 'string') return null;
    let url = input.trim();

    const iframeSrcMatch = url.match(/src=["']([^"']+)["']/i);
    if (iframeSrcMatch) url = iframeSrcMatch[1];

    const uriMatch = url.match(/^spotify:(track|album|playlist|episode|show):([a-zA-Z0-9]+)/i);
    if (uriMatch) {
        const type = uriMatch[1].toLowerCase();
        const id = uriMatch[2];
        return {
            type: type,
            id: id,
            canonicalUrl: `https://open.spotify.com/${type}/${id}`,
            embedUrl: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator`
        };
    }

    const urlMatch = url.match(/open\.spotify\.com\/(?:intl-[a-z]{2}\/)?(?:embed\/)?(track|album|playlist|episode|show)\/([a-zA-Z0-9]+)/i);
    if (urlMatch) {
        const type = urlMatch[1].toLowerCase();
        const id = urlMatch[2];
        return {
            type: type,
            id: id,
            canonicalUrl: `https://open.spotify.com/${type}/${id}`,
            embedUrl: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator`
        };
    }

    return null;
}

async function updateSpotifyTrack(inputUrl) {
    const parsed = parseSpotifyUrl(inputUrl);
    if (!parsed) return false;

    const iframe = document.getElementById('spotify-player-frame');
    const titleEl = document.getElementById('music-track-title');
    const subtitleEl = document.getElementById('music-track-subtitle');
    const badgeEl = document.getElementById('music-track-badge');
    const coverImg = document.getElementById('music-track-cover');

    if (iframe && iframe.src !== parsed.embedUrl) {
        iframe.src = parsed.embedUrl;
    }

    const typeLabels = {
        track: 'LAGU PILIHAN',
        album: 'ALBUM FAVORIT',
        playlist: 'PLAYLIST PILIHAN',
        episode: 'PODCAST EPISODE',
        show: 'SPOTIFY SHOW'
    };
    if (badgeEl) {
        badgeEl.textContent = `NOW PLAYING • ${typeLabels[parsed.type] || 'SPOTIFY MUSIC'}`;
    }

    try {
        const oEmbedUrl = `https://open.spotify.com/oembed?url=${encodeURIComponent(parsed.canonicalUrl)}`;
        const response = await fetch(oEmbedUrl);
        if (response.ok) {
            const data = await response.json();
            if (data.title && titleEl) titleEl.textContent = data.title;
            if (data.thumbnail_url && coverImg) coverImg.src = data.thumbnail_url;
            if (subtitleEl) {
                const author = data.author_name ? `${data.author_name} • ` : '';
                subtitleEl.textContent = `${author}${parsed.type.toUpperCase()}`;
            }
            return true;
        }
    } catch (err) {
        // Fallback offline
    }

    if (parsed.id === '5OwHXMsvDjpbI12ArCg6bX') {
        if (titleEl) titleEl.textContent = 'Keroncong Si Endang Endong';
        if (subtitleEl) subtitleEl.textContent = "Dato' Sri Siti Nurhaliza • TRACK";
        if (coverImg) coverImg.src = 'https://i.scdn.co/image/ab67616d0000b273b50c0001099e0df2dc362d2d';
    }
    return true;
}

function initSpotifyMusicPlayer() {
    try { localStorage.removeItem('saved_spotify_url'); } catch (e) { }
    const iframe = document.getElementById('spotify-player-frame');
    let configuredUrl = 'https://open.spotify.com/track/5OwHXMsvDjpbI12ArCg6bX';

    if (iframe) {
        const dataUrl = iframe.getAttribute('data-spotify-url');
        const srcUrl = iframe.getAttribute('src');
        if (dataUrl && dataUrl.trim()) configuredUrl = dataUrl.trim();
        else if (srcUrl && srcUrl.trim()) configuredUrl = srcUrl.trim();
    }

    updateSpotifyTrack(configuredUrl);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSpotifyMusicPlayer);
} else {
    initSpotifyMusicPlayer();
}

// ============================================================
// 12. INTERACTIVE LIQUID GLASS AMBIENT CANVAS (APPLE-STYLE REFRACTION)
//     Responsif terhadap kursor, sentuhan, tap/klik (riak kaca), & scroll.
// ============================================================
(function liquidGlassCanvasEngine() {
    const canvas = document.getElementById('liquid-glass-canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let W = 0, H = 0, DPR = 1;
    let orbs = [];
    const ripples = [];
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    let lastTouchAt = 0;
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY || 0;
    let clock = 0;
    let lastFrame = performance.now();

    function buildOrbs() {
        const isSmall = W < 640;
        const count = isSmall ? 5 : 8;
        const specs = [
            { rx: 0.14, ry: 0.18, r: isSmall ? 140 : 240, hue: 'sky', speed: 0.32, ph: 0.4 },
            { rx: 0.84, ry: 0.22, r: isSmall ? 160 : 270, hue: 'royal', speed: 0.26, ph: 1.7 },
            { rx: 0.52, ry: 0.48, r: isSmall ? 120 : 210, hue: 'ice', speed: 0.38, ph: 3.1 },
            { rx: 0.20, ry: 0.78, r: isSmall ? 150 : 250, hue: 'royal', speed: 0.29, ph: 4.2 },
            { rx: 0.82, ry: 0.80, r: isSmall ? 135 : 230, hue: 'sky', speed: 0.34, ph: 5.5 },
            { rx: 0.36, ry: 0.28, r: 165, hue: 'ice', speed: 0.42, ph: 2.3 },
            { rx: 0.68, ry: 0.62, r: 190, hue: 'sky', speed: 0.30, ph: 0.9 },
            { rx: 0.10, ry: 0.50, r: 175, hue: 'ice', speed: 0.36, ph: 4.9 }
        ];
        orbs = specs.slice(0, count).map((s) => ({
            bx: s.rx * W,
            by: s.ry * H,
            x: s.rx * W,
            y: s.ry * H,
            vx: 0,
            vy: 0,
            r: s.r,
            hue: s.hue,
            speed: s.speed,
            ph: s.ph
        }));
    }

    function resize() {
        const nw = window.innerWidth;
        let nh = window.innerHeight;
        const ndpr = Math.min(window.devicePixelRatio || 1, 2);
        if (nw === W && H && Math.abs(nh - H) < 160) nh = Math.max(nh, H);
        if (nw === W && nh === H && ndpr === DPR) return;
        W = nw; H = nh; DPR = ndpr;
        canvas.width = Math.round(W * DPR);
        canvas.height = Math.round(H * DPR);
        canvas.style.width = W + 'px';
        canvas.style.height = H + 'px';
        buildOrbs();
    }

    function getPalette(isDark) {
        if (isDark) {
            return {
                sky: ['rgba(56, 189, 248, 0.16)', 'rgba(14, 165, 233, 0.05)', 'rgba(56, 189, 248, 0)'],
                royal: ['rgba(37, 99, 235, 0.20)', 'rgba(29, 78, 216, 0.06)', 'rgba(37, 99, 235, 0)'],
                ice: ['rgba(224, 242, 254, 0.11)', 'rgba(147, 197, 253, 0.04)', 'rgba(224, 242, 254, 0)'],
                rim: 'rgba(191, 219, 254, 0.16)',
                ripple: '125, 211, 252',
                cursor: '56, 189, 248'
            };
        }
        return {
            sky: ['rgba(56, 189, 248, 0.22)', 'rgba(147, 197, 253, 0.09)', 'rgba(56, 189, 248, 0)'],
            royal: ['rgba(0, 113, 227, 0.16)', 'rgba(96, 165, 250, 0.06)', 'rgba(0, 113, 227, 0)'],
            ice: ['rgba(255, 255, 255, 0.65)', 'rgba(219, 234, 254, 0.22)', 'rgba(255, 255, 255, 0)'],
            rim: 'rgba(255, 255, 255, 0.72)',
            ripple: '0, 113, 227',
            cursor: '0, 113, 227'
        };
    }

    function draw(now) {
        requestAnimationFrame(draw);
        const dt = Math.min((now - lastFrame) / 1000, 0.05) || 0.016;
        lastFrame = now;
        if (!reduceMotion) clock += dt;

        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        ctx.clearRect(0, 0, W, H);

        const isDark = document.documentElement.classList.contains('dark');
        const pal = getPalette(isDark);

        if (pointer.active) {
            pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 10);
            pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 10);
        }

        // Update & render floating liquid glass refraction orbs
        for (let i = 0; i < orbs.length; i++) {
            const o = orbs[i];
            const driftX = reduceMotion ? 0 : Math.sin(clock * o.speed + o.ph) * 34;
            const driftY = reduceMotion ? 0 : Math.cos(clock * (o.speed * 0.85) + o.ph * 1.2) * 28;
            const targetX = o.bx + driftX;
            const targetY = o.by + driftY - scrollVelocity * (0.6 + (i % 3) * 0.25);

            o.vx = (o.vx + (targetX - o.x) * 0.03) * 0.88;
            o.vy = (o.vy + (targetY - o.y) * 0.03) * 0.88;

            if (!reduceMotion && pointer.active) {
                const dx = o.x - pointer.x;
                const dy = o.y - pointer.y;
                const dist = Math.hypot(dx, dy) || 1;
                const infl = o.r + 140;
                if (dist < infl) {
                    const push = (1 - dist / infl) * 1.8;
                    o.vx += (dx / dist) * push;
                    o.vy += (dy / dist) * push;
                }
            }

            o.x += o.vx;
            o.y += o.vy;

            const colors = pal[o.hue];
            const g = ctx.createRadialGradient(o.x - o.r * 0.22, o.y - o.r * 0.22, o.r * 0.05, o.x, o.y, o.r);
            g.addColorStop(0, colors[0]);
            g.addColorStop(0.55, colors[1]);
            g.addColorStop(1, colors[2]);

            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
            ctx.fill();

            // Delicate specular glass lens rim
            ctx.strokeStyle = pal.rim;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(o.x, o.y, o.r * 0.56, -Math.PI * 0.78, -Math.PI * 0.22);
            ctx.stroke();
        }

        // Expanding liquid glass tap/click ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.r += dt * 240;
            rp.life -= dt * 1.25;
            if (rp.life <= 0) {
                ripples.splice(i, 1);
                continue;
            }
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${pal.ripple}, ${(rp.life * 0.28).toFixed(3)})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        // Subtle liquid light refraction following pointer
        if (pointer.active && !reduceMotion) {
            const cg = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 130);
            cg.addColorStop(0, `rgba(${pal.cursor}, ${isDark ? '0.13' : '0.09'})`);
            cg.addColorStop(1, `rgba(${pal.cursor}, 0)`);
            ctx.fillStyle = cg;
            ctx.beginPath();
            ctx.arc(pointer.x, pointer.y, 130, 0, Math.PI * 2);
            ctx.fill();
        }

        scrollVelocity *= 0.90;
        if (Math.abs(scrollVelocity) < 0.05) scrollVelocity = 0;
    }

    function setPointer(x, y) {
        if (!pointer.active) {
            pointer.x = x;
            pointer.y = y;
        }
        pointer.tx = x;
        pointer.ty = y;
        pointer.active = true;
    }

    window.addEventListener('mousemove', function (e) {
        if (Date.now() - lastTouchAt < 700) return;
        setPointer(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('touchstart', function (e) {
        lastTouchAt = Date.now();
        if (e.touches && e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    window.addEventListener('touchmove', function (e) {
        lastTouchAt = Date.now();
        if (e.touches && e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    window.addEventListener('touchend', function () {
        lastTouchAt = Date.now();
        pointer.active = false;
    }, { passive: true });

    document.documentElement.addEventListener('mouseleave', function () { pointer.active = false; });
    window.addEventListener('blur', function () { pointer.active = false; });

    window.addEventListener('pointerdown', function (e) {
        if (reduceMotion) return;
        ripples.push({ x: e.clientX, y: e.clientY, r: 10, life: 1 });
        if (ripples.length > 5) ripples.shift();
    }, { passive: true });

    window.addEventListener('scroll', function () {
        const y = window.scrollY || 0;
        const d = y - lastScrollY;
        lastScrollY = y;
        scrollVelocity = Math.max(-45, Math.min(45, scrollVelocity + d * 0.16));
    }, { passive: true });

    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', function () { setTimeout(resize, 250); });

    resize();
    lastFrame = performance.now();
    requestAnimationFrame(draw);
})();

// ============================================================
// 13. NAVBAR: tandai menu aktif sesuai posisi scroll
// ============================================================
(function navScrollSpy() {
    const links = Array.prototype.slice.call(document.querySelectorAll('header nav a.nav-link'));
    if (!links.length) return;
    const sections = links
        .map(function (a) { return document.getElementById((a.getAttribute('href') || '').slice(1)); })
        .filter(Boolean);
    function update() {
        const y = window.scrollY + 140;
        let current = null;
        sections.forEach(function (s) { if (s.offsetTop <= y) current = s.id; });
        links.forEach(function (a) { a.classList.toggle('active-link', a.getAttribute('href') === '#' + current); });
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
