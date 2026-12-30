const SCENES = {
 "views": {
  "SLD-L03-01.bridge": {
   "layout": "opener",
   "models": [
    "bay"
   ],
   "anchors": [
    "SLD-L03-01.bridge.visual.label.01",
    "SLD-L03-01.bridge.visual.label.02"
   ],
   "mode": "reveal"
  },
  "SLD-L03-01.across_building": {
   "layout": "fork",
   "models": [
    "lens",
    "local",
    "server"
   ],
   "anchors": [
    "SLD-L03-01.across_building.visual.label.01",
    "SLD-L03-01.across_building.visual.label.02",
    "SLD-L03-01.across_building.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-01.boundary_check": {
   "layout": "fork",
   "models": [
    "lens",
    "local",
    "server"
   ],
   "anchors": [
    "SLD-L03-01.boundary_check.visual.label.01",
    "SLD-L03-01.boundary_check.visual.label.02",
    "SLD-L03-01.boundary_check.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-01.wireless_prediction": {
   "layout": "prediction",
   "models": [
    "lens",
    "local",
    "server"
   ],
   "anchors": [
    "SLD-L03-01.wireless_prediction.visual.label.01",
    "SLD-L03-01.wireless_prediction.visual.label.02",
    "SLD-L03-01.wireless_prediction.visual.label.03",
    "SLD-L03-01.wireless_prediction.visual.label.04"
   ],
   "mode": "loop"
  },
  "SLD-L03-01.wireless_check": {
   "layout": "check",
   "models": [
    "lens",
    "server",
    "local"
   ],
   "anchors": [
    "SLD-L03-01.wireless_check.visual.label.01",
    "SLD-L03-01.wireless_check.visual.label.02"
   ],
   "mode": "loop"
  },
  "SLD-L03-01.name_and_case": {
   "layout": "sequence",
   "models": [
    "lens",
    "edge",
    "route"
   ],
   "anchors": [
    "SLD-L03-01.name_and_case.visual.label.01",
    "SLD-L03-01.name_and_case.visual.label.02",
    "SLD-L03-01.name_and_case.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-02.fleet": {
   "layout": "panorama",
   "models": [
    "north",
    "central",
    "south"
   ],
   "anchors": [
    "SLD-L03-02.fleet.visual.label.01",
    "SLD-L03-02.fleet.visual.label.02",
    "SLD-L03-02.fleet.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-02.north": {
   "layout": "site",
   "models": [
    "north"
   ],
   "anchors": [
    "SLD-L03-02.north.visual.label.01",
    "SLD-L03-02.north.visual.label.02"
   ],
   "mode": "loop"
  },
  "SLD-L03-02.central": {
   "layout": "site",
   "models": [
    "central"
   ],
   "anchors": [
    "SLD-L03-02.central.visual.label.01",
    "SLD-L03-02.central.visual.label.02",
    "SLD-L03-02.central.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-02.south": {
   "layout": "site",
   "models": [
    "south"
   ],
   "anchors": [
    "SLD-L03-02.south.visual.label.01",
    "SLD-L03-02.south.visual.label.02",
    "SLD-L03-02.south.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-03.request": {
   "layout": "sequence",
   "models": [
    "sensor",
    "processor",
    "route"
   ],
   "anchors": [
    "SLD-L03-03.request.visual.label.01",
    "SLD-L03-03.request.visual.label.02",
    "SLD-L03-03.request.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-03.options": {
   "layout": "options",
   "models": [
    "cloud",
    "server",
    "open",
    "hold"
   ],
   "anchors": [
    "SLD-L03-03.options.visual.label.01",
    "SLD-L03-03.options.visual.label.02",
    "SLD-L03-03.options.visual.label.03",
    "SLD-L03-03.options.visual.label.04"
   ],
   "mode": "loop"
  },
  "SLD-L03-03.labels": {
   "layout": "trio",
   "models": [
    "edge",
    "access",
    "restricted"
   ],
   "anchors": [
    "SLD-L03-03.labels.visual.label.01",
    "SLD-L03-03.labels.visual.label.02",
    "SLD-L03-03.labels.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-04.latency": {
   "layout": "instrument",
   "models": [
    "clock"
   ],
   "anchors": [
    "SLD-L03-04.latency.visual.label.01",
    "SLD-L03-04.latency.visual.label.02",
    "SLD-L03-04.latency.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-04.percentile": {
   "layout": "plot",
   "models": [
    "clock"
   ],
   "anchors": [
    "SLD-L03-04.percentile.visual.label.01",
    "SLD-L03-04.percentile.visual.label.02",
    "SLD-L03-04.percentile.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-04.target": {
   "layout": "target",
   "models": [
    "server"
   ],
   "anchors": [
    "SLD-L03-04.target.visual.label.01",
    "SLD-L03-04.target.visual.label.02",
    "SLD-L03-04.target.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-04.whole_path": {
   "layout": "journey",
   "models": [
    "robot",
    "clock",
    "processor",
    "route"
   ],
   "anchors": [
    "SLD-L03-04.whole_path.visual.label.01",
    "SLD-L03-04.whole_path.visual.label.02",
    "SLD-L03-04.whole_path.visual.label.03",
    "SLD-L03-04.whole_path.visual.label.04"
   ],
   "mode": "loop"
  },
  "SLD-L03-05.refusal": {
   "layout": "hero",
   "models": [
    "checkpoint"
   ],
   "anchors": [
    "SLD-L03-05.refusal.visual.label.01",
    "SLD-L03-05.refusal.visual.label.02",
    "SLD-L03-05.refusal.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-05.update": {
   "layout": "hero",
   "models": [
    "package"
   ],
   "anchors": [
    "SLD-L03-05.update.visual.label.01",
    "SLD-L03-05.update.visual.label.02",
    "SLD-L03-05.update.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-05.recovery": {
   "layout": "hero",
   "models": [
    "restore"
   ],
   "anchors": [
    "SLD-L03-05.recovery.visual.label.01",
    "SLD-L03-05.recovery.visual.label.02",
    "SLD-L03-05.recovery.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-06.intro": {
   "layout": "trio",
   "models": [
    "notes",
    "evidence",
    "briefing"
   ],
   "anchors": [
    "SLD-L03-06.intro.visual.label.01",
    "SLD-L03-06.intro.visual.label.02",
    "SLD-L03-06.intro.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-06.requirements": {
   "layout": "record",
   "models": [
    "evidence"
   ],
   "anchors": [
    "SLD-L03-06.requirements.visual.label.01",
    "SLD-L03-06.requirements.visual.label.02",
    "SLD-L03-06.requirements.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-07.trace": {
   "layout": "boundary",
   "models": [
    "lens",
    "cloud"
   ],
   "anchors": [
    "SLD-L03-07.trace.visual.label.01",
    "SLD-L03-07.trace.visual.label.02",
    "SLD-L03-07.trace.visual.label.03",
    "SLD-L03-07.trace.visual.label.04",
    "SLD-L03-07.trace.visual.label.05"
   ],
   "mode": "loop"
  },
  "SLD-L03-07.check": {
   "layout": "border",
   "models": [
    "lens",
    "cloud"
   ],
   "anchors": [
    "SLD-L03-07.check.visual.label.01",
    "SLD-L03-07.check.visual.label.02",
    "SLD-L03-07.check.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-08.compare": {
   "layout": "compare",
   "models": [
    "robot",
    "server",
    "processor"
   ],
   "anchors": [
    "SLD-L03-08.compare.visual.label.01",
    "SLD-L03-08.compare.visual.label.02",
    "SLD-L03-08.compare.visual.label.03",
    "SLD-L03-08.compare.visual.label.04"
   ],
   "mode": "loop"
  },
  "SLD-L03-08.dependencies": {
   "layout": "answer",
   "models": [
    "robot",
    "server",
    "processor"
   ],
   "anchors": [
    "SLD-L03-08.dependencies.visual.label.01",
    "SLD-L03-08.dependencies.visual.label.02",
    "SLD-L03-08.dependencies.visual.label.03",
    "SLD-L03-08.dependencies.visual.label.04"
   ],
   "mode": "loop"
  },
  "SLD-L03-09.scope": {
   "layout": "scope",
   "models": [
    "robot",
    "many"
   ],
   "anchors": [
    "SLD-L03-09.scope.visual.label.01",
    "SLD-L03-09.scope.visual.label.02",
    "SLD-L03-09.scope.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-09.eligibility": {
   "layout": "record",
   "models": [
    "legacy",
    "robot"
   ],
   "anchors": [
    "SLD-L03-09.eligibility.visual.label.01",
    "SLD-L03-09.eligibility.visual.label.02",
    "SLD-L03-09.eligibility.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-10.remove": {
   "layout": "hero",
   "models": [
    "checkpoint"
   ],
   "anchors": [
    "SLD-L03-10.remove.visual.label.01",
    "SLD-L03-10.remove.visual.label.02",
    "SLD-L03-10.remove.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-10.limits": {
   "layout": "limits",
   "models": [
    "control"
   ],
   "anchors": [
    "SLD-L03-10.limits.visual.label.01",
    "SLD-L03-10.limits.visual.label.02",
    "SLD-L03-10.limits.visual.label.03",
    "SLD-L03-10.limits.visual.label.04"
   ],
   "mode": "loop"
  },
  "SLD-L03-11.hardware": {
   "layout": "hero",
   "models": [
    "open"
   ],
   "anchors": [
    "SLD-L03-11.hardware.visual.label.01",
    "SLD-L03-11.hardware.visual.label.02",
    "SLD-L03-11.hardware.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-11.support": {
   "layout": "trio",
   "models": [
    "legacy",
    "restore",
    "cloud"
   ],
   "anchors": [
    "SLD-L03-11.support.visual.label.01",
    "SLD-L03-11.support.visual.label.02",
    "SLD-L03-11.support.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-12.before_release": {
   "layout": "trio",
   "models": [
    "package",
    "access",
    "many"
   ],
   "anchors": [
    "SLD-L03-12.before_release.visual.label.01",
    "SLD-L03-12.before_release.visual.label.02",
    "SLD-L03-12.before_release.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-12.after_change": {
   "layout": "trio",
   "models": [
    "clock",
    "hold",
    "restore"
   ],
   "anchors": [
    "SLD-L03-12.after_change.visual.label.01",
    "SLD-L03-12.after_change.visual.label.02",
    "SLD-L03-12.after_change.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-13.incomplete": {
   "layout": "record",
   "models": [
    "evidence"
   ],
   "anchors": [
    "SLD-L03-13.incomplete.visual.label.01",
    "SLD-L03-13.incomplete.visual.label.02",
    "SLD-L03-13.incomplete.visual.label.03",
    "SLD-L03-13.incomplete.visual.label.04"
   ],
   "mode": "loop"
  },
  "SLD-L03-13.record": {
   "layout": "record",
   "models": [
    "restore"
   ],
   "anchors": [
    "SLD-L03-13.record.visual.label.01",
    "SLD-L03-13.record.visual.label.02",
    "SLD-L03-13.record.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-14.placement": {
   "layout": "options",
   "models": [
    "cloud",
    "server",
    "open",
    "hold"
   ],
   "anchors": [
    "SLD-L03-14.placement.visual.label.01",
    "SLD-L03-14.placement.visual.label.02",
    "SLD-L03-14.placement.visual.label.03",
    "SLD-L03-14.placement.visual.label.04"
   ],
   "mode": "loop"
  },
  "SLD-L03-14.update": {
   "layout": "hero",
   "models": [
    "package"
   ],
   "anchors": [
    "SLD-L03-14.update.visual.label.01",
    "SLD-L03-14.update.visual.label.02",
    "SLD-L03-14.update.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-15.predict": {
   "layout": "predict",
   "models": [
    "server",
    "robot"
   ],
   "anchors": [
    "SLD-L03-15.predict.visual.label.01",
    "SLD-L03-15.predict.visual.label.02",
    "SLD-L03-15.predict.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-15.launch": {
   "layout": "trio",
   "models": [
    "edge",
    "sensor",
    "many"
   ],
   "anchors": [
    "SLD-L03-15.launch.visual.label.01",
    "SLD-L03-15.launch.visual.label.02",
    "SLD-L03-15.launch.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-16.observe": {
   "layout": "review",
   "models": [
    "robot",
    "server",
    "control"
   ],
   "anchors": [
    "SLD-L03-16.observe.visual.label.01",
    "SLD-L03-16.observe.visual.label.02",
    "SLD-L03-16.observe.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-16.release_gap": {
   "layout": "review",
   "models": [
    "open",
    "package",
    "hold"
   ],
   "anchors": [
    "SLD-L03-16.release_gap.visual.label.01",
    "SLD-L03-16.release_gap.visual.label.02",
    "SLD-L03-16.release_gap.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-06.assignment_location": {
   "layout": "record",
   "models": [
    "notes"
   ],
   "anchors": [
    "SLD-L03-06.assignment_location.visual.label.01",
    "SLD-L03-06.assignment_location.visual.label.02",
    "SLD-L03-06.assignment_location.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-17.deferred": {
   "layout": "ending",
   "models": [
    "central"
   ],
   "anchors": [
    "SLD-L03-17.deferred.visual.label.01",
    "SLD-L03-17.deferred.visual.label.02",
    "SLD-L03-17.deferred.visual.label.03"
   ],
   "mode": "loop"
  },
  "SLD-L03-15.fallback": {
   "layout": "before",
   "models": [
    "robot",
    "server"
   ],
   "anchors": [
    "SLD-L03-15.fallback.visual.label.01",
    "SLD-L03-15.fallback.visual.label.02",
    "SLD-L03-15.fallback.visual.label.03"
   ],
   "mode": "still"
  },
  "SLD-L03-16.fallback_return": {
   "layout": "after",
   "models": [
    "checkpoint"
   ],
   "anchors": [
    "SLD-L03-16.fallback_return.visual.label.01",
    "SLD-L03-16.fallback_return.visual.label.02",
    "SLD-L03-16.fallback_return.visual.label.03"
   ],
   "mode": "still"
  }
 },
 "demo": {
  "VDM-L03-S01.sites": [
   "north",
   "central",
   "south"
  ],
  "VDM-L03-S02.A.open": [
   "robot",
   "cloud"
  ],
  "VDM-L03-S02.B.open": [
   "robot",
   "server"
  ],
  "VDM-L03-S02.C.open": [
   "robot",
   "processor"
  ],
  "VDM-L03-S02.D.open": [
   "robot",
   "hold"
  ],
  "VDM-L03-S02.A.A": [
   "robot",
   "cloud"
  ],
  "VDM-L03-S02.B.A": [
   "robot",
   "server"
  ],
  "VDM-L03-S02.C.A": [
   "robot",
   "processor"
  ],
  "VDM-L03-S02.D.A": [
   "robot",
   "hold"
  ],
  "VDM-L03-S02.A.B": [
   "robot",
   "cloud"
  ],
  "VDM-L03-S02.B.B": [
   "robot",
   "server"
  ],
  "VDM-L03-S02.C.B": [
   "robot",
   "processor"
  ],
  "VDM-L03-S02.D.B": [
   "robot",
   "hold"
  ],
  "VDM-L03-S02.A.C": [
   "robot",
   "cloud"
  ],
  "VDM-L03-S02.B.C": [
   "robot",
   "server"
  ],
  "VDM-L03-S02.C.C": [
   "robot",
   "processor"
  ],
  "VDM-L03-S02.D.C": [
   "robot",
   "hold"
  ],
  "VDM-L03-S02.A.D": [
   "robot",
   "cloud"
  ],
  "VDM-L03-S02.B.D": [
   "robot",
   "server"
  ],
  "VDM-L03-S02.C.D": [
   "robot",
   "processor"
  ],
  "VDM-L03-S02.D.D": [
   "robot",
   "hold"
  ],
  "VDM-L03-S03.connected": [
   "robot",
   "server",
   "robot",
   "processor"
  ],
  "VDM-L03-S03.lost": [
   "robot",
   "server",
   "robot",
   "processor"
  ],
  "VDM-L03-S04.none": [
   "hold"
  ],
  "VDM-L03-S04.limited": [
   "robot"
  ],
  "VDM-L03-S04.wide": [
   "legacy",
   "robot",
   "legacy"
  ],
  "VDM-L03-S05.open": [
   "central"
  ],
  "VDM-L03-S05.A": [
   "robot",
   "cloud"
  ],
  "VDM-L03-S05.B": [
   "robot",
   "server"
  ],
  "VDM-L03-S05.B.lost": [
   "robot",
   "server"
  ],
  "VDM-L03-S05.C": [
   "robot",
   "processor"
  ],
  "VDM-L03-S05.D": [
   "robot",
   "hold"
  ]
 },
 "media": {
  "access": {
   "clip": "access.mp4",
   "still": "access.webp"
  },
  "bay": {
   "clip": "bay.mp4",
   "still": "bay.webp",
   "intro": "intro.mp4"
  },
  "briefing": {
   "clip": "briefing.mp4",
   "still": "briefing.webp"
  },
  "central": {
   "clip": "central.mp4",
   "still": "central.webp"
  },
  "checkpoint": {
   "clip": "checkpoint.mp4",
   "still": "checkpoint.webp"
  },
  "clock": {
   "clip": "clock.mp4",
   "still": "clock.webp"
  },
  "cloud": {
   "clip": "cloud.mp4",
   "still": "cloud.webp"
  },
  "control": {
   "clip": "control.mp4",
   "still": "control.webp"
  },
  "edge": {
   "clip": "edge.mp4",
   "still": "edge.webp"
  },
  "evidence": {
   "clip": "evidence.mp4",
   "still": "evidence.webp"
  },
  "hold": {
   "clip": "hold.mp4",
   "still": "hold.webp"
  },
  "legacy": {
   "clip": "legacy.mp4",
   "still": "legacy.webp"
  },
  "lens": {
   "clip": "lens.mp4",
   "still": "lens.webp"
  },
  "local": {
   "clip": "local.mp4",
   "still": "local.webp"
  },
  "many": {
   "clip": "many.mp4",
   "still": "many.webp"
  },
  "north": {
   "clip": "north.mp4",
   "still": "north.webp"
  },
  "notes": {
   "clip": "notes.mp4",
   "still": "notes.webp"
  },
  "open": {
   "clip": "open.mp4",
   "still": "open.webp"
  },
  "package": {
   "clip": "package.mp4",
   "still": "package.webp"
  },
  "processor": {
   "clip": "processor.mp4",
   "still": "processor.webp"
  },
  "restore": {
   "clip": "restore.mp4",
   "still": "restore.webp"
  },
  "restricted": {
   "clip": "restricted.mp4",
   "still": "restricted.webp"
  },
  "robot": {
   "clip": "robot.mp4",
   "still": "robot.webp"
  },
  "route": {
   "clip": "route.mp4",
   "still": "route.webp"
  },
  "sensor": {
   "clip": "sensor.mp4",
   "still": "sensor.webp"
  },
  "server": {
   "clip": "server.mp4",
   "still": "server.webp"
  },
  "south": {
   "clip": "south.mp4",
   "still": "south.webp"
  }
 }
};
