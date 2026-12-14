{
  const dialog = document.getElementById('date-picker');
  const panel = dialog.querySelector('form');
  const heading = document.getElementById('picker-heading');
  const dateView = document.getElementById('picker-date-view');
  const yearView = document.getElementById('picker-year-view');
  const year = document.getElementById('picker-year');
  const yearRange = document.getElementById('picker-year-range');
  const years = document.getElementById('picker-years');
  const previous = document.getElementById('picker-year-prev');
  const next = document.getElementById('picker-year-next');
  const broader = document.getElementById('picker-year-up');
  const allYears = document.getElementById('picker-year-all');
  const months = document.getElementById('picker-months');
  const days = document.getElementById('picker-days');
  const error = document.getElementById('picker-error');
  const viewport = window.visualViewport;
  const desktop = window.matchMedia('(min-width: 56.25rem)');
  const firstYear = 1;
  const lastYear = 275760;
  const fullRange = 1000000;
  const monthNames = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec',
    'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
  let trigger;
  let storage;
  let draftYear;
  let rangeStart;
  let rangeSize;
  let outsidePress;

  function option(name, value, caption, checked = false) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    const text = document.createElement('span');
    input.type = 'radio';
    input.name = name;
    input.value = value;
    input.checked = checked;
    text.textContent = caption;
    label.append(input, text);
    return label;
  }

  const monthOptions = monthNames.map((name, index) => option('picker-month', index + 1, name));
  months.append(...monthOptions);

  function selected(name) {
    return panel.querySelector(`input[name="${name}"]:checked`)?.value;
  }

  function canonicalDate(month, day) {
    if (!month || !day) return '';
    const value = sformatujDatePola({ year: draftYear, month: Number(month), day: Number(day) });
    return OrzeExpiry.parsePickerDate(value) ? value : '';
  }

  function updateDays(preferred = selected('picker-day')) {
    const month = selected('picker-month');
    for (const label of monthOptions) {
      const input = label.firstElementChild;
      input.disabled = !canonicalDate(input.value, 1);
      if (input.disabled) input.checked = false;
    }

    const options = [];
    for (let day = 1; day <= 31 && canonicalDate(month, day); day++) {
      options.push(option('picker-day', day, day, day === Number(preferred)));
    }
    days.replaceChildren(...options);
    error.textContent = '';
  }

  function formatYear(value) {
    return String(value).padStart(4, '0');
  }

  function showDateView(focusYear = false) {
    year.querySelector('strong').textContent = formatYear(draftYear);
    yearView.hidden = true;
    dateView.hidden = false;
    panel.scrollTop = 0;
    if (focusYear) year.focus({ preventScroll: true });
  }

  function showYears(start, size, focusRange = true) {
    const activeControl = document.activeElement;
    rangeStart = start;
    rangeSize = size;
    const end = start + size - 1;
    yearRange.textContent = `Lata ${formatYear(Math.max(firstYear, start))}–${formatYear(Math.min(lastYear, end))}`;
    previous.disabled = start <= firstYear;
    next.disabled = end >= lastYear;
    broader.disabled = allYears.disabled = size === fullRange;

    const options = [];
    const step = size / 10;
    for (let group = start; group <= end && group <= lastYear; group += step) {
      const first = Math.max(firstYear, group);
      const last = Math.min(lastYear, group + step - 1);
      if (first > last) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = first === last ? formatYear(first) : `${formatYear(first)}–${formatYear(last)}`;
      if (first === last && first === draftYear) button.setAttribute('aria-current', 'true');
      button.addEventListener('click', () => {
        if (first < last) {
          showYears(group, step);
          return;
        }
        draftYear = first;
        updateDays();
        showDateView(true);
      });
      options.push(button);
    }
    years.replaceChildren(...options);
    if (focusRange || activeControl?.disabled) yearRange.focus();
  }

  function refresh(button, value) {
    const date = OrzeExpiry.parsePickerDate(value);
    button.firstElementChild.textContent = date
      ? `${String(date.day).padStart(2, '0')}.${String(date.month).padStart(2, '0')}.${String(date.year).padStart(4, '0')}`
      : 'Wybierz datę';
  }

  function fitViewport() {
    dialog.style.setProperty('--visible-top', `${viewport.offsetTop}px`);
    dialog.style.setProperty('--visible-left', `${viewport.offsetLeft}px`);
    dialog.style.setProperty('--visible-width', `${viewport.width}px`);
    dialog.style.setProperty('--visible-height', `${viewport.height}px`);
  }

  for (const button of document.querySelectorAll('[data-picker-for]')) {
    const input = document.getElementById(button.dataset.pickerFor);
    const compact = document.getElementById(`${input.id}-txt`);
    refresh(button, input.value);
    compact.addEventListener('input', () => refresh(button, input.value));
    input.addEventListener('input', () => refresh(button, input.value));
    button.addEventListener('click', () => {
      trigger = button;
      storage = input;
      const today = new Date();
      const draft = OrzeExpiry.parsePickerDate(input.value) ?? {
        year: today.getFullYear(), month: today.getMonth() + 1, day: today.getDate(),
      };
      heading.textContent = button.closest('fieldset').querySelector('legend').textContent;
      draftYear = draft.year;
      monthOptions[draft.month - 1].firstElementChild.checked = true;
      updateDays(draft.day);
      showDateView();
      if (viewport) {
        fitViewport();
        viewport.addEventListener('resize', fitViewport);
        viewport.addEventListener('scroll', fitViewport);
      }
      dialog.showModal();
      heading.focus({ preventScroll: true });
      panel.scrollTop = 0;
    });
  }

  function commit(value) {
    storage.value = value;
    storage.dispatchEvent(new Event('input', { bubbles: true }));
    dialog.close();
  }

  year.addEventListener('click', () => {
    dateView.hidden = true;
    yearView.hidden = false;
    panel.scrollTop = 0;
    showYears(Math.floor(draftYear / 10) * 10, 10);
  });
  previous.addEventListener('click', () => showYears(rangeStart - rangeSize, rangeSize, false));
  next.addEventListener('click', () => showYears(rangeStart + rangeSize, rangeSize, false));
  broader.addEventListener('click', () => {
    const size = rangeSize * 10;
    showYears(Math.floor(rangeStart / size) * size, size);
  });
  allYears.addEventListener('click', () => showYears(0, fullRange));
  document.getElementById('picker-year-back').addEventListener('click', () => showDateView(true));

  function outsidePanel(event) {
    if (event.target !== dialog) return false;
    const bounds = panel.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX >= bounds.right ||
      event.clientY < bounds.top || event.clientY >= bounds.bottom;
  }

  dialog.addEventListener('pointerdown', (event) => {
    outsidePress = desktop.matches && event.isPrimary && event.button === 0 && outsidePanel(event)
      ? { x: event.clientX, y: event.clientY } : undefined;
  });
  dialog.addEventListener('pointercancel', () => { outsidePress = undefined; });
  dialog.addEventListener('pointermove', (event) => {
    if (outsidePress && Math.hypot(event.clientX - outsidePress.x, event.clientY - outsidePress.y) >= 8) {
      outsidePress = undefined;
    }
  });
  dialog.addEventListener('click', (event) => {
    if (outsidePress && desktop.matches && event.detail > 0 && outsidePanel(event) &&
        Math.hypot(event.clientX - outsidePress.x, event.clientY - outsidePress.y) < 8) {
      dialog.close();
    }
    outsidePress = undefined;
  });
  months.addEventListener('change', () => updateDays());
  days.addEventListener('change', () => { error.textContent = ''; });
  document.getElementById('picker-clear').addEventListener('click', () => commit(''));
  document.getElementById('picker-cancel').addEventListener('click', () => dialog.close());
  panel.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = canonicalDate(selected('picker-month'), selected('picker-day'));
    if (!value) {
      error.textContent = 'Wybierz prawidłowy miesiąc i dzień.';
      return;
    }
    if (value === storage.value) dialog.close();
    else commit(value);
  });

  dialog.addEventListener('close', () => {
    outsidePress = undefined;
    viewport?.removeEventListener('resize', fitViewport);
    viewport?.removeEventListener('scroll', fitViewport);
    trigger.focus({ preventScroll: true });
  });
}
