// --- 1. Particles ---
const canvas = document.getElementById('particle-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth, height = window.innerHeight;
    canvas.width = width; canvas.height = height;
    let particlesArray = [];

    window.addEventListener('resize', () => {
        width = window.innerWidth; height = window.innerHeight;
        canvas.width = width; canvas.height = height;
        initParticles();
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2;
            this.speedX = (Math.random() * 0.2) - 0.1;
            this.speedY = (Math.random() * 0.2) - 0.1;
            this.opacity = Math.random() * 0.5;
        }
        update() {
            this.x += this.speedX; this.y += this.speedY;
            if(this.x > width) this.x = 0; if(this.x < 0) this.x = width;
            if(this.y > height) this.y = 0; if(this.y < 0) this.y = height;
            this.draw();
        }
        draw() {
            ctx.fillStyle = `rgba(0, 165, 80, ${this.opacity})`;
            ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2); ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        for(let i=0; i< (width*height)/20000; i++) particlesArray.push(new Particle());
    }
    function animateParticles() {
        ctx.clearRect(0,0,width,height);
        particlesArray.forEach(p => p.update());
        requestAnimationFrame(animateParticles);
    }
    initParticles();
    animateParticles();
}

// --- 2. UI Interactions (Mobile Menu Fixed) ---
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
const closeMobileMenu = document.getElementById('close-mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMobileMenu(show) {
    if(show) {
        mobileMenuOverlay.classList.add('active');
        if(typeof lenis !== 'undefined') lenis.stop();
        document.body.style.overflow = 'hidden';
    } else {
        mobileMenuOverlay.classList.remove('active');
        if(typeof lenis !== 'undefined') lenis.start();
        document.body.style.overflow = '';
    }
}

if(mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => toggleMobileMenu(true));
if(closeMobileMenu) closeMobileMenu.addEventListener('click', () => toggleMobileMenu(false));
mobileLinks.forEach(link => link.addEventListener('click', () => toggleMobileMenu(false)));

// Scroll Top
const scrollTopBtn = document.getElementById('scroll-top-btn');
if(scrollTopBtn) {
    window.addEventListener('scroll', () => {
        scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
    });
    scrollTopBtn.addEventListener('click', () => {
        if(typeof lenis !== 'undefined') lenis.scrollTo(0); 
        else window.scrollTo({top:0, behavior:'smooth'});
    });
}

// FAB
const fabToggle = document.getElementById('fab-toggle');
const fabContainer = document.getElementById('fab-container');
if(fabToggle) {
    fabToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        fabContainer.classList.toggle('active');
    });
    document.addEventListener('click', (e) => {
        if(!fabContainer.contains(e.target)) fabContainer.classList.remove('active');
    });
}

// --- 3. Slider (Enhanced) ---
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
function showSlide(idx) {
    if(slides.length === 0) return;
    slides.forEach(s => s.classList.remove('active'));
    currentSlide = (idx + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}
function nextSlide() { showSlide(currentSlide + 1); }
function prevSlide() { showSlide(currentSlide - 1); }

if(slides.length > 0) {
    // Auto play
    setInterval(nextSlide, 5000);
}

// --- 4. Product Modal ---
// Sample Data (میتونی بعدا از دیتابیس بگیری)
const productsData = [
    {
        id: 1, title: "فولیامل اوشن", category: "کود تخصصی", image: "image/ocean.png", badge: "محبوب",
        description: "محرک رشد قوی حاوی عصاره جلبک دریایی، مناسب برای افزایش مقاومت گیاه در برابر تنش‌های محیطی و بهبود جذب عناصر."
    },
    {
        id: 2, title: "آفت‌کش پسیل", category: "سموم", image: "image/i2.png", badge: "قدرتمند",
        description: "سم تخصصی برای مبارزه با پوره پسیل پسته. دارای دوره کارنس کوتاه و اثر ضربه‌ای بالا."
    },
    {
        id: 3, title: "کود دامی فرآوری شده", category: "ارگانیک", image: "image/i3.png", badge: "طبیعی",
        description: "اصلاح کننده ساختار خاک، افزایش دهنده ماده آلی و بهبود دهنده ظرفیت نگهداری آب در خاک."
    },
    {
        id: 4, title: "فروت ست", category: "تقویتی", image: "image/i4.png", badge: "فصل بهار",
        description: "کود ویژه تورم جوانه، حاوی روی، بر و ازوت جهت افزایش تشکیل میوه و جلوگیری از ریزش."
    },
    // ID 8 as generic fallback or specific item
    {
        id: 8, title: "فولیامل اوشن (OCEAN)", category: "کود تخصصی جلبک", image: "image/ocean.png", badge: "اورجینال",
        description: `فولیامل اوشن به‌عنوان عصاره جلبک دریایی یک کود طبیعی و ارگانیک است...`
    }
];

const modal = document.getElementById('product-modal');
const modalTitle = document.getElementById('modal-title');
const modalImg = document.getElementById('modal-img');
const modalDesc = document.getElementById('modal-desc');
const modalBadge = document.getElementById('modal-badge');
const modalCat = document.getElementById('modal-cat');

function openProductModal(id) {
    // Try to find exact ID, otherwise generic fallback
    const p = productsData.find(x => x.id === id) || productsData.find(x => x.id === 8);
    
    if(modalTitle) modalTitle.textContent = p.title;
    if(modalImg) modalImg.src = p.image;
    if(modalDesc) modalDesc.textContent = p.description;
    if(modalBadge) modalBadge.textContent = p.badge;
    if(modalCat) modalCat.textContent = p.category;
    
    if(modal) {
        modal.classList.remove('hidden');
        requestAnimationFrame(() => modal.classList.add('active'));
        if(typeof lenis !== 'undefined') lenis.stop();
    }
}

function closeProductModal() {
    if(modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.classList.add('hidden'), 500);
        if(typeof lenis !== 'undefined') lenis.start();
    }
}

const modalBackdrop = document.getElementById('modal-backdrop');
if(modalBackdrop) modalBackdrop.addEventListener('click', closeProductModal);


// --- 5. Gallery Lightbox ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function openLightbox(el) {
    if(!lightbox || !lightboxImg) return;
    const imgSrc = el.querySelector('img').src;
    lightboxImg.src = imgSrc;
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
}

function closeLightbox() {
    if(!lightbox) return;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
}

// --- 6. Lenis & Reveal ---
let lenis;
if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smooth: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
}

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('active'); });
}, {threshold: 0.1});
document.querySelectorAll('.reveal-item').forEach(item => revealObserver.observe(item));

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target && lenis) lenis.scrollTo(target);
        else if (target) target.scrollIntoView({behavior: "smooth"});
    });
});
