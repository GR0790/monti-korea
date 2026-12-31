/* ==========================================================================
   Monti Korea — main.js
   Small, dependency-free helpers:
   1. Header / mobile navigation
   2. Category "Request Quote" links → pre-select the RFQ category
   3. RFQ builder (live summary, mailto, copy)
   ========================================================================== */
(function () {
  'use strict';

  var SITE_EMAIL = 'sales@montikorea.com';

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
    lines.push('Target budget / order value: ' + (fieldVal('rfq-budget') || '—'));
    lines.push('Destination country / city: ' + (fieldVal('rfq-country') || '—'));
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
    lines.push('');
    lines.push('Source page: ' + window.location.pathname);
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
  }

  function copyText(text) {
    function done() { toast('RFQ text copied — paste it into your email.'); }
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

  /* ------------------------------------------------------------------
     4. Cookie consent banner + analytics events
     (Google Consent Mode v2: gtag() is defined in <head>; IDs live in
     window.MK_ANALYTICS and are filled in _source/build.py)
     ------------------------------------------------------------------ */
  var CONSENT_KEY = 'mk_consent';
  var cookieBanner = $('#cookie-banner');

  function storedConsent() {
    try { return window.localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function showCookieBanner(show) {
    if (!cookieBanner) return;
    cookieBanner.hidden = !show;
    document.body.classList.toggle('has-cookie-banner', !!show);
  }
  function applyConsent(choice) {
    try { window.localStorage.setItem(CONSENT_KEY, choice); } catch (e) {}
    if (typeof window.gtag === 'function') {
      var state = choice === 'granted' ? 'granted' : 'denied';
      window.gtag('consent', 'update', {
        ad_storage: state, ad_user_data: state, ad_personalization: state, analytics_storage: state
      });
    }
    showCookieBanner(false);
  }
  if (cookieBanner) {
    if (!storedConsent()) showCookieBanner(true);
    $$('[data-cookie-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () { applyConsent(btn.getAttribute('data-cookie-choice')); });
    });
  }
  var cookieSettingsBtn = $('#cookie-settings-btn');
  if (cookieSettingsBtn) cookieSettingsBtn.addEventListener('click', function () { showCookieBanner(true); });

  function track(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }
  function trackLead(sourcePage) {
    track('generate_lead', { event_category: 'rfq', source_page: sourcePage });
    var a = window.MK_ANALYTICS || {};
    if (a.ads && a.adsLabel && typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', { send_to: a.ads + '/' + a.adsLabel, event_category: 'rfq' });
    }
  }

  /* ------------------------------------------------------------------
     5. RFQ form — real submission via the FormSubmit AJAX endpoint
     ------------------------------------------------------------------ */
  var rfqStatus = $('#rfq-status');
  var rfqSuccess = $('#rfq-success');
  var rfqFields = $('#rfq-fields');
  var rfqAnother = $('#rfq-another');
  var rfqSubmitBtns = $$('#rfq-submit, #rfq-submit-2');
  var rfqStarted = false;

  function setRfqSending(sending) {
    rfqSubmitBtns.forEach(function (btn) { btn.disabled = sending; });
    var submitBtn = $('#rfq-submit');
    if (submitBtn) submitBtn.textContent = sending ? 'Sending…' : 'Send RFQ Request';
  }
  function hideRfqStatus() {
    if (!rfqStatus) return;
    rfqStatus.hidden = true;
    rfqStatus.textContent = '';
  }
  function showRfqStatus(msg) {
    if (!rfqStatus) return;
    rfqStatus.textContent = msg;
    rfqStatus.hidden = false;
  }
  function showRfqSuccess() {
    hideRfqStatus();
    rfqSubmitBtns.forEach(function (btn) { btn.disabled = true; });
    var asideBtn = $('#rfq-submit-2');
    if (asideBtn) asideBtn.hidden = true;
    if (rfqFields) rfqFields.hidden = true;
    if (rfqSuccess) {
      rfqSuccess.hidden = false;
      try { rfqSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    }
  }
  function showRfqAgain() {
    if (rfqSuccess) rfqSuccess.hidden = true;
    if (rfqFields) rfqFields.hidden = false;
    var asideBtn = $('#rfq-submit-2');
    if (asideBtn) asideBtn.hidden = false;
    setRfqSending(false);
    if (rfqForm) rfqForm.reset();
    hideRfqStatus();
    updateRfqPreview();
    var cat = $('#rfq-category');
    if (cat) cat.focus({ preventScroll: true });
  }

  function buildRfqPayload() {
    var company = fieldVal('rfq-company');
    var keyEl = rfqForm ? rfqForm.querySelector('input[name="access_key"]') : null;
    return {
      access_key: keyEl ? keyEl.value : '',
      subject: 'RFQ — Monti Korea' + (company ? ' — ' + company : ''),
      from_name: 'Monti Korea Website RFQ',
      email: fieldVal('rfq-email'),
      botcheck: false,
      category: categoryLabel() || '—',
      items: itemsTextarea ? itemsTextarea.value.trim() : '',
      quantity: fieldVal('rfq-quantity'),
      budget: fieldVal('rfq-budget'),
      destination_country: fieldVal('rfq-country'),
      incoterms: fieldVal('rfq-incoterms'),
      shipping_method: fieldVal('rfq-shipping'),
      company: company || '—',
      contact_name: fieldVal('rfq-contact'),
      notes: fieldVal('rfq-notes') || '—',
      source_page: window.location.pathname,
      page_url: window.location.href
    };
  }

  function submitRfq(e) {
    if (e) e.preventDefault();
    if (!rfqForm) return;
    if (rfqForm.checkValidity && !rfqForm.checkValidity()) {
      if (rfqForm.reportValidity) rfqForm.reportValidity();
      return;
    }
    hideRfqStatus();
    var honey = document.getElementById('rfq-honey');
    if (honey && honey.checked) { showRfqSuccess(); return; } // bot checked the honeypot → pretend success, send nothing
    if (honey && honey.type !== 'checkbox' && honey.value) { showRfqSuccess(); return; }
    var payload = buildRfqPayload();
    var sourcePage = payload.source_page;
    var endpoint = rfqForm.getAttribute('action') || 'https://api.web3forms.com/submit';
    setRfqSending(true);
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, data: data }; });
    }).then(function (r) {
      setRfqSending(false);
      var data = r.data || {};
      var ok = r.ok && (data.success === true || String(data.success) === 'true');
      if (ok) {
        showRfqSuccess();
        trackLead(sourcePage);
      } else {
        var detail = data.message ? String(data.message) : '';
        showRfqStatus('Your request could not be sent automatically. Please try again in a moment, or use the “Open Email Draft” button to send it from your own email app.' + (detail ? ' (' + detail + ')' : ''));
      }
    }).catch(function () {
      setRfqSending(false);
      showRfqStatus('Your request could not be sent automatically — please check your connection and try again, or use the “Open Email Draft” button to send it from your own email app.');
    });
  }

  if (rfqForm) {
    rfqForm.addEventListener('input', updateRfqPreview);
    rfqForm.addEventListener('change', updateRfqPreview);
    rfqForm.addEventListener('input', function () {
      if (!rfqStarted) {
        rfqStarted = true;
        track('rfq_form_start', { source_page: window.location.pathname });
      }
    });
    rfqForm.addEventListener('submit', submitRfq);
  }
  if (rfqAnother) rfqAnother.addEventListener('click', showRfqAgain);

  var copyBtn = $('#rfq-copy-btn');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    copyText(buildRfqText());
    track('rfq_copy_click', { source_page: window.location.pathname });
  });

  var resetBtn = $('#rfq-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (rfqForm) rfqForm.reset();
      hideRfqStatus();
      updateRfqPreview();
      toast('Form cleared');
    });
  }

  var rfqEmailBtn = $('#rfq-email-btn');
  if (rfqEmailBtn) {
    rfqEmailBtn.addEventListener('click', function () {
      track('rfq_email_click', { source_page: window.location.pathname });
    });
  }
  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[href^="mailto:"]') : null;
    if (!link || link.id === 'rfq-email-btn') return;
    track('mailto_click', { source_page: window.location.pathname });
  });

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

  // No-JS fallback: Web3Forms redirects back to ?rfq=sent#rfq → show the confirmation state
  try {
    if (rfqForm && new URLSearchParams(window.location.search).get('rfq') === 'sent') {
      showRfqSuccess();
    }
  } catch (err) {}

  /* ------------------------------------------------------------------
     Initial paint
     ------------------------------------------------------------------ */
  updateRfqPreview();
})();
