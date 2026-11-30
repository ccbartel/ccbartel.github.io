// Plump - Plump 3D do titulo (GERADO por src/plump/prebuild.py a partir de src/plump/proto/vitrine.js; nao editar aqui)
import * as THREE from "three";
// src/plump/_bundle_tmp/vitrine.js

var __lvl = (n) => "./levels/level" + n + ".js";
var LV = (await import(__lvl(1))).default;
var EXT = "./extraido/";
var NOS = LV.nos;
var SUBIR = 0.62;
var K = 14.857;
var canvas = document.getElementById("tVitrine");
var renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setClearColor(0, 0);
var scene = new THREE.Scene();
var camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400);
var texLoader = new THREE.TextureLoader();
var TEX = {};
var GLB = {};
var tex = (path) => TEX[path] ??= new Promise((res, rej) => texLoader.load(path, (t) => {
  t.flipY = false;
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  res(t);
}, void 0, rej));
async function glbGeo(path) {
  return GLB[path] ??= (async () => {
    const buf = await (await fetch(EXT + path)).arrayBuffer(), dv = new DataView(buf);
    let off = 12, json = null, bin = null;
    while (off < buf.byteLength) {
      const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true);
      if (type === 1313821514) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, off + 8, len)));
      else if (type === 5130562) bin = buf.slice(off + 8, off + 8 + len);
      off += 8 + len;
    }
    const C = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, N = { SCALAR: 1, VEC2: 2, VEC3: 3 };
    const acc = (i) => {
      const a = json.accessors[i], bv = json.bufferViews[a.bufferView], T = C[a.componentType];
      return new THREE.BufferAttribute(new T(bin.slice((bv.byteOffset || 0) + (a.byteOffset || 0), (bv.byteOffset || 0) + (a.byteOffset || 0) + a.count * N[a.type] * T.BYTES_PER_ELEMENT)), N[a.type]);
    };
    const p = json.meshes[0].primitives[0], g = new THREE.BufferGeometry();
    g.setAttribute("position", acc(p.attributes.POSITION));
    if (p.attributes.TEXCOORD_0 !== void 0) g.setAttribute("uv", acc(p.attributes.TEXCOORD_0));
    if (p.indices !== void 0) g.setIndex(acc(p.indices));
    g.computeBoundingSphere();
    return g;
  })();
}
function evalCurve(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  const L = keys[keys.length - 1];
  if (t >= L[0]) return L[1];
  let i = 0;
  while (keys[i + 1][0] < t) i++;
  const [t02, v0, , o0] = keys[i], [t1, v1, i1] = keys[i + 1], d = t1 - t02, s = (t - t02) / d, s2 = s * s, s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * v0 + (s3 - 2 * s2 + s) * d * o0 + (-2 * s3 + 3 * s2) * v1 + (s3 - s2) * d * i1;
}
var curveVec = (curves, t) => {
  const v = [0, 0, 0];
  for (const c of curves) {
    const k = evalCurve(c.k, t);
    v[0] += c.e[0] * k;
    v[1] += c.e[1] * k;
    v[2] += c.e[2] * k;
  }
  return v;
};
var unityAxisRotThree = (axis, deg) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(-axis.x, axis.y, axis.z).normalize(), -deg * Math.PI / 180);
var worldM = (id) => new THREE.Matrix4().fromArray(NOS[id].m3);
var G = { nodes: {}, mats: {}, hitfx: [], waveAngles: [], waves: [], uv: {} };
var SKIP = new Set(LV.refs.skip);
function nodeObj(id, rootId) {
  if (G.nodes[id]) return G.nodes[id];
  const n = NOS[id], o = new THREE.Object3D();
  if (id === rootId || n.pai == null) {
    worldM(id).decompose(o.position, o.quaternion, o.scale);
    scene.add(o);
  } else {
    const parent = nodeObj(n.pai, rootId);
    new THREE.Matrix4().copy(worldM(n.pai)).invert().multiply(worldM(id)).decompose(o.position, o.quaternion, o.scale);
    parent.add(o);
  }
  G.nodes[id] = o;
  o.userData.startScale = o.scale.clone();
  o.userData.startQuat = o.quaternion.clone();
  o.userData.startPos = o.position.clone();
  if (n.hitfx) G.hitfx.push({ o, ...n.hitfx, timer: 0, enabled: false });
  if (n.WaveAngle) G.waveAngles.push({ o, ...n.WaveAngle });
  if (n.Wave) G.waves.push({ o, ...n.Wave });
  return o;
}
async function material(e) {
  const m = e.mat || {}, key = (m.nome || "?") + "|" + (e.vcor || "") + (e.uvframe ? "|uv" + e.id : "");
  if (G.mats[key]) return G.mats[key];
  const mt = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide });
  if (m.tex) {
    let t = await tex(EXT + m.tex);
    const ti = m.tiling || [1, 1], of = m.offset || [0, 0];
    if (e.uvframe || ti[0] !== 1 || ti[1] !== 1 || of[0] || of[1]) {
      t = t.clone();
      t.needsUpdate = true;
    }
    t.repeat.set(ti[0], ti[1]);
    t.offset.set(of[0], 1 - ti[1] - of[1]);
    mt.map = t;
  }
  if (e.vcor) mt.color.setRGB(...e.vcor, THREE.SRGBColorSpace);
  if (m.nome === "corpomonstro") mt.color.setRGB(1, 0.4, 0, THREE.SRGBColorSpace);
  return G.mats[key] = mt;
}
function setUVFrame(mt, nL, nC, id) {
  const t = mt.map;
  if (!t) return;
  const sx = 1 / nC, sy = 1 / nL;
  t.repeat.set(sx, sy);
  t.offset.set(sx * (id % nC), 1 - sy - sy * Math.floor(id / nC));
}
var raiz = { plump: LV.plump.id, canoAP: LV.cano.ap };
var malhasCano = [];
for (const e of LV.render) {
  if (!(e.grupo in raiz) || SKIP.has(e.id)) continue;
  const mesh = new THREE.Mesh(await glbGeo(e.glb), await material(e));
  nodeObj(e.id, raiz[e.grupo]).add(mesh);
  if (e.grupo === "canoAP") malhasCano.push(mesh);
  if (e.uvframe) G.uv[e.id] = { mt: mesh.material, nL: e.uvframe[0], nC: e.uvframe[1] };
}
{
  const RF = LV.refs, d = G.nodes[RF.eyeR], esq = G.nodes[RF.eyeL];
  if (d && esq) d.children[0].material = esq.children[0].material;
  const face = LV.faces[LV.faceDefault], eu = G.uv[RF.eyeL], mu = G.uv[RF.mouth];
  if (eu) setUVFrame(eu.mt, eu.nL, eu.nC, face.eye);
  if (mu) setUVFrame(mu.mt, mu.nL, mu.nC, face.mouth);
}
G.nodes[LV.plump.id].position.y += SUBIR;
var caixa = new THREE.Box3();
for (const m of malhasCano) {
  m.updateWorldMatrix(true, false);
  m.geometry.computeBoundingBox();
  caixa.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
}
var cx = (caixa.min.x + caixa.max.x) / 2;
var base = caixa.min.y;
function tamanho() {
  const r = canvas.getBoundingClientRect();
  if (!r.width) return;
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.setSize(r.width, r.height, false);
  const st = canvas.parentElement.getBoundingClientRect().width, w = r.width / (st / 100) / K, h = r.height / (st / 100) / K;
  camera.left = -w / 2;
  camera.right = w / 2;
  camera.top = h;
  camera.bottom = 0;
  camera.updateProjectionMatrix();
  camera.position.set(cx, base, -80);
  camera.up.set(0, 1, 0);
  camera.lookAt(cx, base, 0);
}
tamanho();
new ResizeObserver(tamanho).observe(canvas);
for (const h of G.hitfx) if (h.trig === "START") {
  h.timer = 0;
  h.enabled = true;
}
var t0 = performance.now();
var ult = t0;
var pisca = 0;
function quadro(now) {
  requestAnimationFrame(quadro);
  if (!canvas.offsetParent) return;
  const dt = Math.min(0.1, (now - ult) / 1e3);
  ult = now;
  const T = (now - t0) / 1e3;
  pisca += dt;
  if (pisca > 3) {
    pisca = 0;
    for (const h of G.hitfx) if (h.trig === "PISCA") {
      h.timer = 0;
      h.enabled = true;
    }
  }
  for (const w of G.waves) {
    const s = Math.sin(T * w.speed + w.startTime) * w.scale;
    w.o.position.copy(w.o.userData.startPos).add(new THREE.Vector3(-w.dir.x * s, w.dir.y * s, w.dir.z * s));
  }
  for (const w of G.waveAngles) {
    const s = Math.sin(T * w.speed + Math.PI * 2 * w.startTime) * w.scale;
    w.o.quaternion.copy(w.o.userData.startQuat).multiply(unityAxisRotThree(w.eixo, s));
  }
  for (const h of G.hitfx) {
    if (!h.enabled) continue;
    h.timer += dt * h.speed;
    if (h.timer > 1) {
      if (!h.stop) h.timer = 0;
      if (!h.loop || h.stop) h.enabled = false;
    }
    const v = curveVec(h.curves, h.timer), s0 = h.o.userData.startScale;
    h.o.scale.set(s0.x + v[0], s0.y + v[1], s0.z + v[2]);
  }
  renderer.render(scene, camera);
}
requestAnimationFrame(quadro);
window.__vitrine = { G, scene, camera };
