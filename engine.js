'use strict';
// Navigation is pure. A screen may request a step, never grant an activity return.
const Deck = (() => {
  const {routes, views} = LESSON;
  const launch = 'SLD-L03-15.launch', end = 'SLD-L03-17.deferred';
  const activity = 'SLD-L03-18.launch', roles = 'SLD-L03-17.roles';
  const current = ['main', 'demo_unavailable'];
  const labels = {main:'Current class', demo_unavailable:'Static comparison',
    next_class_activity:'Next class', post_activity_return:'After Activity 3'};
  const initial = () => ({route:'main', key:routes.main[0], step:0, inspect:'B',
    choice:'', offline:false, scope:'none', preview:false, demoDone:false});
  const isCurrent = s => current.includes(s.route);
  const position = s => routes[s.route].indexOf(s.key);
  const available = (s, confirmed) => {
    if (s.route === 'post_activity_return' && !confirmed) return [];
    if (s.route === 'next_class_activity' && !confirmed) return routes[s.route].slice(0,3);
    return routes[s.route] || [];
  };
  function valid(s, confirmed) {
    return !!s && Object.hasOwn(routes,s.route) && available(s,confirmed).includes(s.key)
      && Number.isInteger(s.step) && s.step >= 0 && s.step <= 5
      && (!s.step || (s.route === 'main' && s.key === launch))
      && (!s.preview || s.key === end)
      && ['A','B','C','D'].includes(s.inspect) && ['','A','B','C','D'].includes(s.choice)
      && ['none','limited','wide'].includes(s.scope)
      && [s.offline,s.preview,s.demoDone].every(v => typeof v === 'boolean');
  }
  function address(s) {
    return '#' + s.route + '/' + s.key + (s.step ? '/demo-' + s.step : s.preview ? '/preview' : '');
  }
  function locate(hash, s, confirmed = false, linked = false) {
    const parts = hash.replace(/^#/,'').split('/');
    let [route,key,sub] = parts.length === 1 ? [s.route,parts[0]] : parts;
    if (!linked && !current.includes(route)) return s;
    if (parts.length === 1 && !routes[route]?.includes(key) && routes.demo_unavailable.includes(key)) {
      route = 'demo_unavailable';
    }
    const next = {...s, route, key, step:/^demo-[1-5]$/.test(sub) ? Number(sub.at(-1)) : 0,
      preview:sub === 'preview'};
    return valid(next,confirmed) ? next : s;
  }
  function move(s, action, confirmed = false) {
    if (!action || typeof action.type !== 'string') return s;
    const {type,value} = action, all = available(s,confirmed);
    const go = key => all.includes(key) ? {...s,key,step:0,preview:false} : s;
    if (type === 'jump') return go(value);
    if (type === 'first') return go(all[0]);
    if (type === 'last') return go(all.at(-1));
    if (s.preview) return ['next','back','close'].includes(type) ? go(end) : s;
    if (type === 'preview' && s.key === end) return {...s,preview:true};
    if (s.key === launch && type === 'static' && !s.demoDone) {
      return {...s,route:'demo_unavailable',key:'SLD-L03-15.fallback',step:0};
    }
    if (s.key === launch && type === 'interactive' && s.route === 'demo_unavailable') {
      return {...s,route:'main',step:1};
    }
    if (s.step) {
      if (type === 'close') return go(launch);
      if (type === 'back') return {...s,step:s.step-1};
      if (type === 'next') return s.step === 5
        ? {...go('SLD-L03-16.observe'),demoDone:true} : {...s,step:s.step+1};
      if (type === 'inspect' && s.step === 2 && ['A','B','C','D'].includes(value)) {
        return {...s,inspect:value};
      }
      if (type === 'record' && s.step === 2) return {...s,choice:s.inspect};
      if (type === 'link' && s.step === 3) return {...s,offline:!s.offline};
      if (type === 'scope' && s.step === 4 && ['none','limited','wide'].includes(value)) {
        return {...s,scope:value};
      }
      return s;
    }
    if (type === 'back') return go(all[position(s)-1]);
    if (s.key === launch && s.route === 'main' &&
        (type === 'revisit' || (type === 'next' && !s.demoDone))) return {...s,step:1};
    if (type === 'next') return go(all[position(s)+1]);
    return s;
  }
  function describe(s, confirmed) {
    const index = position(s), keys = routes[s.route];
    const stopped = s.key === activity && !confirmed;
    const count = s.step ? 'Demo ' + s.step + ' / 5' : s.preview ? 'Preview' : (index+1)+' / '+keys.length;
    const next = s.preview ? 'Return' : s.step === 5 ? 'Return to lesson'
      : s.step ? 'Next' : s.key === launch && s.route === 'main' && !s.demoDone ? 'Open demo'
      : stopped ? 'Activity in progress' : index === keys.length-1 ? 'End of class' : 'Next';
    return {index, count, next, stopped, first:index===0, last:stopped || (!s.preview && index===keys.length-1),
      label:labels[s.route], title:views[s.key].items[0].text};
  }
  function fillIndex(select,s,confirmed) {
    const keys = available(s,confirmed);
    const id = s.route + keys.length;
    if (select.dataset.route !== id) {
      select.replaceChildren(...keys.map((key,i) => new Option(
        String(i+1).padStart(2,'0')+'   '+views[key].items[0].text,key)));
      select.dataset.route = id;
    }
    select.value = s.key;
  }
  const keyAction = event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
        event.target.closest('select, textarea, input, [contenteditable]')) return null;
    if (event.key === ' ' && event.target.closest('button, a, summary')) return null;
    return ({ArrowRight:'next',PageDown:'next',' ':'next',ArrowLeft:'back',PageUp:'back',
      Home:'first',End:'last',Escape:'close'})[event.key];
  };
  const channel = () => Array.from(crypto.getRandomValues(new Uint8Array(16)),
    n => n.toString(16).padStart(2,'0')).join('');
  const origin = location.protocol === 'file:' ? '*' : location.origin;
  const originOK = event => event.origin === location.origin ||
    (location.protocol === 'file:' && ['null','file://'].includes(event.origin));
  return {initial, available, move, valid, locate, address, isCurrent, describe, fillIndex, keyAction,
    labels, launch, end, activity, roles, channel, origin, originOK};
})();

