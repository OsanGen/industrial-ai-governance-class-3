'use strict';
// Only the presentation owns the lesson state. This tab never renders speaker copy.
(() => {
  const get = (id) => document.getElementById(id);
  const stage = get('stage');
  const toggle = get('speaker-toggle');
  let notes = null;
  let channel = Deck.channel();
  const slot = 'class3.notes.channel';
  try {
    const saved = sessionStorage.getItem(slot);
    if (saved && /^[a-f0-9]{32}$/.test(saved)) channel = saved;
    else sessionStorage.setItem(slot, channel);
  } catch {
    /* The active pair still works when storage is unavailable. */
  }

  function publish() {
    if (!notes || notes.closed || !stage.dataset.key) return;
    const snapshot = {
      key: stage.dataset.key,
      count: get('count').textContent,
      title: stage.querySelector('h1')?.textContent || 'Activity 3 preview',
      preview: !!stage.querySelector('.preview'),
      lines: [...stage.querySelectorAll('[data-read]:not(h1)')].map((n) => n.textContent),
      first: get('back').disabled,
      last: get('next').disabled,
      next: get('next').textContent.trim(),
    };
    notes.postMessage({ channel, type: 'slide', snapshot }, Deck.origin);
  }
  function openNotes() {
    if (notes && !notes.closed) {
      publish();
      notes.focus();
      return;
    }
    // No popup features. Let the browser use a standard new tab.
    notes = window.open('speaker.html#' + channel, '_blank');
    const notice = get('notes-blocked');
    notice.hidden = !!notes;
    if (notes) notes.focus();
  }
  toggle.addEventListener('click', openNotes);
  document.addEventListener('keydown', (event) => {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      get('options').open ||
      event.target.matches('select,input,textarea,[contenteditable]')
    )
      return;
    if (event.key.toLowerCase() === 'n') {
      event.preventDefault();
      if (!event.repeat) openNotes();
    }
  });
  window.addEventListener('message', (event) => {
    if (!event.source || !Deck.originOK(event) || event.data?.channel !== channel) return;
    if (notes && !notes.closed && event.source !== notes) return;
    const type = event.data.type;
    if (type === 'ready') {
      notes = event.source;
      publish();
    } else if (notes === event.source && (type === 'next' || type === 'back')) {
      get(type).click();
    }
  });
  new MutationObserver(publish).observe(stage, {
    childList: true,
    attributes: true,
    attributeFilter: ['data-key'],
  });
  window.addEventListener('pageshow', publish);
})();
