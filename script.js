let currentSlide = 0; 
const slides = document.querySelectorAll('.slide'); 
const indicators = document.querySelectorAll('.indicator'); 
function showSlide(index) { 
    slides.forEach((slide, i) => { 
        slide.classList.remove('active'); indicators[i].classList.remove('active'); 
    }); 
        slides[index].classList.add('active'); indicators[index].classList.add('active'); 
    } 
    function nextSlide() { 
        currentSlide = (currentSlide + 1) % slides.length; 
        showSlide(currentSlide);
     } // Auto slide every 5 seconds setInterval(nextSlide, 5000); // Indicator click indicators.forEach((btn, i) => { btn.addEventListener('click', () => { currentSlide = i; showSlide(currentSlide); }); });

// Auto slide every 5 seconds
setInterval(nextSlide, 5000);

// Indicators click
indicators.forEach((indicator, i) => {
    indicator.addEventListener('click', () => {
        currentSlide = i;
        showSlide(currentSlide);
    });
});

// -----------------------
// Mobile Menu Toggle
// -----------------------
const navbarToggler = document.querySelector('.navbar-toggler');
const mobileMenu = document.querySelector('.mobile-menu');
const closeMenu = document.querySelector('.close-menu');

navbarToggler.addEventListener('click', () => {
    mobileMenu.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
});

// Close menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// -----------------------
// Smooth Scrolling for Nav Links
// -----------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// -----------------------
// Navbar Background Change on Scroll
// -----------------------
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'linear-gradient(135deg, #2d3748 0%, #1a202c 100%)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #2d3748 0%, #1a202c 100%)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    }
});

// -----------------------
// Scroll Animations (Features)
const featuresSection = document.querySelector('.features-section');
const observerOptions = { threshold: 0.2 };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.feature-card');
            cards.forEach((card, i) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, i * 150);
            });
        }
    });
}, observerOptions);

if (featuresSection) observer.observe(featuresSection);

// -----------------------
// Scroll Animations (Gallery)
const galleryItems = document.querySelectorAll('.gallery-item');
const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

galleryItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'all 0.6s ease';
    galleryObserver.observe(item);
});

// -----------------------
// Shop Now Button Scroll
// -----------------------
document.querySelectorAll('.shop-now-btn').forEach(button => {
    button.addEventListener('click', () => {
        const gallerySection = document.querySelector('#gallery');
        if (gallerySection) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = gallerySection.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

console.log('FreshMart JS loaded successfully!');
