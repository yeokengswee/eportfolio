(() => {
  const dialog = document.querySelector('#lightbox');
  const viewer = dialog.querySelector('.gallery');
  dialog.querySelector('.photo-close').onclick = () => dialog.close();

  function mount(root, photos, start, onChange) {
    const fullscreen = root === viewer;
    const many = photos.length > 1;
    root.innerHTML = `
      <div class="photo-stage">
        ${fullscreen ? '<img>' : '<button type="button" class="photo-open" aria-haspopup="dialog"><img></button>'}
        ${many ? '<button type="button" class="photo-prev" aria-label="Previous photo">‹</button><button type="button" class="photo-next" aria-label="Next photo">›</button>' : ''}
      </div>
      <div class="photo-dots"></div>
      <div class="photo-caption" aria-live="polite" aria-atomic="true"></div>`;
    const stage = root.querySelector('.photo-stage');
    const image = stage.querySelector('img');
    const opener = stage.querySelector('.photo-open');
    const caption = root.querySelector('.photo-caption');
    const dots = root.querySelector('.photo-dots');
    let index = start;

    function show(i) {
      index = (i + photos.length) % photos.length;
      const photo = photos[index];
      const label = `${index + 1} of ${photos.length}: ${photo.alt}`;
      image.src = photo.src;
      image.alt = photo.alt;
      if (!fullscreen) image.style.objectPosition = photo.position || 'center';
      if (opener) opener.setAttribute('aria-label', 'Open full screen, ' + label);
      caption.textContent = photo.caption || '';
      Array.from(dots.children).forEach((dot, n) => {
        dot.setAttribute('aria-current', String(n === index));
      });
      if (onChange) onChange(index);
    }

    if (many) {
      photos.forEach((photo, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Show photo ${i + 1}: ${photo.alt}`);
        dot.onclick = () => show(i);
        dots.append(dot);
      });
      stage.querySelector('.photo-prev').onclick = () => show(index - 1);
      stage.querySelector('.photo-next').onclick = () => show(index + 1);
      (fullscreen ? dialog : root).onkeydown = event => {
        if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        show(index + (event.key === 'ArrowRight' ? 1 : -1));
      };
      let touch;
      stage.ontouchstart = event => {
        touch = event.touches.length === 1 ? event.touches[0] : null;
      };
      stage.addEventListener("touchmove", event => {
        if (!touch || !event.cancelable) return;
        const point = event.touches[0];
        if (Math.abs(point.clientX - touch.clientX) > Math.abs(point.clientY - touch.clientY)) event.preventDefault();
      }, { passive: false });
      stage.ontouchcancel = () => { touch = null; };
      stage.ontouchend = event => {
        if (!touch) return;
        const end = event.changedTouches[0];
        const dx = end.clientX - touch.clientX;
        const dy = end.clientY - touch.clientY;
        touch = null;
        if (opener && opener.contains(event.target) && Math.hypot(dx, dy) < 10) {
          if (event.cancelable) event.preventDefault();
          opener.click();
          return;
        }
        if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
        if (event.cancelable) event.preventDefault();
        show(index + (dx < 0 ? 1 : -1));
      };
    }

    if (opener) opener.onclick = () => {
      if (dialog.open) return;
      opener.focus({ preventScroll: true });
      mount(viewer, photos, index, show);
      dialog.showModal();
    };
    show(start);
  }

  dialog.onclose = () => {
    dialog.onkeydown = null;
    viewer.replaceChildren();
  };

  document.querySelectorAll('.gallery[data-folder]').forEach(root => {
    const folder = root.dataset.folder;
    const list = experiencePhotos[root.dataset.album || folder];
    const entries = list.length ? list : ['hills', 'coast'].map(scene => ({
      file: scene + '.svg', alt: 'Sample illustration of the ' + scene,
      caption: 'Sample illustration'
    }));
    const photos = entries.map(photo => ({
      ...photo,
      alt: photo.alt || root.getAttribute('aria-label'),
      src: 'assets/images/' + folder + '/' + encodeURIComponent(photo.file)
    }));
    // Only show slides that loaded successfully, including during partial uploads.
    const load = () => {
      Promise.all(photos.map(photo => {
        const img = new Image();
        img.src = photo.src;
        return img.decode().then(() => photo, () => null);
      })).then(results => {
        const ready = results.filter(Boolean);
        if (!ready.length) return;
        mount(root, ready, 0);
        root.hidden = false;
      });
    };
    const card = root.closest('details');
    if (card && !card.open) card.addEventListener('toggle', load, { once: true });
    else load();
  });
})();
