/* Accessible PDF viewer for the ePortfolio.
 * pdf.js is loaded only when a reader opens a document (see assets/vendor/pdfjs).
 * Usage: <button type="button" data-doc-viewer data-pdf="path.pdf" data-docx="path.docx" data-title="Title">Read document</button>
 */
(() => {
  'use strict';

  const BASE = new URL('.', document.currentScript ? document.currentScript.src : location.href);
  const VENDOR = new URL('vendor/pdfjs/', BASE).href;
  const PDFJS_URL = VENDOR + 'pdf.min.mjs';
  const WORKER_URL = VENDOR + 'pdf.worker.min.mjs';
  const CMAP_URL = VENDOR + 'cmaps/';
  const FONT_URL = VENDOR + 'standard_fonts/';
  const CSS_URL = BASE.href + 'doc-viewer.css';
  const PDFVIEW_CSS_URL = VENDOR + 'pdf_viewer.css';

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let libPromise = null;
  let dialog, scroller, pagesEl, titleEl, statusEl, pageInput, pageTotal, zoomLabel,
      btnPrev, btnNext, btnZoomIn, btnZoomOut, btnFit, btnFull, linkOpen, linkDownload, btnClose;
  let lastTrigger = null;
  const st = { doc: null, pages: [], slots: [], zoom: 'fit', fitScale: 1, scale: 1, token: 0, current: 1, observer: null, resizeTimer: 0 };

  function loadLib() {
    if (!libPromise) {
      libPromise = import(PDFJS_URL).then((lib) => {
        lib.GlobalWorkerOptions.workerSrc = WORKER_URL;
        return lib;
      });
    }
    return libPromise;
  }

  function ensureCss(href) {
    if (!document.querySelector('link[data-doc-viewer-css="' + href + '"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.docViewerCss = href;
      document.head.appendChild(link);
    }
  }

  function build() {
    if (dialog) return;
    ensureCss(CSS_URL);
    dialog = document.createElement('dialog');
    dialog.className = 'dv';
    dialog.setAttribute('aria-labelledby', 'dv-title');
    dialog.innerHTML =
      '<div class="dv-bar">' +
        '<h2 class="dv-title" id="dv-title"></h2>' +
        '<div class="dv-group" role="group" aria-label="Page navigation">' +
          '<button type="button" class="dv-btn" data-act="prev" aria-label="Previous page">&#8592; Prev</button>' +
          '<label class="dv-page-label"><span class="visually-hidden">Page</span><input class="dv-page-input" type="number" min="1" value="1" aria-label="Go to page"> <span class="dv-of">of <span class="dv-total">0</span></span></label>' +
          '<button type="button" class="dv-btn" data-act="next" aria-label="Next page">Next &#8594;</button>' +
        '</div>' +
        '<div class="dv-group" role="group" aria-label="Zoom">' +
          '<button type="button" class="dv-btn" data-act="out" aria-label="Zoom out">&minus;</button>' +
          '<span class="dv-zoom" aria-live="polite">Fit</span>' +
          '<button type="button" class="dv-btn" data-act="in" aria-label="Zoom in">+</button>' +
          '<button type="button" class="dv-btn" data-act="fit">Fit width</button>' +
        '</div>' +
        '<div class="dv-group" role="group" aria-label="Actions">' +
          '<button type="button" class="dv-btn" data-act="full" aria-pressed="false">Full screen</button>' +
          '<a class="dv-btn" data-act="open" target="_blank" rel="noopener noreferrer">Open PDF in new tab</a>' +
          '<a class="dv-btn" data-act="download" download>Download DOCX (redacted)</a>' +
          '<button type="button" class="dv-btn dv-close" data-act="close">Close</button>' +
        '</div>' +
      '</div>' +
      '<p class="dv-status" role="status" aria-live="polite"></p>' +
      '<div class="dv-scroll" tabindex="0" aria-label="Document pages"><div class="dv-pages"></div></div>';
    document.body.appendChild(dialog);

    titleEl = dialog.querySelector('#dv-title');
    scroller = dialog.querySelector('.dv-scroll');
    pagesEl = dialog.querySelector('.dv-pages');
    statusEl = dialog.querySelector('.dv-status');
    pageInput = dialog.querySelector('.dv-page-input');
    pageTotal = dialog.querySelector('.dv-total');
    zoomLabel = dialog.querySelector('.dv-zoom');
    btnPrev = dialog.querySelector('[data-act="prev"]');
    btnNext = dialog.querySelector('[data-act="next"]');
    btnZoomIn = dialog.querySelector('[data-act="in"]');
    btnZoomOut = dialog.querySelector('[data-act="out"]');
    btnFit = dialog.querySelector('[data-act="fit"]');
    btnFull = dialog.querySelector('[data-act="full"]');
    linkOpen = dialog.querySelector('[data-act="open"]');
    linkDownload = dialog.querySelector('[data-act="download"]');
    btnClose = dialog.querySelector('[data-act="close"]');

    if (!document.fullscreenEnabled || !dialog.requestFullscreen) btnFull.hidden = true;

    dialog.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (!act) return;
      switch (act.dataset.act) {
        case 'prev': goTo(st.current - 1); break;
        case 'next': goTo(st.current + 1); break;
        case 'in': setZoom(st.zoom === 'fit' ? st.fitScale * 1.25 : Math.min(st.scale * 1.25, 4)); break;
        case 'out': setZoom(st.zoom === 'fit' ? st.fitScale / 1.25 : Math.max(st.scale / 1.25, 0.5)); break;
        case 'fit': st.zoom = 'fit'; relayout(); break;
        case 'full': toggleFullscreen(); break;
        case 'close': dialog.close(); break;
      }
    });
    pageInput.addEventListener('change', () => goTo(parseInt(pageInput.value, 10) || 1));
    pageInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); goTo(parseInt(pageInput.value, 10) || 1); } });

    scroller.addEventListener('scroll', () => requestAnimationFrame(updateCurrent), { passive: true });
    scroller.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(st.current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(st.current - 1); }
    });
    window.addEventListener('resize', () => {
      clearTimeout(st.resizeTimer);
      st.resizeTimer = setTimeout(() => { if (st.doc && st.zoom === 'fit') relayout(); }, 150);
    });
    document.addEventListener('fullscreenchange', () => {
      btnFull.setAttribute('aria-pressed', document.fullscreenElement === dialog ? 'true' : 'false');
      btnFull.textContent = document.fullscreenElement === dialog ? 'Exit full screen' : 'Full screen';
    });
    dialog.addEventListener('close', () => {
      teardown();
      if (document.fullscreenElement === dialog) document.exitFullscreen().catch(() => {});
      if (lastTrigger && lastTrigger.isConnected) lastTrigger.focus();
    });
  }

  function toggleFullscreen() {
    if (document.fullscreenElement === dialog) {
      document.exitFullscreen().catch(() => {});
    } else {
      dialog.requestFullscreen().catch(() => {});
    }
  }

  function teardown() {
    if (st.observer) { st.observer.disconnect(); st.observer = null; }
    if (st.doc) { st.doc.destroy(); }
    st.doc = null; st.pages = []; st.slots = []; st.token++;
    pagesEl.replaceChildren();
  }

  function showStatus(msg) { statusEl.textContent = msg || ''; }

  function showFallback(cfg) {
    teardown();
    showStatus('');
    const p = document.createElement('p');
    p.className = 'dv-fallback';
    p.textContent = 'This document could not be shown in the viewer in your browser. Use "Open PDF in new tab", or download the original DOCX file.';
    pagesEl.appendChild(p);
    pageTotal.textContent = '0';
    pageInput.value = '';
    zoomLabel.textContent = '';
    if (cfg.pdf) linkOpen.href = cfg.pdf;
  }

  async function open(trigger) {
    build();
    lastTrigger = trigger;
    const cfg = {
      pdf: trigger.dataset.pdf,
      docx: trigger.dataset.docx,
      title: trigger.dataset.title || 'Document',
    };
    titleEl.textContent = cfg.title;
    linkOpen.href = cfg.pdf;
    if (cfg.docx) { linkDownload.href = cfg.docx; linkDownload.hidden = false; } else { linkDownload.hidden = true; }
    st.zoom = 'fit';
    st.current = 1;
    pageTotal.textContent = '0';
    pageInput.value = '1';
    zoomLabel.textContent = '';
    if (!dialog.open) dialog.showModal();
    showStatus('Loading document…');
    pagesEl.replaceChildren();

    try {
      const lib = await loadLib();
      const token = ++st.token;
      const doc = await lib.getDocument({
        url: cfg.pdf,
        cMapUrl: CMAP_URL,
        cMapPacked: true,
        standardFontDataUrl: FONT_URL,
      }).promise;
      if (token !== st.token) { doc.destroy(); return; }
      st.doc = doc;
      const pages = [];
      for (let i = 1; i <= doc.numPages; i++) pages.push(await doc.getPage(i));
      if (token !== st.token) { doc.destroy(); return; }
      st.pages = pages;
      pageTotal.textContent = String(doc.numPages);
      pageInput.max = String(doc.numPages);
      ensureCss(PDFVIEW_CSS_URL);
      await relayout();
      showStatus('');
      scroller.focus({ preventScroll: true });
    } catch (err) {
      console.warn('Document viewer fallback:', err);
      showFallback(cfg);
    }
  }

  function setZoom(scale) {
    st.zoom = scale;
    relayout();
  }

  async function relayout() {
    if (!st.pages.length) return;
    const cs = getComputedStyle(scroller);
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const avail = Math.max(160, scroller.clientWidth - pad);
    const base = st.pages[0].getViewport({ scale: 1 });
    st.fitScale = avail / base.width;
    st.scale = st.zoom === 'fit' ? st.fitScale : st.zoom;
    zoomLabel.textContent = st.zoom === 'fit' ? 'Fit' : Math.round(st.scale * 100) + '%';

    const token = ++st.token;
    if (st.observer) st.observer.disconnect();
    pagesEl.replaceChildren();
    st.slots = st.pages.map((page, i) => {
      const vp = page.getViewport({ scale: st.scale });
      const div = document.createElement('div');
      div.className = 'dv-page';
      div.dataset.page = String(i + 1);
      div.setAttribute('role', 'group');
      div.setAttribute('aria-label', 'Page ' + (i + 1) + ' of ' + st.pages.length);
      div.style.width = vp.width + 'px';
      div.style.height = vp.height + 'px';
      pagesEl.appendChild(div);
      return { div, rendered: false, token: 0 };
    });

    st.observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const i = parseInt(entry.target.dataset.page, 10) - 1;
        const slot = st.slots[i];
        if (!slot) continue;
        if (entry.isIntersecting) {
          if (!slot.rendered) renderSlot(i, token);
        } else if (slot.rendered && Math.abs(entry.boundingClientRect.top) > 2400) {
          releaseSlot(i);
        }
      }
    }, { root: scroller, rootMargin: '600px 0px 600px 0px' });
    st.slots.forEach((s) => st.observer.observe(s.div));
    updateCurrent();
  }

  function releaseSlot(i) {
    const slot = st.slots[i];
    slot.div.replaceChildren();
    slot.rendered = false;
  }

  async function renderSlot(i, token) {
    const slot = st.slots[i];
    if (!slot || slot.rendered) return;
    slot.rendered = true;
    const page = st.pages[i];
    const vp = page.getViewport({ scale: st.scale });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(vp.width * dpr);
    canvas.height = Math.floor(vp.height * dpr);
    canvas.style.width = vp.width + 'px';
    canvas.style.height = vp.height + 'px';
    try {
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp, transform: [dpr, 0, 0, dpr, 0, 0] }).promise;
      if (token !== st.token) return;
      const textLayer = document.createElement('div');
      textLayer.className = 'textLayer';
      textLayer.style.setProperty('--scale-factor', String(vp.scale));
      const lib = await loadLib();
      const content = await page.getTextContent();
      if (token !== st.token) return;
      const layer = new lib.TextLayer({ textContentSource: content, container: textLayer, viewport: vp });
      slot.div.replaceChildren(canvas, textLayer);
      await layer.render();
    } catch (err) {
      slot.rendered = false;
      if (token === st.token) console.warn('Page render failed', i + 1, err);
    }
  }

  function goTo(n) {
    if (!st.slots.length) return;
    const page = Math.min(Math.max(1, n), st.slots.length);
    const slot = st.slots[page - 1];
    scroller.scrollTo({ top: slot.div.offsetTop - 12, behavior: reduceMotion ? 'auto' : 'smooth' });
    st.current = page;
    syncControls();
  }

  function updateCurrent() {
    if (!st.slots.length) return;
    const top = scroller.scrollTop + 40;
    let current = 1;
    for (let i = 0; i < st.slots.length; i++) {
      const d = st.slots[i].div;
      if (d.offsetTop + d.offsetHeight > top) { current = i + 1; break; }
      current = i + 1;
    }
    st.current = current;
    syncControls();
  }

  function syncControls() {
    const total = st.slots.length;
    pageInput.value = String(st.current);
    btnPrev.disabled = st.current <= 1;
    btnNext.disabled = st.current >= total;
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-doc-viewer]');
    if (!trigger) return;
    e.preventDefault();
    open(trigger);
  });
})();
