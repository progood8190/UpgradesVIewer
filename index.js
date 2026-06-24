(function () {
  const block = document.getElementById('upgrade-block');
  const pointsEl = document.getElementById('upgrade-points');
  if (!block || !pointsEl) {
    console.warn('upgrade-block or upgrade-points not found — run this on the game page.');
    return;
  }

  let wantShown = false;

  const getPoints = () =>
    parseInt((pointsEl.textContent || '').trim(), 10) || 0;

  function show() {
    if (block.style.display !== 'block') block.style.display = 'block';
    if (block.style.left !== '16px') block.style.left = '16px';
  }
  function hide() {
    if (block.style.display !== 'none') block.style.display = 'none';
    if (block.style.left !== '-264px') block.style.left = '-264px';
  }

  function applyIntent() {
    if (wantShown && getPoints() === 0) show();
  }

  document.addEventListener('keydown', function (e) {
    const t = e.target;
    const tag = (t.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || t.isContentEditable) return;
    if ((e.key || '').toLowerCase() !== 'u') return;

    if (getPoints() !== 0) return;

    wantShown = !wantShown;
    if (wantShown) show();
    else hide();
  });

  new MutationObserver(applyIntent).observe(pointsEl, {
    childList: true,
    characterData: true,
    subtree: true,
  });

  new MutationObserver(applyIntent).observe(block, {
    attributes: true,
    attributeFilter: ['style'],
  });

  console.log('✓ Press "u" at 0 points to toggle the panel. Your choice is remembered — it auto-returns when points hit 0.');
})();
