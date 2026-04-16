// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Setup GSAP
gsap.registerPlugin(ScrollTrigger);

// Update ScrollTrigger on Lenis scroll
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0, 0);

// Custom Cursor
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
const hoverTargets = document.querySelectorAll('a, button, input, textarea, .portfolio-item');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Move main cursor instantly
    gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: "power2.out"
    });
});

// Animate follower with a bit of delay
gsap.ticker.add(() => {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    gsap.set(follower, {
        x: followerX,
        y: followerY
    });
});

hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
        follower.classList.add('hover-target');
    });
    target.addEventListener('mouseleave', () => {
        follower.classList.remove('hover-target');
    });
});


// Intial Animations
const tl = gsap.timeline();

tl.from(".navbar .logo, .nav-links a, .nav-links .btn", {
    y: -50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out",
    delay: 0.2
})
.from(".badge", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out"
}, "-=0.4")
.from(".hero-title", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
}, "-=0.4")
.from(".hero-subtitle", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out"
}, "-=0.4")
.from(".hero-cta .btn", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power3.out"
}, "-=0.4")
.from(".main-panel", {
    x: 100,
    opacity: 0,
    rotationY: -30,
    duration: 1.2,
    ease: "power4.out"
}, "-=1")
.from(".glow-orb", {
    scale: 0,
    opacity: 0,
    duration: 1.5,
    stagger: 0.3,
    ease: "power2.out"
}, "-=1.5");


// Scroll Animations

// Services staggering
gsap.from(".service-card", {
    scrollTrigger: {
        trigger: ".services",
        start: "top 75%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
});

// Portfolio image parallax & reveal
const portfolioItems = document.querySelectorAll(".portfolio-item");
portfolioItems.forEach(item => {
    const img = item.querySelector("img");
    
    // Reveal container
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 85%",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Suble image zoom/parallax
    if(img) {
        gsap.to(img, {
            scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            },
            y: 30,
            scale: 1.1,
            ease: "none"
        });
    }
});

// CTA Reveal
gsap.from(".cta-container", {
    scrollTrigger: {
        trigger: ".cta-section",
        start: "top 80%",
    },
    scale: 0.9,
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power3.out"
});
