'use strict';
(() => {
  const scripts = {
  "SLD-L03-01.bridge": [
    "You’ll also decide when to hold an update. Think back to your worker warning in Activity 2. If you have no saved answer, use the camera rule on screen.",
    "A vendor wants to run the model on another computer. Which rule still applies?",
    null,
    "Pause for a rule from Activity 2. If nobody replies, point to the camera and trace the factory boundary. Use the fictional rule without assuming a team agreed to it."
  ],
  "SLD-L03-01.across_building": [
    "Keep the warning and its recipient the same. Trace the image from the camera to each computer.",
    "What would you check before choosing one?",
    null,
    "Wait for a condition or a choice. If the room is quiet, give a few seconds to trace each path before advancing."
  ],
  "SLD-L03-01.boundary_check": [
    "Imagine the computer is inside the plant, but a technician copies an image into a support ticket.",
    "Who can open that ticket? How would you check that the copy was deleted?",
    null,
    "Give time to consider who can see the support copy. Keep permissions and deletion unconfirmed."
  ],
  "SLD-L03-01.wireless_prediction": [
    "Both computers still have power. Only the wireless link has failed.",
    "Which path would you trace with your finger? Tell us where the image gets through.",
    null,
    "Wait for one prediction by voice or chat. If nobody answers, point to both paths without tracing either one. Advance to check the prediction."
  ],
  "SLD-L03-01.wireless_check": [
    "The camera can feed the nearby computer directly. That path still needs a working sensor, power and enough computing capacity. We haven’t timed the warning or checked who may receive it.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-01.name_and_case": [
    "In the warning example, the camera supplied the input. The model produced a result for the warning system. Now we’ll use the same questions at a fictional company with its own rules.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-02.fleet": [
    "Picture a robot approaching a crowded aisle. The model can suggest a route. Separate controls can still refuse movement. We’ll compare that same task at three factories.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-02.north": [
    "North offers a place to test the model. The team still needs evidence that it fits the equipment, responds in time and can recover after a change.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-02.central": [
    "Suppose a vendor tested an update on one newer robot.",
    "Would you recommend it for all 50? Give one reason in chat or out loud.",
    null,
    "Wait 10 seconds for a reason, including a reason to hold. If nobody responds, allow silent thinking time and advance. Keep the vendor test hypothetical."
  ],
  "SLD-L03-02.south": [
    "That test at Central covered one newer robot. We still need evidence for the older ones. At South, the local network can still work when outside access is restricted.",
    "Who on site could restore a robot if the supplier couldn’t connect?",
    null,
    "Wait for one suggestion. If nobody replies or the case leaves the role unnamed, keep the question open and advance."
  ],
  "SLD-L03-03.request": [
    "For a fair comparison, keep the sensor input and the recipient the same. Move just the computation. Now you can see which connections each option needs.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-03.options": [
    "In a hybrid design, systems split the work. The robot could run the model while a separate service manages updates, if authorized. If you choose to wait, name the evidence that would let you reconsider.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-03.labels": [
    "If a supplier calls a service private, ask where it processes the image and where it keeps support copies. Two labels can describe the same setup. Compare the actual paths in your decision tree.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-04.latency": [
    "Imagine the model finishes quickly but its reply sits in a queue. The robot is still waiting. Set a limit on that wait and agree on what the system may do next.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-04.percentile": [
    "Imagine sorting 100 completed requests from fastest to slowest. Look near the 95th one. That gives you a sense of the slow end that an average can hide.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-04.target": [
    "First define peak load. Suppose a vendor meets this target for completed requests.",
    "Would that tell us how many requests never got an answer?",
    null,
    "Wait for a reply in chat or by voice. If the room is quiet, give everyone time to reread the target. Advance before explaining the missing count."
  ],
  "SLD-L03-04.whole_path": [
    "The p95 alone can’t give us that count. Track missing replies, errors and timeouts separately. Ask which hardware, software, workload and time window the vendor tested.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-05.refusal": [
    "Suppose the model suggests a route through an occupied aisle. The separate controls must be able to refuse it even when the model is wrong, late or silent. Putting the model on the robot leaves that authority unchanged.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-05.update": [
    "A supplier could send a new version that uses more memory than the previous one. The robot ran yesterday’s model.",
    "What evidence would you need before installing today’s?",
    null,
    "Pause for one check. If someone names a small rollout, carry that idea to the next slide. Otherwise use the proposed group shown there."
  ],
  "SLD-L03-05.recovery": [
    "Check memory on the actual hardware. Even the first few robots need that check. Now imagine the new version fails while the network is down.",
    "Could the team restore the old setup without that connection?",
    null,
    "Wait for a proposed test or an observed result. Keep recovery unverified in this case. Move to the work products."
  ],
  "SLD-L03-06.intro": [
    "Next class, your group will practice on a shared card. Then use your own company case to build your tree independently. Your team will compare the trees and explain what it kept, combined or left open.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-06.requirements": [
    "For the return-on-investment note, explain what disruption a smaller rollout might prevent, what it would still cost and how you’d check the benefit. Label any untested recovery claim. We’ll locate the form at the end.",
    null,
    null,
    "Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-07.trace": [
    "Trace the route used to make the suggestion. Then look at the copy a technician might request when something goes wrong.",
    "Which route would you stop, and what would you need to know about the other one?",
    null,
    "Wait for one route or an explicit unknown. If no one answers, point to the external service and move to the check."
  ],
  "SLD-L03-07.check": [
    "Even a short event can reveal when a person was near a machine. Check who needs that detail. A support log can also carry an image outside the plant.",
    null,
    "Keep the same data rule while we compare two paths inside the factory.",
    "All listed content is already visible at this stop. Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-08.compare": [
    "Imagine a robot turning into an aisle where the Wi-Fi drops. Its camera and both computers still have power.",
    "Which computer can get the next image, B or C? Trace the connection.",
    null,
    "Pause for a path in chat or by voice. If the group already predicted it, invite a reason. Wait before advancing."
  ],
  "SLD-L03-08.dependencies": [
    "C could still get the image. It might be too slow to help. A backup that needs the failed link would also disappear just when the team needed it.",
    null,
    "Keep the model in one place. Now change how many robots would receive the update.",
    "All listed content is already visible at this stop. Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-09.scope": [
    "Imagine one defect in the proposed package. Think about the people waiting for those robots to deliver parts.",
    "Which jobs could be interrupted if the group grew?",
    null,
    "Take one example, or allow a few seconds to compare the groups. Leave eligibility open."
  ],
  "SLD-L03-09.eligibility": [
    "If the concern is an older computer, testing only the newest one misses the point. Explain what this group can teach you, which versions it leaves out and why each proposed device still needs release checks.",
    null,
    "Now consider what must still work if the model goes silent.",
    "All listed content is already visible at this stop. Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-10.remove": [
    "Picture a robot waiting for a route in a busy aisle. The suggestion never arrives.",
    "Point to the control that could still reject a movement request.",
    null,
    "Pause for a control. If someone names the model, point out that the model is silent. Advance to the independent controls."
  ],
  "SLD-L03-10.limits": [
    "The emergency stop and speed limits must still work if the suggestion is missing or wrong. Record who decides what can continue, what must stop and how to test that fallback.",
    null,
    "Next, check the equipment and the people who can support it.",
    "All listed content is already visible at this stop. Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-11.hardware": [
    "Two devices can hold the same model file and still have different operating limits. The useful comparison is the complete setup under the intended workload. A performance claim about another device leaves an evidence gap here. If a resource limit becomes a blocker, record the exact setup and workload used to investigate it.",
    null,
    null,
    "All listed content is already visible at this stop. Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-11.support": [
    "Remember South’s restricted connection. Suppose the only person who can diagnose a fault usually logs in from outside.",
    "Who could check the repair on site?",
    null,
    "Pause for a role or an explicit gap. Leave ownership open if no one is assigned."
  ],
  "SLD-L03-12.before_release": [
    "Each check answers a different question. An intact package can still be unsuitable for a particular runtime. A compatible package can still lack permission for the proposed use. Record evidence against each question separately so that one reassuring result cannot conceal a different unresolved condition. Successful installation would also leave the operational questions open.",
    null,
    null,
    "All listed content is already visible at this stop. Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-12.after_change": [
    "A pause keeps a problem from spreading. Recovery takes a separate check. Think about the model, the software that runs it, the settings and any data needed to restore the system.",
    null,
    "Let’s examine the recovery field in the decision tree.",
    "Point out the difference between pausing a rollout and verifying recovery. Advance to the empty field."
  ],
  "SLD-L03-13.incomplete": [
    "Imagine the technician says, “I clicked rollback.”",
    "What would you want to see the restored robot do under peak load?",
    null,
    "Wait for an observation someone could verify. If you hear only a test plan, ask for the result they would look for. If no one responds, advance to the example."
  ],
  "SLD-L03-13.record": [
    "For example, a test record could name the restored versions and show whether the robot produced a usable suggestion under peak load. We have no such result yet. Leave the result and any unassigned owner open.",
    null,
    "Keep two decisions separate as we head into the demonstration.",
    "All listed content is already visible at this stop. Advance after the visible reading and spoken addition."
  ],
  "SLD-L03-14.placement": [
    "Give us one candidate and a condition it depends on. You can also hold.",
    "What evidence would change your choice?",
    null,
    "Accept a justified hold or a proposal. Let the group think silently if needed. Never mark an option as approved."
  ],
  "SLD-L03-14.update": [
    "A robot could receive its camera image and still lack a recovery test for the proposed update.",
    null,
    "Before we follow the connections, decide what you would keep on hold.",
    "Pause for the missing check. Keep this answer separate from the placement proposal. If there is no reply, carry the open question forward."
  ],
  "SLD-L03-15.predict": [
    "You can keep your hold while we inspect both paths.",
    "If you already made a prediction, what would you have to see to change your mind?",
    null,
    "Wait for one prediction or a reason to reconsider. If the group stays quiet, invite a silent prediction. Advance to the demo launch."
  ],
  "SLD-L03-15.launch": [
    "Watch one connection at a time. Follow the image until it stops. This is a demonstration. We still need test results from real equipment and separate approval for any update.",
    null,
    null,
    "Open the built-in demo. Return to the observation slide after step five. If the demo is unavailable, choose Use static comparison and continue along that route."
  ],
  "SLD-L03-16.observe": [
    "Think back to your prediction. Point to one change you actually saw and one thing we would have to test on a robot.",
    null,
    null,
    "Give time for one observation. If there is no reply, keep the question open. Avoid inferring a real performance result from the diagram."
  ],
  "SLD-L03-16.release_gap": [
    "Imagine a supplier wants a decision today. Name the missing evidence and who should check it.",
    "Finish the sentence in chat or out loud. Where in your work would you use that same check?",
    null,
    "Wait for one reason and one workplace example. Discuss a reply only if offered. Otherwise allow a private answer. Continue to the assignment reminder, then stop at the preview."
  ],
  "SLD-L03-06.assignment_location": [
    "Use the assignment titles shown here to locate the work. The course snapshot gives us those titles, but it does not verify today’s submission settings. Follow the current instructions shown in your course for the actual submission. Keep an untested recovery result labeled that way, even when the form places it inside another field.",
    null,
    null,
    "Use the active route. In main or demo_unavailable, continue to SLD-L03-17.deferred and end this class. In next_class_activity or post_activity_return, continue to SLD-L03-06.next_lesson after the completed practice. Do not infer a current deadline or submission setting from this historical navigation reference."
  ],
  "SLD-L03-17.deferred": [
    "Today we compared three sites. Next class, we’ll focus on Central. One person will record your group’s reasoning on a single card. Keep your Activity 2 boundary handy if you have it. We’ll supply an example and practice together before you complete your own decision tree.",
    null,
    null,
    "End this class here. You may show the still preview, then return to this slide. Save roles, the clock, the supplier note and all activity responses for next class. Resume at the roles briefing."
  ],
  "SLD-L03-15.fallback": [
    "Trace the link from the robot to the site server. Then compare it with the connection from the camera to the robot’s own computer.",
    "What can you still tell about the next image when Wi-Fi drops?",
    null,
    "Pause for one response, then continue to SLD-L03-16.fallback_return. Do not replay the full demonstration or use practice time to troubleshoot."
  ],
  "SLD-L03-16.fallback_return": [
    "The site server loses the fresh image on that link. The onboard computer may still receive it directly. Independent controls must still be able to refuse movement. We have no test result for speed or recovery.",
    null,
    null,
    "Proceed to SLD-L03-16.release_gap."
  ],
  "VDM-L03-S01.sites": [
    "Start with the connection the robot itself needs. An intermittent aisle link can interrupt a local request even while a plant has access to an outside service. Which site gives us that condition to investigate?",
    null,
    null,
    "Locate Central with the group. Keep the request fixed throughout the comparison."
  ],
  "VDM-L03-S02.A.open": [
    "Follow the frame to the facility boundary. Even a fast remote service would need permission for the data that makes its result possible. Which part of the proposed request would have to change first?",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.B.open": [
    "Trace the return trip with your finger. A server could finish a calculation while the robot is already waiting for a result it cannot receive. Where would you put the end of the timer?",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.C.open": [
    "Imagine that the robot can still read its sensor. Which resources must be available on that same robot at the busiest moment? Check the support connection separately from the path of the frame.",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.D.open": [
    "A hold still leaves someone responsible for the existing process. What would that person need to see before asking for another review? We can inspect an alternative without changing the group’s decision.",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.A.A": [
    "Follow the frame to the facility boundary. Even a fast remote service would need permission for the data that makes its result possible. Which part of the proposed request would have to change first?",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.B.A": [
    "Trace the return trip with your finger. A server could finish a calculation while the robot is already waiting for a result it cannot receive. Where would you put the end of the timer?",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.C.A": [
    "Imagine that the robot can still read its sensor. Which resources must be available on that same robot at the busiest moment? Check the support connection separately from the path of the frame.",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.D.A": [
    "A hold still leaves someone responsible for the existing process. What would that person need to see before asking for another review? We can inspect an alternative without changing the group’s decision.",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.A.B": [
    "Follow the frame to the facility boundary. Even a fast remote service would need permission for the data that makes its result possible. Which part of the proposed request would have to change first?",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.B.B": [
    "Trace the return trip with your finger. A server could finish a calculation while the robot is already waiting for a result it cannot receive. Where would you put the end of the timer?",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.C.B": [
    "Imagine that the robot can still read its sensor. Which resources must be available on that same robot at the busiest moment? Check the support connection separately from the path of the frame.",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.D.B": [
    "A hold still leaves someone responsible for the existing process. What would that person need to see before asking for another review? We can inspect an alternative without changing the group’s decision.",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.A.C": [
    "Follow the frame to the facility boundary. Even a fast remote service would need permission for the data that makes its result possible. Which part of the proposed request would have to change first?",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.B.C": [
    "Trace the return trip with your finger. A server could finish a calculation while the robot is already waiting for a result it cannot receive. Where would you put the end of the timer?",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.C.C": [
    "Imagine that the robot can still read its sensor. Which resources must be available on that same robot at the busiest moment? Check the support connection separately from the path of the frame.",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.D.C": [
    "A hold still leaves someone responsible for the existing process. What would that person need to see before asking for another review? We can inspect an alternative without changing the group’s decision.",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.A.D": [
    "Follow the frame to the facility boundary. Even a fast remote service would need permission for the data that makes its result possible. Which part of the proposed request would have to change first?",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.B.D": [
    "Trace the return trip with your finger. A server could finish a calculation while the robot is already waiting for a result it cannot receive. Where would you put the end of the timer?",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.C.D": [
    "Imagine that the robot can still read its sensor. Which resources must be available on that same robot at the busiest moment? Check the support connection separately from the path of the frame.",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S02.D.D": [
    "A hold still leaves someone responsible for the existing process. What would that person need to see before asking for another review? We can inspect an alternative without changing the group’s decision.",
    null,
    null,
    "Inspect A, B and C. Record only an expressed proposal or D for hold. Inspecting another option keeps the recorded choice."
  ],
  "VDM-L03-S03.connected": [
    "Choose one request and hold the workload fixed. Predict which part of its round trip needs the robot’s wireless connection. Leave the connection from the site to the outside world unchanged.",
    null,
    null,
    "Collect a prediction, then select Interrupt wireless. Keep all independent controls in view."
  ],
  "VDM-L03-S03.lost": [
    "Follow the remaining line on the robot. If the proposed backup still calls the site server, what happens to that backup during this same interruption? Keep the actual response of the machine as a question for a test.",
    null,
    null,
    "Allow a comparison of both input paths. Restore the link only to repeat the comparison."
  ],
  "VDM-L03-S04.none": [
    "Keep the proposed package fixed. Before adding a single device, name a failure you would want the responsible person to notice. What would you compare it with?",
    null,
    null,
    "Compare no change, a limited group and a wider group. Leave each proposal hypothetical."
  ],
  "VDM-L03-S04.limited": [
    "Suppose the group represents one configuration. Which difference in the rest of the fleet would prevent you from using the same observation there?",
    null,
    null,
    "Compare no change, a limited group and a wider group. Leave each proposal hypothetical."
  ],
  "VDM-L03-S04.wide": [
    "One shared change could interrupt several kinds of work at once. Which hardware differences would force you to repeat the restoration check?",
    null,
    null,
    "Compare no change, a limited group and a wider group. Leave each proposal hypothetical."
  ],
  "VDM-L03-S05.open": [
    "Choose one observation that could change your view about placement. Would that same observation tell you who can authorize a change on a particular device? Take one unresolved check back to the lesson.",
    null,
    null,
    "Invite one evidence question. Return once to SLD-L03-16.observe."
  ],
  "VDM-L03-S05.A": [
    "Choose one observation that could change your view about placement. Would that same observation tell you who can authorize a change on a particular device? Take one unresolved check back to the lesson.",
    null,
    null,
    "Invite one evidence question. Return once to SLD-L03-16.observe."
  ],
  "VDM-L03-S05.B": [
    "Choose one observation that could change your view about placement. Would that same observation tell you who can authorize a change on a particular device? Take one unresolved check back to the lesson.",
    null,
    null,
    "Invite one evidence question. Return once to SLD-L03-16.observe."
  ],
  "VDM-L03-S05.B.lost": [
    "Choose one observation that could change your view about placement. Would that same observation tell you who can authorize a change on a particular device? Take one unresolved check back to the lesson.",
    null,
    null,
    "Invite one evidence question. Return once to SLD-L03-16.observe."
  ],
  "VDM-L03-S05.C": [
    "Choose one observation that could change your view about placement. Would that same observation tell you who can authorize a change on a particular device? Take one unresolved check back to the lesson.",
    null,
    null,
    "Invite one evidence question. Return once to SLD-L03-16.observe."
  ],
  "VDM-L03-S05.D": [
    "The hold still stands. Pick the smallest missing observation that could change it. Who would review that observation, and which update checks would still be open?",
    null,
    null,
    "Invite one evidence question. Return once to SLD-L03-16.observe."
  ]
};
  const get=id=>document.getElementById(id);
  const panel=get('speaker-panel'), body=get('speaker-content');
  const channel=location.hash.slice(1);
  const file=location.protocol==='file:';
  const origin=file?'*':location.origin;
  const deck=window.opener;
  let last='';
  function element(tag,text) {
    const node=document.createElement(tag);
    node.textContent=text;
    return node;
  }
  function render(s) {
    const signature=JSON.stringify(s);
    if (signature===last) return;
    last=signature;
    const script=s.preview?[null,null,null,'Show only the landing page. Return to the final announcement.']:scripts[s.key];
    if (!script) return;
    panel.dataset.key=s.key;
    get('speaker-status').hidden=true;
    get('sync').textContent='Synced';
    get('speaker-count').textContent=s.count;
    get('notes-back').disabled=s.first;
    get('notes-next').disabled=s.last;
    get('notes-next').textContent=s.next+(s.last?'':' →');
    document.title='Speaker notes · '+s.count+' · '+s.title;
    body.replaceChildren(element('h1',s.title));
    const labels=['Say','Ask','Transition','Presenter cue'];
    script.forEach((text,i)=>{
      if (!text) return;
      const section=document.createElement('section');
      if (i===3) section.className='speaker-cue';
      section.append(element('h2',labels[i]),element('p',text));
      body.append(section);
    });
    if (s.lines.length) {
      const details=document.createElement('details');
      details.append(element('summary','Slide text'));
      for (const line of s.lines) details.append(element('p',line));
      body.append(details);
    }
    get('speaker-scroll').scrollTop=0;
  }
  function send(type) {
    if (!deck || deck.closed || !channel) {
      get('speaker-status').textContent='Open Speaker notes from the Class 3 presentation to reconnect.';
      get('speaker-status').hidden=false;
      get('sync').textContent='Disconnected';
      get('notes-next').disabled=get('notes-back').disabled=true;
      return;
    }
    deck.postMessage({type,channel},origin);
  }
  window.addEventListener('message',event=>{
    if (event.source!==deck || (!file && event.origin!==origin) ||
        event.data?.channel!==channel || event.data.type!=='slide') return;
    render(event.data.snapshot);
  });
  get('notes-back').onclick=()=>send('back');
  get('notes-next').onclick=()=>send('next');
  window.addEventListener('keydown',event=>{
    if (event.altKey||event.ctrlKey||event.metaKey||event.shiftKey) return;
    const action={ArrowRight:'next',ArrowLeft:'back',PageDown:'next',PageUp:'back'}[event.key];
    if (action) {
      event.preventDefault();
      get('notes-'+action).click();
    }
  });
  // Reattach after either tab reloads, without interrupting the speaker's scroll position.
  window.addEventListener('focus',()=>send('ready'));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden) send('ready');});
  setInterval(()=>send('ready'),1500);
  send('ready');
})();
