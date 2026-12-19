// Behards UI Controller: Navbar, Sector Switcher, Before/After Toggle, Gateway Stack Inspector, Hours Calculator, Blog & FAQ Filters
(function () {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ================= 1. NAVBAR & MOBILE DRAWER =================
  const navbar = document.getElementById('navbar');
  const navLinksWrap = document.getElementById('nav-links');
  const navCta = document.getElementById('nav-cta');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuIcon = document.getElementById('mobile-menu-icon');
  const isHeroNavbar = navbar && navbar.getAttribute('data-navbar-mode') === 'hero';
  let mobileMenuOpen = false;

  const navLinkItems = navLinksWrap
    ? Array.from(navLinksWrap.querySelectorAll('a'))
    : [];

  function updateNavbar() {
    if (!navbar) return;

    if (!isHeroNavbar) {
      const elevated = window.scrollY > 12 || mobileMenuOpen;
      navbar.classList.toggle('shadow-[0_4px_20px_rgba(0,0,0,0.05)]', elevated);
      navbar.classList.toggle('bg-white/95', elevated);
      navbar.classList.toggle('bg-white/85', !elevated);
      return;
    }

    const active = window.scrollY > 50 || mobileMenuOpen;
    navbar.classList.toggle('bg-transparent', !active);
    navbar.classList.toggle('border-transparent', !active);
    navbar.classList.toggle('bg-white/95', active);
    navbar.classList.toggle('backdrop-blur-md', active);
    navbar.classList.toggle('border-b', active);
    navbar.classList.toggle('border-black/[0.06]', active);
    navbar.classList.toggle('shadow-[0_2px_12px_rgba(0,0,0,0.04)]', active);

    navLinkItems.forEach(link => {
      const isCurrent = link.hasAttribute('data-nav-active');
      if (isCurrent) {
        link.classList.toggle('text-[#F8C800]', !active);
        link.classList.toggle('text-[#209830]', active);
        link.classList.add('font-semibold');
      } else {
        link.classList.toggle('text-white/85', !active);
        link.classList.toggle('hover:text-white', !active);
        link.classList.toggle('text-[#171717]/75', active);
        link.classList.toggle('hover:text-[#209830]', active);
      }
    });

    if (navCta) {
      navCta.classList.toggle('bg-white', !active);
      navCta.classList.toggle('text-[#171717]', !active);
      navCta.classList.toggle('hover:bg-[#F8C800]', !active);
      navCta.classList.toggle('bg-[#209830]', active);
      navCta.classList.toggle('text-white', active);
      navCta.classList.toggle('hover:bg-[#197e26]', active);
    }

    if (mobileMenuBtn) {
      mobileMenuBtn.classList.toggle('text-white', !active);
      mobileMenuBtn.classList.toggle('text-[#171717]', active);
      mobileMenuBtn.classList.toggle('border-white/25', !active);
      mobileMenuBtn.classList.toggle('bg-white/10', !active);
      mobileMenuBtn.classList.toggle('border-black/10', active);
      mobileMenuBtn.classList.toggle('bg-black/[0.04]', active);
    }
  }

  if (navbar) {
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();
  }

  function closeMobileMenu() {
    mobileMenuOpen = false;
    if (mobileMenu) mobileMenu.classList.add('hidden');
    if (mobileMenuIcon) mobileMenuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
    updateNavbar();
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuOpen = !mobileMenuOpen;
      mobileMenu.classList.toggle('hidden', !mobileMenuOpen);
      if (mobileMenuIcon) {
        mobileMenuIcon.setAttribute(
          'd',
          mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'
        );
      }
      updateNavbar();
    });

    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeMobileMenu);
    });
  }

  // ================= 2. INTERACTIVE SECTOR WORKSPACE SWITCHER =================
  const sectorButtons = Array.from(document.querySelectorAll('[data-sector-btn]'));
  const sectorPanels = Array.from(document.querySelectorAll('[data-sector-view]'));
  const sectorImages = Array.from(document.querySelectorAll('[data-sector-img]'));

  if (sectorButtons.length > 0 && sectorPanels.length > 0) {
    function activateSector(sectorKey) {
      sectorButtons.forEach(btn => {
        const isMatch = btn.getAttribute('data-sector-btn') === sectorKey;
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        if (isMatch) {
          btn.className = sectorKey === 'schools'
            ? 'sector-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#F8C800] text-[#171717] shadow-sm transition-all cursor-pointer'
            : 'sector-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#209830] text-white shadow-sm transition-all cursor-pointer';
        } else {
          btn.className = 'sector-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-white border border-black/10 text-[#171717]/70 hover:text-[#171717] hover:border-black/25 transition-all cursor-pointer';
        }
      });

      sectorPanels.forEach(panel => {
        const match = panel.getAttribute('data-sector-view') === sectorKey;
        panel.classList.toggle('hidden', !match);
        if (match) {
          panel.classList.remove('panel-fade');
          void panel.offsetWidth;
          panel.classList.add('panel-fade');
        }
      });

      sectorImages.forEach(img => {
        const match = img.getAttribute('data-sector-img') === sectorKey;
        img.classList.toggle('hidden', !match);
      });
    }

    sectorButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        activateSector(btn.getAttribute('data-sector-btn'));
      });
    });

    activateSector('companies');
  }

  // ================= 3. INTERACTIVE BEFORE / AFTER WORKFLOW TOGGLE =================
  const compareBtns = Array.from(document.querySelectorAll('[data-compare-btn]'));
  const beforeEls = Array.from(document.querySelectorAll('[data-state="before"]'));
  const afterEls = Array.from(document.querySelectorAll('[data-state="after"]'));

  if (compareBtns.length > 0) {
    function setCompareMode(mode) {
      compareBtns.forEach(btn => {
        const match = btn.getAttribute('data-compare-btn') === mode;
        btn.setAttribute('aria-pressed', match ? 'true' : 'false');
        if (match) {
          btn.className = mode === 'after'
            ? 'compare-btn px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#209830] text-white shadow-sm transition-all cursor-pointer'
            : 'compare-btn px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#171717] text-white shadow-sm transition-all cursor-pointer';
        } else {
          btn.className = 'compare-btn px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-[#171717]/65 hover:text-[#171717] transition-all cursor-pointer';
        }
      });

      beforeEls.forEach(el => el.classList.toggle('hidden', mode !== 'before'));
      afterEls.forEach(el => el.classList.toggle('hidden', mode !== 'after'));
    }

    compareBtns.forEach(btn => {
      btn.addEventListener('click', () => setCompareMode(btn.getAttribute('data-compare-btn')));
    });

    setCompareMode('after');
  }

  // ================= 4. GATEWAY ARCHITECTURE INSPECTOR (WHITE THEME) =================
  const stackButtons = Array.from(document.querySelectorAll('[data-stack-tab]'));
  const stackPanels = Array.from(document.querySelectorAll('[data-stack-panel]'));

  if (stackButtons.length > 0 && stackPanels.length > 0) {
    function activateStack(key) {
      stackButtons.forEach(btn => {
        const match = btn.getAttribute('data-stack-tab') === key;
        btn.setAttribute('aria-selected', match ? 'true' : 'false');
        btn.className = match
          ? 'stack-tab w-full text-left p-5 rounded-2xl border-2 border-[#209830] bg-[#F3F7F4] shadow-sm transition-all cursor-pointer'
          : 'stack-tab w-full text-left p-5 rounded-2xl border border-black/[0.08] bg-white hover:bg-[#F8F9F8] transition-all cursor-pointer';
      });

      stackPanels.forEach(panel => {
        const match = panel.getAttribute('data-stack-panel') === key;
        panel.classList.toggle('hidden', !match);
      });
    }

    stackButtons.forEach(btn => {
      btn.addEventListener('click', () => activateStack(btn.getAttribute('data-stack-tab')));
    });

    activateStack('uptime');
  }

  // ================= 5. INTERACTIVE ONBOARDING & TIME-SAVED ESTIMATOR =================
  const calcOrgBtns = Array.from(document.querySelectorAll('[data-calc-org]'));
  const calcRange = document.getElementById('calc-headcount');
  const calcCountLabel = document.getElementById('calc-headcount-value');
  const calcHoursEl = document.getElementById('calc-hours-saved');
  const calcTimelineEl = document.getElementById('calc-timeline');
  const calcModulesEl = document.getElementById('calc-modules');

  if (calcOrgBtns.length > 0 && calcRange) {
    const orgProfiles = {
      company: {
        factor: 0.28,
        timelineSmall: '1–2 Weeks',
        timelineLarge: '2–3 Weeks',
        modules: 'HR Shifts, Client CRM, GST Invoicing & Branch KPIs'
      },
      school: {
        factor: 0.22,
        timelineSmall: '1–2 Weeks',
        timelineLarge: '2–4 Weeks',
        modules: 'Admissions SIS, Roll Call Attendance, Fee Receipts & Parent Portal'
      },
      office: {
        factor: 0.25,
        timelineSmall: '1 Week',
        timelineLarge: '2 Weeks',
        modules: 'QR Visitor Desk, Room Booking, IT Assets & Helpdesk'
      }
    };

    let selectedOrg = 'company';

    function updateCalculator() {
      const count = parseInt(calcRange.value, 10) || 120;
      const profile = orgProfiles[selectedOrg] || orgProfiles.company;
      const hoursSaved = Math.max(12, Math.round(count * profile.factor));
      const timeline = count > 400 ? profile.timelineLarge : profile.timelineSmall;

      if (calcCountLabel) calcCountLabel.textContent = count.toLocaleString();
      if (calcHoursEl) calcHoursEl.textContent = hoursSaved + ' hrs/wk';
      if (calcTimelineEl) calcTimelineEl.textContent = timeline;
      if (calcModulesEl) calcModulesEl.textContent = profile.modules;
    }

    calcOrgBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        selectedOrg = btn.getAttribute('data-calc-org') || 'company';
        calcOrgBtns.forEach(b => {
          const match = b.getAttribute('data-calc-org') === selectedOrg;
          b.className = match
            ? 'calc-org-btn px-4 py-2 rounded-xl text-xs font-semibold bg-[#209830] text-white shadow-sm cursor-pointer transition-all'
            : 'calc-org-btn px-4 py-2 rounded-xl text-xs font-medium bg-white border border-black/10 text-[#171717]/75 hover:border-black/25 cursor-pointer transition-all';
        });
        updateCalculator();
      });
    });

    calcRange.addEventListener('input', updateCalculator);
    updateCalculator();
  }

  // ================= 6. BLOG CATEGORY FILTER & ARTICLE TOGGLE =================
  const blogFilterBtns = Array.from(document.querySelectorAll('[data-blog-filter]'));
  const blogCards = Array.from(document.querySelectorAll('[data-blog-cat]'));

  if (blogFilterBtns.length > 0 && blogCards.length > 0) {
    blogFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-blog-filter');
        blogFilterBtns.forEach(b => {
          const match = b.getAttribute('data-blog-filter') === cat;
          b.className = match
            ? 'blog-filter px-4 py-2 rounded-full text-xs font-semibold bg-[#209830] text-white shadow-sm cursor-pointer transition-all'
            : 'blog-filter px-4 py-2 rounded-full text-xs font-medium bg-white border border-black/10 text-[#171717]/70 hover:text-[#171717] cursor-pointer transition-all';
        });
        blogCards.forEach(card => {
          const cardCat = card.getAttribute('data-blog-cat') || 'all';
          card.classList.toggle('hidden', !(cat === 'all' || cardCat === cat));
        });
      });
    });
  }

  document.querySelectorAll('[data-read-more]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-read-more');
      const panel = document.getElementById(targetId);
      if (!panel) return;
      const expanded = !panel.classList.contains('hidden');
      panel.classList.toggle('hidden', expanded);
      btn.textContent = expanded ? 'Read full guide →' : 'Close article ↑';
    });
  });

  // ================= 7. FAQ CATEGORY FILTER, SEARCH & ACCORDION =================
  const faqFilterBtns = Array.from(document.querySelectorAll('[data-faq-filter]'));
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  const faqSearch = document.getElementById('faq-search');
  let activeFaqCat = 'all';

  function applyFaqFilters() {
    const query = faqSearch ? faqSearch.value.trim().toLowerCase() : '';
    faqItems.forEach(item => {
      const itemCat = item.getAttribute('data-faq-cat') || 'all';
      const catMatch = activeFaqCat === 'all' || itemCat === activeFaqCat;
      const textMatch = !query || item.textContent.toLowerCase().includes(query);
      item.classList.toggle('hidden', !(catMatch && textMatch));
    });
  }

  if (faqFilterBtns.length > 0) {
    faqFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeFaqCat = btn.getAttribute('data-faq-filter') || 'all';
        faqFilterBtns.forEach(b => {
          const match = b.getAttribute('data-faq-filter') === activeFaqCat;
          b.className = match
            ? 'faq-filter px-4 py-1.5 rounded-full text-xs font-semibold bg-[#171717] text-white transition-all cursor-pointer'
            : 'faq-filter px-4 py-1.5 rounded-full text-xs font-medium bg-[#F3F7F4] text-[#171717]/70 hover:text-[#171717] transition-all cursor-pointer';
        });
        applyFaqFilters();
      });
    });
  }

  if (faqSearch) {
    faqSearch.addEventListener('input', applyFaqFilters);
  }

  document.querySelectorAll('.faq-toggle').forEach(button => {
    button.addEventListener('click', () => {
      const faqItem = button.closest('.faq-item');
      const icon = button.querySelector('svg, i');
      const isActive = faqItem.classList.contains('faq-active');

      faqItems.forEach(item => {
        item.classList.remove('faq-active');
        const toggle = item.querySelector('.faq-toggle svg, .faq-toggle i');
        if (toggle) toggle.style.transform = 'rotate(0deg)';
      });

      if (!isActive) {
        faqItem.classList.add('faq-active');
        if (icon) icon.style.transform = 'rotate(45deg)';
      } else if (icon) {
        icon.style.transform = 'rotate(0deg)';
      }
    });
  });
})();
