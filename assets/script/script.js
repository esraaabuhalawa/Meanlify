'use strict'

//sticky Navbar
window.addEventListener('scroll', function () {
    const header = document.querySelector('.navbar-container');
    header.classList.toggle('sticky', window.scrollY > 0);
});

// Mobile menu toggle
// Elements
const navContainer = document.querySelector('.nav-links');
const navMenuBtn = document.querySelector('#nav-toggle-btn');
const navLinksItems = document.querySelectorAll('.nav-link');

// Toggle menu when hamburger is clicked
navMenuBtn.addEventListener('click', (e) => {
  e.stopPropagation(); // prevent click from bubbling to document
  navContainer.classList.toggle('active');
});

// Close menu when clicking a link
navLinksItems.forEach(link => {
  link.addEventListener('click', () => {
    navContainer.classList.remove('active');
  });
});

// Close menu when clicking outside the menu
document.addEventListener('click', (e) => {
  if(navContainer.classList.contains('active') ) {
    navContainer.classList.remove('active');
  }
});



// Set the first link as active on page load
if (navLinksItems.length) {
  navLinksItems.forEach(link => link.classList.remove('active')); // remove any existing
  navLinksItems[0].classList.add('active'); // first link
}

// Click to update active link
navLinksItems.forEach(link => {
  link.addEventListener('click', (e) => {
    navLinksItems.forEach(l => l.classList.remove('active'));
    e.currentTarget.classList.add('active');
  });
});

const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 100; // adjust for header
  let sectionInView = false;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);

    if (scrollPos >= top && scrollPos < bottom) {
      navLinksItems.forEach(l => l.classList.remove('active'));
      if (link) link.classList.add('active');
      sectionInView = true;
    }
  });

  // If no section in view, keep first link active
  if (!sectionInView) {
    navLinks.forEach(l => l.classList.remove('active'));
    navLinks[0].classList.add('active');
  }
});

//sections animations with scroll
const allSections = document.querySelectorAll('.section');

const revealSections = function (entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('section--hidden');
        observer.unobserve(entry.target);
    })
};

const sectionObserver = new IntersectionObserver(revealSections, {
    root: null,
    threshold: 0.15,
});

allSections.forEach(function (section) {
    sectionObserver.observe(section);
    section.classList.add('section--hidden');
});


//Lazy loading images
// const imgTargets = document.querySelectorAll('img[data-src]');

// const LoadImg = function (entries, observer) {
//     const [entry] = entries;
//     if (!entry.isIntersecting) return;
//     entry.target.src = entry.target.dataset.src;

//     entry.target.addEventListener('load', function () {
//         entry.target.classList.remove('lazy-img');
//     });

//     observer.unobserve(entry.target);
// }


// const imgObserver = new IntersectionObserver(LoadImg, {
//     root: null,
//     threshold: 0,
//     rootMargin: '90px'
// })

// imgTargets.forEach(img => {
//     img.classList.add('lazy-img');
//     imgObserver.observe(img);
// });

//Slider implementation
const slides = document.querySelectorAll('.slide');
const slidesContainer = document.querySelector('.slides');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots');

let currentIndex = 0;
const totalSlides = slides.length;

// Create dots
slides.forEach((_, i) => {
  const dot = document.createElement('span');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dots span');

function updateSlider() {
  slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[currentIndex].classList.add('active');
}

function goToSlide(index) {
  currentIndex = index;
  updateSlider();
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateSlider();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updateSlider();
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

//Naviagetion with keyboard
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft') prevSlide();
});

// Autoplay
let autoPlay = setInterval(nextSlide, 4000);

// Pause on hover
document.querySelector('.slider').addEventListener('mouseenter', () => {
  clearInterval(autoPlay);
});

document.querySelector('.slider').addEventListener('mouseleave', () => {
  autoPlay = setInterval(nextSlide, 4000);
});