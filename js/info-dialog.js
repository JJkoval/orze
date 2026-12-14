{
  const trigger = document.getElementById('info-trigger');
  const dialog = document.getElementById('calculator-info');
  const panel = dialog.querySelector('.info-panel');
  const guidance = document.getElementById('intended-use-label').parentElement;
  const guidanceHome = guidance.parentElement;
  const wideLayout = window.matchMedia('(min-width: 40rem)');
  let press;

  trigger.addEventListener('click', () => {
    panel.append(guidance);
    dialog.showModal();
  });

  dialog.addEventListener('pointerdown', (event) => {
    press = event.target.closest('a, button') ? undefined : { x: event.clientX, y: event.clientY };
  });

  dialog.addEventListener('pointercancel', () => { press = undefined; });
  dialog.addEventListener('click', (event) => {
    const selection = window.getSelection();
    if (press && !event.target.closest('a, button') &&
        Math.hypot(event.clientX - press.x, event.clientY - press.y) < 8 &&
        (selection?.isCollapsed !== false || !panel.contains(selection.anchorNode))) {
      dialog.close();
    }
    press = undefined;
  });

  dialog.addEventListener('close', () => {
    guidanceHome.append(guidance);
    press = undefined;
    const focusTarget = wideLayout.matches ? document.querySelector('.page-header h1') : trigger;
    focusTarget.focus({ preventScroll: true });
  });

  wideLayout.addEventListener('change', () => {
    if (wideLayout.matches && dialog.open) {
      dialog.close();
    }
  });
}
