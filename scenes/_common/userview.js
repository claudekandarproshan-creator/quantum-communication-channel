// userview.js — lets the viewer drag to orbit and pinch / wheel to zoom ANY three.js scene,
// without touching the scene's own camera animation. It patches WebGLRenderer.render so that
// every perspective-camera render is done from a rotated/scaled copy of the camera pose, then
// restores the pose. Double-tap / double-click resets. Import once per page.
import * as THREE from 'three';
const S = { yaw: 0, pitch: 0, zoom: 1 };
const pts = new Map(); let pinch0 = 0, zoom0 = 1, lastTap = 0, moved = 0;
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), Q = new THREE.Quaternion();
const off = new THREE.Vector3(), fwd = new THREE.Vector3(), right = new THREE.Vector3(), piv = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
const savedP = new THREE.Vector3(), savedQ = new THREE.Quaternion();
const proto = THREE.WebGLRenderer.prototype;
function wrap(orig) { return function (scene, cam) {
  if (!cam || !cam.isPerspectiveCamera) return orig.call(this, scene, cam);
  const neutral = S.yaw === 0 && S.pitch === 0 && S.zoom === 1;
  if (neutral) { orig.call(this, scene, cam); if (window.__afterRender) window.__afterRender(cam); return; }
  savedP.copy(cam.position); savedQ.copy(cam.quaternion);
  if (window.__qkdPivot) piv.copy(window.__qkdPivot);
  else { fwd.set(0, 0, -1).applyQuaternion(cam.quaternion); piv.copy(cam.position).addScaledVector(fwd, Math.max(3, cam.position.length())); }
  right.set(1, 0, 0).applyQuaternion(cam.quaternion);
  q1.setFromAxisAngle(up, S.yaw); q2.setFromAxisAngle(right, S.pitch); Q.copy(q1).multiply(q2);
  off.copy(cam.position).sub(piv).applyQuaternion(Q).multiplyScalar(1 / S.zoom);
  cam.position.copy(piv).add(off); cam.quaternion.premultiply(Q);
  cam.updateMatrixWorld(true);
  orig.call(this, scene, cam);
  if (window.__afterRender) window.__afterRender(cam);
  cam.position.copy(savedP); cam.quaternion.copy(savedQ); cam.updateMatrixWorld(true);
}; }
// three.js assigns `this.render = function...` in the constructor, so an inherited setter catches it per instance.
Object.defineProperty(proto, 'render', { configurable: true, set(fn) { Object.defineProperty(this, 'render', { value: wrap(fn), writable: true, configurable: true }); }, get() { return undefined; } });
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ignore = e => e.target.closest && e.target.closest('button, a, input, #controls, .noview');
addEventListener('pointerdown', e => {
  if (ignore(e)) return;
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0;
  if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = S.zoom; }
});
addEventListener('pointermove', e => {
  const p = pts.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
  if (pts.size >= 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0 > 0) S.zoom = clamp(zoom0 * d / pinch0, 0.35, 3.5); }
  else { S.yaw = clamp(S.yaw - dx * 0.005, -1.6, 1.6); S.pitch = clamp(S.pitch - dy * 0.004, -0.9, 0.9); }
});
const up_ = e => {
  if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId);
  if (moved < 6 && pts.size === 0 && e.type === 'pointerup') { const now = performance.now(); if (now - lastTap < 350) { S.yaw = S.pitch = 0; S.zoom = 1; } lastTap = now; }
  if (pts.size === 1) { pinch0 = 0; }
};
addEventListener('pointerup', up_); addEventListener('pointercancel', up_);
addEventListener('wheel', e => { if (ignore(e)) return; S.zoom = clamp(S.zoom * Math.exp(-e.deltaY * 0.0012), 0.35, 3.5); e.preventDefault(); }, { passive: false });
window.__userView = S;
