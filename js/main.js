/* ============================================================
   JOHANNA BILLINGSKOG — PORTFOLIO · main.js
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     Project data (placeholder — swap with real content)
     ---------------------------------------------------------- */
  const projects = [
    {
      title: 'Malva & Iris',
      category: 'webb',
      tag: 'Webb',
      desc: 'Webbplats för Malva & Iris — blomsterkreatör och snittblomsodlare i Dalarna. E-handel, bröllopsblommor och workshops.',
      gallery: [
        'assets/images/malva-iris01.png',
        'assets/images/malva-iris02.png',
        'assets/images/malva-iris03.png'
      ],
      color: '#FBD4CB',
      link: 'https://www.malvaochiris.se/',
      linkText: 'Besök webbplatsen'
    },
    {
      title: 'Gamla Banken Coworking',
      category: 'webb',
      tag: 'Webb',
      desc: 'Webbplats för Gamla Banken — kreativt coworking space i hjärtat av Gagnef, inrymt i en gammal bankbyggnad.',
      gallery: [
        'assets/images/gamla-banken.png',
        'assets/images/gamla-banken02.png',
        'assets/images/gamla-banken03.png',
        'assets/images/gamla-banken04.png'
      ],
      color: '#182825',
      link: 'https://www.gamlabanken.work/',
      linkText: 'Besök webbplatsen'
    },
    {
      title: 'Jönisgården',
      category: 'sociala-medier',
      tag: 'Instagram',
      desc: 'Gårdsliv & renovering i Gagnef — följ resan på Instagram.',
      gallery: ['assets/images/jonisgarden-instagram.png'],
      color: '#182825',
      link: 'https://www.instagram.com/jonisgarden/',
      linkText: 'Besök kontot'
    },
    {
      title: 'Gamla Banken',
      category: 'sociala-medier',
      tag: 'Instagram',
      desc: 'Kreativt coworking space i hjärtat av Gagnef.',
      gallery: ['assets/images/gamla-banken-instagram.png'],
      color: '#FFAE98',
      link: 'https://www.instagram.com/gamlabankencoworking/',
      linkText: 'Besök kontot'
    },
    {
      title: 'Jönisgården',
      category: 'video',
      tag: 'YouTube',
      desc: 'Gårdsliv, renovering och lantbruk i Dalarna — följ resan på YouTube.',
      gallery: ['assets/images/jonisgarden-youtube.png'],
      color: '#5F7C50',
      link: 'https://www.youtube.com/@Jönisgården-LJ',
      linkText: 'Besök kanalen'
    }
  ];

  /* ----------------------------------------------------------
     Custom Cursor
     ---------------------------------------------------------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor states
  document.querySelectorAll('a, button, [data-cursor="link"]').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.querySelectorAll('.grid-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-view');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-view');
    });
  });

  /* ----------------------------------------------------------
     Typing / Rotating Tagline
     ---------------------------------------------------------- */
  const taglineEl = document.querySelector('.tagline-rotate');
  const phrases = [
    { text: 'webb.', emoji: '\u{1F4BB}' },
    { text: 'content.', emoji: '\u{1F3AC}' },
    { text: 'sociala medier.', emoji: '\u{1F4F1}' },
    { text: 'identitet.', emoji: '\u{1F3A8}' }
  ];
  const taglineEmoji = document.querySelector('.tagline-emoji');
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function typeLoop() {
    const current = phrases[phraseIndex].text;
    if (isDeleting) {
      taglineEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      taglineEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    if (!isDeleting && charIndex === current.length) {
      typeSpeed = 2200; // pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      if (taglineEmoji) taglineEmoji.textContent = phrases[phraseIndex].emoji;
      typeSpeed = 400; // pause before next word
    }

    setTimeout(typeLoop, typeSpeed);
  }
  setTimeout(typeLoop, 800);

  /* ----------------------------------------------------------
     Navigation Toggle
     ---------------------------------------------------------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !open);
    navMenu.classList.toggle('open');
  });

  // Close on link click
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('open');
    }
  });

  /* ----------------------------------------------------------
     Portfolio Filtering
     ---------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const gridItems = document.querySelectorAll('.grid-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter items
      gridItems.forEach((item, i) => {
        const match = filter === 'all' || item.dataset.category === filter;
        if (match) {
          item.classList.remove('hidden');
          item.style.transitionDelay = (i * 0.04) + 's';
        } else {
          item.style.transitionDelay = '0s';
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ----------------------------------------------------------
     Project Modal
     ---------------------------------------------------------- */
  const modal = document.querySelector('.modal');
  const modalBackdrop = modal.querySelector('.modal-backdrop');
  const modalClose = modal.querySelector('.modal-close');
  const modalTitle = modal.querySelector('.modal-title');
  const modalTag = modal.querySelector('.modal-tag');
  const modalDesc = modal.querySelector('.modal-desc');
  const modalGalleryMain = modal.querySelector('.modal-gallery-main');
  const modalGalleryDots = modal.querySelector('.modal-gallery-dots');
  const modalPrev = modal.querySelector('.modal-gallery-prev');
  const modalNext = modal.querySelector('.modal-gallery-next');
  let currentSlide = 0;
  let totalSlides = 0;
  let currentProjectColor = '#eee';
  let currentGallery = [];

  function openModal(index) {
    const project = projects[index];
    if (!project) return;

    modalTitle.textContent = project.title;
    modalTag.textContent = project.tag;
    modalDesc.textContent = project.desc;
    currentProjectColor = project.color;
    currentGallery = project.gallery || [];
    totalSlides = currentGallery.length || project.images || 1;
    currentSlide = 0;

    // Show/hide project link
    const modalLink = modal.querySelector('.modal-link');
    if (project.link) {
      modalLink.href = project.link;
      modalLink.textContent = (project.linkText || 'Se projekt') + ' →';
      modalLink.style.display = 'inline-block';
    } else {
      modalLink.style.display = 'none';
    }

    // Build gallery
    updateGallerySlide();

    // Show/hide arrows
    if (totalSlides > 1) {
      modalPrev.style.display = '';
      modalNext.style.display = '';
    } else {
      modalPrev.style.display = 'none';
      modalNext.style.display = 'none';
    }

    // Build dots
    modalGalleryDots.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('span');
      dot.className = 'modal-gallery-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goToSlide(i));
      modalGalleryDots.appendChild(dot);
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  const modalGalleryPlaceholder = modalGalleryMain.querySelector('.modal-gallery-placeholder');

  function updateGallerySlide() {
    if (currentGallery.length > 0) {
      modalGalleryMain.style.backgroundImage = 'url(' + currentGallery[currentSlide] + ')';
      modalGalleryMain.style.backgroundPosition = 'center';
      modalGalleryMain.style.backgroundRepeat = 'no-repeat';
      modalGalleryMain.style.backgroundColor = '#fff';
      if (modalGalleryPlaceholder) modalGalleryPlaceholder.style.display = 'none';
    } else {
      modalGalleryMain.style.backgroundImage = 'none';
      modalGalleryMain.style.backgroundColor = '#fff';
      if (modalGalleryPlaceholder) modalGalleryPlaceholder.style.display = '';
    }
    // Update dots
    modalGalleryDots.querySelectorAll('.modal-gallery-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function goToSlide(i) {
    currentSlide = i;
    updateGallerySlide();
  }

  modalPrev.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateGallerySlide();
  });

  modalNext.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateGallerySlide();
  });

  // Open on grid item click
  gridItems.forEach(item => {
    item.addEventListener('click', () => {
      openModal(parseInt(item.dataset.index, 10));
    });
  });

  // Close handlers
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
    if (modal.classList.contains('open')) {
      if (e.key === 'ArrowLeft') {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateGallerySlide();
      }
      if (e.key === 'ArrowRight') {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateGallerySlide();
      }
    }
  });

  /* ----------------------------------------------------------
     Scroll Reveal (IntersectionObserver)
     ---------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger within view
        entry.target.style.transitionDelay = (i * 0.08) + 's';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));

  /* ----------------------------------------------------------
     Footer Easter Egg
     ---------------------------------------------------------- */
  const greetings = [
    'Hej! \u{1F44B}',
    'Tack för besöket \u{2728}',
    'Ses snart? \u{1F60A}',
    'Ha en fin dag \u{2600}\u{FE0F}',
    'Skicka ett mejl \u{1F48C}',
    'Fika? \u{2615}',
    'Kul att du scrollade ner \u{1F447}',
    'Du hittade mig \u{1F440}'
  ];

  const footerGreeting = document.querySelector('.footer-greeting');
  if (footerGreeting) {
    footerGreeting.textContent = greetings[Math.floor(Math.random() * greetings.length)];

    // Change on click
    footerGreeting.style.cursor = 'none';
    footerGreeting.addEventListener('click', () => {
      footerGreeting.style.transform = 'scale(0.9)';
      setTimeout(() => {
        footerGreeting.textContent = greetings[Math.floor(Math.random() * greetings.length)];
        footerGreeting.style.transform = 'scale(1.05)';
        setTimeout(() => {
          footerGreeting.style.transform = 'scale(1)';
        }, 150);
      }, 120);
    });
    footerGreeting.style.transition = 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)';
    footerGreeting.style.display = 'inline-block';
  }

})();
