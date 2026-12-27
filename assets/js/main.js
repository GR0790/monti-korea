/* ==========================================================================
   Monti Korea — main.js
   Small, dependency-free helpers:
   1. Header / mobile navigation
   2. Category "Request Quote" links → pre-select the RFQ category
   3. RFQ builder (live summary, mailto, WhatsApp, copy)
   ========================================================================== */
(function () {
  'use strict';

  var SITE_EMAIL = 'sales@montikorea.com';
  var WHATSAPP_BASE = 'https://wa.me/821020040790';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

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
     Toast
     ------------------------------------------------------------------ */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-visible'); }, 2800);
  }

  /* ------------------------------------------------------------------
     2 + 3. RFQ builder (index page) & category pre-selection
     ------------------------------------------------------------------ */
  var rfqForm = $('#rfq-form');
  var categorySelect = $('#rfq-category');
  var itemsTextarea = $('#rfq-items');

  function fieldVal(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || '').trim() : '';
  }

  function categoryLabel() {
    if (!categorySelect) return '';
    if (!categorySelect.value) return '';
    var opt = categorySelect.options[categorySelect.selectedIndex];
    return opt ? opt.textContent.trim() : '';
  }

  function categoryKeyIsValid(key) {
    if (!categorySelect || !key) return false;
    for (var i = 0; i < categorySelect.options.length; i++) {
      if (categorySelect.options[i].value === key) return true;
    }
    return false;
  }

  function buildRfqText() {
    var itemText = itemsTextarea ? itemsTextarea.value.trim() : '';
    var company = fieldVal('rfq-company');
    var notes = fieldVal('rfq-notes');
    var lines = [];
    lines.push('RFQ — Monti Korea B2B Sourcing Desk');
    lines.push('Date: ' + new Date().toISOString().slice(0, 10));
    lines.push('');
    lines.push('CATEGORY');
    lines.push(categoryLabel() || '(select a category)');
    lines.push('');
    lines.push('ITEMS / BOM LIST');
    lines.push(itemText || '(list your part numbers, model names or BOM here)');
    lines.push('');
    lines.push('QUANTITY & DESTINATION');
    lines.push('Estimated quantity: ' + (fieldVal('rfq-quantity') || '—'));
    lines.push('Destination country: ' + (fieldVal('rfq-country') || '—'));
    lines.push('');
    lines.push('TRADE TERMS');
    lines.push('Incoterms: ' + (fieldVal('rfq-incoterms') || 'Advise me'));
    lines.push('Shipping method: ' + (fieldVal('rfq-shipping') || 'Advise me'));
    lines.push('');
    lines.push('BUYER');
    if (company) lines.push('Company: ' + company);
    lines.push('Contact: ' + (fieldVal('rfq-contact') || '—'));
    lines.push('Email: ' + (fieldVal('rfq-email') || '—'));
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
    rfqForm.addEventListener('input', updateRfqPreview);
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
      updateRfqPreview();
      toast('Form cleared');
    });
  }

  // Category "Request Quote" links: on the index page pre-select the category and scroll to the form.
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest ? e.target.closest('[data-rfq-cat]') : null;
    if (!trigger) return;
    var key = trigger.getAttribute('data-rfq-cat');
    if (!categorySelect || !categoryKeyIsValid(key)) return; // e.g. on catalog.html → normal link navigation
    e.preventDefault();
    categorySelect.value = key;
    updateRfqPreview();
    var rfqSection = $('#rfq');
    if (rfqSection) rfqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (itemsTextarea) window.setTimeout(function () { itemsTextarea.focus({ preventScroll: true }); }, 350);
    toast('Category selected — paste your part numbers or BOM list');
  });

  // Landing on index.html?cat=auto#rfq (from a category card on catalog.html)
  if (categorySelect) {
    var urlCat = null;
    try { urlCat = new URLSearchParams(window.location.search).get('cat'); } catch (err) {}
    if (urlCat && categoryKeyIsValid(urlCat)) {
      categorySelect.value = urlCat;
    }
  }

  /* ------------------------------------------------------------------
     Initial paint
     ------------------------------------------------------------------ */
  updateRfqPreview();
})();
