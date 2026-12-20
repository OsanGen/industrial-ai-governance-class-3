'use strict';
// A schematic of the supplied fictional case. No measurements or device commands.
const Demo = (() => {
  const placements = {A:'Cloud-first',B:'Site server',C:'Onboard',D:'Hold'};
  const paths = {
    A: ['The cloud service would need a raw frame outside the plant. The facility rule blocks that transfer.',
        'A separate approval for a health signal cannot authorize a raw frame.',
        'Which permitted input could replace the raw frame, and would it support the same task?'],
    B: ['The robot sends a fresh frame over local wireless. The site server would return its suggestion over that link.',
        'A support log might still leave the site. Check its contents and who can receive it.',
        'Test the whole round trip at peak load, including loss of the local link.'],
    C: ['The sensor feeds the onboard computer directly. The model would produce a suggestion on the robot.',
        'Check permission for each management or diagnostic signal before it leaves the site.',
        'Check onboard power, compute capacity and the response under peak load.'],
    D: ['The existing process stays in place. No new model receives the frame.',
        'The hold grants no new permission to send a diagnostic record.',
        'Identify the limits of the existing process and the evidence that could reopen the decision.']
  };
  const scopes = {
    none:['No change','No devices would receive the proposed package. The version and recovery questions stay open.'],
    limited:['Limited group','One hardware and runtime combination would limit exposure. Other versions would still need their own checks.'],
    wide:['Wider group','Older and newer hardware would share the change. One compatibility result cannot cover both.']
  };
  const heading = [
    '', 'Before the update reaches the fleet','Where would the frame go?',
    'Remove one wireless link','Who would the update reach?','What evidence is still missing?'
  ];
  const focus = ['','the fleet','the frame go?','wireless link','the update reach?','still missing?'];
  const locations = [
    ['North',40,'Stable facility network and planned maintenance windows.','Newer standardized equipment. A separate test zone is available. Compatibility needs checking.'],
    ['Central',50,'Some aisles lose wireless coverage. Traffic peaks in shared aisles.','Older and newer computers share the workload. Check support for each version.'],
    ['South',30,'The local network is available. Outside connections face restrictions.','Mixed hardware, limited local support and long waits for replacement parts.']
  ];
  const picture = (name='robot') => `<img class="model" src="assets/${name}.png" alt="">`;
  const words = (text,tag='p',cls='') => `<${tag} data-read class="${cls}">${text}</${tag}>`;
  const option = (type,value,text,selected) =>
    `<button type="button" data-action="${type}" data-value="${value}" data-focus="${type}-${value}" aria-pressed="${selected}">${text}</button>`;
  const note = (title,body) => `<div class="explain">${words(title,'h2')}${words(body)}</div>`;
  const recorded = s => s.choice ? s.choice+' · '+placements[s.choice] : 'No proposal recorded';
  const band = text => words(text,'p','boundary');
  function fleet() {
    return words('Meridian has 120 robots. Compare the same routing task across sites. Where could a wireless outage interrupt a request?','p','lead') +
      `<div class="sites">${locations.map(([name,count,network,hardware]) =>
        `<div class="site">${picture()}${words(name+' <small>'+count+' robots</small>','h2')}${words(network)}${words(hardware)}</div>`
      ).join('')}</div>`;
  }
  function routeFigure(choice,interrupted=false) {
    const local = choice === 'C', hold = choice === 'D', external = choice === 'A';
    const far = external ? 'External service' : hold ? 'New model on hold' : local ? 'Onboard computer' : 'Site server';
    const short = external ? 'Export blocked' : hold ? 'No new path' : local ? 'Direct input' : interrupted ? 'Link removed' : 'Local wireless';
    const line = hold ? 'idle' : interrupted || external ? 'broken' : 'connected';
    return `<div class="network ${line}">
      <div>${picture()}${words('Robot sensor','span')}</div>
      <div class="path-label">${words(short,'span')}<i aria-hidden="true"></i></div>
      <div>${choice === 'B' ? picture('server') : local ? '<div aria-hidden="true" class="symbol onboard"></div>' : '<div aria-hidden="true" class="symbol '+(hold?'pause':'outside')+'"></div>'}${words(far,'span')}</div>
    </div>`;
  }
  function placement(s) {
    const choice = s.inspect;
    return `<div class="choices" role="group" aria-label="Inspect a placement">${
      Object.entries(placements).map(([k,v])=>option('inspect',k,k+' · '+v,k===choice)).join('')
    }</div><div class="demo-grid">
      <div>${note('Raw frame',paths[choice][0])}${note('Diagnostics',paths[choice][1])}</div>
      <div class="diagram">${routeFigure(choice)}
        ${words('Unknown diagnostic contents stay on hold.','p','caption')}</div></div>
      <div class="decision">${words('Your proposal','b')}${words(recorded(s),'span')}
      <button data-action="record" data-focus="record" ${s.choice===choice?'disabled':''}>${s.choice===choice?'Recorded':choice==='D'?'Record hold':'Record '+choice+' as proposal'}</button></div>`;
  }
  function connection(s) {
    const off = s.offline;
    return `<div class="toggle-row">${words('Central · One robot, one request. Only its local wireless link changes.')}
      ${option('link','toggle',off?'Restore wireless':'Interrupt wireless',off)}</div>
      <div class="link-grid">
        <div>${words('B · Site server','h2')}${routeFigure('B',off)}
        ${words(off?'The server loses the fresh frame. No suggestion can return on that link. Count a missing response separately.':'The frame and the return path both depend on wireless. The response time remains unmeasured.')}</div>
        <div>${words('C · Onboard','h2')}${routeFigure('C')}
        ${words('The direct sensor path may remain available. Check power, compute and the decision interface. Could fallback work without wireless?')}</div>
      </div>${band('Emergency stop, speed limits, collision controls and motion authorization must remain independent of the model.')}`;
  }
  function exposure(s) {
    const count = {none:0,limited:1,wide:3}[s.scope];
    return `<div class="choices" role="group" aria-label="Compare a proposed scope">${
      Object.entries(scopes).map(([k,v])=>option('scope',k,v[0],k===s.scope)).join('')
    }</div><div class="demo-grid"><div class="diagram exposure">
      ${words(scopes[s.scope][0],'h2')}
      <div class="robots">${count ? picture().repeat(count) : '<div class="symbol pause" aria-hidden="true"></div>'}</div>
      ${words(scopes[s.scope][1])}
      ${words('Symbols show relative exposure. No device count or eligibility follows.','p','caption')}</div>
      <div>${note('Proposed pause signal','Track late and missing suggestions under peak load. Who could pause the change, and at what threshold?')}
      ${note('Restoration check','Restore the earlier configuration and check the response and independent controls on each hardware version. No result is available.')}</div></div>
      ${band('The placement and proposed package stay fixed. Changing the group grants no release permission.')}`;
  }
  function summary(s) {
    return `<div class="demo-grid summary"><div>
      ${note('Your proposal',recorded(s))}
      ${note('Open question',s.choice ? paths[s.choice][2] : 'What would justify a placement or a hold for this request?')}
      ${note('Release decision','Which group, if any, has enough evidence for this update?')}</div>
      <div class="diagram">${s.choice ? routeFigure(s.choice,s.choice==='B'&&s.offline) : picture()}
      ${words('The fictional target is 150 ms at p95 under defined peak load. Timing, compatibility and recovery still need evidence.','p','caption')}</div></div>
      ${band('The model can suggest a route. Independent controls can refuse movement and must retain stop, speed and collision limits.')}`;
  }
  function view(s) {
    // Presenter notes read this markup without projecting it. Only load the
    // relative artwork when the audience actually mounts the scene.
    const scene = document.createElement('template');
    const title = heading[s.step].replace(focus[s.step],'<mark>'+focus[s.step]+'</mark>');
    scene.innerHTML = `<section class="demo step${s.step}">
      <div class="mast">Meridian Precision Works     /     Fictional demonstration     /     ${s.step} of 5</div>
      ${words(title,'h1','title')}<div class="workbench">${[null,fleet,placement,connection,exposure,summary][s.step](s)}</div>
    </section>`;
    return scene.content.firstElementChild;
  }
  function key(s) {
    const branch = ['', 'sites', s.inspect+'.'+(s.choice || 'open'), s.offline?'lost':'connected',
      s.scope, (s.choice || 'open')+(s.choice==='B' && s.offline ? '.lost':'')][s.step];
    return 'VDM-L03-S0'+s.step+'.'+branch;
  }
  return {view,key,recorded};
})();

