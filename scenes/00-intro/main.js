// Checkpoint 00 · Meet Alice, Bob and Eve. Illustrative scripted scene (SIMULATION, no physics claims).
import { THREE, run, smooth, win, clamp, lerp, $, makeHuman, swapModel, monolith, makePhoton, glowTex, textTex } from '../_common/engine.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ALICE = V(-16, 0, 0), BOB = V(16, 0, 0), EVE = V(2, 0, -11);
const KEY = 'BDAC'; // mock FAT answer key, 4 answers
const bitsOf = s => [...s].map(ch => ch.charCodeAt(0).toString(2).padStart(8, '0'));

run({
  id: '00', duration: 62,
  keys: [
    [0, [0, 11, 40], [0, 3, 0]], [5, [-4, 9, 30], [-4, 3, 0]],
    [6, [-13, 4.2, 12], [-16, 3, 0]], [14, [-14, 4.5, 13], [-16, 3, 0]],
    [17, [13, 4.2, 12], [16, 3, 0]], [25, [14, 4.5, 13], [16, 3, 0]],
    [28, [2, 3.2, -2], [2, 2, -11]], [38, [4, 3.4, -3], [2, 2.4, -11]],
    [42, [-8, 6, 16], [-8, 3, 0]], [50, [0, 5, 14], [0, 3, 0]], [58, [10, 4, 12], [14, 2.5, 0]], [62, [14, 5, 14], [16, 2.5, 0]]
  ],
  captions: [
    [5.5, 13, 'VIT Chennai, exam week. Alice is a faculty coordinator in the exam cell.'],
    [17, 25, 'Bob is a faculty coordinator at the examination centre across campus.'],
    [28, 37, 'Eve is a hacker. She wants the FAT answer key for herself.'],
    [38, 46, 'Alice must send the answer key to Bob. First it becomes bits: eight bits for every letter.'],
    [46, 54, 'Then every bit becomes one polarised photon of light, sent down a fibre.'],
    [54, 58.2, 'Eve is watching the fibre. She is about to try to stop the photons.']
  ],
  labels: [
    { a: 6, b: 16, html: '<b>ALICE</b> · EXAM CELL · VIT CHENNAI', pos: () => V(-16, 6.8, 0) },
    { a: 17, b: 27, html: '<b>BOB</b> · EXAMINATION CENTRE', pos: () => V(16, 6.8, 0) },
    { a: 28, b: 58, html: 'EVE · HACKER', cls: 'eve', pos: () => V(2, 6.8, -11) },
    { a: 38, b: 46, html: 'FAT ANSWER KEY', pos: () => V(-12, 7.0, 0) },
  ],
  hud(t, show) {
    show('sidePanel', win(t, 38.5, 55, 0.5));
    const bits = bitsOf(KEY); const n = Math.floor(clamp((t - 39) / 6) * 4 + 0.001);
    const photons = t > 46;
    $('spHead').textContent = photons ? 'BITS → PHOTONS' : 'ANSWER KEY → BITS';
    let html = [...KEY].map((c, i) => `<div class="mono" style="margin:3px 0"><span class="acc">${c}</span> → ${i < n ? bits[i] : '········'}</div>`).join('');
    if (photons) html += '<div class="dim mono" style="margin-top:6px;font-size:11px">0 = straight · 1 = across<br>basis chosen at random per photon</div>';
    $('spBody').innerHTML = html;
  },
  build(scene) {
    // buildings
    for (const [p, col] of [[ALICE, 0x4cc3ff], [BOB, 0xffb84c]]) {
      const m = monolith(col, 6, 9, 1.2); m.position.copy(p); m.position.z = -6; scene.add(m);
      const desk = new THREE.Mesh(new THREE.BoxGeometry(5, 1.1, 1.8), new THREE.MeshStandardMaterial({ color: 0x252c3a, metalness: .4, roughness: .5 })); desk.position.set(p.x, 0.55, p.z - 1.6); scene.add(desk);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1, 0.1), new THREE.MeshBasicMaterial({ color: col })); screen.position.set(p.x, 1.8, p.z - 1.9); scene.add(screen);
    }
    const alice = makeHuman(0x4cc3ff, { scale: 1.5 }); alice.position.copy(ALICE); alice.position.z = 0.6; scene.add(alice);
    const bob = makeHuman(0xffb84c, { scale: 1.5 }); bob.position.copy(BOB); bob.position.z = 0.6; bob.rotation.y = 0; scene.add(bob);
    swapModel('alice', alice); swapModel('bob', bob);
    const eve = makeHuman(0x2a2d38, { hood: true, scale: 1.5 }); eve.position.copy(EVE); scene.add(eve);
    const hill = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 6, 1.0, 24), new THREE.MeshStandardMaterial({ color: 0x14171f })); hill.position.set(EVE.x, 0.5 - 0.99, EVE.z); scene.add(hill);
    const laptop = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.8), new THREE.MeshBasicMaterial({ color: 0xff3a3a })); laptop.position.set(EVE.x + 1.2, 1.0, EVE.z + 1); scene.add(laptop);
    const eveLight = new THREE.PointLight(0xff3030, 0, 18); eveLight.position.set(EVE.x, 3, EVE.z + 2); scene.add(eveLight);
    // fibre
    const fibre = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 26, 10), new THREE.MeshBasicMaterial({ color: 0x3a5a8a, transparent: true, opacity: 0.6 }));
    fibre.rotation.z = Math.PI / 2; fibre.position.set(0, 2.4, 0); scene.add(fibre);
    // answer-key document
    const doc = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.4), new THREE.MeshBasicMaterial({ map: textTex(['FAT ANSWER KEY', 'Q1  B', 'Q2  D', 'Q3  A', 'Q4  C', 'CONFIDENTIAL'], { w: 256, h: 340, size: 30 }), side: THREE.DoubleSide, transparent: true }));
    scene.add(doc);
    // bit cubes
    const cubes = []; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x4cc3ff : 0x7cf0c8 })); m.visible = false; scene.add(m); cubes.push(m); }
    // photons
    const phs = []; for (let i = 0; i < 14; i++) { const p = makePhoton(0x4cc3ff, (i * 45) % 180); p.visible = false; scene.add(p); phs.push(p); }
    const bits = bitsOf(KEY).join('');
    return {
      update(t) {
        for (const h of [alice, bob]) { h.userData.body.position.y = 1.1 + Math.sin(t * 2 + h.position.x) * 0.03; h.userData.head.rotation.y = Math.sin(t * 0.8 + h.position.x) * 0.3; }
        alice.rotation.y = 0.15 + Math.sin(t * 0.5) * 0.15; bob.rotation.y = -0.15 - Math.sin(t * 0.5) * 0.15;
        // Eve: sneaks in, eyes flare, scans
        const ev = win(t, 24, 60, 1.5); eve.visible = true; eve.position.y = (1 - smooth(22, 27, t)) * -3;
        eve.rotation.y = Math.sin(t * 0.7) * 0.5; eveLight.intensity = 6 * smooth(26, 30, t);
        eve.userData.eyes.forEach(e => e.scale.setScalar(1 + 0.4 * Math.sin(t * 5)));
        eve.userData.aR.rotation.z = -0.25 - smooth(54, 57, t) * 1.8;
        // document: sits at Alice's desk, lifts, shrinks into bits
        const docOn = smooth(33, 38, t) * (1 - smooth(44, 46, t));
        doc.visible = docOn > 0.01; doc.scale.setScalar(Math.max(0.01, docOn)); doc.position.set(-12, 5 + Math.sin(t * 1.4) * 0.2, 0.5); doc.rotation.y = Math.sin(t * 0.9) * 0.4;
        const bitsOn = smooth(39, 41, t) * (1 - smooth(46, 47, t));
        cubes.forEach((c, i) => { c.visible = bitsOn > 0.01 && i < Math.floor(clamp((t - 39) / 6) * 16 + 0.99); c.scale.setScalar(bitsOn); const col = i % 4, row = Math.floor(i / 4); c.position.set(-12 + col * 0.8, 4 + row * -0.8 + 1.2, 0.5 + Math.sin(t * 3 + i) * 0.1); });
        // photons stream along the fibre, three seconds across
        phs.forEach((p, i) => {
          const t0 = 47 + i * 0.5, u = (t - t0) / 5.5; p.visible = u > 0 && u < 1;
          p.position.set(lerp(-13, 13, u), 2.4, 0); p.userData.bar.rotation.x = -((bits[i] === '1' ? 90 : 0) + (i % 2) * 45) * Math.PI / 180;
        });
      }
    };
  }
});
