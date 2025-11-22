// Initialize Lenis
const lenis = new Lenis({
    duration: 1.8,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Connect Lenis to GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// --- Custom Cursor ---
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows instantly
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with delay
    gsap.to(cursorOutline, {
        x: posX,
        y: posY,
        duration: 0.15,
        ease: "power2.out"
    });
});

// Magnetic Effect
const magneticElements = document.querySelectorAll('.magnetic');
magneticElements.forEach(elem => {
    elem.addEventListener('mousemove', (e) => {
        const rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(elem, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    elem.addEventListener('mouseleave', () => {
        gsap.to(elem, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.3)"
        });
    });
});

// --- Text Reveals (SplitType) ---
const splitTypes = document.querySelectorAll('.split-text');
splitTypes.forEach((element) => {
    const text = new SplitType(element, { types: 'chars, words' });

    // Check if element is in hero section
    const isHero = element.closest('.hero') !== null;

    if (isHero) {
        // Animate immediately for hero elements
        gsap.from(text.chars, {
            opacity: 0,
            y: 50,
            rotateX: -90,
            stagger: 0.02,
            duration: 1,
            delay: 0.3,
            ease: 'back.out(1.7)'
        });
    } else {
        // Animate on scroll for other elements
        gsap.from(text.chars, {
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                end: 'top 20%',
                scrub: false,
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            rotateX: -90,
            stagger: 0.02,
            duration: 1,
            ease: 'back.out(1.7)'
        });
    }
});

// --- Horizontal Scroll ---
const horizontalSection = document.querySelector('.horizontal-container');
const sections = gsap.utils.toArray('.horizontal-section');

if (window.innerWidth > 768) {
    gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
            trigger: ".horizontal-container",
            pin: true,
            scrub: 1,
            snap: 1 / (sections.length - 1),
            end: () => "+=" + horizontalSection.offsetWidth
        }
    });
}

// --- Marquee Effect ---
const marqueeContent = document.querySelector('.marquee-content');

gsap.to(marqueeContent, {
    xPercent: -50,
    repeat: -1,
    duration: 20,
    ease: "linear"
});
