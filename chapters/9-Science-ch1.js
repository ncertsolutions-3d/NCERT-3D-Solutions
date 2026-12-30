(function () {
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || {};

  // Scoped styles injected once (no external CSS frameworks needed)
  if (!document.getElementById("ch1-custom-styles")) {
    var st = document.createElement("style");
    st.id = "ch1-custom-styles";
    st.textContent = [
      ".ch1-ctrl-bar{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:0.45rem;margin:0.75rem 0 0.65rem;padding-bottom:0.15rem;scrollbar-width:none;}",
      ".ch1-ctrl-bar::-webkit-scrollbar{display:none;}",
      ".ch1-mode-btn{flex:1 0 auto;font-size:0.76rem;padding:0.42rem 0.78rem;border-radius:999px;background:var(--chip-bg,rgba(255,255,255,0.07));border:1px solid var(--chip-border,rgba(148,163,184,0.22));color:var(--chip-text,#cbd5e1);font-weight:700;white-space:nowrap;transition:all 0.16s;}",
      ".ch1-mode-btn:hover{background:var(--chip-hover,rgba(99,102,241,0.22));color:var(--text-main,#fff);}",
      ".ch1-mode-btn.active{background:linear-gradient(90deg,#4f46e5,#0891b2);border-color:transparent;color:#fff;}",
      ".ch1-caption{font-size:0.81rem;color:var(--caption-text,#bae6fd);background:var(--caption-bg,rgba(6,182,212,0.1));border:1px solid var(--caption-border,rgba(34,211,238,0.22));padding:0.58rem 0.85rem;border-radius:0.75rem;line-height:1.45;}",
      ".ch1-intro{padding:1.25rem;margin-bottom:1.15rem;border:1px solid var(--intro-border,rgba(99,102,241,0.32));background:var(--intro-bg,linear-gradient(135deg,rgba(30,41,82,0.85),rgba(15,23,42,0.88)));}",
      ".ch1-intro h2{font-size:1.18rem;font-weight:800;color:var(--text-main,#fff);margin-bottom:0.45rem;}",
      ".ch1-intro p{font-size:0.89rem;color:var(--text-body,#e2e8f0);margin-bottom:0.65rem;line-height:1.6;}",
      ".ch1-ul{margin:0.35rem 0 0.75rem 1.2rem;display:flex;flex-direction:column;gap:0.38rem;}",
      ".ch1-ul li{font-size:0.88rem;color:var(--text-body,#e2e8f0);line-height:1.55;}",
      ".ch1-jump{display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.7rem;}",
      ".ch1-jump a{font-size:0.73rem;padding:0.3rem 0.65rem;border-radius:0.55rem;background:var(--surface-card,rgba(255,255,255,0.07));border:1px solid var(--border-subtle,rgba(255,255,255,0.12));color:var(--accent-indigo,#c7d2fe);text-decoration:none;font-weight:700;transition:all 0.15s;}",
      ".ch1-jump a:hover{background:var(--hero-badge-bg,rgba(99,102,241,0.3));border-color:var(--border-strong,#818cf8);}",
      ".ch1-qcard{padding:1.2rem;margin-bottom:1.1rem;scroll-margin-top:4.8rem;}",
      ".ch1-badge{display:inline-block;font-size:0.68rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;padding:0.22rem 0.62rem;border-radius:999px;margin-bottom:0.45rem;}",
      ".b-ex{background:rgba(99,102,241,0.22);color:#c7d2fe;border:1px solid rgba(129,140,248,0.35);}",
      ".b-act{background:rgba(16,185,129,0.2);color:#6ee7b7;border:1px solid rgba(52,211,153,0.35);}",
      ".b-cur{background:rgba(245,158,11,0.2);color:#fde68a;border:1px solid rgba(251,191,36,0.35);}",
      ".b-pp{background:rgba(236,72,153,0.2);color:#fbcfe8;border:1px solid rgba(244,114,182,0.35);}",
      ".b-rtg{background:rgba(6,182,212,0.2);color:#a5f3fc;border:1px solid rgba(34,211,238,0.35);}",
      "[data-theme='light'] .b-ex{background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;}",
      "[data-theme='light'] .b-act{background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;}",
      "[data-theme='light'] .b-cur{background:#fffbeb;color:#b45309;border:1px solid #fcd34d;}",
      "[data-theme='light'] .b-pp{background:#fdf2f8;color:#be185d;border:1px solid #fbcfe8;}",
      "[data-theme='light'] .b-rtg{background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;}",
      ".ch1-qtitle{font-size:1.06rem;font-weight:800;color:var(--text-main,#fff);margin-bottom:0.4rem;}",
      ".ch1-qtext{font-size:0.87rem;color:var(--text-soft,#cbd5e1);background:var(--qtext-bg,rgba(255,255,255,0.04));border-left:3px solid #4f46e5;padding:0.55rem 0.78rem;border-radius:0 0.55rem 0.55rem 0;margin-bottom:0.8rem;}",
      ".ch1-subh{font-size:0.84rem;font-weight:800;color:var(--accent-cyan,#67e8f9);text-decoration:underline;text-underline-offset:4px;margin:0.75rem 0 0.35rem;display:inline-block;}",
      ".ch1-real{margin-top:0.75rem;padding:0.68rem 0.88rem;border-radius:0.7rem;background:var(--real-bg,rgba(16,185,129,0.1));border:1px solid var(--real-border,rgba(52,211,153,0.28));font-size:0.85rem;color:var(--real-text,#d1fae5);line-height:1.5;}",
      ".ch1-real strong{color:var(--real-strong,#6ee7b7);}",
      ".ch1-3d-wrap{margin-top:0.9rem;padding-top:0.8rem;border-top:1px dashed var(--border-subtle,rgba(148,163,184,0.22));}",
      ".ch1-3d-btn{font-size:0.78rem;font-weight:700;padding:0.48rem 0.92rem;border-radius:0.65rem;background:linear-gradient(90deg,#4f46e5,#0891b2);border:1px solid transparent;color:#fff;display:inline-flex;align-items:center;gap:0.4rem;box-shadow:0 4px 12px -4px rgba(79,70,229,0.35);}",
      ".ch1-3d-btn:hover{filter:brightness(1.08);}",
      ".ch1-3d-label{font-size:0.74rem;color:var(--text-muted,#94a3b8);margin-left:0.55rem;font-weight:500;}",
      ".ch1-stage{margin-top:0.7rem;border-radius:0.85rem;background:var(--stage-bg,rgba(2,6,23,0.78));border:1px solid var(--stage-border,rgba(148,163,184,0.2));padding:0.75rem;}",
      ".ch1-canvas-box{width:100%;height:220px;border-radius:0.65rem;overflow:hidden;touch-action:none;cursor:grab;background:radial-gradient(circle at center,#0f172a 0%,#020617 100%);}",
      ".ch1-canvas-box:active{cursor:grabbing;}",
      ".ch1-drag-hint{font-size:0.69rem;color:var(--text-muted,#64748b);text-align:right;margin-top:0.28rem;font-weight:600;}",
      ".ch1-ui{margin-top:0.65rem;display:flex;flex-direction:column;gap:0.5rem;font-size:0.81rem;color:var(--text-body,#cbd5e1);}",
      ".ch1-row{display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;}",
      ".ch1-slider{accent-color:#0284c7;flex:1;min-width:110px;}",
      ".ch1-stat{font-size:0.8rem;font-weight:600;color:var(--stat-text,#fde68a);background:var(--stat-bg,rgba(245,158,11,0.12));border:1px solid var(--stat-border,rgba(251,191,36,0.25));padding:0.46rem 0.72rem;border-radius:0.58rem;}",
      ".ch1-ok-txt{color:var(--ok-text,#6ee7b7);font-weight:700;}",
      ".ch1-bad-txt{color:var(--bad-text,#fda4af);font-weight:700;}",
      ".ch1-quiz-chip{font-size:0.76rem;font-weight:600;padding:0.36rem 0.72rem;border-radius:999px;background:var(--chip-bg,rgba(255,255,255,0.08));border:1px solid var(--chip-border,rgba(255,255,255,0.18));color:var(--chip-text,#e2e8f0);}",
      ".ch1-quiz-chip.ok{background:#d1fae5;border-color:#10b981;color:#065f46;}",
      ".ch1-quiz-chip.no{background:#ffe4e6;border-color:#f43f5e;color:#9f1239;}",
      "[data-theme='dark'] .ch1-quiz-chip.ok{background:rgba(16,185,129,0.25);border-color:#34d399;color:#a7f3d0;}",
      "[data-theme='dark'] .ch1-quiz-chip.no{background:rgba(244,63,94,0.25);border-color:#fb7185;color:#fecdd3;}"
    ].join("");
    document.head.appendChild(st);
  }

  // Track active question 3D canvas so mobile phones never hit WebGL limits
  var activeSubCleanup = null;
  var activeSubId = null;
  var topModeSetter = null;

  // Reusable 3D scene factory with smooth mouse + touch drag rotation
  function createScene(container, THREE, camZ) {
    var w = container.clientWidth || 300;
    var h = container.clientHeight || 210;
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 0.5, camZ || 5);
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    var p1 = new THREE.PointLight(0x38bdf8, 1.8, 30);
    p1.position.set(5, 6, 6);
    var p2 = new THREE.PointLight(0xa855f7, 1.2, 30);
    p2.position.set(-5, -3, 4);
    scene.add(p1, p2);

    var root = new THREE.Group();
    scene.add(root);

    var dragging = false, px = 0, py = 0, animId = null, onFrame = null;
    function start(x, y) { dragging = true; px = x; py = y; }
    function move(x, y) {
      if (!dragging) return;
      root.rotation.y += (x - px) * 0.012;
      root.rotation.x = Math.max(-1.1, Math.min(1.1, root.rotation.x + (y - py) * 0.01));
      px = x; py = y;
    }
    function end() { dragging = false; }

    var onDown = function (e) { start(e.clientX, e.clientY); };
    var onMove = function (e) { move(e.clientX, e.clientY); };
    var onTStart = function (e) { if (e.touches[0]) start(e.touches[0].clientX, e.touches[0].clientY); };
    var onTMove = function (e) { if (e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY); };

    renderer.domElement.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", end);
    renderer.domElement.addEventListener("touchstart", onTStart, { passive: true });
    renderer.domElement.addEventListener("touchmove", onTMove, { passive: true });
    renderer.domElement.addEventListener("touchend", end);

    var disposed = false;
    function dispose() {
      if (disposed) return;
      disposed = true;
      if (animId) cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", end);
      renderer.domElement.removeEventListener("touchstart", onTStart);
      renderer.domElement.removeEventListener("touchmove", onTMove);
      renderer.domElement.removeEventListener("touchend", end);
      renderer.dispose();
      if (container) container.innerHTML = "";
    }

    var clock = new THREE.Clock();
    function loop() {
      if (disposed || !container.isConnected) { dispose(); return; }
      animId = requestAnimationFrame(loop);
      var dt = Math.min(clock.getDelta(), 0.05);
      var t = clock.elapsedTime;
      if (onFrame) onFrame(t, dt, dragging);
      renderer.render(scene, camera);
    }
    loop();

    return {
      scene: scene,
      camera: camera,
      root: root,
      setFrame: function (fn) { onFrame = fn; },
      dispose: dispose
    };
  }

  // ---------- OVERALL CHAPTER 3D MODEL (Top Box — Bold Framing) ----------
  function initOverview3D(el, THREE) {
    var ctx = createScene(el, THREE, 4.35);
    ctx.camera.position.set(0, 0.25, 4.35);
    var root = ctx.root;

    // 1. Magnifying Glass (Left) — Observation
    var magGroup = new THREE.Group();
    var rim = new THREE.Mesh(
      new THREE.TorusGeometry(0.84, 0.1, 18, 52),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.65, roughness: 0.22 })
    );
    var lens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.80, 0.80, 0.07, 36),
      new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.34, roughness: 0.08 })
    );
    lens.rotation.x = Math.PI / 2;
    var handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.13, 1.15, 18),
      new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.38 })
    );
    handle.position.set(0.76, -0.82, 0);
    handle.rotation.z = Math.PI / 4;
    magGroup.add(rim, lens, handle);
    magGroup.position.set(-1.38, 0.22, 0.18);
    root.add(magGroup);

    // 2. Compass (Right) — Direction & Models
    var compGroup = new THREE.Group();
    var base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.88, 0.92, 0.2, 40),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.28 })
    );
    base.rotation.x = Math.PI / 2;
    var dial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.76, 0.22, 40),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55 })
    );
    dial.rotation.x = Math.PI / 2;
    var tickRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.67, 0.025, 10, 40),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, metalness: 0.6 })
    );
    tickRing.position.z = 0.12;
    var needleGroup = new THREE.Group();
    var nRed = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.6, 4), new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0x881337 }));
    nRed.position.y = 0.3;
    var nWht = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.6, 4), new THREE.MeshStandardMaterial({ color: 0xf1f5f9 }));
    nWht.position.y = -0.3;
    nWht.rotation.z = Math.PI;
    var pin = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.8 }));
    needleGroup.add(nRed, nWht, pin);
    needleGroup.position.z = 0.16;
    compGroup.add(base, dial, tickRing, needleGroup);
    compGroup.position.set(1.38, 0.08, 0.18);
    root.add(compGroup);

    // 3. Connected Science Branches Halo (Sweeps cleanly behind/around tools)
    var orbitGroup = new THREE.Group();
    var ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.25, 0.028, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.48 })
    );
    ring.rotation.x = Math.PI / 2.25;
    ring.position.z = -0.35;
    orbitGroup.add(ring);

    var branchColors = [0x38bdf8, 0xc084fc, 0x34d399, 0xfbbf24]; // Physics, Chem, Bio, Earth/Maths
    var orbs = [];
    for (var i = 0; i < 4; i++) {
      var orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.17, 20, 20),
        new THREE.MeshStandardMaterial({ color: branchColors[i], emissive: branchColors[i], emissiveIntensity: 0.45 })
      );
      orbs.push(orb);
      orbitGroup.add(orb);
    }
    root.add(orbitGroup);

    var mode = "all";
    topModeSetter = function (m, btnEl) {
      mode = m;
      document.querySelectorAll(".ch1-top-btn").forEach(function (b) { b.classList.remove("active"); });
      if (btnEl) btnEl.classList.add("active");
      var cap = document.getElementById("ch1-top-caption");
      var texts = {
        all: "<strong>Chapter Theme:</strong> Science combines a <b>Magnifying Glass</b> (careful observation) and a <b>Compass</b> (models &amp; direction) across Physics, Chemistry, Biology, Earth Science &amp; Maths.",
        mag: "<strong>🔍 Observation (Magnifying Glass):</strong> Spot real patterns, measure with standard SI units, and test viral claims with evidence instead of guesswork.",
        comp: "<strong>🧭 Direction (Compass &amp; Models):</strong> Build simplified models, ask testable questions, make smart estimates, and know where ideas apply.",
        branches: "<strong>🔗 Connected Branches:</strong> Cyan = Physics, Purple = Chemistry, Green = Biology, Gold = Earth Science &amp; Maths — real-world problems unite them all!"
      };
      if (cap) cap.innerHTML = texts[m] || texts.all;
    };

    ctx.setFrame(function (t, dt, dragging) {
      if (!dragging) root.rotation.y += (Math.sin(t * 0.45) * 0.28 - root.rotation.y) * 0.018;
      needleGroup.rotation.z = Math.sin(t * 2.0) * 0.34;
      for (var k = 0; k < orbs.length; k++) {
        var ang = t * 0.68 + (k * Math.PI) / 2;
        orbs[k].position.set(Math.cos(ang) * 2.25, Math.sin(ang) * 0.38, Math.sin(ang) * 1.45 - 0.55);
      }
      var sMag = mode === "mag" ? 1.24 : (mode === "all" ? 1.04 : 0.72);
      var sComp = mode === "comp" ? 1.24 : (mode === "all" ? 1.04 : 0.72);
      var sOrb = mode === "branches" ? 1.12 : (mode === "all" ? 1 : 0.8);
      magGroup.scale.setScalar(magGroup.scale.x + (sMag - magGroup.scale.x) * 0.1);
      compGroup.scale.setScalar(compGroup.scale.x + (sComp - compGroup.scale.x) * 0.1);
      orbitGroup.scale.setScalar(orbitGroup.scale.x + (sOrb - orbitGroup.scale.x) * 0.1);
    });

    return function () {
      topModeSetter = null;
      if (activeSubCleanup) { activeSubCleanup(); activeSubCleanup = null; activeSubId = null; }
      ctx.dispose();
    };
  }

  // ---------- 14 DEDICATED PER-QUESTION INTERACTIVE 3D LABS ----------
  var SUB_SCENES = {
    // Q1: Cricket Shot Model
    q1: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row"><span>Hit Speed: <b id="q1-spv">28</b> m/s</span><input id="q1-sp" class="ch1-slider" type="range" min="18" max="36" value="28"></div>' +
        '<div class="ch1-row"><span>Hit Angle: <b id="q1-anv">42</b>°</span><input id="q1-an" class="ch1-slider" type="range" min="20" max="65" value="42"></div>' +
        '<div class="ch1-row"><button id="q1-drag" class="ch1-mode-btn">Air Resistance: OFF (Simple Model)</button></div>' +
        '<div id="q1-out" class="ch1-stat"></div>';

      var ctx = createScene(box, THREE, 6.5);
      ctx.camera.position.set(0, 1.8, 6.5);
      var root = ctx.root;

      // Ground + boundary ring
      var pitch = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.08, 36), new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.9 }));
      pitch.position.y = -1.0;
      var rope = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.04, 10, 60), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      rope.rotation.x = Math.PI / 2;
      rope.position.y = -0.94;
      root.add(pitch, rope);

      var ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d }));
      root.add(ball);

      var lineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
      var trail = new THREE.Line(new THREE.BufferGeometry(), lineMat);
      root.add(trail);

      var speed = 28, angle = 42, airDrag = false, pts = [], maxDist = 0;

      function rebuild() {
        var rad = (angle * Math.PI) / 180;
        var vx = speed * Math.cos(rad);
        var vy = speed * Math.sin(rad);
        var x = 0, y = 0, dt = 0.08;
        pts = [];
        for (var i = 0; i < 120; i++) {
          pts.push(new THREE.Vector3(-2.3 + x * 0.068, -0.88 + y * 0.068, 0));
          if (airDrag) { vx *= 0.978; vy = vy * 0.985 - 9.8 * dt; }
          else { vy -= 9.8 * dt; }
          x += vx * dt;
          y += vy * dt;
          if (y < 0 && i > 2) break;
        }
        maxDist = Math.round(x);
        trail.geometry.dispose();
        trail.geometry = new THREE.BufferGeometry().setFromPoints(pts);
        var isSix = maxDist >= 68;
        document.getElementById("q1-out").innerHTML =
          "Predicted distance: <b>" + maxDist + " m</b> (Boundary: 68 m) → " +
          (isSix ? "<span class='ch1-ok-txt'>🏏 SIX! Clears the boundary!</span>" : "<span class='ch1-bad-txt'>Drops short — increase speed or adjust angle.</span>");
      }

      document.getElementById("q1-sp").oninput = function (e) { speed = Number(e.target.value); document.getElementById("q1-spv").textContent = speed; rebuild(); };
      document.getElementById("q1-an").oninput = function (e) { angle = Number(e.target.value); document.getElementById("q1-anv").textContent = angle; rebuild(); };
      document.getElementById("q1-drag").onclick = function (e) {
        airDrag = !airDrag;
        e.target.textContent = airDrag ? "Air Resistance: ON (Detailed Model)" : "Air Resistance: OFF (Simple Model)";
        e.target.classList.toggle("active", airDrag);
        rebuild();
      };
      rebuild();

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.22;
        if (pts.length > 1) {
          var idx = Math.floor((t * 24) % pts.length);
          ball.position.copy(pts[idx]);
        }
      });
      return ctx.dispose;
    },

    // Q2: Bicycle Model (Keep / Ignore)
    q2: function (box, ui, THREE) {
      var items = [
        { txt: "Road distance", keep: true },
        { txt: "Cycle paint colour", keep: false },
        { txt: "Traffic light stops", keep: true },
        { txt: "School bag colour", keep: false },
        { txt: "Uphill road slope", keep: true }
      ];
      ui.innerHTML =
        '<div>Tap each detail to check if a simple travel-time model should <b>Keep</b> it:</div>' +
        '<div class="ch1-row" id="q2-chips">' +
        items.map(function (it, idx) { return '<button class="ch1-quiz-chip" data-i="' + idx + '">' + it.txt + '</button>'; }).join("") +
        '</div><div id="q2-out" class="ch1-stat">Tap any chip above to test your model!</div>';

      var ctx = createScene(box, THREE, 5.2);
      var root = ctx.root;
      var road = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.14, 0.9), new THREE.MeshStandardMaterial({ color: 0x334155 }));
      road.rotation.z = 0.18;
      road.position.y = -0.35;
      root.add(road);

      // Simple bicycle model (2 wheels + rider dot)
      var bike = new THREE.Group();
      var w1 = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 10, 24), new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
      var w2 = w1.clone();
      w1.position.x = -0.35; w2.position.x = 0.35;
      var body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.08), new THREE.MeshStandardMaterial({ color: 0x34d399 }));
      body.position.y = 0.18;
      var rider = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), new THREE.MeshStandardMaterial({ color: 0xfbbf24 }));
      rider.position.y = 0.45;
      bike.add(w1, w2, body, rider);
      bike.rotation.z = 0.18;
      root.add(bike);

      // Home marker at top of slope
      var home = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.45, 4), new THREE.MeshStandardMaterial({ color: 0xf472b6 }));
      home.position.set(1.85, 0.32, 0);
      root.add(home);

      document.getElementById("q2-chips").onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        var it = items[Number(b.getAttribute("data-i"))];
        b.classList.remove("ok", "no");
        b.classList.add(it.keep ? "ok" : "no");
        document.getElementById("q2-out").innerHTML = it.keep
          ? "<b>✓ KEEP (" + it.txt + "):</b> Directly changes how long your ride takes!"
          : "<b>✕ IGNORE (" + it.txt + "):</b> Doesn't change travel time — skipping it keeps the model fast and simple.";
      };

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.2;
        var p = ((t * 0.45) % 1) * 3.4 - 1.7;
        bike.position.set(p, -0.05 + p * Math.tan(0.18), 0);
      });
      return ctx.dispose;
    },

    // Q3: Speed of Light c around Earth
    q3: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row"><button id="q3-fire" class="ch1-mode-btn active">⚡ Fire 1-Second Light Pulse</button><span id="q3-laps">Laps around Earth: <b>0.0 / 7.5</b></span></div>' +
        '<div class="ch1-stat">c = 299,792,458 m/s (Latin <i>celeritas</i>) ≈ <b>7.5 trips around Earth in 1 second!</b></div>';

      var ctx = createScene(box, THREE, 4.6);
      var root = ctx.root;
      var earth = new THREE.Mesh(
        new THREE.SphereGeometry(1.15, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.55, metalness: 0.1 })
      );
      var land = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.17, 1),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, wireframe: true, transparent: true, opacity: 0.35 })
      );
      var orbit = new THREE.Mesh(
        new THREE.TorusGeometry(1.42, 0.02, 10, 80),
        new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.4 })
      );
      orbit.rotation.x = Math.PI / 2;
      var photon = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xfef08a })
      );
      root.add(earth, land, orbit, photon);

      var pulseTimer = 0, running = true;
      document.getElementById("q3-fire").onclick = function () { pulseTimer = 0; running = true; };

      ctx.setFrame(function (t, dt, dragging) {
        earth.rotation.y += dt * 0.35;
        land.rotation.y += dt * 0.35;
        if (!dragging) root.rotation.y += dt * 0.12;
        if (running) {
          pulseTimer += dt;
          if (pulseTimer >= 3.0) { pulseTimer = 3.0; running = false; } // Slowed 3x so eyes can watch 7.5 laps!
        }
        var laps = (pulseTimer / 3.0) * 7.5;
        var ang = laps * Math.PI * 2;
        photon.position.set(Math.cos(ang) * 1.42, 0, Math.sin(ang) * 1.42);
        var elL = document.getElementById("q3-laps");
        if (elL) elL.innerHTML = "Laps in 1 sec (slow-mo): <b>" + laps.toFixed(1) + " / 7.5</b>";
      });
      return ctx.dispose;
    },

    // Q4: Airplane Fuel kg vs lb
    q4: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row"><button id="q4-kg" class="ch1-mode-btn active">Standard SI: kg/L (Safe)</button><button id="q4-lb" class="ch1-mode-btn">Mixed Unit: lb/L (Error!)</button></div>' +
        '<div id="q4-out" class="ch1-stat">✓ Correct SI units (kg): <b>22,300 kg loaded (100% needed fuel)</b> — safe flight!</div>';

      var ctx = createScene(box, THREE, 4.8);
      var root = ctx.root;

      // Tank glass shell
      var shell = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 0.95, 2.2, 28),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.22 })
      );
      var fuelMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x064e3b });
      var fuel = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 2.0, 28), fuelMat);
      var reqRing = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.03, 10, 40), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      reqRing.rotation.x = Math.PI / 2;
      reqRing.position.y = 0.98;
      root.add(shell, fuel, reqRing);

      var targetFill = 1.0, curFill = 1.0;
      document.getElementById("q4-kg").onclick = function () {
        targetFill = 1.0;
        fuelMat.color.setHex(0x10b981);
        document.getElementById("q4-kg").classList.add("active");
        document.getElementById("q4-lb").classList.remove("active");
        document.getElementById("q4-out").innerHTML = "✓ Correct SI units (kg): <b>22,300 kg loaded (100% required fuel)</b> — safe flight!";
      };
      document.getElementById("q4-lb").onclick = function () {
        targetFill = 0.45;
        fuelMat.color.setHex(0xf43f5e);
        document.getElementById("q4-lb").classList.add("active");
        document.getElementById("q4-kg").classList.remove("active");
        document.getElementById("q4-out").innerHTML = "⚠ Unit mix-up (lb instead of kg): <b>~15,000 litres short!</b> Tank drops below half — engine flameout risk!";
      };

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.35;
        curFill += (targetFill - curFill) * 0.08;
        fuel.scale.y = curFill;
        fuel.position.y = -1.0 + curFill;
      });
      return ctx.dispose;
    },

    // Q5: Standard 1 kg Pan Balance
    q5: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row"><button id="q5-sub" class="ch1-mode-btn">− Remove Apple</button><button id="q5-add" class="ch1-mode-btn active">+ Add Apple (200 g)</button></div>' +
        '<div id="q5-out" class="ch1-stat">Apples: <b>3 (600 g)</b> vs Standard Weight: <b>1 kg (1000 g)</b> — Add 2 more apples!</div>';

      var ctx = createScene(box, THREE, 5.2);
      var root = ctx.root;

      var pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 1.8, 16), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6 }));
      pillar.position.y = -0.3;
      var base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.8), new THREE.MeshStandardMaterial({ color: 0x475569 }));
      base.position.y = -1.2;
      root.add(pillar, base);

      var beamGroup = new THREE.Group();
      beamGroup.position.y = 0.55;
      var beam = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 0.12), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.5 }));
      var panL = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.45, 0.1, 20), new THREE.MeshStandardMaterial({ color: 0x64748b }));
      panL.position.set(-1.35, -0.55, 0);
      var panR = panL.clone();
      panR.position.x = 1.35;

      // Standard 1 kg metal weight on left
      var kgBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.42, 8), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.7, roughness: 0.2 }));
      kgBlock.position.set(-1.35, -0.3, 0);

      // Up to 7 apples on right pan
      var apples = [];
      var offsets = [[-0.18, 0], [0.18, 0], [0, 0.18], [0, -0.18], [-0.14, 0.16], [0.14, -0.16], [0, 0]];
      for (var i = 0; i < 7; i++) {
        var ap = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
        ap.position.set(1.35 + offsets[i][0], -0.38 + (i >= 5 ? 0.22 : 0), offsets[i][1]);
        apples.push(ap);
        beamGroup.add(ap);
      }
      beamGroup.add(beam, panL, panR, kgBlock);
      root.add(beamGroup);

      var count = 3;
      function sync() {
        for (var k = 0; k < apples.length; k++) apples[k].visible = k < count;
        var g = count * 200;
        var msg = g === 1000
          ? "⚖️ <b>PERFECT BALANCE!</b> 5 apples = <b>1000 g (1 kg)</b> — same standard everywhere in India!"
          : "Apples: <b>" + count + " (" + g + " g)</b> vs Standard Weight: <b>1000 g (1 kg)</b> — " + (g < 1000 ? "too light, add more!" : "too heavy, remove some!");
        document.getElementById("q5-out").innerHTML = msg;
      }
      document.getElementById("q5-add").onclick = function () { if (count < 7) { count++; sync(); } };
      document.getElementById("q5-sub").onclick = function () { if (count > 0) { count--; sync(); } };
      sync();

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.18;
        var targetTilt = Math.max(-0.32, Math.min(0.32, (5 - count) * 0.08));
        beamGroup.rotation.z += (targetTilt - beamGroup.rotation.z) * 0.1;
      });
      return ctx.dispose;
    },

    // Q6: Evidence vs Guesswork Scale + Mini Quiz
    q6: function (box, ui, THREE) {
      ui.innerHTML =
        '<div>Quick check — tap to classify:</div>' +
        '<div class="ch1-row"><button id="q6-b1" class="ch1-quiz-chip">"My lucky shirt will make India win"</button><button id="q6-b2" class="ch1-quiz-chip">"Dew + spin pitch favours chasing team"</button></div>' +
        '<div id="q6-out" class="ch1-stat">Compare a light <b>Guess</b> block against heavy <b>Evidence</b> blocks on the 3D scale!</div>';

      var ctx = createScene(box, THREE, 5.2);
      var root = ctx.root;
      var beam = new THREE.Group();
      var bar = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 0.16), new THREE.MeshStandardMaterial({ color: 0x818cf8 }));
      var guessBlk = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), new THREE.MeshStandardMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.7 }));
      guessBlk.position.set(-1.25, 0.3, 0);
      var evBlk = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.35 }));
      evBlk.position.set(1.25, 0.45, 0);
      beam.add(bar, guessBlk, evBlk);
      var pivot = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.8, 4), new THREE.MeshStandardMaterial({ color: 0x64748b }));
      pivot.position.y = -0.45;
      root.add(pivot, beam);

      var tilt = -0.24;
      document.getElementById("q6-b1").onclick = function (e) {
        e.target.classList.add("no");
        tilt = 0.05;
        document.getElementById("q6-out").innerHTML = "<b>Guesswork!</b> Lucky charms have zero measurable effect on match outcomes.";
      };
      document.getElementById("q6-b2").onclick = function (e) {
        e.target.classList.add("ok");
        tilt = -0.28;
        document.getElementById("q6-out").innerHTML = "<b>Scientific Prediction!</b> Uses measurable pitch, weather, and past match data.";
      };

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.22;
        beam.rotation.z += (tilt - beam.rotation.z) * 0.08;
      });
      return ctx.dispose;
    },

    // Q7: Testable Weather Station (Rain Predictor)
    q7: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row"><span>Humidity: <b id="q7-hv">85</b>%</span><input id="q7-h" class="ch1-slider" type="range" min="30" max="100" value="85"></div>' +
        '<div class="ch1-row"><span>Temp Drop: <b id="q7-tv">4</b>°C</span><input id="q7-t" class="ch1-slider" type="range" min="0" max="8" value="4"></div>' +
        '<div id="q7-out" class="ch1-stat"></div>';

      var ctx = createScene(box, THREE, 5.2);
      var root = ctx.root;

      // Cloud made of soft spheres
      var cloud = new THREE.Group();
      var cMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
      [[-0.6, 0, 0], [0, 0.22, 0], [0.65, 0, 0], [0.25, -0.05, 0.3]].forEach(function (p) {
        var s = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 16), cMat);
        s.position.set(p[0], 0.85 + p[1], p[2]);
        cloud.add(s);
      });
      root.add(cloud);

      // Raindrops
      var drops = [];
      for (var i = 0; i < 24; i++) {
        var d = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 6), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        d.position.set((Math.random() - 0.5) * 1.8, Math.random() * 1.6 - 0.9, (Math.random() - 0.5) * 0.7);
        drops.push(d);
        root.add(d);
      }

      var hum = 85, tDrop = 4, raining = true;
      function upd() {
        raining = hum >= 80 && tDrop >= 3;
        cMat.color.setHex(raining ? 0x334155 : 0x94a3b8);
        document.getElementById("q7-out").innerHTML = raining
          ? "🌧️ <b>High Rain Chance!</b> Humidity ≥ 80% & temperature dropping matches past rain patterns."
          : "⛅ <b>Low Rain Chance:</b> Dark clouds alone aren't enough — humidity or cooling is too low.";
      }
      document.getElementById("q7-h").oninput = function (e) { hum = Number(e.target.value); document.getElementById("q7-hv").textContent = hum; upd(); };
      document.getElementById("q7-t").oninput = function (e) { tDrop = Number(e.target.value); document.getElementById("q7-tv").textContent = tDrop; upd(); };
      upd();

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.2;
        for (var k = 0; k < drops.length; k++) {
          drops[k].visible = raining;
          if (raining) {
            drops[k].position.y -= dt * 3.2;
            if (drops[k].position.y < -1.1) drops[k].position.y = 0.7;
          }
        }
      });
      return ctx.dispose;
    },

    // Q8: Diverging Weather Trails (Chaos / Forecast Days)
    q8: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row"><span>Forecast Horizon: <b>Day <span id="q8-dv">1</span></b></span><input id="q8-d" class="ch1-slider" type="range" min="1" max="7" value="1"></div>' +
        '<div id="q8-out" class="ch1-stat"></div>';

      var ctx = createScene(box, THREE, 5.4);
      var root = ctx.root;

      var line1 = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x38bdf8 }));
      var line2 = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xf472b6 }));
      var p1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      var p2 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), new THREE.MeshBasicMaterial({ color: 0xf472b6 }));
      root.add(line1, line2, p1, p2);

      var day = 1;
      function rebuild() {
        var aPts = [], bPts = [];
        var steps = day * 8;
        for (var i = 0; i <= steps; i++) {
          var u = i / 56;
          var x = -2.0 + u * 4.0;
          var spread = Math.pow(u, 2.1) * 1.45;
          aPts.push(new THREE.Vector3(x, Math.sin(u * 6) * 0.35 + spread, Math.cos(u * 5) * 0.25));
          bPts.push(new THREE.Vector3(x, Math.sin(u * 6) * 0.35 - spread, -Math.cos(u * 5) * 0.25));
        }
        line1.geometry.dispose(); line2.geometry.dispose();
        line1.geometry = new THREE.BufferGeometry().setFromPoints(aPts);
        line2.geometry = new THREE.BufferGeometry().setFromPoints(bPts);
        p1.position.copy(aPts[aPts.length - 1]);
        p2.position.copy(bPts[bPts.length - 1]);
        var acc = Math.max(25, 96 - (day - 1) * 11);
        document.getElementById("q8-out").innerHTML =
          "<b>Day " + day + " Reliability: ~" + acc + "%</b> — " +
          (day <= 2 ? "Both paths stay very close → reliable forecast!" : "Tiny early differences grow huge → forecast becomes uncertain!");
      }
      document.getElementById("q8-d").oninput = function (e) { day = Number(e.target.value); document.getElementById("q8-dv").textContent = day; rebuild(); };
      rebuild();

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.24;
      });
      return ctx.dispose;
    },

    // Q9: Solar Eclipse Shadow Model
    q9: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row"><span>Slide Moon Position:</span><input id="q9-m" class="ch1-slider" type="range" min="-100" max="100" value="0"></div>' +
        '<div id="q9-out" class="ch1-stat">🌑 <b>Total Alignment:</b> Only the Moon\'s shadow touches Earth — zero harmful rays or food changes!</div>';

      var ctx = createScene(box, THREE, 6.2);
      var root = ctx.root;

      var sun = new THREE.Mesh(new THREE.SphereGeometry(0.85, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      sun.position.x = -2.1;
      var earth = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 24), new THREE.MeshStandardMaterial({ color: 0x2563eb }));
      earth.position.x = 2.0;

      var moonGroup = new THREE.Group();
      var moon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 20), new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }));
      var shadowCone = new THREE.Mesh(
        new THREE.ConeGeometry(0.25, 1.85, 20, 1, true),
        new THREE.MeshBasicMaterial({ color: 0x020617, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
      );
      shadowCone.rotation.z = -Math.PI / 2;
      shadowCone.position.x = 0.92;
      moonGroup.add(moon, shadowCone);
      moonGroup.position.set(0.2, 0, 0);
      root.add(sun, moonGroup, earth);

      document.getElementById("q9-m").oninput = function (e) {
        var v = Number(e.target.value) / 100;
        moonGroup.position.y = v * 1.15;
        var aligned = Math.abs(v) < 0.2;
        document.getElementById("q9-out").innerHTML = aligned
          ? "🌑 <b>Eclipse Alignment:</b> Purely a shadow falling on Earth — your food stays 100% safe!"
          : "☀️ <b>No Eclipse:</b> Moon's shadow misses Earth — sunlight shines normally.";
      };

      ctx.setFrame(function (t, dt, dragging) {
        earth.rotation.y += dt * 0.4;
        if (!dragging) root.rotation.y += dt * 0.14;
      });
      return ctx.dispose;
    },

    // Q10: Monthly Rice Sacks Estimator
    q10: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row"><span>Family Size: <b id="q10-fv">4</b> people</span><input id="q10-f" class="ch1-slider" type="range" min="1" max="8" value="4"></div>' +
        '<div id="q10-out" class="ch1-stat"></div>';

      var ctx = createScene(box, THREE, 5.4);
      var root = ctx.root;

      var sacks = [];
      for (var i = 0; i < 6; i++) {
        var s = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 0.36, 0.62),
          new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xd97706 : 0xb45309, roughness: 0.85 })
        );
        var col = i % 2, row = Math.floor(i / 2);
        s.position.set(col === 0 ? -0.58 : 0.58, -0.75 + row * 0.42, 0);
        sacks.push(s);
        root.add(s);
      }

      function upd(fam) {
        var kg = fam * 18; // 0.6 kg/day * 30 days = 18 kg per person/month
        var nSacks = Math.max(1, Math.min(6, Math.round(kg / 25)));
        for (var k = 0; k < sacks.length; k++) sacks[k].visible = k < nSacks;
        document.getElementById("q10-out").innerHTML =
          "<b>" + fam + " people × 18 kg/month = " + kg + " kg</b> → roughly <b>" + (kg / 25).toFixed(1) + " sacks</b> (25 kg each)!";
      }
      document.getElementById("q10-f").oninput = function (e) {
        var f = Number(e.target.value);
        document.getElementById("q10-fv").textContent = f;
        upd(f);
      };
      upd(4);

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.28;
      });
      return ctx.dispose;
    },

    // Q11: Breathing Air Volume vs Water Tank
    q11: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row"><button id="q11-rest" class="ch1-mode-btn active">😌 At Rest (~14 breaths/min)</button><button id="q11-run" class="ch1-mode-btn">🏃 Running (~32 breaths/min)</button></div>' +
        '<div id="q11-out" class="ch1-stat">~<b>10,000 litres/day</b> — enough to fill <b>10 rooftop 1,000 L water tanks</b>!</div>';

      var ctx = createScene(box, THREE, 5.2);
      var root = ctx.root;

      // Breathing balloon/lung sphere (left)
      var balloon = new THREE.Mesh(
        new THREE.SphereGeometry(0.75, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, transparent: true, opacity: 0.85 })
      );
      balloon.position.x = -1.1;

      // Rooftop 1,000 L tank reference (right)
      var tank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.65, 1.45, 24),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
      );
      var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.14, 16), new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
      cap.position.y = 0.78;
      var tankGroup = new THREE.Group();
      tankGroup.add(tank, cap);
      tankGroup.position.x = 1.15;
      root.add(balloon, tankGroup);

      var speed = 2.2;
      document.getElementById("q11-rest").onclick = function () {
        speed = 2.2;
        document.getElementById("q11-rest").classList.add("active");
        document.getElementById("q11-run").classList.remove("active");
        document.getElementById("q11-out").innerHTML = "At rest: ~<b>10,000 litres/day</b> ≈ <b>10 rooftop 1,000 L water tanks</b>!";
      };
      document.getElementById("q11-run").onclick = function () {
        speed = 5.4;
        document.getElementById("q11-run").classList.add("active");
        document.getElementById("q11-rest").classList.remove("active");
        document.getElementById("q11-out").innerHTML = "While running: breathing rate more than doubles — over <b>23,000 litres/day</b> rate!";
      };

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.22;
        var s = 0.82 + Math.sin(t * speed) * 0.22;
        balloon.scale.setScalar(s);
      });
      return ctx.dispose;
    },

    // Q12: Approximate vs Exact Sorting Game
    q12: function (box, ui, THREE) {
      var cards = [
        { txt: "Pinch of salt in Maggi", exact: false },
        { txt: "Baby's medicine dose", exact: true },
        { txt: "Cash for a school fair", exact: false },
        { txt: "UPI PIN / Train time", exact: true }
      ];
      ui.innerHTML =
        '<div>Tap each case to check — <b>Rough OK</b> or <b>Must Be Exact</b>?</div>' +
        '<div class="ch1-row" id="q12-chips">' +
        cards.map(function (c, i) { return '<button class="ch1-quiz-chip" data-i="' + i + '">' + c.txt + '</button>'; }).join("") +
        '</div><div id="q12-out" class="ch1-stat">Left: rough kitchen cup (approximate) • Right: digital precision scale (exact).</div>';

      var ctx = createScene(box, THREE, 5.0);
      var root = ctx.root;

      // Rough cup (left)
      var cup = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.4, 0.9, 18), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.7 }));
      cup.position.set(-1.2, -0.1, 0);

      // Precision digital scale (right)
      var scaleBase = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.22, 1.0), new THREE.MeshStandardMaterial({ color: 0x334155 }));
      var plate = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.08, 24), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.7 }));
      plate.position.y = 0.16;
      var scaleGrp = new THREE.Group();
      scaleGrp.add(scaleBase, plate);
      scaleGrp.position.set(1.15, -0.35, 0);
      root.add(cup, scaleGrp);

      var hi = "both";
      document.getElementById("q12-chips").onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        var c = cards[Number(b.getAttribute("data-i"))];
        b.classList.remove("ok", "no");
        b.classList.add(c.exact ? "ok" : "no");
        hi = c.exact ? "exact" : "approx";
        document.getElementById("q12-out").innerHTML = c.exact
          ? "🎯 <b>MUST BE EXACT (" + c.txt + "):</b> Even a small error causes danger or failure!"
          : "👍 <b>APPROXIMATE IS FINE (" + c.txt + "):</b> A rough estimate saves time and works great.";
      };

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.25;
        var scA = hi === "approx" ? 1.25 : 1;
        var scE = hi === "exact" ? 1.25 : 1;
        cup.scale.setScalar(cup.scale.x + (scA - cup.scale.x) * 0.1);
        scaleGrp.scale.setScalar(scaleGrp.scale.x + (scE - scaleGrp.scale.x) * 0.1);
      });
      return ctx.dispose;
    },

    // Q13: Pressure Cooker Connecting Branches of Science
    q13: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row">' +
        '<button class="ch1-mode-btn active" data-b="phys">Physics</button>' +
        '<button class="ch1-mode-btn" data-b="chem">Chemistry</button>' +
        '<button class="ch1-mode-btn" data-b="bio">Biology</button>' +
        '<button class="ch1-mode-btn" data-b="math">Maths</button>' +
        '</div><div id="q13-out" class="ch1-stat"><b>Physics:</b> Trapped steam raises pressure &amp; boiling point above 100°C!</div>';

      var ctx = createScene(box, THREE, 5.0);
      var root = ctx.root;

      var bodyMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.25 });
      var pot = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.9, 1.3, 32), bodyMat);
      pot.position.y = -0.35;
      var lid = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 0.14, 32), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6 }));
      lid.position.y = 0.34;
      var handle = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.16, 0.2), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
      handle.position.set(1.35, 0.25, 0);
      var whistle = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.34, 16), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.6 }));
      whistle.position.y = 0.58;
      root.add(pot, lid, handle, whistle);

      // Rising steam puffs
      var puffs = [];
      for (var i = 0; i < 10; i++) {
        var pf = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.6 }));
        pf.position.set((Math.random() - 0.5) * 0.2, 0.8 + i * 0.14, (Math.random() - 0.5) * 0.2);
        puffs.push(pf);
        root.add(pf);
      }

      var info = {
        phys: { col: 0x38bdf8, txt: "<b>Physics:</b> Trapped steam builds high pressure, raising water's boiling point above 100°C!" },
        chem: { col: 0xc084fc, txt: "<b>Chemistry:</b> High heat breaks down tough starch &amp; proteins fast; alloy body resists rust." },
        bio: { col: 0x34d399, txt: "<b>Biology:</b> High temperature kills harmful germs and makes dal/rice easier to digest." },
        math: { col: 0xfbbf24, txt: "<b>Maths:</b> Calculates Pressure = Force ÷ Area, safe whistle mass, and cooking time." }
      };

      ui.querySelectorAll("button").forEach(function (btn) {
        btn.onclick = function () {
          ui.querySelectorAll("button").forEach(function (x) { x.classList.remove("active"); });
          btn.classList.add("active");
          var b = info[btn.getAttribute("data-b")];
          whistle.material.color.setHex(b.col);
          document.getElementById("q13-out").innerHTML = b.txt;
        };
      });

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y += dt * 0.3;
        whistle.position.y = 0.58 + Math.abs(Math.sin(t * 7)) * 0.12;
        for (var k = 0; k < puffs.length; k++) {
          puffs[k].position.y += dt * 1.1;
          if (puffs[k].position.y > 1.9) puffs[k].position.y = 0.78;
        }
      });
      return ctx.dispose;
    },

    // Q14: Surgical / N95 Mask Polymer Fibre Mesh
    q14: function (box, ui, THREE) {
      ui.innerHTML =
        '<div class="ch1-row">' +
        '<button class="ch1-mode-btn" data-l="outer">Outer Layer</button>' +
        '<button class="ch1-mode-btn active" data-l="mid">Middle Electrostatic Filter</button>' +
        '<button class="ch1-mode-btn" data-l="inner">Inner Layer</button>' +
        '</div><div id="q14-out" class="ch1-stat"><b>Middle Layer (Physics + Chemistry):</b> Charged polymer fibres grab tiny virus particles like a sticky spiderweb!</div>';

      var ctx = createScene(box, THREE, 4.8);
      var root = ctx.root;

      // Criss-cross 3D polymer fibres
      var fibreMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 });
      for (var i = -3; i <= 3; i++) {
        var f1 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.2, 8), fibreMat);
        f1.position.set(i * 0.42, 0, (i % 2) * 0.12);
        f1.rotation.z = (i % 2 === 0 ? 0.15 : -0.15);
        var f2 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.2, 8), fibreMat);
        f2.rotation.z = Math.PI / 2 + (i % 2 === 0 ? 0.1 : -0.1);
        f2.position.set(0, i * 0.36, -0.08);
        root.add(f1, f2);
      }

      // Virus/droplet spheres approaching and getting trapped on the fibres
      var parts = [];
      for (var p = 0; p < 12; p++) {
        var sp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0x881337 }));
        var startZ = 1.6 + Math.random() * 1.4;
        sp.userData = { sx: (Math.random() - 0.5) * 2.2, sy: (Math.random() - 0.5) * 1.6, z: startZ, stuck: false };
        sp.position.set(sp.userData.sx, sp.userData.sy, startZ);
        parts.push(sp);
        root.add(sp);
      }

      var layers = {
        outer: { col: 0x0ea5e9, txt: "<b>Outer Layer (Chemistry):</b> Water-repelling polymer blocks large cough/sneeze droplets." },
        mid: { col: 0x38bdf8, txt: "<b>Middle Electrostatic Filter (Physics + Chemistry):</b> Charged melt-blown fibres pull in and trap tiny viruses!" },
        inner: { col: 0x34d399, txt: "<b>Inner Layer (Biology + Maths):</b> Soft, breathable layer absorbs moisture while keeping airflow comfortable." }
      };

      ui.querySelectorAll("button").forEach(function (btn) {
        btn.onclick = function () {
          ui.querySelectorAll("button").forEach(function (x) { x.classList.remove("active"); });
          btn.classList.add("active");
          var l = layers[btn.getAttribute("data-l")];
          fibreMat.color.setHex(l.col);
          document.getElementById("q14-out").innerHTML = l.txt;
        };
      });

      ctx.setFrame(function (t, dt, dragging) {
        if (!dragging) root.rotation.y = Math.sin(t * 0.45) * 0.55;
        for (var k = 0; k < parts.length; k++) {
          var u = parts[k].userData;
          u.z -= dt * 0.9;
          if (u.z < 0.08) u.z = 2.0 + Math.random() * 0.8; // Trapped at mesh then new particle arrives
          parts[k].position.set(u.sx + Math.sin(t * 3 + k) * 0.08, u.sy + Math.cos(t * 2.5 + k) * 0.08, u.z);
        }
      });
      return ctx.dispose;
    }
  };

  // Global handlers called by inline buttons inside this chapter
  window.ch1SetTopMode = function (mode, btnEl) {
    if (topModeSetter) topModeSetter(mode, btnEl);
  };

  window.ch1Toggle3D = function (qid, btnEl) {
    var stage = document.getElementById("stage-" + qid);
    if (!stage) return;

    // Close if already open
    if (activeSubId === qid) {
      if (activeSubCleanup) { activeSubCleanup(); activeSubCleanup = null; }
      activeSubId = null;
      stage.classList.add("hidden");
      if (btnEl) btnEl.textContent = "🧊 Open Interactive 3D Visual";
      return;
    }

    // Close any previously open question 3D box
    if (activeSubId) {
      if (activeSubCleanup) { activeSubCleanup(); activeSubCleanup = null; }
      var prevStage = document.getElementById("stage-" + activeSubId);
      var prevBtn = document.getElementById("btn-" + activeSubId);
      if (prevStage) prevStage.classList.add("hidden");
      if (prevBtn) prevBtn.textContent = "🧊 Open Interactive 3D Visual";
      activeSubId = null;
    }

    stage.classList.remove("hidden");
    if (btnEl) btnEl.textContent = "✕ Close 3D Visual";
    activeSubId = qid;

    var canvasBox = document.getElementById("canvas-" + qid);
    var uiBox = document.getElementById("ui-" + qid);
    if (typeof THREE === "undefined") {
      canvasBox.innerHTML = '<div style="padding:1rem;color:#94a3b8;font-size:0.82rem;text-align:center;">3D engine needs an internet connection to load.</div>';
      return;
    }
    if (SUB_SCENES[qid]) {
      activeSubCleanup = SUB_SCENES[qid](canvasBox, uiBox, THREE);
    }
  };

  // Helper to build each question's 3D trigger + container cleanly
  function visualBlock(qid, label) {
    return (
      '<div class="ch1-3d-wrap">' +
        '<button id="btn-' + qid + '" class="ch1-3d-btn" onclick="ch1Toggle3D(\'' + qid + '\', this)">🧊 Open Interactive 3D Visual</button>' +
        '<span class="ch1-3d-label">' + label + '</span>' +
        '<div id="stage-' + qid + '" class="ch1-stage hidden">' +
          '<div id="canvas-' + qid + '" class="ch1-canvas-box"></div>' +
          '<div class="ch1-drag-hint">Drag to rotate 3D model</div>' +
          '<div id="ui-' + qid + '" class="ch1-ui"></div>' +
        '</div>' +
      '</div>'
    );
  }

  var chapterHTML = [
    // Chapter Introduction Card
    '<section class="glass ch1-intro">',
      '<h2>📖 What Is This Chapter About?</h2>',
      '<p>Welcome to secondary science! Instead of making you memorise long definitions, Chapter 1 shows you <strong>how scientists actually think</strong>. Every page in your textbook carries a <strong>magnifying glass</strong> (careful observation) and a <strong>compass</strong> (choosing the right direction and models)—because real exploration is curiosity with a purpose.</p>',
      '<div class="ch1-subh">5 Core Habits You Will Learn Here</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Smart Models:</strong> Real life is messy, so science keeps what matters most and ignores tiny distractions first.</li>',
        '<li><strong>Shared Language &amp; Units:</strong> Clear words, symbols (like <i>c</i>, <i>m</i>, <i>F</i>), and standard SI units (kg, m, s) prevent costly mix-ups worldwide.</li>',
        '<li><strong>Evidence &amp; Predictions:</strong> Scientific laws and theories aren\'t wild guesses—they predict outcomes and get updated whenever new evidence appears.</li>',
        '<li><strong>Quick Estimation:</strong> Making rough estimates helps you spot impossible answers immediately.</li>',
        '<li><strong>Science Without Walls:</strong> Real-world objects—from pressure cookers to face masks—need Physics, Chemistry, Biology, Earth Science, and Maths working together.</li>',
      '</ul>',
      '<div style="font-size:0.75rem;color:var(--text-muted,#94a3b8);font-weight:700;margin-top:0.5rem;">Jump straight to any question:</div>',
      '<div class="ch1-jump">',
        '<a href="#q1">1. Ex 1.1</a><a href="#q2">2. Act 1.1</a><a href="#q3">3. Speed c</a><a href="#q4">4. Fuel Mix-up</a>',
        '<a href="#q5">5. Kilogram</a><a href="#q6">6. P&amp;P 1</a><a href="#q7">7. Ex 1.2</a><a href="#q8">8. Weather</a>',
        '<a href="#q9">9. Eclipse Myth</a><a href="#q10">10. Rice Est.</a><a href="#q11">11. Ex 1.3</a><a href="#q12">12. P&amp;P 2</a>',
        '<a href="#q13">13. P&amp;P 3</a><a href="#q14">14. Face Mask</a>',
      '</div>',
    '</section>',

    // 1. Example 1.1
    '<article id="q1" class="glass ch1-qcard">',
      '<span class="ch1-badge b-ex">Example 1.1</span>',
      '<h3 class="ch1-qtitle">1. A Cricket Shot</h3>',
      '<div class="ch1-qtext">Think of a cricket ball being hit for a six. To make a simple model, what details would you include and what would you ignore?</div>',
      '<div class="ch1-subh">What to Include (Matters Most)</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Speed of the ball:</strong> How hard the batter hits it.</li>',
        '<li><strong>Angle and direction:</strong> How high and in which direction the ball flies.</li>',
        '<li><strong>Mass of the ball:</strong> How heavy the ball is.</li>',
      '</ul>',
      '<div class="ch1-subh">What to Ignore (In a Basic Model)</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Unrelated details:</strong> Bat brand, ball colour, or grass length on the ground.</li>',
        '<li><strong>Tiny effects:</strong> Air resistance, ball spin, and seam stitching (added only later for advanced accuracy).</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> When you toss a crumpled paper ball into a dustbin, your brain only judges <b>how hard</b> and <b>at what angle</b> to throw—not the ink colour on the paper.</div>',
      visualBlock("q1", "3D Cricket Sixer Trajectory Simulator"),
    '</article>',

    // 2. Activity 1.1
    '<article id="q2" class="glass ch1-qcard">',
      '<span class="ch1-badge b-act">Activity 1.1</span>',
      '<h3 class="ch1-qtitle">2. Let Us Model (Bicycle Ride Home)</h3>',
      '<div class="ch1-qtext">You ride a bicycle from school to home and want to model the travel time. What details would you keep, what would you ignore, and why is ignoring details useful?</div>',
      '<div class="ch1-subh">Details to Keep</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Total distance</strong> between school and home.</li>',
        '<li><strong>Average cycling speed</strong> and <strong>major stops</strong> (traffic signals or railway crossings).</li>',
        '<li><strong>Slope of the road</strong> (uphill slows you down; downhill speeds you up).</li>',
      '</ul>',
      '<div class="ch1-subh">Details to Ignore</div>',
      '<ul class="ch1-ul">',
        '<li>Bicycle colour or brand, school bag colour, or the number of trees along the street.</li>',
      '</ul>',
      '<div class="ch1-subh">Why Ignoring Details Helps</div>',
      '<ul class="ch1-ul">',
        '<li>It keeps the model simple so you get a <strong>fast, practical answer</strong> (like "about 15 minutes") without getting stuck in useless details.</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> Google Maps shows roads and traffic to predict your arrival time—it deliberately ignores house colours so the map stays clear.</div>',
      visualBlock("q2", "3D Slope Ride + Keep/Ignore Interactive Quiz"),
    '</article>',

    // 3. Threads of Curiosity: Speed of Light c
    '<article id="q3" class="glass ch1-qcard">',
      '<span class="ch1-badge b-cur">Threads of Curiosity</span>',
      '<h3 class="ch1-qtitle">3. Why Is the Speed of Light Denoted by <i>c</i>?</h3>',
      '<div class="ch1-qtext">Why do scientists use the letter <i>c</i> for the speed of light instead of another letter?</div>',
      '<div class="ch1-subh">Origin of the Symbol</div>',
      '<ul class="ch1-ul">',
        '<li>The symbol <strong><i>c</i></strong> comes from the Latin word <strong><i>celeritas</i></strong>, which means <strong>speed</strong>.</li>',
        '<li>Scientific symbols follow <strong>international agreements</strong> so scientists everywhere speak one common language.</li>',
      '</ul>',
      '<div class="ch1-subh">Exact Value</div>',
      '<ul class="ch1-ul">',
        '<li>Speed of light in vacuum: <strong>299,792,458 m/s</strong> (roughly <strong>3 lakh km every second</strong>).</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> At that speed, light travels all the way around Earth <b>about 7.5 times in a single second</b>—faster than one blink of your eye.</div>',
      visualBlock("q3", "3D Spinning Earth + 1-Second Light Pulse"),
    '</article>',

    // 4. Ready to Go Beyond: Airplane Fuel Miscalculation
    '<article id="q4" class="glass ch1-qcard">',
      '<span class="ch1-badge b-rtg">Ready to Go Beyond</span>',
      '<h3 class="ch1-qtitle">4. Airplane Fuel Miscalculation</h3>',
      '<div class="ch1-qtext">What happened in the famous airplane fuel unit mix-up, and why do standard SI units matter?</div>',
      '<div class="ch1-subh">What Went Wrong</div>',
      '<ul class="ch1-ul">',
        '<li>The flight needed <strong>22,300 kg</strong> of fuel, but the crew calculated using <strong>pounds (lb) per litre</strong> instead of <strong>kilograms (kg) per litre</strong>.</li>',
        '<li>The plane took off about <strong>15,000 litres short</strong> and ran out of fuel mid-flight, forcing an emergency glide landing.</li>',
      '</ul>',
      '<div class="ch1-subh">Key Takeaway</div>',
      '<ul class="ch1-ul">',
        '<li>Using <strong>standard SI units</strong> everywhere removes risky conversions and prevents dangerous mistakes.</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> Imagine a doctor prescribing <b>5 mL</b> of cough syrup, and someone giving <b>5 tablespoons</b> instead—mixing up units completely changes the dose.</div>',
      visualBlock("q4", "3D Fuel Tank Gauge (kg vs lb Toggle)"),
    '</article>',

    // 5. Threads of Curiosity: Why Kilogram Everywhere
    '<article id="q5" class="glass ch1-qcard">',
      '<span class="ch1-badge b-cur">Threads of Curiosity</span>',
      '<h3 class="ch1-qtitle">5. Why Is a Kilogram Used Everywhere?</h3>',
      '<div class="ch1-qtext">Why do we rely on one international kilogram instead of local weights?</div>',
      '<div class="ch1-subh">Fairness &amp; Consistency</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Same weight everywhere:</strong> 1 kg of rice in Delhi, Mumbai, or Kolkata means the exact same amount.</li>',
        '<li><strong>Global trust:</strong> Standard international units let scientists compare experiments and keep daily buying and selling fair.</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> If one shopkeeper used a big stone as "1 unit" and another used a smaller stone, buying vegetables would turn into daily arguments!</div>',
      visualBlock("q5", "3D Pan Balance — Balance 1 kg of Apples"),
    '</article>',

    // 6. Pause and Ponder 1
    '<article id="q6" class="glass ch1-qcard">',
      '<span class="ch1-badge b-pp">Pause and Ponder 1</span>',
      '<h3 class="ch1-qtitle">6. Scientific Prediction vs. Guesswork</h3>',
      '<div class="ch1-qtext">Think of a prediction you or your family made recently (like a cricket match result). Was it guesswork or evidence-based? How can scientific thinking improve it?</div>',
      '<div class="ch1-subh">Example Prediction</div>',
      '<ul class="ch1-ul">',
        '<li><em>"India will win tonight\'s cricket match."</em></li>',
      '</ul>',
      '<div class="ch1-subh">Guesswork vs. Evidence</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Guesswork:</strong> Predicting purely out of emotion, favourite-team bias, or a "lucky feeling."</li>',
        '<li><strong>Scientific improvement:</strong> Look at <strong>real data</strong>—pitch type, evening dew, recent player form, and past match stats at that stadium.</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> Checking live rain radar before leaving without an umbrella is <b>evidence-based</b>; saying "it won\'t rain because it\'s my birthday" is <b>guesswork</b>.</div>',
      visualBlock("q6", "3D Evidence vs Guesswork Scale + Quiz"),
    '</article>',

    // 7. Example 1.2
    '<article id="q7" class="glass ch1-qcard">',
      '<span class="ch1-badge b-ex">Example 1.2</span>',
      '<h3 class="ch1-qtitle">7. How Do We Check Predictions?</h3>',
      '<div class="ch1-qtext">Varsha says, "It will rain this afternoon because the clouds look dark." What questions could Meghna ask to make this scientifically testable?</div>',
      '<div class="ch1-subh">Good Testable Questions (Based on Measurable Data)</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Humidity:</strong> "Is today\'s humidity above 80% like the last time it rained?"</li>',
        '<li><strong>Temperature:</strong> "Is the temperature dropping the way it did before recent rains?"</li>',
        '<li><strong>Wind:</strong> "What is today\'s wind speed and direction?"</li>',
        '<li><strong>Past pattern:</strong> "Did similar dark clouds actually bring rain last time?"</li>',
      '</ul>',
      '<div class="ch1-subh">Why These Work</div>',
      '<ul class="ch1-ul">',
        '<li>Instead of vague yes/no opinions, they check <strong>measurable numbers</strong> and <strong>past patterns</strong>.</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> Saying "I feel feverish" is a hunch—checking with a <b>thermometer</b> (101°F) turns it into testable evidence.</div>',
      visualBlock("q7", "3D Rain Station (Humidity &amp; Temp Sliders)"),
    '</article>',

    // 8. Ready to Go Beyond: Weather Forecasts
    '<article id="q8" class="glass ch1-qcard">',
      '<span class="ch1-badge b-rtg">Ready to Go Beyond</span>',
      '<h3 class="ch1-qtitle">8. Why Do Weather Forecasts Sometimes Go Wrong?</h3>',
      '<div class="ch1-qtext">Why are weather forecasts fairly accurate for a few hours or days, but much less certain further ahead?</div>',
      '<div class="ch1-subh">The Real Reason</div>',
      '<ul class="ch1-ul">',
        '<li>Weather depends on <strong>many changing factors</strong> at once: temperature, air pressure, humidity, and wind.</li>',
        '<li>Even a <strong>tiny difference in starting measurements</strong> grows larger over days and can lead to completely different weather later.</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> Drop a leaf into a fast stream—you can easily guess where it will be <b>2 seconds</b> later, but almost impossible to predict its exact spot <b>10 minutes</b> downstream.</div>',
      visualBlock("q8", "3D Diverging Forecast Trails (Day 1–7 Slider)"),
    '</article>',

    // 9. Threads of Curiosity: Viral Eclipse Claim
    '<article id="q9" class="glass ch1-qcard">',
      '<span class="ch1-badge b-cur">Threads of Curiosity</span>',
      '<h3 class="ch1-qtitle">9. Checking Viral Claims: Is Eating Food Harmful During an Eclipse?</h3>',
      '<div class="ch1-qtext">Social media often claims food becomes harmful during an eclipse. How does science test this claim?</div>',
      '<div class="ch1-subh">Ask Simple Scientific Questions</div>',
      '<ul class="ch1-ul">',
        '<li><strong>What actually happens?</strong> An eclipse is simply a <strong>play of shadows</strong>—no poisonous rays or magical changes occur.</li>',
        '<li><strong>Does a shadow spoil food?</strong> No—food kept in a dark room or under a shady tree stays completely safe.</li>',
        '<li><strong>Conclusion:</strong> There is <strong>no physical, chemical, or biological mechanism</strong> that makes food harmful during an eclipse.</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> Sitting under a shady banyan tree blocks sunlight just like an eclipse shadow—your tiffin box stays totally safe to eat!</div>',
      visualBlock("q9", "3D Sun–Moon–Earth Eclipse Shadow Simulator"),
    '</article>',

    // 10. Ready to Go Beyond: Rice for a Family of Four
    '<article id="q10" class="glass ch1-qcard">',
      '<span class="ch1-badge b-rtg">Ready to Go Beyond</span>',
      '<h3 class="ch1-qtitle">10. How Much Rice Would Feed a Family of Four for a Month?</h3>',
      '<div class="ch1-qtext">Make a rough estimate assuming all daily calories (2000–2500 kcal per adult) come from rice alone.</div>',
      '<div class="ch1-subh">Step-by-Step Rough Estimate</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Daily energy per person:</strong> Take about <strong>2,100 kcal/day</strong> (right in the middle of 2000–2500 kcal).</li>',
        '<li><strong>Calories in uncooked rice:</strong> 100 g gives roughly <strong>350 kcal</strong>.</li>',
        '<li><strong>Rice per person per day:</strong> 2,100 ÷ 350 = 6 × 100 g = <strong>600 g/day</strong>.</li>',
        '<li><strong>For 4 people in 1 day:</strong> 600 g × 4 = <strong>2.4 kg/day</strong>.</li>',
        '<li><strong>For 1 month (30 days):</strong> 2.4 kg × 30 = <strong>72 kg/month</strong> <em>(roughly 70–85 kg)</em>.</li>',
      '</ul>',
      '<div class="ch1-subh">Why Estimation Matters</div>',
      '<ul class="ch1-ul">',
        '<li>Even without exact grams, you instantly know 100 g is way too little and a few tonnes is absurd.</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> 72 kg is about <b>three standard 25 kg sacks of rice</b>! (In real life, families eat roti, dal, and sabzi too, so actual rice bought is much less.)</div>',
      visualBlock("q10", "3D Rice Sacks Stacker (Family Size Slider)"),
    '</article>',

    // 11. Example 1.3: Litres of Air Breathed in a Day
    '<article id="q11" class="glass ch1-qcard">',
      '<span class="ch1-badge b-ex">Example 1.3</span>',
      '<h3 class="ch1-qtitle">11. Estimate How Many Litres of Air You Breathe in One Day</h3>',
      '<div class="ch1-qtext">Estimate your daily air intake using breaths per minute and the volume of one breath.</div>',
      '<div class="ch1-subh">Method 1: Counting Breaths</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Breaths per minute (at rest):</strong> About <strong>12–15 breaths</strong>.</li>',
        '<li><strong>Minutes in a day:</strong> 60 × 24 = <strong>1,440 minutes</strong> → roughly <strong>20,000 breaths/day</strong>.</li>',
        '<li><strong>Volume of 1 breath:</strong> About <strong>0.5 litre</strong> (since 4–5 breaths fill one 2-litre party balloon).</li>',
        '<li><strong>Total air per day:</strong> 20,000 × 0.5 L = <strong>10,000 litres/day</strong>.</li>',
      '</ul>',
      '<div class="ch1-subh">Method 2: Quick Sanity Check</div>',
      '<ul class="ch1-ul">',
        '<li>Filling 3 two-litre balloons per minute × 1,440 min = <strong>8,640 litres/day</strong>—very close to 10,000 L, proving our estimate is reasonable!</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> 10,000 litres is enough air to fill <b>10 standard 1,000-litre black rooftop water tanks</b> every single day!</div>',
      visualBlock("q11", "3D Breathing Lung vs 1,000 L Tank"),
    '</article>',

    // 12. Pause and Ponder 2: Approximate vs Exact
    '<article id="q12" class="glass ch1-qcard">',
      '<span class="ch1-badge b-pp">Pause and Ponder 2</span>',
      '<h3 class="ch1-qtitle">12. Approximate Answer vs. Exact Value</h3>',
      '<div class="ch1-qtext">Describe one situation where an approximate answer is good enough, and one where you need a very exact value.</div>',
      '<div class="ch1-subh">When Approximate Is Good Enough</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Everyday planning or snack cooking:</strong> Saying "school is about 20 minutes away" or "add a pinch of salt" works smoothly.</li>',
      '</ul>',
      '<div class="ch1-subh">When Exact Value Is Essential</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Medicine doses &amp; engineering:</strong> Giving 5 mL instead of 0.5 mL of medicine to a child—or miscalculating bridge strength—can be life-threatening.</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> Estimating <b>"about ₹500"</b> to carry to a fair is smart; entering your <b>UPI PIN</b> or checking a <b>train departure time</b> requires 100% exactness.</div>',
      visualBlock("q12", "3D Cup vs Precision Scale + Sorting Game"),
    '</article>',

    // 13. Pause and Ponder 3: Connecting Branches of Science
    '<article id="q13" class="glass ch1-qcard">',
      '<span class="ch1-badge b-pp">Pause and Ponder 3</span>',
      '<h3 class="ch1-qtitle">13. Connecting Branches of Science (Real-Life Object)</h3>',
      '<div class="ch1-qtext">Choose a real-life object (like a pressure cooker) and show what ideas from physics, chemistry, biology, or maths are involved—and how at least two connect.</div>',
      '<div class="ch1-subh">Chosen Object: A Pressure Cooker</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Physics:</strong> Trapped steam builds <strong>high pressure</strong>, raising water\'s boiling point above 100°C; heat conducts through the metal base.</li>',
        '<li><strong>Chemistry:</strong> Higher temperature breaks down tough <strong>starch and protein molecules</strong> faster; stainless steel/aluminium alloys resist rust.</li>',
        '<li><strong>Biology:</strong> High heat kills harmful <strong>bacteria and germs</strong> and makes nutrients easier for our body to digest.</li>',
        '<li><strong>Mathematics:</strong> Calculates <strong>Pressure = Force ÷ Area</strong>, safe whistle mass, and cooking time.</li>',
      '</ul>',
      '<div class="ch1-subh">How Two Branches Connect</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Physics + Chemistry:</strong> Physics traps steam to raise boiling temperature, which speeds up the chemical breakdown of food—so dal cooks in 10 minutes instead of 40!</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> That\'s why boiling dal in an open pot on a high mountain takes forever (low air pressure), while a pressure cooker works fast anywhere.</div>',
      visualBlock("q13", "3D Pressure Cooker — Tap Each Science Branch"),
    '</article>',

    // 14. Ready to Go Beyond: How Does a Mask Really Work?
    '<article id="q14" class="glass ch1-qcard">',
      '<span class="ch1-badge b-rtg">Ready to Go Beyond</span>',
      '<h3 class="ch1-qtitle">14. How Does a Mask Really Work?</h3>',
      '<div class="ch1-qtext">How do different branches of science work together to make a surgical or N95 mask protect us?</div>',
      '<div class="ch1-subh">Four Branches Working Together</div>',
      '<ul class="ch1-ul">',
        '<li><strong>Physics:</strong> Captures tiny airborne particles using <strong>particle motion</strong> and <strong>electrostatic attraction</strong> (pulling particles onto charged fibres).</li>',
        '<li><strong>Chemistry:</strong> Creates special <strong>polymer fibres</strong> (like polypropylene) that repel moisture and hold static charge.</li>',
        '<li><strong>Biology:</strong> Studies the <strong>size and behaviour of viruses</strong> and respiratory droplets.</li>',
        '<li><strong>Mathematics:</strong> Models <strong>airflow and filtration efficiency</strong> so the mask blocks germs while staying easy to breathe through.</li>',
      '</ul>',
      '<div class="ch1-real"><strong>Real-Life Comparison:</strong> A mask isn\'t just a tea strainer (sieve)—it works like a <b>charged sticky spiderweb</b> that grabs even super-tiny particles zigzagging through!</div>',
      visualBlock("q14", "3D Charged Mask Fibre Mesh + Layer Explorer"),
    '</article>'
  ].join("");

  var controlsHTML = [
    '<div class="ch1-ctrl-bar">',
      '<button class="ch1-mode-btn ch1-top-btn active" onclick="ch1SetTopMode(\'all\', this)">✨ Overall</button>',
      '<button class="ch1-mode-btn ch1-top-btn" onclick="ch1SetTopMode(\'mag\', this)">🔍 Observation</button>',
      '<button class="ch1-mode-btn ch1-top-btn" onclick="ch1SetTopMode(\'comp\', this)">🧭 Direction</button>',
      '<button class="ch1-mode-btn ch1-top-btn" onclick="ch1SetTopMode(\'branches\', this)">🔗 Branches</button>',
    '</div>',
    '<div id="ch1-top-caption" class="ch1-caption"><strong>Chapter Theme:</strong> Science combines a <b>Magnifying Glass</b> (careful observation) and a <b>Compass</b> (models &amp; direction) across Physics, Chemistry, Biology, Earth Science &amp; Maths.</div>'
  ].join("");

  window.NCERT_CHAPTERS["9-Science-ch1"] = {
    visualTitle: "3D Chapter Explorer: Magnifying Glass, Compass & Science Pillars",
    controlsHtml: controlsHTML,
    html: chapterHTML,
    init3D: initOverview3D
  };
})();
