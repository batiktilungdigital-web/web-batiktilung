/* ==========================================================================
   Batik Tilung Palangka Raya — Interaksi halaman & Katalog Baju
   ========================================================================== */
(function () {
  'use strict';

  var WA_NUMBER = '6281226218777';
  var WA_BASE = 'https://wa.me/' + WA_NUMBER + '?text=';
  var SIZES = ['S', 'M', 'L', 'XL', '2L', '3L'];

  var CATEGORIES = {
    panjang: 'Lengan Panjang',
    pendek: 'Lengan Pendek',
    'batang-garing': 'Batang Garing',
    'burung-enggang': 'Burung Enggang'
  };

  /* Data katalog. Nama produk mengikuti nama file foto. Harga dikonfirmasi via WhatsApp. */
  var PRODUCTS = [
    {
      id: 'polo-magenta-batang-garing-panjang',
      name: 'Polo Magenta Batang Garing Panjang',
      tags: ['panjang', 'batang-garing'],
      image: 'assets/img/produk/polo-magenta-batang-garing-panjang.jpg',
      alt: 'Pria memakai polo magenta lengan panjang motif Batang Garing',
      fabric: 'Embos premium dengan sablon DTF',
      motif: 'Batang Garing',
      color: 'Magenta',
      cut: 'Unisex · lengan panjang',
      desc: 'Polo lengan panjang warna magenta dengan motif Batang Garing khas Kalimantan Tengah di bagian depan, plus aksen ukiran di lengan dan bagian bawah baju. Cocok untuk acara keluarga, kegiatan budaya, atau dipakai harian. Bahan embos premium dengan sablon DTF yang adem dan nyaman dipakai.'
    },
    {
      id: 'polo-yellow-butter-batang-garing-panjang',
      name: 'Polo Yellow Butter Batang Garing Panjang',
      tags: ['panjang', 'batang-garing'],
      image: 'assets/img/produk/polo-yellow-butter-batang-garing-panjang.jpg',
      alt: 'Pria memakai polo kuning mentega lengan panjang motif Batang Garing',
      fabric: 'Embos premium dengan sablon DTF',
      motif: 'Batang Garing',
      color: 'Kuning mentega (yellow butter)',
      cut: 'Unisex · lengan panjang',
      desc: 'Polo lengan panjang warna kuning mentega dengan motif Batang Garing khas Kalimantan Tengah di bagian depan, plus aksen ukiran di lengan dan bagian bawah baju. Cocok untuk acara keluarga, kegiatan budaya, atau dipakai harian. Bahan embos premium dengan sablon DTF yang adem dan nyaman dipakai.'
    },
    {
      id: 'polo-sky-blue-batang-garing-panjang',
      name: 'Polo Sky Blue Batang Garing Panjang',
      tags: ['panjang', 'batang-garing'],
      image: 'assets/img/produk/polo-sky-blue-batang-garing-panjang.jpg',
      alt: 'Pria memakai polo biru langit lengan panjang motif Batang Garing',
      fabric: 'Embos premium dengan sablon DTF',
      motif: 'Batang Garing',
      color: 'Biru langit (sky blue)',
      cut: 'Unisex · lengan panjang',
      desc: 'Polo lengan panjang warna biru langit dengan motif Batang Garing khas Kalimantan Tengah di bagian depan, plus aksen ukiran di lengan dan bagian bawah baju. Cocok untuk acara keluarga, kegiatan budaya, atau dipakai harian. Bahan embos premium dengan sablon DTF yang adem dan nyaman dipakai.'
    },
    {
      id: 'polo-maroon-batang-garing-panjang',
      name: 'Polo Maroon Batang Garing Panjang',
      tags: ['panjang', 'batang-garing'],
      image: 'assets/img/produk/polo-maroon-batang-garing-panjang.jpg',
      alt: 'Pria memakai polo marun lengan panjang motif Batang Garing',
      fabric: 'Embos premium dengan sablon DTF',
      motif: 'Batang Garing',
      color: 'Marun',
      cut: 'Unisex · lengan panjang',
      desc: 'Polo lengan panjang warna marun dengan motif Batang Garing khas Kalimantan Tengah di bagian depan, plus aksen ukiran di lengan dan bagian bawah baju. Cocok untuk acara keluarga, kegiatan budaya, atau dipakai harian. Bahan embos premium dengan sablon DTF yang adem dan nyaman dipakai.'
    },
    {
      id: 'polo-maroon-batang-garing-pendek',
      name: 'Polo Maroon Batang Garing Pendek',
      tags: ['pendek', 'batang-garing'],
      image: 'assets/img/produk/polo-maroon-batang-garing-pendek.jpg',
      alt: 'Wanita memakai polo marun lengan pendek motif Batang Garing',
      fabric: 'Embos premium dengan sablon DTF',
      motif: 'Batang Garing',
      color: 'Marun',
      cut: 'Unisex · lengan pendek',
      desc: 'Polo lengan pendek warna marun dengan motif Batang Garing khas Kalimantan Tengah di bagian depan, plus aksen ukiran di lengan dan bagian bawah baju. Cocok untuk acara keluarga, kegiatan budaya, atau dipakai harian. Bahan embos premium dengan sablon DTF yang adem dan nyaman dipakai.'
    },
    {
      id: 'polo-sky-blue-batang-garing-pendek',
      name: 'Polo Sky Blue Batang Garing Pendek',
      tags: ['pendek', 'batang-garing'],
      image: 'assets/img/produk/polo-sky-blue-batang-garing-pendek.jpg',
      alt: 'Wanita memakai polo biru langit lengan pendek motif Batang Garing',
      fabric: 'Embos premium dengan sablon DTF',
      motif: 'Batang Garing',
      color: 'Biru langit (sky blue)',
      cut: 'Unisex · lengan pendek',
      desc: 'Polo lengan pendek warna biru langit dengan motif Batang Garing khas Kalimantan Tengah di bagian depan, plus aksen ukiran di lengan dan bagian bawah baju. Cocok untuk acara keluarga, kegiatan budaya, atau dipakai harian. Bahan embos premium dengan sablon DTF yang adem dan nyaman dipakai.'
    },
    {
      id: 'polo-denim-batang-garing-pendek',
      name: 'Polo Denim Batang Garing Pendek',
      tags: ['pendek', 'batang-garing'],
      image: 'assets/img/produk/polo-denim-batang-garing-pendek.jpg',
      alt: 'Wanita memakai polo denim lengan pendek motif Batang Garing',
      fabric: 'Embos premium dengan sablon DTF',
      motif: 'Batang Garing',
      color: 'Biru denim',
      cut: 'Unisex · lengan pendek',
      desc: 'Polo lengan pendek warna biru denim dengan motif Batang Garing khas Kalimantan Tengah di bagian depan, plus aksen ukiran di lengan dan bagian bawah baju. Cocok untuk acara keluarga, kegiatan budaya, atau dipakai harian. Bahan embos premium dengan sablon DTF yang adem dan nyaman dipakai.'
    },
    {
      id: 'polo-hitam-burung-enggang-pendek',
      name: 'Polo Hitam Burung Enggang Pendek',
      tags: ['pendek', 'burung-enggang'],
      image: 'assets/img/produk/polo-hitam-burung-enggang-pendek.jpg',
      alt: 'Wanita memakai polo hitam lengan pendek motif Burung Enggang',
      fabric: 'Embos premium dengan sablon DTF',
      motif: 'Burung Enggang',
      color: 'Hitam',
      cut: 'Unisex · lengan pendek',
      desc: 'Polo lengan pendek warna hitam dengan motif sepasang Burung Enggang khas Dayak di bagian depan, plus aksen ukiran di lengan dan bagian bawah baju. Cocok untuk acara keluarga, kegiatan budaya, atau dipakai harian. Bahan embos premium dengan sablon DTF yang adem dan nyaman dipakai.'
    }
  ];

  /* ---------- Utilitas ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function buildWaLink(product, size) {
    var msg = 'Halo Batik Tilung, saya ingin pesan *' + product.name + '* ukuran *' + size +
      '*. Apakah stok dan warna tersedia? Mohon info harga terbarunya.';
    return WA_BASE + encodeURIComponent(msg);
  }

  function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function inFilter(p, filter) {
    return filter === 'all' || p.tags.indexOf(filter) !== -1;
  }

  /* ---------- Katalog ---------- */
  var grid = $('#product-grid');
  var countEl = $('#catalog-count');
  var tabs = $$('#filter-tabs .tab');
  var activeFilter = 'all';
  var selectedSizes = {};
  var DEFAULT_SIZE = 'M';

  PRODUCTS.forEach(function (p) { selectedSizes[p.id] = DEFAULT_SIZE; });

  function chipsHTML(current) {
    return SIZES.map(function (s) {
      var on = s === current;
      return '<button type="button" class="size-chip' + (on ? ' is-selected' : '') +
        '" data-size="' + s + '" aria-pressed="' + on + '">' + s + '</button>';
    }).join('');
  }

  function productCardHTML(p, index) {
    var size = selectedSizes[p.id];
    return '' +
      '<article class="product-card" data-id="' + p.id + '" style="--i:' + index + '">' +
        '<div class="product-card__media">' +
          '<button type="button" class="product-card__thumb" aria-label="Lihat detail ' + p.name + '">' +
            '<img src="' + p.image + '" alt="' + p.alt + '" width="880" height="1100" loading="lazy" decoding="async">' +
          '</button>' +
          '<span class="badge product-card__badge">' + p.motif + '</span>' +
          '<span class="product-card__zoom" aria-hidden="true"><svg class="icon"><use href="#i-zoom"/></svg>Lihat detail</span>' +
        '</div>' +
        '<div class="product-card__body">' +
          '<h3 class="product-card__name">' + p.name + '</h3>' +
          '<p class="product-card__meta"><strong>' + p.fabric + '</strong> · ' + p.motif + '</p>' +
          '<div class="size-picker" data-product-id="' + p.id + '">' +
            '<span class="size-picker__label">Pilih ukuran</span>' +
            '<div class="size-picker__options" role="group" aria-label="Pilih ukuran ' + p.name + '">' + chipsHTML(size) + '</div>' +
          '</div>' +
          '<a class="btn btn--gold btn--block btn--sm" data-card-id="' + p.id + '" href="' + buildWaLink(p, size) + '" target="_blank" rel="noopener noreferrer">' +
            '<svg class="icon icon--solid" aria-hidden="true"><use href="#i-wa"/></svg><span>Pesan via WhatsApp</span>' +
          '</a>' +
        '</div>' +
      '</article>';
  }

  function renderProducts() {
    if (!grid) return;
    var list = PRODUCTS.filter(function (p) { return inFilter(p, activeFilter); });
    grid.innerHTML = list.map(productCardHTML).join('');
    if (countEl) {
      countEl.textContent = activeFilter === 'all'
        ? 'Menampilkan semua ' + list.length + ' produk'
        : 'Menampilkan ' + list.length + ' produk ' + CATEGORIES[activeFilter];
    }
  }

  function updateTabCounts() {
    tabs.forEach(function (tab) {
      var f = tab.dataset.filter;
      var n = PRODUCTS.filter(function (p) { return inFilter(p, f); }).length;
      var badge = tab.querySelector('.tab__count');
      if (badge) badge.textContent = n;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var f = tab.dataset.filter;
      if (f === activeFilter) return;
      activeFilter = f;
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'); });
      renderProducts();
    });
  });

  /* ---------- Modal detail produk ---------- */
  var modal = $('#product-modal');
  var modalPanel = modal ? $('.modal__panel', modal) : null;
  var modalClose = $('#modal-close');
  var modalImage = $('#modal-image');
  var modalBadge = $('#modal-badge');
  var modalTitle = $('#modal-title');
  var modalDesc = $('#modal-desc');
  var modalFabric = $('#modal-fabric');
  var modalMotif = $('#modal-motif');
  var modalColor = $('#modal-color');
  var modalCut = $('#modal-cut');
  var modalSizes = $('#modal-sizes');
  var modalSizeValue = $('#modal-size-value');
  var modalWa = $('#modal-wa');
  var modalProductId = null;
  var lastFocused = null;
  var modalHideTimer = null;

  function isModalOpen() { return !!modal && !modal.hidden && modal.classList.contains('is-open'); }

  function updateModalForSize(p, size) {
    if (modalSizeValue) modalSizeValue.textContent = 'Ukuran dipilih: ' + size;
    if (modalWa) modalWa.href = buildWaLink(p, size);
    $$('#modal-chart-body tr').forEach(function (tr) {
      tr.classList.toggle('is-selected', tr.dataset.size === size);
    });
  }

  function syncSizeUI(productId, size) {
    var p = findProduct(productId);
    if (!p) return;
    selectedSizes[productId] = size;
    $$('[data-product-id="' + productId + '"] .size-chip').forEach(function (btn) {
      var on = btn.dataset.size === size;
      btn.classList.toggle('is-selected', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    var cardLink = grid ? grid.querySelector('[data-card-id="' + productId + '"]') : null;
    if (cardLink) cardLink.href = buildWaLink(p, size);
    if (modalProductId === productId) updateModalForSize(p, size);
  }

  function openModal(id) {
    var p = findProduct(id);
    if (!p || !modal) return;
    window.clearTimeout(modalHideTimer);
    modalProductId = id;
    var size = selectedSizes[id];
    modalImage.src = p.image;
    modalImage.alt = p.alt;
    modalBadge.textContent = p.motif;
    modalTitle.textContent = p.name;
    modalDesc.textContent = p.desc;
    modalFabric.textContent = p.fabric;
    modalMotif.textContent = p.motif;
    modalColor.textContent = p.color;
    modalCut.textContent = p.cut;
    modalSizes.dataset.productId = id;
    modalSizes.innerHTML = chipsHTML(size);
    updateModalForSize(p, size);
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.documentElement.classList.add('is-modal-open');
    window.requestAnimationFrame(function () {
      modal.classList.add('is-open');
      window.setTimeout(function () { if (modalClose) modalClose.focus({ preventScroll: true }); }, 70);
    });
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    document.documentElement.classList.remove('is-modal-open');
    modalProductId = null;
    window.clearTimeout(modalHideTimer);
    modalHideTimer = window.setTimeout(function () { modal.hidden = true; }, reduceMotion ? 0 : 280);
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus({ preventScroll: true });
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-modal-close]')) { closeModal(); return; }
      var chip = e.target.closest('#modal-sizes .size-chip');
      if (chip && modalProductId) syncSizeUI(modalProductId, chip.dataset.size);
    });
  }

  if (grid) {
    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.product-card');
      if (!card) return;
      var id = card.dataset.id;
      var chip = e.target.closest('.size-chip');
      if (chip) { syncSizeUI(id, chip.dataset.size); return; }
      if (e.target.closest('.product-card__thumb')) openModal(id);
    });
  }

  /* ---------- Menu seluler ---------- */
  var header = $('#site-header');
  var navToggle = $('#nav-toggle');
  var navOverlay = $('#nav-overlay');
  var mobileNav = $('#mobile-nav');

  function setMenu(open) {
    if (!header) return;
    header.classList.toggle('nav-open', open);
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    }
    if (navOverlay) navOverlay.classList.toggle('is-visible', open);
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      setMenu(!header.classList.contains('nav-open'));
    });
  }
  if (navOverlay) navOverlay.addEventListener('click', function () { setMenu(false); });
  if (mobileNav) {
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
  }
  var desktopQuery = window.matchMedia('(min-width: 1024px)');
  function onDesktopChange(e) { if (e.matches) setMenu(false); }
  if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onDesktopChange);
  else if (desktopQuery.addListener) desktopQuery.addListener(onDesktopChange);

  /* ---------- Keyboard global ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (isModalOpen()) { closeModal(); return; }
      if (header && header.classList.contains('nav-open')) {
        setMenu(false);
        if (navToggle) navToggle.focus();
      }
      return;
    }
    if (e.key === 'Tab' && isModalOpen() && modalPanel) {
      var focusables = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', modalPanel)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || !modalPanel.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  });

  /* ---------- FAQ accordion ---------- */
  var faqItems = $$('.faq-item');
  faqItems.forEach(function (item) {
    var btn = $('.faq-item__question', item);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var willOpen = !item.classList.contains('is-open');
      faqItems.forEach(function (other) {
        other.classList.remove('is-open');
        var q = $('.faq-item__question', other);
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Scroll: navbar kaca & tombol ke atas ---------- */
  var toTop = $('#to-top');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (toTop) toTop.classList.toggle('is-visible', y > 560);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      var brand = $('.brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* ---------- Animasi reveal saat digulir ---------- */
  var revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Sorot menu aktif sesuai bagian yang terlihat ---------- */
  var spyIds = ['koleksi', 'katalog', 'ulasan', 'cara-belanja', 'lokasi', 'faq'];
  var spySections = spyIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var navLinks = $$('[data-link]');
  if ('IntersectionObserver' in window && spySections.length) {
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (link) {
          var on = link.dataset.link === id;
          link.classList.toggle('is-active', on);
          if (link.classList.contains('nav__link')) {
            if (on) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    spySections.forEach(function (sec) { spyObserver.observe(sec); });
  }

  /* ---------- Inisialisasi ---------- */
  updateTabCounts();
  renderProducts();
})();
