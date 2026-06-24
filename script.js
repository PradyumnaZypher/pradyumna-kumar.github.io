AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });

  // Typewriter
  const roles = [
    'AI/ML Engineer',
    'Computer Vision Developer',
    'Data Engineer',
    'GCP Arcade Legend',
    'B.Tech CSE @ PMEC'
  ];
  let ri = 0, ci = 0, deleting = false;
  const el = document.getElementById('typed-text');

  function type() {
    const word = roles[ri];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(type, deleting ? 50 : 80);
  }
  type();

  // Nav scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    nav.style.background = window.scrollY > 50
      ? 'rgba(8,12,20,0.97)'
      : 'rgba(8,12,20,0.85)';
  });
