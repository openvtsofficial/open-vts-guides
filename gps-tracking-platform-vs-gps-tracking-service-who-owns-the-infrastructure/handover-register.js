(() => {
  const viewer = document.getElementById('viewer');
  if (typeof viewer?.showModal !== 'function') return;
  const viewport = document.getElementById('viewport');
  const scale = document.getElementById('scale');
  const original = document.getElementById('original');
  const title = document.getElementById('viewer-title');
  let opener, image, focus;

  function zoom(native, point = focus) {
    viewport.classList.toggle('native', native);
    scale.textContent = native ? 'Fit to screen' : 'Actual size';
    scale.setAttribute('aria-pressed', String(native));
    viewport.scrollTo(native ? point.x * image.clientWidth - viewport.clientWidth / 2 : 0,
                      native ? point.y * image.clientHeight - viewport.clientHeight / 2 : 0);
  }

  for (const link of document.querySelectorAll('a[data-inspect]')) {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const figure = link.closest('.capture');
      const source = figure.querySelector('.frame img');
      if (!source.naturalWidth) return;
      event.preventDefault();
      opener = link;
      title.textContent = 'Open VTS / ' + figure.dataset.screen;
      original.href = link.href;
      image = new Image();
      image.src = source.src;
      image.alt = source.alt;
      viewport.replaceChildren(image);
      const lens = figure.querySelector('.lens img');
      focus = lens ? {
        x: (50 - parseFloat(lens.style.left)) / parseFloat(lens.style.width),
        y: (50 - parseFloat(lens.style.top)) / 100 * lens.parentElement.clientHeight / lens.clientHeight
      } : {x: 0.5, y: 0.19};
      viewer.showModal();
      zoom(false);
    });
  }
  scale.addEventListener('click', () => {
    zoom(!viewport.classList.contains('native'));
    viewport.focus({preventScroll:true});
  });
  viewport.addEventListener('click', event => {
    if (viewport.classList.contains('native')) return zoom(false);
    const box = image.getBoundingClientRect();
    const fit = Math.min(box.width / image.naturalWidth, box.height / image.naturalHeight);
    zoom(true, {
      x: 0.5 + (event.clientX - box.left - box.width / 2) / (image.naturalWidth * fit),
      y: 0.5 + (event.clientY - box.top - box.height / 2) / (image.naturalHeight * fit)
    });
  });
  document.getElementById('dismiss').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    if (viewer.open) return;
    viewport.replaceChildren();
    opener.focus({preventScroll:true});
  });
})();

(() => {
  const box = document.querySelector('#experiment');
  const label = (selector, text) => box.querySelector(selector).textContent = text;
  const choices = box.querySelector('.choices');
  const buttons = [...choices.querySelectorAll('button')];
  // Only the restore assignment changes. No network or account actions.
  function change(index) {
    const substitute = index > 0 ? 'Ops-B' : '';
    const evidence = index === 2 ? 'B-2' : '';
    label('#handover', substitute || 'Unassigned');
    label('#proof-ref', evidence || (substitute ? 'No evidence on file' : 'No alternate on file'));
    label('.readout strong', substitute && evidence ? '0 gaps' : '1 gap');
    label('.readout span', ['Restore has no available executor.', 'Check authority for Ops-B.', 'All six assignments have references. Recovery remains untested.'][index]);
  }
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    change(index);
  }));
  change(0);
  choices.hidden = false;
})();
