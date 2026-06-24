// Initialize AOS
AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 50
});

// Typewriter Effect
const roles = [
  'AI & Machine Learning Enthusiast',
  'Data Engineering Learner',
  'Computer Vision Developer',
  'Computer Science Undergraduate'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedTextSpan = document.getElementById("typed-text");

function type() {
  const currentRole = roles[roleIndex];
  
  if (isDeleting) {
    typedTextSpan.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedTextSpan.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 40 : 80;

  if (!isDeleting && charIndex === currentRole.length) {
    typeSpeed = 2000; // Pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeSpeed = 500; // Pause before new word
  }

  setTimeout(type, typeSpeed);
}

// Start Typewriter
if (typedTextSpan) {
  setTimeout(type, 1000);
}

// Scroll Progress Indicator
window.addEventListener('scroll', () => {
  const scrollProgress = document.getElementById('scroll-progress');
  const totalScroll = document.documentElement.scrollTop;
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scroll = `${totalScroll / windowHeight * 100}%`;
  
  if (scrollProgress) {
    scrollProgress.style.width = scroll;
  }
});

// Navbar active state and mobile menu
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');
const navbar = document.getElementById('navbar');
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinksContainer = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  // Update Navbar style on scroll
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(255, 255, 255, 0.85)';
    navbar.style.boxShadow = '0 8px 32px 0 rgba(31, 38, 135, 0.1)';
  } else {
    navbar.style.background = 'rgba(255, 255, 255, 0.7)';
    navbar.style.boxShadow = '0 8px 32px 0 rgba(31, 38, 135, 0.05)';
  }

  // Active Link Highlight
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= (sectionTop - 200)) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current) && current !== '') {
      link.classList.add('active');
    }
  });
});

// Mobile menu toggle
if (mobileBtn) {
  mobileBtn.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
  });
}

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('active');
  });
});
