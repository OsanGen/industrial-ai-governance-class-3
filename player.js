'use strict';
(() => {
  const el = id => document.getElementById(id);
  const stage = el('stage'), viewport = el('viewport');
  const token = null;
  const linked = !!token && !!window.opener;
  const slot = 'spc-l03.r003.viewer';
  let state = Deck.initial(), allowed = false, active = false, reduce = false, fit = false;
  let lastSeen = 0, hideTimer, printing = false;
  function read() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(slot));
      if (saved && Deck.valid(saved.state,false) && Deck.isCurrent(saved.state)) state = saved.state;
      reduce = !!saved?.reduce;
      fit = !!saved?.fit;
    } catch { /* Local files may have no storage. The hash still tracks the view. */ }
  }
  function save() {
    const hash = Deck.address(state);
    if (location.hash !== hash) {
      try { history.replaceState(null,'',hash); }
      catch { location.replace(hash); }
    }
    if (!linked) {
      try { sessionStorage.setItem(slot,JSON.stringify({state, reduce, fit})); }
      catch { /* The current tab retains the live state. */ }
    }
  }
  function fitStage() {
    const narrow = viewport.clientWidth < 825 && viewport.clientHeight > viewport.clientWidth * .8;
    document.body.classList.toggle('reading', narrow && !fit && !printing);
    stage.style.setProperty('--scale',Math.min(viewport.clientWidth/1280, viewport.clientHeight/720));
    const frame = stage.querySelector('.figure-frame');
    if (frame?.clientWidth) frame.style.setProperty('--figure-scale', frame.clientWidth/512);
  }
  function node(tag, cls, content) {
    const item = document.createElement(tag);
    item.className = cls;
    if (content !== undefined) item.textContent = content;
    return item;
  }
  function teachingView(s) {
    const view = LESSON.views[s.key], section = node('section','lesson');
    const mast = node('div','mast','Industrial AI Governance     Lesson 3   /   Chapter '+view.chapter);
    const frame = node('figure','figure-frame'), figure = node('div','figure');
    figure.innerHTML = view.art;
    figure.querySelector('svg').setAttribute('aria-hidden','true');
    frame.append(figure);
    section.append(mast);
    for (const item of view.items) {
      const label = item.role === 'Figure label', title = item.role === 'H2';
      const t = title ? node('h1','title') : node('p',label ? 'figure-label' : 'copy');
      const [x,y,w,h] = item.box;
      t.id = item.id;
      t.dataset.read = '';
      Object.assign(t.style, {left:(x*12.8-(label?704:0))+'px', top:(y*7.2-(label?194:0))+'px',
        width:(w*12.8)+'px', height:(h*7.2)+'px', textAlign:item.align});
      if (title) {
        const {phrase,color,start_em,end_em} = view.highlight;
        const pos = item.text.indexOf(phrase);
        t.append(item.text.slice(0,pos),node('mark','',phrase),item.text.slice(pos+phrase.length));
        t.style.setProperty('--accent',color);
        t.style.setProperty('--start',start_em+'em');
        t.style.setProperty('--end',end_em+'em');
      } else if (item.lines) {
        const words = item.text.split(' ');
        item.lines.forEach((n,i) => {
          if (i) t.append(' ');
          t.append(node('span','',words.splice(0,n).join(' ')));
        });
      } else {
        t.textContent = item.text;
      }
      (label ? figure : section).append(t);
    }
    section.append(frame,node('div','reference',view.ref));
    return section;
  }
  function preview() {
    const section = node('section','preview'), img = node('img','');
    img.src = 'assets/preview.png';
    img.alt = 'Activity 3 preview. Where should the model run? Compare placement and update evidence for the fictional Meridian fleet. The activity begins next class.';
    section.append(img);
    return section;
  }
  function warn(message = '') {
    el('warning').textContent = message;
    el('warning').hidden = !message;
  }
  function show(s, permit = false) {
    const prev = state;
    const info = Deck.describe(s,permit);
    const focusKey = document.activeElement?.dataset.focus;
    const sameView = active && s.key === prev.key && s.step === prev.step && s.preview === prev.preview;
    const backwards = prev.route === s.route &&
      (info.index < Deck.describe(prev,allowed).index || (prev.key === s.key && prev.step > s.step));
    let page;
    try {
      page = s.preview ? preview() : s.step ? Demo.view(s) : teachingView(s);
    } catch (err) {
      if (!s.step) throw err;
      dispatch({type:'static'});
      warn('The demo could not open. Use the static comparison.');
      return;
    }
    state = s;
    allowed = permit;
    Studio.stop(stage);
    Studio.layout(page,s);
    stage.replaceChildren(page);
    updateMotion();
    stage.dataset.key = s.step ? Demo.key(s) : s.key;
    stage.dataset.route = s.route;
    if (!sameView) {
      viewport.scrollTop = 0;
      if (!(prev.preview || s.preview || reduce || matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        page.animate?.([{transform:'translateX('+(backwards?-24:24)+'px)',opacity:0},
          {transform:'translateX(0px)',opacity:1}],{duration:200,easing:'ease-out'});
      }
    }
    active = true;
    Deck.fillIndex(el('jump'),s,allowed);
    el('route').textContent = info.label;
    el('count').textContent = info.count;
    el('controls').style.setProperty('--progress', Deck.isCurrent(s) && !s.preview
      ? (100 * (info.index + 1) / LESSON.routes[s.route].length) + '%' : '0%');
    el('back').disabled = info.first;
    el('next').disabled = info.last;
    el('next').querySelector('span').textContent = info.next;
    const extra = el('extra');
    extra.hidden = true;
    function offer(type,text) {
      extra.hidden = false;
      extra.dataset.action = type;
      extra.textContent = text;
    }
    if (s.key === Deck.end && !s.preview) offer('preview','Preview activity');
    if (s.step) offer('close','Exit demo');
    else if (s.key === Deck.launch) {
      if (s.route === 'demo_unavailable') offer('interactive','Open demo');
      else if (s.demoDone) offer('revisit','Revisit demo');
      else offer('static','Use static comparison');
    }
    el('pdf').hidden = !Deck.isCurrent(s);
    const heading = stage.querySelector('h1')?.textContent || 'Activity 3 preview';
    document.title = heading + ' · Lesson 3';
    el('update').textContent = info.count + ', ' + heading;
    save();
    fitStage();
    if (focusKey && sameView) {
      stage.querySelector('[data-focus="'+CSS.escape(focusKey)+'"]')?.focus({preventScroll:true});
    } else if (focusKey) stage.focus({preventScroll:true});
    if (!sameView && document.body.classList.contains('full')) toolbar();
  }
  // If a still is missing from a copied folder, the original figure and all
  // native controls remain usable. Movie errors alone keep the new still.
  stage.addEventListener('error',event=>{
    if (!stage.contains(event.target) || !event.target.matches?.('.render img') || state.preview) return;
    Studio.stop(stage);
    stage.replaceChildren(state.step ? Demo.view(state) : teachingView(state));
    fitStage();
  },true);
  const paper=matchMedia('print');
  const systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
  function updateMotion(){
    const quiet=printing||paper.matches||reduce||systemMotion.matches;
    if(quiet)stage.getAnimations({subtree:true}).forEach(a=>a.cancel());
    Studio.play(stage,quiet);
  }
  paper.addEventListener('change',updateMotion);
  systemMotion.addEventListener('change',updateMotion);
  document.addEventListener('visibilitychange',updateMotion);
  function send(type,action) {
    if (!window.opener?.closed) window.opener?.postMessage({token,type,action},Deck.origin);
  }
  function dispatch(action) {
    if (linked) { send('action',action); return; }
    const next = Deck.move(state,action);
    if (state !== next) show(next);
  }
  function sync() {
    window.addEventListener('message',e => {
      if (e.source !== window.opener || !Deck.originOK(e) || e.data?.token !== token) return;
      const {state:s, confirmed, type} = e.data;
      if (type !== 'state' || !Deck.valid(s,confirmed)) return;
      lastSeen = Date.now();
      warn();
      if (!active || JSON.stringify(state) !== JSON.stringify(s) || confirmed !== allowed) show(s,confirmed);
      send('seen',Deck.address(state));
    });
    send('ready');
    setInterval(() => {
      if (Date.now()-lastSeen > 4500) {
        if (active || window.opener?.closed) warn('Screen disconnected. Reopen it from the presenter window.');
        send('ready');
      } else send('ping');
    },1500);
  }
  function toolbar() {
    document.body.classList.add('show-tools');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(()=>document.body.classList.remove('show-tools'),2500);
  }
  async function fullscreen() {
    if (document.fullscreenElement) return document.exitFullscreen();
    if (document.body.classList.contains('full')) {
      document.body.classList.remove('full'); fitStage(); return;
    }
    try { await document.body.requestFullscreen(); }
    catch { document.body.classList.add('full'); fitStage(); }
    toolbar();
    stage.focus({preventScroll:true});
  }
  el('full').onclick = fullscreen;
  document.addEventListener('fullscreenchange', () => {
    document.body.classList.toggle('full',!!document.fullscreenElement);
    el('full').setAttribute('aria-label',document.fullscreenElement ? 'Exit full screen' : 'Full screen');
    fitStage();
  });
  document.addEventListener('pointermove', () => { if (document.body.classList.contains('full')) toolbar(); });
  viewport.addEventListener('click',toolbar);
  el('jump').onchange = e => { dispatch({type:'jump',value:e.target.value}); stage.focus({preventScroll:true}); };
  el('next').onclick = () => dispatch({type:'next'});
  el('back').onclick = () => dispatch({type:'back'});
  el('extra').onclick = e => dispatch({type:e.currentTarget.dataset.action});
  stage.addEventListener('click',e => {
    const target = e.target.closest('button[data-action]');
    if (target) dispatch({type:target.dataset.action,value:target.dataset.value});
  });
  const options = el('options');
  el('tools').onclick = () => {
    el('still').setAttribute('aria-pressed', reduce);
    el('fit').setAttribute('aria-pressed', fit);
    options.showModal();
  };
  el('fit').onclick = () => { fit = !fit; fitStage(); save(); options.close(); };
  el('still').onclick = () => { reduce = !reduce; updateMotion(); save(); options.close(); };
  el('print').onclick = () => { options.close(); window.print(); };
  addEventListener('beforeprint', () => { printing=true;updateMotion();fitStage(); });
  addEventListener('afterprint', () => { printing=false;updateMotion();fitStage(); });
  addEventListener('keydown',e => {
    if (options.open || !active) return;
    if (e.key.toLowerCase() === 'f' && !e.metaKey && !e.ctrlKey && !e.altKey) return fullscreen();
    if (e.key === 'Escape' && document.body.classList.contains('full')) return fullscreen();
    const type = Deck.keyAction(e);
    if (type) {e.preventDefault();dispatch({type});}
  });
  addEventListener('hashchange',() => {
    if (location.hash === Deck.address(state)) return;
    if (linked) {
      const dest = Deck.locate(location.hash,state,allowed,true);
      if (dest.route === state.route && dest.key !== state.key) dispatch({type:'jump',value:dest.key});
      save();
    } else show(Deck.locate(location.hash,state));
  });
  new ResizeObserver(fitStage).observe(viewport);
  if (linked) sync();
  else {
    read();
    show(location.hash ? Deck.locate(location.hash,state) : Deck.initial());
  }
})();

