/* ==========================================================================
   Monti Korea — main.js
   Small, dependency-free helpers:
   1. Header / mobile navigation
   2. Quote list (localStorage) shared by catalog.html and index.html
   3. RFQ builder (preview, mailto, WhatsApp, copy)
   4. Catalog search & category filtering
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'monti_korea_rfq_v1';
  var SITE_EMAIL = 'benzman0790@gmail.com';
  var WHATSAPP_BASE = 'https://wa.me/821020040790';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------------------------------------------
     1. Header + mobile navigation
     ------------------------------------------------------------------ */
  var header = $('.site-header');
  var navToggle = $('.nav-toggle');
  var primaryNav = $('#primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var open = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    primaryNav.addEventListener('click', function (e) {
      var link = e.target.closest ? e.target.closest('a') : null;
      if (link) {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------
     2. Quote list (localStorage)
     ------------------------------------------------------------------ */
  function loadItems() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (i) { return i && typeof i.sku === 'string' && i.sku.indexOf('CUSTOM:') !== 0; })
        .map(function (i) {
          return {
            sku: i.sku,
            name: String(i.name || i.sku),
            qty: Math.max(1, Math.min(999, parseInt(i.qty, 10) || 1))
          };
        });
    } catch (e) { return []; }
  }
  function persist() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) { /* storage blocked: list stays in memory */ }
  }

  var items = loadItems();
  var itemsDirty = false; // true once the visitor edits the RFQ textarea by hand
  var toastTimer = null;

  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-visible'); }, 2800);
  }
  function totalPcs() { return items.reduce(function (sum, i) { return sum + i.qty; }, 0); }
  function findItem(sku) {
    for (var i = 0; i < items.length; i++) { if (items[i].sku === sku) return items[i]; }
    return null;
  }
  function formatLine(it) { return it.sku + ' / ' + it.name + ', ' + it.qty + ' pcs'; }

  function renderDrawer() {
    var body = $('#drawer-body');
    if (!body) return;
    var sub = $('#drawer-sub');
    if (sub) {
      sub.textContent = items.length
        ? items.length + ' SKU' + (items.length === 1 ? '' : 's') + ' · ' + totalPcs() + ' pcs'
        : 'Empty';
    }
    if (!items.length) {
      body.innerHTML = '<div class="drawer-empty">Your quote list is empty.<br>Use “+ Add to Quote” on any SKU card, or paste part numbers straight into the RFQ form.</div>';
      return;
    }
    body.innerHTML = items.map(function (it) {
      return '<div class="drawer-item" data-sku="' + esc(it.sku) + '">' +
        '<div class="di-name">' + esc(it.name) + '</div>' +
        '<div class="qty-box" role="group" aria-label="Quantity for ' + esc(it.sku) + '">' +
          '<button type="button" data-action="dec" aria-label="Decrease quantity of ' + esc(it.sku) + '">−</button>' +
          '<span class="qty-val" aria-live="polite">' + it.qty + '</span>' +
          '<button type="button" data-action="inc" aria-label="Increase quantity of ' + esc(it.sku) + '">+</button>' +
        '</div>' +
        '<div class="di-sku">' + esc(it.sku) + '</div>' +
        '<button type="button" class="di-remove" data-action="remove">Remove</button>' +
      '</div>';
    }).join('');
  }

  function refreshQuoteUI() {
    var count = items.length;
    var pcs = totalPcs();

    // Add-to-quote buttons reflect the list state
    $$('.btn-add').forEach(function (btn) {
      var sku = btn.getAttribute('data-sku');
      var it = findItem(sku);
      if (it) {
        btn.classList.add('is-added');
        btn.textContent = '✓ Added (' + it.qty + ') · Add more';
      } else {
        btn.classList.remove('is-added');
        btn.textContent = '+ Add to Quote';
      }
    });

    // Floating quote bar (catalog page)
    var bar = $('#quote-bar');
    if (bar) {
      bar.classList.toggle('is-visible', count > 0);
      var text = bar.querySelector('.qb-text');
      if (text) {
        text.innerHTML = '<span>' + count + '</span> SKU' + (count === 1 ? '' : 's') + ' · <span>' + pcs + '</span> pcs in your quote list';
      }
    }

    renderDrawer();

    // RFQ textarea (index page)
    var ta = $('#rfq-items');
    if (ta) {
      if (!itemsDirty) { ta.value = items.map(formatLine).join('\n'); }
      updateRfqHint();
      updateRfqPreview();
    }
  }

  // "+ Add to Quote" — delegated so both featured (index) and catalog cards work
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.btn-add') : null;
    if (!btn) return;
    var sku = btn.getAttribute('data-sku');
    if (!sku) return;
    var name = btn.getAttribute('data-name') || sku;
    var it = findItem(sku);
    if (it) { it.qty = Math.min(999, it.qty + 1); }
    else { items.push({ sku: sku, name: name, qty: 1 }); }
    persist();
    refreshQuoteUI();
    toast('Added ' + sku + ' to your quote list');
  });

  // Drawer controls
  var drawer = $('#quote-drawer');
  var overlay = $('#drawer-overlay');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    var closeBtn = $('.drawer-close', drawer);
    if (closeBtn) closeBtn.focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (overlay) overlay.classList.remove('is-open');
  }

  var viewBtn = $('#quote-view-btn');
  if (viewBtn) viewBtn.addEventListener('click', openDrawer);
  var closeBtn = $('.drawer-close');
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  if (drawer) {
    drawer.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('button') : null;
      if (!btn) return;
      var action = btn.getAttribute('data-action');
      if (!action) return;
      var wrap = btn.closest('.drawer-item');
      var sku = wrap ? wrap.getAttribute('data-sku') : null;
      var it = sku ? findItem(sku) : null;
      if (!it) return;
      if (action === 'inc') {
        it.qty = Math.min(999, it.qty + 1);
      } else if (action === 'dec') {
        it.qty -= 1;
        if (it.qty <= 0) items.splice(items.indexOf(it), 1);
      } else if (action === 'remove') {
        items.splice(items.indexOf(it), 1);
      }
      persist();
      refreshQuoteUI();
    });
  }

  var clearQuoteBtn = $('#clear-quote');
  if (clearQuoteBtn) {
    clearQuoteBtn.addEventListener('click', function () {
      items.splice(0, items.length);
      itemsDirty = false;
      persist();
      refreshQuoteUI();
      toast('Quote list cleared');
    });
  }

  /* ------------------------------------------------------------------
     3. RFQ builder (index page)
     ------------------------------------------------------------------ */
  var rfqForm = $('#rfq-form');
  var rfqTextarea = $('#rfq-items');

  function fieldVal(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || '').trim() : '';
  }

  function updateRfqHint() {
    var hint = $('#rfq-list-hint');
    if (!hint) return;
    if (items.length) {
      hint.textContent = items.length + ' SKU' + (items.length === 1 ? '' : 's') + ' (' + totalPcs() + ' pcs) loaded from your catalog quote list. Edit or add lines freely.';
    } else {
      hint.textContent = 'One line per item: PART NUMBER / PRODUCT, QTY — or paste Korean store links.';
    }
  }

  function buildRfqText() {
    var itemText = rfqTextarea ? rfqTextarea.value.trim() : '';
    var company = fieldVal('rfq-company');
    var notes = fieldVal('rfq-notes');
    var lines = [];
    lines.push('RFQ — Monti Korea B2B Sourcing Desk');
    lines.push('Date: ' + new Date().toISOString().slice(0, 10));
    lines.push('');
    lines.push('ITEMS');
    lines.push(itemText || '(list your part numbers / products and quantities here)');
    lines.push('');
    lines.push('TRADE TERMS');
    lines.push('Incoterms: ' + (fieldVal('rfq-incoterms') || 'Advise me'));
    lines.push('Shipping method: ' + (fieldVal('rfq-shipping') || 'Advise me'));
    lines.push('');
    lines.push('BUYER');
    if (company) lines.push('Company: ' + company);
    lines.push('Contact: ' + (fieldVal('rfq-contact') || '—'));
    lines.push('Email: ' + (fieldVal('rfq-email') || '—'));
    lines.push('Country: ' + (fieldVal('rfq-country') || '—'));
    if (notes) {
      lines.push('');
      lines.push('NOTES');
      lines.push(notes);
    }
    return lines.join('\n');
  }

  function updateRfqPreview() {
    var preview = $('#rfq-preview-body');
    if (!preview) return;
    var text = buildRfqText();
    preview.textContent = text;

    var company = fieldVal('rfq-company');
    var subject = 'RFQ — Monti Korea' + (company ? ' — ' + company : '');

    var emailBtn = $('#rfq-email-btn');
    if (emailBtn) {
      emailBtn.href = 'mailto:' + SITE_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'));
    }
    var waBtn = $('#rfq-wa-btn');
    if (waBtn) {
      waBtn.href = WHATSAPP_BASE + '?text=' + encodeURIComponent(text);
    }
  }

  function copyText(text) {
    function done() { toast('RFQ text copied — paste it into your email or WhatsApp.'); }
    function fallback() {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); done(); }
      catch (err) { toast('Copy is not available in this browser — select the text in the box and copy it.'); }
      document.body.removeChild(area);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
  }

  if (rfqForm) {
    rfqForm.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'rfq-items') itemsDirty = true;
      updateRfqPreview();
    });
    rfqForm.addEventListener('change', updateRfqPreview);
    rfqForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailBtn = $('#rfq-email-btn');
      if (emailBtn) window.location.href = emailBtn.getAttribute('href');
    });
  }

  var copyBtn = $('#rfq-copy-btn');
  if (copyBtn) copyBtn.addEventListener('click', function () { copyText(buildRfqText()); });

  var resetBtn = $('#rfq-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (rfqForm) rfqForm.reset();
      items.splice(0, items.length);
      itemsDirty = false;
      persist();
      refreshQuoteUI();
      toast('Form and quote list cleared');
    });
  }

  /* ------------------------------------------------------------------
     4. Catalog search + category filter
     ------------------------------------------------------------------ */
  var searchInput = $('#catalog-search');
  var chipEls = $$('.filter-chip');
  var skuCards = $$('.sku-card[data-category]');
  var countEl = $('#catalog-count');
  var emptyEl = $('#catalog-empty');

  function isCustomCard(card) { return card.hasAttribute('data-custom'); }
  var totalSku = skuCards.filter(function (c) { return !isCustomCard(c); }).length;
  var activeCat = 'all';

  skuCards.forEach(function (card) {
    var hay = (card.getAttribute('data-search') || '') + ' ' + card.textContent;
    card.setAttribute('data-hay', hay.toLowerCase().replace(/\s+/g, ' '));
  });

  function setChip(cat) {
    activeCat = cat;
    chipEls.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === cat ? 'true' : 'false');
    });
  }

  function applyCatalog() {
    if (!skuCards.length) return;
    var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    var shownSku = 0;
    var shownCustom = 0;

    // When the query is an exact part number, show only that SKU.
    var exactSkuCard = null;
    if (q) {
      for (var i = 0; i < skuCards.length; i++) {
        var cardSku = (skuCards[i].getAttribute('data-sku') || '').toLowerCase();
        if (cardSku && cardSku === q) { exactSkuCard = skuCards[i]; break; }
      }
    }

    skuCards.forEach(function (card) {
      var cat = card.getAttribute('data-category');
      var hay = card.getAttribute('data-hay') || '';
      var catOk = activeCat === 'all' || cat === activeCat;
      var qOk = tokens.every(function (t) { return hay.indexOf(t) !== -1; });
      var show = exactSkuCard ? (card === exactSkuCard && catOk) : (catOk && qOk);
      card.hidden = !show;
      if (show) { if (isCustomCard(card)) shownCustom++; else shownSku++; }
    });

    if (countEl) {
      countEl.textContent = 'Showing ' + shownSku + ' of ' + totalSku + ' verified SKUs' + (shownCustom ? ' + custom sourcing' : '');
    }
    if (emptyEl) emptyEl.hidden = !(shownSku === 0 && shownCustom === 0);
  }

  if (searchInput) searchInput.addEventListener('input', applyCatalog);
  chipEls.forEach(function (chip) {
    chip.addEventListener('click', function () {
      setChip(chip.getAttribute('data-filter'));
      applyCatalog();
    });
  });
  var clearSearchBtn = $('#catalog-clear');
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      setChip('all');
      applyCatalog();
    });
  }

  if (skuCards.length) {
    var validCats = ['all', 'air', 'water', 'auto', 'tools', 'custom'];
    var urlCat = null;
    try { urlCat = new URLSearchParams(window.location.search).get('cat'); } catch (e) {}
    var skuHash = window.location.hash.indexOf('#sku-') === 0;
    if (urlCat && validCats.indexOf(urlCat) !== -1 && !skuHash) { setChip(urlCat); }
    else { setChip('all'); }
    applyCatalog();
  }

  /* ------------------------------------------------------------------
     Initial paint
     ------------------------------------------------------------------ */
  refreshQuoteUI();
})();
