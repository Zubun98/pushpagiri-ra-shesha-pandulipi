(() => {
  const pageUrl = () => window.location.href;
  const shareTitle = 'Pushpagiri Ra Shesha Pandulipi — ପୁଷ୍ପଗିରିର ଶେଷ ପାଣ୍ଡୁଲିପି';
  const shareText =
    'Order "Pushpagiri Ra Shesha Pandulipi" (ପୁଷ୍ପଗିରିର ଶେଷ ପାଣ୍ଡୁଲିପି) — an Odia historical novel by A P Subhakanta Samal.';

  // Current copyright year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  // Copy Link button
  const copyBtn = document.getElementById('copy-link-btn');
  const copyLabel = document.getElementById('copy-link-label');
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      const url = pageUrl();
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(url);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const input = document.createElement('textarea');
        input.value = url;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        document.body.removeChild(input);
      }

      if (copied) {
        copyBtn.classList.add('is-copied');
        copyLabel.textContent = 'Copied';
        showToast('Book page link copied');
        setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          copyLabel.textContent = 'Copy Link';
        }, 2000);
      } else {
        showToast('Copy the URL from your browser bar');
      }
    });
  }

  // Share button (uses native share sheet when available, otherwise WhatsApp)
  const shareBtn = document.getElementById('whatsapp-share-btn');
  const shareLabel = document.getElementById('share-btn-label');
  if (shareBtn) {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${pageUrl()}`)}`;
    shareBtn.href = waUrl;

    if (navigator.share) {
      shareBtn.addEventListener('click', async (event) => {
        event.preventDefault();
        try {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            url: pageUrl(),
          });
        } catch (err) {
          if (err && err.name !== 'AbortError') {
            window.open(waUrl, '_blank', 'noopener,noreferrer');
          }
        }
      });
    } else if (shareLabel) {
      shareLabel.textContent = 'WhatsApp';
    }
  }

  // Subtle interactive 3D cover tilt on fine pointer devices
  const bookStage = document.querySelector('.book-stage');
  const bookTilt = document.getElementById('book-tilt');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (bookStage && bookTilt && !prefersReducedMotion && finePointer) {
    bookStage.addEventListener('pointermove', (event) => {
      const rect = bookTilt.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const clampedX = Math.max(0, Math.min(1, px));
      const clampedY = Math.max(0, Math.min(1, py));
      const rotateY = (clampedX - 0.5) * 14 - 2;
      const rotateX = (0.5 - clampedY) * 10;
      bookTilt.style.transform = `rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) translateY(-4px)`;
    });

    bookStage.addEventListener('pointerleave', () => {
      bookTilt.style.transform = '';
    });
  }

  // Cover Lightbox Preview
  const previewBtn = document.getElementById('cover-preview-btn');
  const dialog = document.getElementById('cover-dialog');
  const closeBtn = document.getElementById('dialog-close-btn');

  if (previewBtn && dialog && typeof dialog.showModal === 'function') {
    previewBtn.addEventListener('click', () => {
      dialog.showModal();
    });

    closeBtn?.addEventListener('click', () => {
      dialog.close();
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }
})();
