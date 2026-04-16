// Nav shadow + active link + to-top button
(function () {
  const nav = document.getElementById('nav');
  const toTop = document.querySelector('.to-top');
  const links = document.querySelectorAll('.nav-links a');
  const sections = ['intro', 'methodology', 'reporting']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function setActive() {
    const y = window.scrollY + 160;
    let current = sections[0]?.id;
    for (const s of sections) {
      if (s.offsetTop <= y) current = s.id;
    }
    links.forEach(a => {
      const active = a.getAttribute('href') === '#' + current;
      a.style.color = active ? 'var(--navy-900)' : '';
      a.style.background = active ? 'var(--bg-alt)' : '';
      a.style.fontWeight = active ? '700' : '';
    });
  }

  function onScroll() {
    if (window.scrollY > 20) {
      nav.style.boxShadow = '0 2px 12px rgba(11,37,69,.06)';
    } else {
      nav.style.boxShadow = 'none';
    }
    if (window.scrollY > 400) {
      toTop.classList.add('show');
    } else {
      toTop.classList.remove('show');
    }
    setActive();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Intersection observer for block fade-in
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.block').forEach(b => {
    b.style.opacity = '0';
    b.style.transform = 'translateY(30px)';
    b.style.transition = 'opacity .6s ease, transform .6s ease';
    b.style.animation = 'none';
    io.observe(b);
  });
})();
