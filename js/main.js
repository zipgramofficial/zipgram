/* ==================== MAIN JAVASCRIPT ==================== */

// Initialize AOS (Scroll Animations)
AOS.init({
    duration: 800,
    once: true,
    offset: 100,
    easing: 'ease-out-quad'
});

// Initialize Swiper Carousel for Testimonials
const testimonialSwiper = new Swiper('.testimonial-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});

// Counter Animation Function
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 30);
}

// Intersection Observer for Counters
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.counter');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe stats section
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    counterObserver.observe(statsSection);
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.glass-nav');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                bootstrap.Collapse.getInstance(navbarCollapse).hide();
            }
        }
    });
});

// Hero Scroll Indicator
const scrollIndicator = document.querySelector('.hero-scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        const servicesSection = document.querySelector('#services');
        if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Add Hover Effect to Service Cards
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Newsletter Subscription
const subscribeBtn = document.querySelector('.newsletter-form button');
const emailInput = document.querySelector('.newsletter-form input');

if (subscribeBtn && emailInput) {
    subscribeBtn.addEventListener('click', () => {
        const email = emailInput.value;
        if (email && email.includes('@')) {
            alert(`Thank you for subscribing with ${email}! We'll keep you updated.`);
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// Partner Button Alert
const partnerBtns = document.querySelectorAll('.btn-partner, .btn-outline-glow');
partnerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (btn.textContent.includes('Partner') || btn.textContent.includes('Become')) {
            e.preventDefault();
            alert('Thank you for your interest! Our team will contact you soon.');
        }
    });
});

// Get Started Button
const getStartedBtns = document.querySelectorAll('.btn-primary-glow');
getStartedBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (btn.textContent.includes('Get Started') || btn.textContent.includes('Download')) {
            e.preventDefault();
            alert('App download link will be available soon. Stay tuned!');
        }
    });
});

// Add parallax effect to hero background
window.addEventListener('scroll', () => {
    const heroBg = document.querySelector('.hero-bg-overlay');
    if (heroBg) {
        const scrolled = window.pageYOffset;
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add dynamic year to footer
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = footerYear.innerHTML.replace('2026', currentYear);
}

// Preloader (optional - remove if not needed)
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Add floating animation to map icon
const mapIcon = document.querySelector('.map-icon');
if (mapIcon) {
    mapIcon.classList.add('floating');
}

// FAQ Accordion - ensure only one opens at a time (Bootstrap handles this, but keeping for custom behavior)
const faqItems = document.querySelectorAll('.accordion-collapse');
faqItems.forEach(item => {
    item.addEventListener('show.bs.collapse', () => {
        // Optional: Add analytics tracking
        console.log('FAQ opened');
    });
});

// Add custom cursor effect (optional premium feel)
if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Add hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .service-card, .btn');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
        });
    });
}

// Console log for development
console.log('ZIPGRAM Website Loaded Successfully! 🚜✨');






  AOS.init({ duration: 800, once: true });

  // Counter animation
  document.querySelectorAll('.counter').forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const updateCounter = () => {
      const current = +counter.innerText.replace(/,/g, '');
      const increment = Math.ceil(target / 60);
      if (current < target) {
        counter.innerText = Math.min(current + increment, target).toLocaleString();
        setTimeout(updateCounter, 25);
      } else {
        counter.innerText = target.toLocaleString();
      }
    };
    updateCounter();
  });

  // Swiper testimonials
  new Swiper('.testimonial-swiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 24,
    autoplay: { delay: 5000 },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: { 768: { slidesPerView: 2 } }
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    document.querySelector('.glass-nav').classList.toggle('scrolled', window.scrollY > 20);
  });



//=============================
// ZIPGRAM POPUP
//=============================

const popup = document.getElementById("zipPopup");
const popupClose = document.getElementById("popupClose");

// Show after page load
window.addEventListener("load", () => {

    setTimeout(() => {

        popup.classList.add("active");
        document.body.classList.add("popup-open");

    }, 1200);

});

// Close Button
popupClose.addEventListener("click", closePopup);

// Background Click
popup.addEventListener("click", function(e){

    if(e.target === popup){

        closePopup();

    }

});

// ESC Key
document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){

        closePopup();

    }

});

function closePopup(){

    popup.classList.remove("active");
    document.body.classList.remove("popup-open");

}
