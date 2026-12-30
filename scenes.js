'use strict';
// A separate, read-only view of the active lesson or demonstration.
// All controls, words, paths and presenter synchronization belong to the player.
const Studio = (() => {
  const fromDisk = (file) => 'assets/scenes/' + file;
  const resolve = typeof embeddedMedia === 'undefined' ? fromDisk : embeddedMedia;
  const el = (cls, tag = 'div') => Object.assign(document.createElement(tag), { className: cls });
  function model(name) {
    const slot = el('render');
    slot.dataset.clip = name;
    const still = el('model', 'img');
    still.alt = '';
    still.src = resolve(SCENES.media[name].still);
    slot.append(still);
    return slot;
  }
  function label(item) {
    item.removeAttribute('style');
    item.className = 'detail';
    return item;
  }
  function row(cls, ...parts) {
    const r = el(cls);
    r.append(...parts);
    return r;
  }
  function pathLine(state) {
    const path = row('conduit ' + state, el('route-mark', 'i'), el('signal', 'i'));
    path.setAttribute('aria-hidden', 'true');
    return path;
  }
  function pair(kind, names, l) {
    const check = kind === 'answer';
    const line = (name, mode, words) =>
      row(
        'path-row',
        row('path-models', model(names[0]), pathLine(mode), model(name)),
        row('legend', ...words),
      );
    return row(
      'studio-art paired',
      line(names[1], check ? 'interrupted' : 'question-cut', l.slice(0, check ? 1 : 2)),
      line(names[2], check ? 'available' : 'question', l.slice(check ? 1 : 2, check ? 2 : 4)),
      ...(check ? [row('legend foot', ...l.slice(2))] : []),
    );
  }
  const tile = (name, word) => row('station', model(name), word);
  const captions = (names, l) => row('stations', ...names.map((n, i) => tile(n, l[i])));
  function parallel(kind, names, l) {
    const source = tile(names[0], l[0]);
    const left = tile(names[1], l[1]);
    const right = tile(names[2], l.at(-1));
    const art = row('studio-art fork', source);
    const wire = (state, caption) =>
      row('branch-edge', pathLine(state), ...(caption ? [caption] : []));
    const mode =
      kind === 'prediction' ? 'question-cut' : kind === 'fork' ? 'question' : 'available';
    art.append(
      row(
        'branches',
        row('branch', wire(kind === 'prediction' ? 'question' : mode), left),
        row('branch', wire(mode, l.length === 4 ? l[2] : null), right),
      ),
    );
    return art;
  }
  function axis(kind, names, l) {
    const graph = el('plot');
    if (kind === 'plot') {
      const chart = row(
        'scale',
        ...Array.from({ length: 20 }, (_, i) => {
          const dot = el('observation');
          dot.style.left = 2 + i * 4.93 + '%';
          dot.style.bottom = 8 + Math.pow(i / 19, 2.8) * 69 + '%';
          return dot;
        }),
      );
      chart.append(row('quantile', l[1]));
      graph.append(row('measure', model(names[0]), l[0]), chart, row('legend note', l[2]));
    } else {
      graph.append(
        row('measure', model(names[0]), l[0]),
        row('target-rule', el('ticks'), l[1]),
        row('legend note', l[2]),
      );
    }
    return row('studio-art', graph);
  }
  function perimeter(kind, names, l) {
    const gate = kind === 'border';
    const gateRows = l
      .slice(0, 3)
      .map((label, i) =>
        row('boundary-row', label, pathLine(i ? 'unresolved' : gate ? 'interrupted' : 'question')),
      );
    const places = names.map((name, i) => (gate ? model(name) : tile(name, l[3 + i])));
    return row(
      'studio-art boundary-art',
      row('bound-paths', ...gateRows),
      row('places', ...places),
    );
  }
  function compose(kind, names, items) {
    const l = items.map(label);
    if (['fork', 'prediction'].includes(kind)) return parallel(kind, names, l);
    if (kind === 'check')
      return row(
        'studio-art paired',
        row(
          'path-row',
          row('path-models', model(names[0]), pathLine('interrupted'), model(names[1])),
          l[0],
        ),
        row(
          'path-row',
          row('path-models', model(names[0]), pathLine('available'), model(names[2])),
          l[1],
        ),
      );
    if (kind === 'compare' || kind === 'answer') return pair(kind, names, l);
    if (kind === 'opener')
      return row(
        'studio-art',
        model(names[0]),
        row('legend', l[0], pathLine('interrupted boundary-line'), l[1]),
      );
    if (['panorama', 'sequence', 'journey', 'trio', 'review', 'options'].includes(kind))
      return row('studio-art', captions(names, l));
    if (['plot', 'target'].includes(kind)) return axis(kind, names, l);
    if (kind === 'boundary' || kind === 'border') return perimeter(kind, names, l);
    if (kind === 'record' || kind === 'limits')
      return row(
        'studio-art ledger',
        row('equipment', ...names.map(model)),
        row('entries', ...l.map((word) => row('entry', el('blank'), word))),
      );
    if (kind === 'scope')
      return row('studio-art', captions(names, l.slice(0, 2)), row('legend note', l[2]));
    if (kind === 'predict')
      return row(
        'studio-art',
        row(
          'path-models',
          tile(names[0], l[0]),
          row('branch-edge', pathLine('question'), l[1]),
          tile(names[1], l[2]),
        ),
      );
    if (kind === 'before')
      return row(
        'studio-art paired still-only',
        row(
          'path-row',
          row('path-models', model(names[0]), pathLine('available'), model(names[1])),
          l[0],
        ),
        row(
          'path-row',
          row('path-models', model(names[0]), pathLine('interrupted'), model(names[1])),
          l[1],
        ),
        l[2],
      );
    if (kind === 'after') return row('studio-art still-only', model(names[0]), row('legend', ...l));
    return row('studio-art', model(names[0]), row('legend', ...l));
  }
  function layout(page, s) {
    if (s.preview || !Deck.isCurrent(s)) return;
    if (s.step) {
      decorateDemo(page, s);
      return;
    }
    const data = SCENES.views[s.key];
    if (!data) return;
    const { layout: kind, models: names, anchors, mode } = data;
    const f = page.querySelector('.figure-frame');
    const byID = new Map([...f.querySelectorAll('[data-read]')].map((n) => [n.id, n]));
    if (anchors.length !== byID.size || anchors.some((id) => !byID.has(id))) return;
    const art = compose(
      kind,
      names,
      anchors.map((id) => byID.get(id)),
    );
    if (mode === 'still') art.classList.add('still-only');
    page.dataset.motion = mode;
    const body = [...page.querySelectorAll('.copy')];
    for (const item of body) {
      item.removeAttribute('style');
      item.textContent = item.textContent;
    }
    const text = row('studio-copy', ...body);
    const title = page.querySelector('h1');
    page.classList.add('directed', 'view-' + kind);
    page.dataset.scene = s.key.split('.')[1];
    page.style.setProperty('--wash', title.style.getPropertyValue('--accent'));
    if (kind === 'opener' || kind === 'site' || kind === 'ending') {
      text.prepend(title);
    } else if (['panorama', 'sequence', 'journey', 'trio', 'review'].includes(kind)) {
      page.classList.add('wide');
    } else if (!['requirements', 'assignment_location', 'options'].includes(page.dataset.scene)) {
      // Keep the prompt and its heading together, anchored opposite the diagram.
      page.classList.add('split');
      text.prepend(title);
      if (body.at(-1)?.textContent.endsWith('?')) body.at(-1).classList.add('prompt');
    }
    if (page.dataset.scene === 'options') {
      // The source groups A and B in one paragraph. Preserve its text and reading ID.
      for (const item of body) {
        const choices = item.textContent.split(/ (?=[A-D]\. )/);
        item.replaceChildren();
        choices.forEach((choice, index) => {
          const line = el('placement-line', 'span');
          const letter = el('letter', 'span');
          letter.textContent = choice.slice(0, 2);
          line.append(letter, choice.slice(2));
          if (index) item.append(' ');
          item.append(line);
        });
      }
    }
    f.replaceWith(row('composition', text, art));
  }
  function decorateDemo(page, s) {
    const names = SCENES.demo[Demo.key(s)];
    if (!names) return;
    page.classList.add('working');
    if (s.step === 1) {
      page.querySelectorAll('.site img').forEach((img, i) => img.replaceWith(model(names[i])));
    }
    if (s.step === 4) {
      const robots = page.querySelector('.robots');
      if (s.scope === 'none') robots.replaceWith(row('halted', model(names[0]), el('robots')));
      else robots.replaceChildren(...names.map(model));
    }
    const nets = page.querySelectorAll('.network');
    if (s.step === 5 && !nets.length)
      page.querySelector('.summary .model').replaceWith(model(names[0]));
    for (const [i, path] of [...nets].entries()) {
      const selection = s.step === 3 ? (i ? 'C' : 'B') : s.step === 2 ? s.inspect : s.choice;
      path.classList.add('illustrated');
      const to = names[i * 2 + 1];
      const line = path.classList.contains('broken')
        ? 'interrupted'
        : selection === 'D'
          ? 'stopped'
          : 'available';
      path.querySelector('img').replaceWith(model(names[i * 2]));
      path.querySelector('img:not(.render img),.symbol').replaceWith(model(to));
      path.querySelector('.path-label i').replaceWith(pathLine(line));
    }
  }
  // Dispose removed players synchronously. Each decode is scoped to its own slot.
  let pending;
  function stop(stage) {
    clearTimeout(pending);
    for (const v of stage.querySelectorAll('video')) {
      v.onended = v.onerror = v.onplaying = null;
      v.pause();
      const src = v.getAttribute('src');
      v.removeAttribute('src');
      v.load();
      v.remove();
      if (src?.startsWith('blob:')) URL.revokeObjectURL(src);
    }
    stage.classList.remove('running');
  }
  let opened = false;
  function play(stage, quiet) {
    stop(stage);
    if (quiet || document.hidden || !stage.firstElementChild) return;
    // Keep the print pose visible while the slide enters. Fast reversals can
    // then cancel the pending start without opening a transient media decoder.
    pending = setTimeout(() => start(stage), stage.querySelector('.view-opener') ? 0 : 180);
  }
  function start(stage) {
    if (document.hidden || matchMedia('print').matches || !stage.isConnected) return;
    stage.classList.add('running');
    for (const slot of stage.querySelectorAll('[data-clip]')) {
      if (slot.closest('.still-only')) continue;
      const v = el('film', 'video');
      v.muted = v.defaultMuted = v.playsInline = true;
      v.setAttribute('aria-hidden', 'true');
      v.disablePictureInPicture = true;
      v.disableRemotePlayback = true;
      v.loop = true;
      slot.append(v);
      const media = SCENES.media[slot.dataset.clip];
      const playFile = (file) => {
        const previous = v.getAttribute('src');
        v.classList.remove('rolling');
        v.src = resolve(file);
        if (previous?.startsWith('blob:')) URL.revokeObjectURL(previous);
        v.play().catch(() => {
          if (v.isConnected) v.classList.remove('rolling');
        });
      };
      v.onplaying = () => {
        if (v.isConnected) v.classList.add('rolling');
      };
      v.onerror = () => v.classList.remove('rolling');
      if (slot.closest('[data-motion=reveal]') && !opened) {
        opened = true;
        v.loop = false;
        v.onended = () => {
          if (!v.isConnected) return;
          v.loop = true;
          v.onended = null;
          playFile(media.clip);
        };
        playFile(media.intro);
      } else playFile(media.clip);
    }
  }
  return { layout, stop, play };
})();
