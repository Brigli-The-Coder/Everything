/* Skena 3D: fushë modulesh QR që valëzohen dhe reagojnë ndaj miut */
(function () {
  if (typeof THREE === "undefined") return;

  var canvas = document.getElementById("scene");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  var scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x060810, 0.04);

  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
  camera.position.set(0, 13, 20);

  scene.add(new THREE.AmbientLight(0x8fa0c8, 0.55));
  var teal = new THREE.PointLight(0x19c3c0, 1.6, 60);
  teal.position.set(-12, 10, 8);
  var amber = new THREE.PointLight(0xff9a3c, 1.5, 60);
  amber.position.set(12, 8, -6);
  scene.add(teal, amber);

  /* --- modelin QR (29x29) me tre finder patterns --- */
  var N = 29;
  function finderState(x, y) {
    var corners = [[0, 0], [N - 7, 0], [0, N - 7]];
    for (var i = 0; i < 3; i++) {
      var dx = x - corners[i][0], dy = y - corners[i][1];
      if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) {
        if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return { on: false, f: true };
        var d = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
        return { on: d === 3 || d <= 1, f: true };
      }
    }
    return null;
  }

  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  var cells = [];
  for (var y = 0; y < N; y++) {
    for (var x = 0; x < N; x++) {
      var fs = finderState(x, y);
      cells.push({ x: x, y: y, on: fs ? fs.on : rnd() > 0.5, finder: !!(fs && fs.on), ph: rnd() * 6.28 });
    }
  }

  var geo = new THREE.BoxGeometry(0.82, 1, 0.82);
  var mat = new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.35 });
  var mesh = new THREE.InstancedMesh(geo, mat, cells.length);
  var group = new THREE.Group();
  group.add(mesh);
  group.rotation.x = -0.12;
  scene.add(group);

  var c = new THREE.Color();
  cells.forEach(function (cell, i) {
    if (cell.finder) c.setHex(0xff9a3c);
    else if (cell.on) c.setHex(cell.x + cell.y < N ? 0x19c3c0 : 0x6d7cff).multiplyScalar(0.85);
    else c.setHex(0x1a2033);
    mesh.setColorAt(i, c);
  });
  mesh.instanceColor.needsUpdate = true;

  var dummy = new THREE.Object3D();
  var mx = 0, my = 0, tx = 0, ty = 0;

  window.addEventListener("pointermove", function (e) {
    tx = (e.clientX / window.innerWidth) * 2 - 1;
    ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  function resize() {
    var w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w < 700 ? 30 : 20;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  function frame(t) {
    t *= 0.001;
    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;

    var gx = (mx * 0.5 + 0.5) * N, gy = (my * 0.5 + 0.5) * N;

    for (var i = 0; i < cells.length; i++) {
      var cell = cells[i];
      var wave = 0.5 + 0.5 * Math.sin(t * 0.9 + cell.x * 0.35 + cell.y * 0.25 + cell.ph * 0.3);
      var base = cell.on ? 0.7 + wave * 1.1 : 0.12 + wave * 0.12;
      if (cell.finder) base += 0.6;
      var dx = cell.x - gx, dy = cell.y - gy;
      var h = base + Math.exp(-(dx * dx + dy * dy) / 22) * 1.8;

      dummy.position.set(cell.x - N / 2, h / 2, cell.y - N / 2);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;

    group.rotation.y = Math.sin(t * 0.08) * 0.35 + mx * 0.25;
    camera.position.x = mx * 3;
    camera.position.y = 13 - my * 2;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    if (!reduce) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
