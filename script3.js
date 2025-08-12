// ================= TOGGLE NAVIGASI =================
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
const header = document.querySelector('header');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Tutup menu mobile saat mengklik tautan
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Efek gulir navigasi
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ================= SLIDER SWIPER & FAQ ACCORDION =================
document.addEventListener('DOMContentLoaded', function() {
    // Slider produk
    const productSliders = document.querySelectorAll('.produk-slider');
    
    productSliders.forEach(slider => {
        const category = slider.getAttribute('data-category');
        
        new Swiper(slider, {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: `.swiper-pagination`,
                clickable: true,
            },
            navigation: {
                nextEl: `.swiper-button-next`,
                prevEl: `.swiper-button-prev`,
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3,
                },
                1024: {
                    slidesPerView: 4,
                }
            }
        });
    });

    // Testimoni slider
    const testimoniSlider = new Swiper('.testimoni-slider', {
        slidesPerView: 1,
        spaceBetween: 20,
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
            640: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 3,
            },
            1024: {
                slidesPerView: 4,
            }
        }
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('h3'); // Target <h3> untuk pertanyaan
        const answer = item.querySelector('p');   // Target <p> untuk jawaban

        // Periksa apakah pertanyaan dan jawaban ada sebelum menambahkan event listener
        if (question && answer) {
            // Sembunyikan jawaban secara default
            answer.style.maxHeight = '0';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'max-height 0.3s ease-in-out';

            question.addEventListener('click', () => {
                // Tutup item FAQ lain yang terbuka
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                        const otherAnswer = otherItem.querySelector('p');
                        if (otherAnswer) {
                            otherAnswer.style.maxHeight = '0';
                        }
                    }
                });

                // Toggle item FAQ yang diklik
                item.classList.toggle('active');
                if (item.classList.contains('active')) {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                } else {
                    answer.style.maxHeight = '0';
                }
            });
        }
    });
    
    // Hide loader after 1 second
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1000);
    }

    // Dropdown menu toggle for mobile
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          toggle.parentElement.classList.toggle('active');
        }
      });
    });
    
    // Lazy Load Images
    if ('IntersectionObserver' in window) {
      const lazyImages = document.querySelectorAll('.lazyload');
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazyload');
            imageObserver.unobserve(img);
          }
        });
      });
      lazyImages.forEach(img => imageObserver.observe(img));
    }
});

// ================= ANIMASI SAAT GULIR =================
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// ================= ANIMASI GELEMBUNG =================
function createBubbles() {
    const hero = document.querySelector('#hero');
    const bubbleCount = 15;
    
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        
        // Ukuran acak antara 10px dan 50px
        const size = Math.random() * 40 + 10;
        
        // Posisi acak
        const posX = Math.random() * 100;
        
        // Durasi animasi acak antara 10s dan 20s
        const duration = Math.random() * 10 + 10;
        
        // Penundaan acak
        const delay = Math.random() * 5;
        
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${posX}%`;
        bubble.style.animationDuration = `${duration}s`;
        bubble.style.animationDelay = `${delay}s`;
        
        hero.querySelector('.hero-bubbles').appendChild(bubble);
    }
}

// Buat gelembung saat halaman dimuat
window.addEventListener('load', createBubbles);

// ================= TAHUN SAAT INI DI FOOTER =================
document.getElementById('year').textContent = new Date().getFullYear();

// ================= GULIR HALUS =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});