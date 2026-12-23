const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('joinForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const nama = data.get('nama').trim();
  document.getElementById('formMessage').textContent =
    `Terima kasih, ${nama}. Formulir demo berhasil diperiksa. Hubungkan formulir ke WhatsApp atau server untuk menerima pendaftaran.`;
  form.reset();
});


// =================================
// AUTO SLIDER BERANDA
// =================================

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".slider-dot");
const nextBtn = document.querySelector(".slider-next");
const prevBtn = document.querySelector(".slider-prev");

let currentSlide = 0;
let sliderTimer;

function showSlide(index) {

    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function startSlider() {
    clearInterval(sliderTimer);

    sliderTimer = setInterval(() => {
        nextSlide();
    }, 4000);
}

nextBtn.addEventListener("click", () => {
    nextSlide();
    startSlider();
});

prevBtn.addEventListener("click", () => {
    prevSlide();
    startSlider();
});

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
        startSlider();
    });
});

startSlider();


// =================================
// AUTO SLIDER PROMOSI
// =================================

const promoSlides = document.querySelectorAll(".promo-slide");
const promoDots = document.querySelectorAll(".promo-dot");

const promoNext = document.querySelector(".promo-next");
const promoPrev = document.querySelector(".promo-prev");

let promoIndex = 0;
let promoTimer;

function showPromo(index) {

    promoSlides[promoIndex].classList.remove("active");
    promoDots[promoIndex].classList.remove("active");

    promoIndex = (index + promoSlides.length) % promoSlides.length;

    promoSlides[promoIndex].classList.add("active");
    promoDots[promoIndex].classList.add("active");
}

function nextPromo() {
    showPromo(promoIndex + 1);
}

function prevPromo() {
    showPromo(promoIndex - 1);
}

function startPromo() {

    clearInterval(promoTimer);

    promoTimer = setInterval(() => {
        nextPromo();
    }, 4000);

}

if (promoSlides.length > 0) {

    startPromo();

    promoNext.addEventListener("click", () => {
        nextPromo();
        startPromo();
    });

    promoPrev.addEventListener("click", () => {
        prevPromo();
        startPromo();
    });

    promoDots.forEach((dot, index) => {

        dot.addEventListener("click", () => {
            showPromo(index);
            startPromo();
        });

    });

}


// =================================
// LOADING SCREEN
// =================================

window.addEventListener("load", function () {
    const loader = document.getElementById("pageLoader");

    if (loader) {
        setTimeout(() => {
            loader.classList.add("loader-hidden");
        }, 700);
    }
});


// =================================
// SCROLL REVEAL ANIMATION
// =================================

document.addEventListener("DOMContentLoaded", function () {

    // Tambahkan animasi ke bagian halaman
    const revealElements = document.querySelectorAll(
        "section, .product-card, .news-card, .promo-card, " +
        ".about-card, .service-card, .category-card"
    );

    revealElements.forEach(element => {

        // Jangan menambahkan reveal dua kali
        if (
            element.closest("#pageLoader") ||
            element.classList.contains("no-reveal") ||
            element.classList.contains("reveal") ||
            element.classList.contains("reveal-card")
        ) {
            return;
        }

        if (element.matches(".product-card, .news-card, .promo-card, .service-card, .category-card")) {
            element.classList.add("reveal-card");
        } else {
            element.classList.add("reveal");
        }
    });


    // Amati elemen saat masuk layar
    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                // Animasi cukup dijalankan sekali
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
    });


    // Jalankan animasi
    document.querySelectorAll(
        ".reveal, .reveal-card, .reveal-image"
    ).forEach(element => {
        observer.observe(element);
    });

});


/* =================================
   ANIMASI MENU MEDIA SOSIAL
================================= */

const socialFloating = document.getElementById("socialFloating");
const socialToggle = document.getElementById("socialToggle");

if (socialFloating && socialToggle) {

    socialToggle.addEventListener("click", function () {

        socialFloating.classList.toggle("active");

        const isOpen = socialFloating.classList.contains("active");

        socialToggle.setAttribute("aria-expanded", isOpen);

        socialToggle.setAttribute(
            "aria-label",
            isOpen ? "Tutup media sosial" : "Buka media sosial"
        );

    });

}

