// Navbar scroll
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.08 });
  reveals.forEach(r => revealObs.observe(r));

  // Newsletter
  document.getElementById('nl-btn').addEventListener('click', function() {
    const input = document.querySelector('.nl-form input');
    if (input.value.includes('@')) {
      this.textContent = '✓ Subscribed!';
      this.style.background = '#6B8B73';
      input.value = '';
      setTimeout(() => { this.textContent = 'Subscribe'; this.style.background = ''; }, 3000);
    } else {
      input.style.outline = '2px solid #C4603A';
      setTimeout(() => input.style.outline = '', 2000);
    }
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  // Gallery filter
  const filterBtns = document.querySelectorAll('.gallery-filter button');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  let lbItems = [], lbIndex = 0;

  function openLightbox(items, idx) {
    lbItems = items;
    lbIndex = idx;
    lbImg.src = lbItems[lbIndex];
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => {
      const visibleItems = [...galleryItems].filter(el => !el.classList.contains('hidden'));
      const visibleSrcs = visibleItems.map(el => el.dataset.src);
      const clickedSrc = item.dataset.src;
      const idx = visibleSrcs.indexOf(clickedSrc);
      openLightbox(visibleSrcs, idx >= 0 ? idx : 0);
    });
  });

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    lbImg.src = lbItems[lbIndex];
  });
  document.getElementById('lbNext').addEventListener('click', () => {
    lbIndex = (lbIndex + 1) % lbItems.length;
    lbImg.src = lbItems[lbIndex];
  });
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; lbImg.src = lbItems[lbIndex]; }
    if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lbItems.length; lbImg.src = lbItems[lbIndex]; }
  });

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // Booking form
  document.getElementById('bookingSubmit').addEventListener('click', function() {
    const form = document.getElementById('bookingFormWrap');
    const inputs = form.querySelectorAll('input[type="text"], input[type="email"]');
    let valid = true;
    inputs.forEach(inp => {
      if (!inp.value.trim()) {
        inp.style.borderColor = '#C4603A';
        valid = false;
        setTimeout(() => inp.style.borderColor = '', 2500);
      }
    });
    if (!valid) return;
    // Simulate submission
    this.textContent = 'Sending…';
    this.disabled = true;
    setTimeout(() => {
      form.style.display = 'none';
      document.getElementById('formSuccess').style.display = 'block';
    }, 1400);
  });