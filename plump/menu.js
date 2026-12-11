// Plump - menu (GERADO por src/plump/prebuild.py a partir de src/plump/proto/menu.js; nao editar aqui)

// src/plump/_bundle_tmp/armazem.js
var TOPO = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent : window;
  } catch (e) {
    return window;
  }
})();
if (TOPO.__portalPronto) {
  try {
    await TOPO.__portalPronto;
  } catch (e) {
  }
}
var PORTAL = TOPO.BG_PORTAL || null;
if (PORTAL) {
  document.documentElement.dataset.cg = "1";
  try {
    const I = window.PL_I18N, J = TOPO.PL_I18N;
    if (TOPO !== window && I && J && I.setLang && I.lang !== J.lang) I.setLang(J.tag);
  } catch (e) {
  }
}
var D = PORTAL && PORTAL.data ? PORTAL.data() : null;
var LS = (() => {
  try {
    return window.localStorage;
  } catch (e) {
    return null;
  }
})();
var A = {
  getItem(k) {
    try {
      return D ? D.getItem(k) : LS ? LS.getItem(k) : null;
    } catch (e) {
      return null;
    }
  },
  setItem(k, v) {
    try {
      if (D) D.setItem(k, String(v));
      else if (LS) LS.setItem(k, String(v));
    } catch (e) {
    }
  },
  removeItem(k) {
    try {
      if (D) D.removeItem(k);
      else if (LS) LS.removeItem(k);
    } catch (e) {
    }
  }
};
function zeraChaves(teste) {
  if (D) {
    const som = A.getItem("plump_som"), mus = A.getItem("plump_mus");
    try {
      D.clear();
    } catch (e) {
    }
    if (som !== null) A.setItem("plump_som", som);
    if (mus !== null) A.setItem("plump_mus", mus);
    return;
  }
  if (!LS) return;
  for (const k of Object.keys(LS)) if (teste(k)) LS.removeItem(k);
}
var nada = () => {
};
var carregou = PORTAL ? () => PORTAL.loadingStop() : nada;
var mudoPortal = () => !!(PORTAL && PORTAL.muted());
var aoMudarMudo = (cb) => {
  if (PORTAL) PORTAL.onMute(cb);
};

// src/plump/_bundle_tmp/progresso.js
var P = "plump_";
var liberada = (n) => n === 1 || A.getItem(`${P}lock_${n}`) === "1";
var libera = (n) => {
  if (n <= 40) A.setItem(`${P}lock_${n}`, "1");
};
var estrelas = (n) => +(A.getItem(`${P}Level${n}_stars`) || 0);
function zera() {
  zeraChaves((k) => k.startsWith(P + "lock_") || /^plump_Level\d+_/.test(k) || k === P + "tut_giro" || /^plump_(doces|itens|veste|bau_\d+)$/.test(k));
}
var ITENS = [
  { id: "laranja", cor: [1, 0.4, 0], preco: 0 },
  // PlumpColor 0 (o Plump de sempre)
  { id: "verde", cor: [0.5, 0.8, 0.3], preco: 30 },
  { id: "azul", cor: [0, 0.45, 1], preco: 60 },
  { id: "rosa", cor: [1, 0.2, 1], preco: 150 },
  { id: "amarelo", cor: [0.95, 0.7, 0.1], preco: 225 },
  { id: "vermelho", cor: [1, 0, 0], preco: 300 },
  // cores com padrao (acessorios.js aplicaPadrao): 1 bolinhas, 2 espiral de bala, 3 listras
  // desenho dos padroes = a propria cor mais clara, nao branco (menos contraste; dele 2026-12-04)
  { id: "laranja_bol", cor: [1, 0.4, 0], padrao: 1, cor2: [1, 0.72, 0.45], preco: 180 },
  { id: "azul_esp", cor: [0, 0.45, 1], padrao: 2, cor2: [0.55, 0.8, 1], preco: 225 },
  { id: "rosa_list", cor: [1, 0.2, 1], padrao: 3, cor2: [1, 0.66, 1], preco: 270 },
  { id: "chapeu", acess: true, bau: 5 },
  // o gorro de inverno do original (fases 17-32), agora em todas
  { id: "branco", cor: [0.93, 0.95, 1], bau: 3 },
  { id: "noite", cor: [0.2, 0.17, 0.32], bau: 6 },
  { id: "arco", cor: "arco", bau: 9 },
  { id: "galaxia", cor: [0.25, 0.12, 0.62], padrao: 4, cor2: [1, 0.97, 0.85], bau: 12 },
  // era Dourado (parecido demais com o Amarelo, dele 2026-12-03)
  // acessorios (combinam com qualquer cor; desenhos em acessorios.js)
  { id: "laco", acess: true, preco: 50 },
  { id: "bigode", acess: true, preco: 70 },
  { id: "oculos", acess: true, preco: 90 },
  { id: "boneP", acess: true, preco: 165 },
  { id: "gato", acess: true, preco: 150 },
  { id: "bone", acess: true, preco: 195 },
  { id: "palhaco", acess: true, preco: 225 },
  // peruca arco-iris + nariz vermelho (pedido dele 2026-12-04)
  { id: "coroa", acess: true, bau: 11 }
];
var BAUS = [30, 40, "branco", 50, "chapeu", "noite", 70, 80, "arco", 90, "coroa", "galaxia"].map((r, i) => ({ k: i + 1, estrelas: (i + 1) * 10, premio: r }));
var doces = () => +(A.getItem(P + "doces") || 0);
var ganhaDoces = (n) => {
  if (n > 0) A.setItem(P + "doces", doces() + n);
};
var lista = () => {
  try {
    return JSON.parse(A.getItem(P + "itens") || "[]");
  } catch (e) {
    return [];
  }
};
var tem = (id) => id === "laranja" || lista().includes(id);
var ganhaItem = (id) => {
  const l = lista();
  if (!l.includes(id)) {
    l.push(id);
    A.setItem(P + "itens", JSON.stringify(l));
  }
};
function compra(id) {
  const it = ITENS.find((x) => x.id === id);
  if (!it || it.bau || tem(id) || doces() < it.preco) return false;
  A.setItem(P + "doces", doces() - it.preco);
  ganhaItem(id);
  return true;
}
function veste() {
  let v = {};
  try {
    v = JSON.parse(A.getItem(P + "veste") || "{}");
  } catch (e) {
  }
  const ac = v.acess || (v.chapeu ? "chapeu" : null);
  return { cor: tem(v.cor) ? v.cor : "laranja", acess: ac && tem(ac) ? ac : null };
}
var vesteSalva = (v) => A.setItem(P + "veste", JSON.stringify(v));
var totalEstrelas = () => {
  let t = 0;
  for (let i = 1; i <= 40; i++) t += estrelas(i);
  return t;
};
var bauAberto = (k) => A.getItem(P + "bau_" + k) === "1";
function abreBau(k) {
  const b = BAUS[k - 1];
  if (!b || bauAberto(k) || totalEstrelas() < b.estrelas) return null;
  A.setItem(P + "bau_" + k, "1");
  if (typeof b.premio === "number") ganhaDoces(b.premio);
  else ganhaItem(b.premio);
  return b;
}
function missaoDoDia() {
  const dia = Math.floor(Date.now() / 864e5);
  let a = dia * 2654435761 >>> 0;
  const rnd = () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  rnd();
  const fase = 1 + Math.floor(rnd() * 40), num = dia - 20786;
  const k = `${P}missao_${dia}`, st = JSON.parse(A.getItem(k) || '{"t":0,"ok":0}');
  return {
    dia,
    num,
    fase,
    tipo: liberada(fase) ? "todos" : "termine",
    tent: st.t,
    ok: !!st.ok,
    salva(o) {
      A.setItem(k, JSON.stringify({ t: o.t ?? st.t, ok: o.ok ?? st.ok }));
      Object.assign(st, { t: o.t ?? st.t, ok: o.ok ?? st.ok });
    }
  };
}

// src/plump/_bundle_tmp/audio.js
var BASE = new URL("./assets/audio/", import.meta.url).href;
var SOM = {
  pop: ["cartoon_04", 0.5, 1],
  // CanoStart.audioPop, botoes (HitFXray), mola (SoundHit)
  quique: ["blip", 1, 0.45],
  // HitFX.som do Plump: volume = impacto^2
  metal: ["metal_impact", 1, 0.84],
  // HitFX.som2 (com espinhos): volume = impacto^2 * 0.2
  doce: ["cartoon085", 1, 1.38],
  // Candy -> starsParticles
  powerup: ["laser", 1, 1],
  // Candy da bolha / power-up -> Particle System
  espinhosOff: ["laser", 0.5, 1],
  // PowerUpEspinhos.som ao acabar
  bolhaOff: ["wormpop", 1, 0.88],
  // Bolha.som (Corpo) ao estourar
  hit: ["cartoon_22", 0.49, 1.47],
  // SoundEvent HIT (Plump/GameObject)
  explode: ["wormpop", 1, 0.88],
  // SoundEvent EXPLODE (Corpo)
  tabua: ["light_crate_smash1", 0.82, 1.16],
  // Tabua.som
  festa: ["festa", 0.9, 1],
  // novo (2026-11-30): vinheta das 3 estrelas / fase 40 (substitui as palmas)
  succao: ["succao", 0.9, 1],
  // Freesound 741580 (CC0, escolhido por ele 2026-11-30): Plump sugado pelo cano azul
  tique: ["tique", 0.8, 1]
  // novo (2026-11-30): ultimos 3 s do power-up
};
var ctx = null;
var gSfx = null;
var gMus = null;
var musSrc = null;
var BUF = {};
var ligado = () => !mudoPortal() && A.getItem("plump_som") !== "0";
var musicaLigada = () => !mudoPortal() && A.getItem("plump_mus") !== "0";
function init() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  gSfx = ctx.createGain();
  gSfx.connect(ctx.destination);
  gMus = ctx.createGain();
  gMus.connect(ctx.destination);
  return ctx;
}
async function buf(nome) {
  return BUF[nome] ??= fetch(BASE + nome + ".mp3").then((r) => r.arrayBuffer()).then((a) => new Promise((ok, err) => init().decodeAudioData(a, ok, err)));
}
function destrava() {
  if (!init()) return;
  if (ctx.state !== "running") ctx.resume();
  for (const k in SOM) buf(SOM[k][0]);
}
for (const ev of ["pointerdown", "keydown"]) window.addEventListener(ev, destrava, { capture: true });
document.addEventListener("visibilitychange", () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend();
  else ctx.resume();
});
async function toca(id, volume = 1) {
  (window.__sons ??= []).push(id);
  (window.__sonsV ??= []).push([id, +volume.toFixed(3)]);
  if (!ligado() || !init()) return;
  const s = SOM[id];
  if (!s) return;
  try {
    const b = await buf(s[0]);
    const src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = b;
    src.playbackRate.value = s[2];
    g.gain.value = Math.max(0, Math.min(1, s[1] * volume));
    src.connect(g).connect(gSfx);
    src.start();
  } catch (e) {
  }
}
var FAIXA = "musica";
var musRel = 0;
function faixa(nome) {
  FAIXA = nome;
}
aoMudarMudo((mudo) => {
  const quer = musicaQuer;
  if (mudo) {
    musica(false);
    musicaQuer = quer;
  } else if (quer) musica(true);
});
var musicaQuer = false;
async function musica(on) {
  musicaQuer = !!on;
  if (!init()) return;
  if (!on || !musicaLigada()) {
    clearInterval(musRel);
    if (musSrc) {
      try {
        musSrc.stop();
      } catch (e) {
      }
      musSrc = null;
    }
    return;
  }
  if (musSrc) return;
  try {
    let nome = FAIXA, b;
    try {
      b = await buf(nome);
    } catch (e) {
      delete BUF[nome];
      nome = "musica";
      b = await buf(nome);
    }
    if (musSrc) return;
    const chave = "plump_mus_t_" + nome, t = +(sessionStorage.getItem(chave) || 0) % b.duration;
    musSrc = ctx.createBufferSource();
    musSrc.buffer = b;
    musSrc.loop = true;
    gMus.gain.value = 0.1;
    musSrc.connect(gMus);
    musSrc.start(0, t);
    const t02 = ctx.currentTime - t;
    clearInterval(musRel);
    musRel = setInterval(() => sessionStorage.setItem(chave, (ctx.currentTime - t02).toFixed(2)), 1e3);
  } catch (e) {
  }
}

// src/plump/_bundle_tmp/festa.js
var CORES = ["#ff4096", "#ffc21a", "#5fd13a", "#4aa3f0", "#b05cff", "#ff7a1a"];
var css = false;
function poeCss() {
  if (css) return;
  css = true;
  const s = document.createElement("style");
  s.textContent = `
.fConf{position:absolute;top:-4cqw;width:2.4cqw;height:3.6cqw;border-radius:.5cqw;pointer-events:none;z-index:30;animation:fConf linear forwards}
@keyframes fConf{to{transform:translateY(200cqw) rotate(720deg)}}
.fFogo{position:absolute;width:0;height:0;pointer-events:none;z-index:29}
.fFogo i{position:absolute;left:0;top:0;width:2cqw;height:2cqw;margin:-1cqw;border-radius:50%;animation:fFaisca 1s cubic-bezier(.2,.7,.3,1) forwards}
@keyframes fFaisca{0%{transform:translate(0,0) scale(1.4);opacity:1}70%{opacity:1}100%{transform:translate(var(--dx),calc(var(--dy) + 7cqw)) scale(.3);opacity:0}}
.fFlash{position:absolute;left:0;top:0;width:16cqw;height:16cqw;margin:-8cqw;border-radius:50%;background:radial-gradient(#fff,#fff0 70%);animation:fFlash .35s ease-out forwards}
@keyframes fFlash{from{scale:.2;opacity:1}to{scale:1.5;opacity:0}}
.fEst{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.fEst svg{position:absolute;left:0;top:0;width:var(--t);height:var(--t);margin:calc(var(--t) / -2);animation:fEst var(--d) cubic-bezier(.15,.75,.35,1) forwards}
@keyframes fEst{0%{transform:translate(0,0) rotate(0) scale(.4);opacity:1}15%{scale:1}75%{opacity:1}100%{transform:translate(var(--dx),calc(var(--dy) + 9cqw)) rotate(var(--r)) scale(.7);opacity:0}}
#fZerou{position:absolute;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;background:#2a1408a8;opacity:0;transition:opacity .3s}
#fZerou.on{opacity:1}
#fZerou .cartao{position:relative;width:74cqw;padding:5cqw 5cqw 6cqw;border-radius:6cqw;background:linear-gradient(#fff8ea,#ffe7c2);border:.75cqw solid #a8662c;box-shadow:0 .97cqw 0 #000a;
  display:flex;flex-direction:column;align-items:center;gap:2.4cqw;scale:.6;transition:scale .5s cubic-bezier(.3,1.6,.5,1)}
#fZerou.on .cartao{scale:1}
#fZerou .trofeu{width:30cqw;height:30cqw;margin-top:-17cqw;filter:drop-shadow(0 1cqw 0 #0005);animation:fTrofeu 1.8s ease-in-out .5s infinite}
@keyframes fTrofeu{0%,100%{rotate:-5deg;scale:1}50%{rotate:5deg;scale:1.08}}
#fZerou h2{margin:0;font:400 9.6cqw/1.05 "Luckiest Guy","Arial Black",sans-serif;text-align:center;color:transparent;background:linear-gradient(#ffe680 15%,#ffc21a 55%,#f08a0c 90%);-webkit-background-clip:text;background-clip:text;
  -webkit-text-stroke:.055em #3a1204;paint-order:stroke fill;filter:drop-shadow(0 .07em 0 #0007);padding-top:.1em}
#fZerou .tot{display:flex;align-items:center;gap:2cqw;padding:1.6cqw 5cqw 1cqw;border-radius:6cqw;background:#4a1d06;font:400 8cqw/1 "Luckiest Guy","Arial Black",sans-serif;color:#ffd23a}
#fZerou .tot svg{width:8cqw;height:8cqw;margin-top:-.25em}
#fZerou p{margin:0;font:800 4.4cqw/1.25 "Baloo 2",system-ui,sans-serif;color:#9a5a14;text-align:center}
#fZerou button{margin-top:1cqw;width:100%;height:13cqw;border-radius:7cqw;border:.7cqw solid #fff;cursor:pointer;font:400 6.2cqw/1 "Luckiest Guy","Arial Black",sans-serif;padding-top:.15em;color:#4a1d06;
  background:linear-gradient(#ffe27a,#f7b60c);box-shadow:0 .97cqw 0 #000a;touch-action:manipulation}`;
  document.head.appendChild(s);
}
function chuva(alvo, { rodadas = 25, por = 6, passo = 160 } = {}) {
  poeCss();
  let n = 0;
  const id = setInterval(() => {
    for (let k = 0; k < por; k++) {
      const c = document.createElement("i");
      c.className = "fConf";
      c.style.left = Math.random() * 100 + "%";
      c.style.background = CORES[(n + k) % CORES.length];
      c.style.animationDuration = 2.2 + Math.random() * 1.6 + "s";
      c.style.rotate = Math.random() * 180 + "deg";
      alvo.appendChild(c);
      setTimeout(() => c.remove(), 4e3);
    }
    if (++n > rodadas) clearInterval(id);
  }, passo);
}
function estrelinhas(alvo, x, y, { n = 22 } = {}) {
  poeCss();
  const f = document.createElement("div");
  f.className = "fEst";
  f.style.left = x + "px";
  f.style.top = y + "px";
  f.innerHTML = '<span class="fFlash"></span>';
  for (let k = 0; k < n; k++) {
    const a = (k + Math.random() * 0.6) / n * Math.PI * 2, d = 20 + Math.random() * 20, cor = CORES[k % CORES.length], i = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    i.setAttribute("viewBox", "0 0 24 24");
    i.innerHTML = `<path d="M12 1.5l3.2 6.6 7.3.9-5.4 5 1.4 7.2L12 17.6l-6.5 3.6 1.4-7.2-5.4-5 7.3-.9z" fill="${cor}" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>`;
    i.style.setProperty("--t", 5 + Math.random() * 3 + "cqw");
    i.style.setProperty("--d", 0.9 + Math.random() * 0.5 + "s");
    i.style.setProperty("--r", (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 360) + "deg");
    i.style.setProperty("--dx", Math.cos(a) * d + "cqw");
    i.style.setProperty("--dy", Math.sin(a) * d + "cqw");
    f.appendChild(i);
  }
  alvo.appendChild(f);
  setTimeout(() => f.remove(), 1600);
}
function fogos(alvo, { n = 8, passo = 380, topo: topo2 = [8, 50] } = {}) {
  poeCss();
  for (let j = 0; j < n; j++) setTimeout(() => {
    const f = document.createElement("div"), cor = CORES[Math.floor(Math.random() * CORES.length)];
    f.className = "fFogo";
    f.style.left = 12 + Math.random() * 76 + "%";
    f.style.top = topo2[0] + Math.random() * (topo2[1] - topo2[0]) + "%";
    f.innerHTML = '<span class="fFlash"></span>';
    for (let k = 0; k < 18; k++) {
      const a = k / 18 * Math.PI * 2, d = 11 + Math.random() * 7, i = document.createElement("i");
      i.style.background = cor;
      i.style.boxShadow = `0 0 1.8cqw ${cor}`;
      i.style.setProperty("--dx", Math.cos(a) * d + "cqw");
      i.style.setProperty("--dy", Math.sin(a) * d + "cqw");
      f.appendChild(i);
    }
    alvo.appendChild(f);
    setTimeout(() => f.remove(), 1300);
  }, j * passo + Math.random() * 150);
}
var ESTRELA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8z" fill="#ffd23a" stroke="#ffd23a" stroke-width="1.6" stroke-linejoin="round"/></svg>';
var TROFEU = '<svg class="trofeu" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="fTr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset=".45" stop-color="#ffc21a"/><stop offset="1" stop-color="#e07c00"/></linearGradient></defs><path d="M28 20h44v8h12c0 16-8 26-20 28-3 6-7 9-10 10v10h12v10H34V76h12V66c-3-1-7-4-10-10-12-2-20-12-20-28h12z" fill="#5a2a06" stroke="#5a2a06" stroke-width="8" stroke-linejoin="round"/><path d="M28 20h44v8h12c0 16-8 26-20 28-3 6-7 9-10 10v10h12v10H34V76h12V66c-3-1-7-4-10-10-12-2-20-12-20-28h12z M24 34c1 8 5 14 11 16-2-5-3-10-3-16z M76 34c-1 8-5 14-11 16 2-5 3-10 3-16z" fill="url(#fTr)" fill-rule="evenodd"/><path d="M38 26c0 14 3 24 8 30" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/><path d="M50 30l3 6 6.5.8-4.8 4.4 1.3 6.4L50 44.4l-6 3.2 1.3-6.4-4.8-4.4 6.5-.8z" fill="#fff8d0"/></svg>';
function cartaoZerou(alvo, { titulo, sub: sub2, botao, estrelas: estrelas2, aoFechar, som }) {
  poeCss();
  const w = document.createElement("div");
  w.id = "fZerou";
  w.innerHTML = `<div class="cartao">${TROFEU}<h2></h2><div class="tot">${ESTRELA}<span></span></div><p></p><button type="button"></button></div>`;
  w.querySelector("h2").textContent = titulo;
  w.querySelector(".tot span").textContent = `${estrelas2}/120`;
  w.querySelector("p").textContent = sub2;
  w.querySelector("button").textContent = botao;
  alvo.appendChild(w);
  requestAnimationFrame(() => w.classList.add("on"));
  if (som) som();
  chuva(w, { rodadas: 45, por: 8, passo: 140 });
  fogos(w, { n: 12, passo: 420, topo: [6, 40] });
  w.querySelector("button").addEventListener("click", () => {
    w.classList.remove("on");
    setTimeout(() => {
      w.remove();
      if (aoFechar) aoFechar();
    }, 300);
  });
}

// src/plump/_bundle_tmp/acessorios.js
var L = 'stroke="#2a1206" stroke-width="3" stroke-linejoin="round"';
var L2 = 'stroke="#2a1206" stroke-width="2"';
var ACESS = {
  oculos: {
    c: [0.02, -0.36, -0.03],
    t: [1.016, 0.227],
    vb: "-1 -1 36 8",
    // oculos do meme Thug Life (pedido dele), em pixel art borda branca de adesivo (pedido dele: separar do contorno preto do Plump)
    svg: `<g transform="translate(-1 0)"><g shape-rendering="crispEdges" fill="#fff"><rect x="0" y="0" width="34" height="1"/><rect x="0" y="1" width="34" height="1"/><rect x="1" y="2" width="15" height="1"/><rect x="18" y="2" width="15" height="1"/><rect x="2" y="3" width="14" height="1"/><rect x="18" y="3" width="14" height="1"/><rect x="3" y="4" width="12" height="1"/><rect x="19" y="4" width="12" height="1"/><rect x="4" y="5" width="10" height="1"/><rect x="20" y="5" width="10" height="1"/></g></g><g transform="translate(1 0)"><g shape-rendering="crispEdges" fill="#fff"><rect x="0" y="0" width="34" height="1"/><rect x="0" y="1" width="34" height="1"/><rect x="1" y="2" width="15" height="1"/><rect x="18" y="2" width="15" height="1"/><rect x="2" y="3" width="14" height="1"/><rect x="18" y="3" width="14" height="1"/><rect x="3" y="4" width="12" height="1"/><rect x="19" y="4" width="12" height="1"/><rect x="4" y="5" width="10" height="1"/><rect x="20" y="5" width="10" height="1"/></g></g><g transform="translate(0 -1)"><g shape-rendering="crispEdges" fill="#fff"><rect x="0" y="0" width="34" height="1"/><rect x="0" y="1" width="34" height="1"/><rect x="1" y="2" width="15" height="1"/><rect x="18" y="2" width="15" height="1"/><rect x="2" y="3" width="14" height="1"/><rect x="18" y="3" width="14" height="1"/><rect x="3" y="4" width="12" height="1"/><rect x="19" y="4" width="12" height="1"/><rect x="4" y="5" width="10" height="1"/><rect x="20" y="5" width="10" height="1"/></g></g><g transform="translate(0 1)"><g shape-rendering="crispEdges" fill="#fff"><rect x="0" y="0" width="34" height="1"/><rect x="0" y="1" width="34" height="1"/><rect x="1" y="2" width="15" height="1"/><rect x="18" y="2" width="15" height="1"/><rect x="2" y="3" width="14" height="1"/><rect x="18" y="3" width="14" height="1"/><rect x="3" y="4" width="12" height="1"/><rect x="19" y="4" width="12" height="1"/><rect x="4" y="5" width="10" height="1"/><rect x="20" y="5" width="10" height="1"/></g></g><g transform="translate(-1 -1)"><g shape-rendering="crispEdges" fill="#fff"><rect x="0" y="0" width="34" height="1"/><rect x="0" y="1" width="34" height="1"/><rect x="1" y="2" width="15" height="1"/><rect x="18" y="2" width="15" height="1"/><rect x="2" y="3" width="14" height="1"/><rect x="18" y="3" width="14" height="1"/><rect x="3" y="4" width="12" height="1"/><rect x="19" y="4" width="12" height="1"/><rect x="4" y="5" width="10" height="1"/><rect x="20" y="5" width="10" height="1"/></g></g><g transform="translate(1 -1)"><g shape-rendering="crispEdges" fill="#fff"><rect x="0" y="0" width="34" height="1"/><rect x="0" y="1" width="34" height="1"/><rect x="1" y="2" width="15" height="1"/><rect x="18" y="2" width="15" height="1"/><rect x="2" y="3" width="14" height="1"/><rect x="18" y="3" width="14" height="1"/><rect x="3" y="4" width="12" height="1"/><rect x="19" y="4" width="12" height="1"/><rect x="4" y="5" width="10" height="1"/><rect x="20" y="5" width="10" height="1"/></g></g><g transform="translate(-1 1)"><g shape-rendering="crispEdges" fill="#fff"><rect x="0" y="0" width="34" height="1"/><rect x="0" y="1" width="34" height="1"/><rect x="1" y="2" width="15" height="1"/><rect x="18" y="2" width="15" height="1"/><rect x="2" y="3" width="14" height="1"/><rect x="18" y="3" width="14" height="1"/><rect x="3" y="4" width="12" height="1"/><rect x="19" y="4" width="12" height="1"/><rect x="4" y="5" width="10" height="1"/><rect x="20" y="5" width="10" height="1"/></g></g><g transform="translate(1 1)"><g shape-rendering="crispEdges" fill="#fff"><rect x="0" y="0" width="34" height="1"/><rect x="0" y="1" width="34" height="1"/><rect x="1" y="2" width="15" height="1"/><rect x="18" y="2" width="15" height="1"/><rect x="2" y="3" width="14" height="1"/><rect x="18" y="3" width="14" height="1"/><rect x="3" y="4" width="12" height="1"/><rect x="19" y="4" width="12" height="1"/><rect x="4" y="5" width="10" height="1"/><rect x="20" y="5" width="10" height="1"/></g></g><g shape-rendering="crispEdges" fill="#0a0a0a"><rect x="0" y="0" width="34" height="1"/><rect x="0" y="1" width="34" height="1"/><rect x="1" y="2" width="15" height="1"/><rect x="18" y="2" width="15" height="1"/><rect x="2" y="3" width="14" height="1"/><rect x="18" y="3" width="14" height="1"/><rect x="3" y="4" width="12" height="1"/><rect x="19" y="4" width="12" height="1"/><rect x="4" y="5" width="10" height="1"/><rect x="20" y="5" width="10" height="1"/></g><g shape-rendering="crispEdges" fill="#fff"><rect x="4" y="2" width="2" height="1"/><rect x="6" y="3" width="2" height="1"/><rect x="21" y="2" width="2" height="1"/><rect x="23" y="3" width="2" height="1"/></g>`
  },
  bigode: {
    c: [0, -0.5, -0.115],
    t: [1.36, 0.42],
    vb: "0 0 140 44",
    // bigode guidao, pontas finas para cima (referencia dele 2026-12-03: monstro verde peludo)
    svg: `<defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6240"/><stop offset=".55" stop-color="#5a3c24"/><stop offset="1" stop-color="#2a1a0e"/></linearGradient></defs>
      <g id="bm"><path d="M70 12C78 5 92 6.5 103 13.5C113 20 123 21 131 12L137 3.5C136.5 18 126 30 106 32C90 33.5 78 31 70 26Z" fill="url(#bg1)"/>
      <path d="M73 15C84 10 98 12 108 19M73 20C86 17 100 20 112 25M74 25C86 25 98 27 110 28M110 22C119 23 126 18 132 9" fill="none" stroke="#3a2412" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
      <path d="M75 12.5C84 8.5 94 9.5 102 14M116 19.5C122 19 127 15 131 10" fill="none" stroke="#d8ad7c" stroke-width="2" stroke-linecap="round" opacity=".6"/>
      <path d="M70 12C78 5 92 6.5 103 13.5C113 20 123 21 131 12L137 3.5C136.5 18 126 30 106 32C90 33.5 78 31 70 26Z" fill="none" stroke="#1a0f08" stroke-width="2.4" stroke-linejoin="round"/></g>
      <use href="#bm" transform="translate(140 0) scale(-1 1)"/>
      <path d="M66 13Q70 10.5 74 13" fill="none" stroke="#1a0f08" stroke-width="2" stroke-linecap="round"/>`
  },
  boneP: {
    c: [0, 0.075, -5e-4],
    t: [0.92, 0.42],
    vb: "0 0 80 52",
    // bone vermelho com P (parodia pedida por ele 2026-12-03); arte v2: costuras, botao, brilho
    svg: `<defs><linearGradient id="pr1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7468"/><stop offset=".5" stop-color="#e8262e"/><stop offset="1" stop-color="#b3121b"/></linearGradient>
      <radialGradient id="pr2" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#f4f0ee"/><stop offset="1" stop-color="#d9d0cc"/></radialGradient></defs>
      <path d="M6 41Q5 13 40 12Q75 13 74 41Z" fill="url(#pr1)" ${L}/>
      <path d="M7 37Q40 32 73 37L74 41H6Z" fill="#7a0a10" opacity=".35"/>
      <path d="M23.5 15Q18.5 27 18 40M56.5 15Q61.5 27 62 40" fill="none" stroke="#8a0c12" stroke-width="1.3" opacity=".7"/>
      <path d="M25.5 15.5Q20.8 27 20.4 40M54.5 15.5Q59.2 27 59.6 40" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="2 2" opacity=".35"/>
      <path d="M12 33Q12 20 26 15.5" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".4" fill="none"/>
      <ellipse cx="40" cy="12.6" rx="4.4" ry="2.1" fill="#d61f27" ${L2}/>
      <g transform="translate(40 27) scale(1 1.28) translate(-40 -27)"><circle cx="40" cy="27.6" r="7.4" fill="#7a0a10" opacity=".35"/><circle cx="40" cy="27" r="7.4" fill="url(#pr2)" ${L2}/>
      <path d="M37.6 32V22.2h3.9a3 3 0 0 1 0 6h-3.9" fill="none" stroke="#e01e26" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><g><!--contorno por cima--><path d="M6 41Q5 13 40 12Q75 13 74 41Z" fill="none" ${L}/></g>`,
    extra: [{
      c: [0, -0.055, -0.03],
      t: [0.92, 0.2],
      vb: "0 32 80 20",
      // aba na frente, na altura do topo dos olhos (cobre o topo, o olho nao passa por cima)
      svg: `<defs><linearGradient id="pa1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef3a40"/><stop offset="1" stop-color="#9a0d14"/></linearGradient></defs>
        <path d="M3 43Q40 33 77 43Q79 51 70 50Q40 44 10 50Q1 51 3 43Z" fill="url(#pa1)" ${L}/>
        <path d="M8 44.5Q40 36.5 72 44.5" fill="none" stroke="#fff" stroke-width="1.1" stroke-dasharray="2.4 2" opacity=".45"/>
        <path d="M12 48.6Q40 43.4 68 48.6" fill="none" stroke="#5a060a" stroke-width="1.8" stroke-linecap="round" opacity=".6"/><g><!--contorno por cima--><path d="M3 43Q40 33 77 43Q79 51 70 50Q40 44 10 50Q1 51 3 43Z" fill="none" ${L}/></g>`
    }]
  },
  bone: {
    c: [0, 0.093, -5e-4],
    t: [0.82, 0.5],
    vb: "0 0 80 54",
    // bone de helice (referencia dele 2026-12-03); a helice gira (extra); arte v2: gomos com sombra, costuras, contas na haste
    svg: `<defs><linearGradient id="ha1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#f0a400"/></linearGradient>
      <linearGradient id="ha2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a6a"/><stop offset="1" stop-color="#c81c26"/></linearGradient>
      <linearGradient id="ha3" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a3aa0"/><stop offset="1" stop-color="#3f74f0"/></linearGradient></defs>
      <path d="M39 3v11" stroke="#2a1206" stroke-width="3.6" stroke-linecap="round"/><path d="M39 3v11" stroke="#f2f2f2" stroke-width="1.6"/>
      <path d="M8 42Q8 12 40 12Q72 12 72 42Z" fill="url(#ha1)" ${L}/><path d="M28 13.5Q40 11 52 13.5Q56 28 54 42H26Q24 28 28 13.5Z" fill="url(#ha2)" ${L}/>
      <path d="M52 13.5Q72 18 72 42H54Q56 28 52 13.5Z" fill="url(#ha3)" ${L}/>
      <path d="M26.5 17Q24.2 29 25 41M53.5 17Q55.8 29 55 41" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="2 2" opacity=".5"/>
      <path d="M9 38Q40 33 71 38L72 42H8Z" fill="#000" opacity=".18"/>
      <path d="M13 32Q14 21 23 16.5" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5" fill="none"/>
      <path d="M33 17Q31.5 25 31.8 33" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".35" fill="none"/>
      <ellipse cx="39" cy="12.4" rx="4.4" ry="2.4" fill="#2554c7" ${L2}/><path d="M36.6 11.6h2.4" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".7"/>
      <circle cx="39" cy="7.6" r="2.6" fill="#ffd23a" stroke="#6a4a00" stroke-width="1.2"/><circle cx="38.2" cy="6.8" r=".8" fill="#fff" opacity=".8"/><g><!--contorno por cima--><path d="M8 42Q8 12 40 12Q72 12 72 42Z" fill="none" ${L}/><path d="M28 13.5Q40 11 52 13.5Q56 28 54 42H26Q24 28 28 13.5Z" fill="none" ${L}/><path d="M52 13.5Q72 18 72 42H54Q56 28 52 13.5Z" fill="none" ${L}/></g>`,
    extra: [
      {
        c: [0, -0.055, -0.03],
        t: [0.82, 0.185],
        vb: "0 33 80 20",
        svg: `<defs><linearGradient id="hb1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fd06a"/><stop offset="1" stop-color="#1c8a36"/></linearGradient></defs>
        <path d="M2 44Q40 34 78 44Q80 52 72 52Q40 46 8 52Q0 52 2 44Z" fill="url(#hb1)" ${L}/>
        <path d="M7 45.5Q40 37.5 73 45.5" fill="none" stroke="#fff" stroke-width="1.1" stroke-dasharray="2.4 2" opacity=".5"/>
        <path d="M11 50.2Q40 45.2 69 50.2" fill="none" stroke="#0e5a20" stroke-width="1.8" stroke-linecap="round" opacity=".6"/><g><!--contorno por cima--><path d="M2 44Q40 34 78 44Q80 52 72 52Q40 46 8 52Q0 52 2 44Z" fill="none" ${L}/></g>`
      },
      {
        c: [0, 0.32, -6e-4],
        t: [0.56, 0.13],
        vb: "0 0 60 14",
        gira: 9,
        svg: `<defs><linearGradient id="hc1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd2ff"/><stop offset="1" stop-color="#2f7ae0"/></linearGradient></defs>
        <path d="M30 7C24 1.5 8 0.5 3 4.5C0 7 2 10.5 7 11.5C14 13 25 11 30 7Z" fill="url(#hc1)" stroke="#123a7a" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M30 7C36 2.5 52 1.5 57 4.5C60 7 58 10.5 53 11.5C46 13 35 11.5 30 7Z" fill="url(#hc1)" stroke="#123a7a" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M8 5Q16 3 24 5.5M36 5.5Q44 3 52 5" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>
        <circle cx="30" cy="7" r="3.8" fill="#ffd23a" stroke="#6a4a00" stroke-width="1.3"/><circle cx="29" cy="6" r="1.1" fill="#fff" opacity=".85"/>`
      }
    ]
  },
  laco: {
    c: [0.02, -0.035, -5e-4],
    t: [0.5, 0.37],
    vb: "0 0 60 44",
    // no topo da cabeca, entre os olhos (pedido dele 2026-12-03); arte v2: dobras e sombra
    svg: `<defs><radialGradient id="la1" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#ff9ccb"/><stop offset=".6" stop-color="#ff5fa8"/><stop offset="1" stop-color="#d8327c"/></radialGradient></defs>
      <path d="M30 22Q14 2 5 8Q-1 14 4 30Q10 42 30 22Z" fill="url(#la1)" ${L}/><path d="M30 22Q46 2 55 8Q61 14 56 30Q50 42 30 22Z" fill="url(#la1)" ${L}/>
      <path d="M26 21Q15 14 9 15M26 23Q16 27 10 31M34 21Q45 14 51 15M34 23Q44 27 50 31" fill="none" stroke="#b81d63" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
      <circle cx="13" cy="15" r="2.6" fill="#fff"/><circle cx="8.6" cy="25" r="2" fill="#fff"/><circle cx="17" cy="29" r="1.6" fill="#fff"/><circle cx="47" cy="15" r="2.6" fill="#fff"/><circle cx="51.4" cy="25" r="2" fill="#fff"/><circle cx="43" cy="29" r="1.6" fill="#fff"/>
      <rect x="23" y="14" width="14" height="16" rx="5" fill="#e0307e" ${L}/><path d="M25.8 18.5Q30 16.5 33.5 18" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".7" fill="none"/><path d="M25 27Q30 29 35 27" stroke="#9a1652" stroke-width="1.4" stroke-linecap="round" opacity=".6" fill="none"/><g><!--contorno por cima--><rect x="23" y="14" width="14" height="16" rx="5" fill="none" ${L}/></g>`
  },
  gato: {
    c: [0.025, 0.02, -5e-4],
    t: [1.08, 0.36],
    vb: "0 0 100 34",
    // menores e com a base atras da cabeca (dele 2026-12-03) // orelhas de gato (pedido dele 2026-12-03): pretas com miolo rosa, atras dos olhos
    svg: `<defs><linearGradient id="ga1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3340"/><stop offset="1" stop-color="#121014"/></linearGradient>
      <linearGradient id="ga2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb3cf"/><stop offset="1" stop-color="#ff6fa3"/></linearGradient></defs>
      <g id="go" transform="translate(4 0)"><path d="M8 33Q9 14 14 4Q16 1.5 19 3.5Q30 12 38 30Z" fill="url(#ga1)" ${L}/><path d="M14.5 28Q15 16 17 9Q24 15 29 26Z" fill="url(#ga2)"/>
      <path d="M12 22Q12.5 12 15 6.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".35" fill="none"/></g>
      <use href="#go" transform="translate(100 0) scale(-1 1)"/>`
  },
  coroa: {
    c: [0, 0.06, -5e-4],
    t: [0.62, 0.44],
    vb: "0 0 78 56",
    // arte v2: ouro com volume, joias facetadas, perolas, gravacao na faixa
    svg: `<defs><linearGradient id="co1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6b0"/><stop offset=".4" stop-color="#ffd03a"/><stop offset="1" stop-color="#c47a00"/></linearGradient>
      <linearGradient id="co2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset=".5" stop-color="#f0a800"/><stop offset="1" stop-color="#a86200"/></linearGradient>
      <radialGradient id="co3" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffb3c0"/><stop offset=".45" stop-color="#ff2d55"/><stop offset="1" stop-color="#8a0020"/></radialGradient>
      <radialGradient id="co4" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#c8f0ff"/><stop offset=".45" stop-color="#2fa8ff"/><stop offset="1" stop-color="#0a4a9a"/></radialGradient></defs>
      <path d="M8 50L4 12L22 28L39 4L56 28L74 12L70 50Z" fill="url(#co1)" ${L}/>
      <path d="M22 28L24 44M56 28L54 44M39 4L39 22" stroke="#b06c00" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
      <path d="M9 18L11 40M30 18Q35 12 38 8" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".6" fill="none"/>
      <rect x="7" y="42" width="64" height="11" rx="3" fill="url(#co2)" ${L}/>
      <path d="M10 44.6H68" stroke="#fff6c0" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>
      <path d="M27 47.5l2.4-2.4 2.4 2.4-2.4 2.4zM46.2 47.5l2.4-2.4 2.4 2.4-2.4 2.4zM12 47.5l2-2 2 2-2 2zM62 47.5l2-2 2 2-2 2z" fill="#ffe680" stroke="#a86200" stroke-width=".8"/>
      <circle cx="4" cy="12" r="4" fill="#fff4dc" ${L2}/><circle cx="39" cy="4" r="4" fill="#fff4dc" ${L2}/><circle cx="74" cy="12" r="4" fill="#fff4dc" ${L2}/>
      <circle cx="2.8" cy="10.8" r="1.2" fill="#fff"/><circle cx="37.8" cy="2.8" r="1.2" fill="#fff"/><circle cx="72.8" cy="10.8" r="1.2" fill="#fff"/>
      <path d="M39 24l6.4 6.6-6.4 7.4-6.4-7.4z" fill="url(#co3)" ${L2}/><path d="M39 24l-2.2 6.6h4.4z" fill="#fff" opacity=".55"/>
      <circle cx="20" cy="37" r="3.8" fill="url(#co4)" ${L2}/><circle cx="58" cy="37" r="3.8" fill="url(#co4)" ${L2}/>
      <circle cx="18.9" cy="35.9" r="1.1" fill="#fff" opacity=".85"/><circle cx="56.9" cy="35.9" r="1.1" fill="#fff" opacity=".85"/><g><!--contorno por cima--><path d="M8 50L4 12L22 28L39 4L56 28L74 12L70 50Z" fill="none" ${L}/><rect x="7" y="42" width="64" height="11" rx="3" fill="none" ${L}/></g>`
  }
};
ACESS.palhaco = (() => {
  const P2 = [["#ff5a2a", "#e0280e", "#a81400"], ["#ff9a1e", "#f06a00", "#b04800"], ["#ffe24a", "#f5c000", "#b88a00"], ["#5edc5a", "#22a838", "#127020"], ["#4f8cff", "#2456d8", "#14309a"], ["#b27cff", "#7a3ee0", "#4a1a9a"]];
  const cor = (u) => {
    const k = Math.abs(u);
    return P2[k < 0.2 ? 0 : k < 0.36 ? 1 : k < 0.52 ? 2 : k < 0.68 ? 3 : k < 0.84 ? 4 : 5];
  };
  let sem = 7;
  const rnd = () => (sem = (sem * 9301 + 49297) % 233280) / 233280;
  const cachos = [], arco = (rx, ry, n, r, a0) => {
    for (let i = 0; i < n; i++) {
      const u = -1 + 2 * i / (n - 1), t = u * a0;
      cachos.push({ x: 70 + Math.sin(t) * rx + (rnd() - 0.5) * 2, y: 66 - Math.cos(t) * ry + (rnd() - 0.5) * 2, r: r * (0.9 + 0.2 * rnd()), u, g: rnd() * 6.28 });
    }
  };
  arco(57.5, 54, 18, 11, 1.95);
  arco(42, 40, 12, 10.5, 1.75);
  cachos.sort((p, q) => q.y - p.y);
  let sil = "", cor1 = "", det = "", defs = "";
  P2.forEach((c, i) => {
    defs += `<radialGradient id="pw${i}" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`;
  });
  for (const c of cachos) {
    const i = P2.indexOf(cor(c.u)), k = P2[i];
    sil += `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${(c.r + 2).toFixed(1)}"/>`;
    cor1 += `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${c.r.toFixed(1)}" fill="url(#pw${i})" stroke="${k[2]}" stroke-width="1.6"/>`;
    const lac = (x, y, r, g) => {
      const a = Math.cos(g), b = Math.sin(g);
      return `<path d="M${(x - r * a).toFixed(1)} ${(y - r * b).toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${(r * 1.2 * a).toFixed(1)} ${(r * 1.2 * b).toFixed(1)}" fill="none" stroke="${k[2]}" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>`;
    };
    det += lac(c.x - c.r * 0.25, c.y + c.r * 0.15, c.r * 0.32, c.g) + lac(c.x + c.r * 0.3, c.y - c.r * 0.2, c.r * 0.26, c.g + 2) + `<path d="M${(c.x - c.r * 0.62).toFixed(1)} ${(c.y - c.r * 0.05).toFixed(1)}A${(c.r * 0.62).toFixed(1)} ${(c.r * 0.62).toFixed(1)} 0 0 1 ${(c.x - c.r * 0.05).toFixed(1)} ${(c.y - c.r * 0.62).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".4"/>`;
  }
  return {
    c: [0.012, -0.18, -5e-4],
    t: [1.15, 0.7],
    vb: "0 0 140 100",
    // medido no traco dele: de ~0.68 para cada lado do centro, topo ~0.40 acima do topo dos olhos // caixa com folga: nenhum cacho cortado reto
    svg: `<defs>${defs}</defs><g fill="#2a1206">${sil}</g>${cor1}${det}`,
    extra: [{
      c: [0.02, -0.4, -0.12],
      t: [0.27, 0.27],
      vb: "0 0 40 40",
      // nariz vermelho redondo, na frente, entre e abaixo dos olhos
      svg: `<defs><radialGradient id="pn1" cx=".36" cy=".32" r=".72"><stop offset="0" stop-color="#ff8a7a"/><stop offset=".5" stop-color="#f02a1e"/><stop offset="1" stop-color="#9a0c06"/></radialGradient></defs>
        <circle cx="20" cy="20" r="17" fill="url(#pn1)"/><ellipse cx="14" cy="13" rx="5" ry="3.4" fill="#fff" opacity=".75" transform="rotate(-30 14 13)"/><circle cx="25.5" cy="11" r="1.6" fill="#fff" opacity=".7"/>
        <g><!--contorno por cima--><circle cx="20" cy="20" r="17" fill="none" stroke="#2a1206" stroke-width="3"/></g>`
    }]
  };
})();
var svgURL = (id) => {
  const a = ACESS[id];
  if (!a) return "";
  const [x0, y0, w, h] = a.vb.split(" ").map(Number), kx = w / a.t[0], ky = h / a.t[1];
  let s = "", topo2 = y0, fundo2 = y0 + h;
  for (const e of a.extra || []) {
    const W2 = e.t[0] * kx, H2 = e.t[1] * ky, cx = x0 + w / 2 - (e.c[0] - a.c[0]) * kx, cy2 = y0 + h / 2 - (e.c[1] - a.c[1]) * ky;
    s += `<svg x="${cx - W2 / 2}" y="${cy2 - H2 / 2}" width="${W2}" height="${H2}" viewBox="${e.vb}" preserveAspectRatio="none">${e.svg}</svg>`;
    topo2 = Math.min(topo2, cy2 - H2 / 2);
    fundo2 = Math.max(fundo2, cy2 + H2 / 2);
  }
  const alt = (fundo2 - topo2) / ky;
  return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${a.t[0] * 100}" height="${alt * 100}" viewBox="${x0} ${topo2} ${w} ${fundo2 - topo2}" preserveAspectRatio="none">${a.svg}${s}</svg>`);
};

// src/plump/_bundle_tmp/bau3d.js
var W = 56;
var H = 24;
var D2 = 40;
var R = D2 / 2;
var RV = 27;
var M = 5.5;
var RC = 4.5;
var T = 5;
var YAW = -32 * Math.PI / 180;
var PITCH = 24 * Math.PI / 180;
var cy = Math.cos(YAW);
var sy = Math.sin(YAW);
var cp = Math.cos(PITCH);
var sp = Math.sin(PITCH);
var LUZ = (() => {
  const v = [-0.45, 0.8, 0.45], n = Math.hypot(...v);
  return v.map((a) => a / n);
})();
var cam = (p) => {
  const x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy, y2 = p[1] * cp - z1 * sp, z2 = p[1] * sp + z1 * cp;
  return [x1, -y2, z2];
};
var camN = (n) => cam(n)[2];
var add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
var sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var len = (a) => Math.hypot(...a);
var unit = (a) => mul(a, 1 / (len(a) || 1));
var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
var escH = (h, k) => "#" + hex(h).map((v) => Math.max(0, Math.min(255, Math.round(v * k))).toString(16).padStart(2, "0")).join("");
var esc = escH;
var mix = (h1, h2, f) => {
  const a = hex(h1), b = hex(h2);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, f))).toString(16).padStart(2, "0")).join("");
};
var luz = (n) => Math.max(0, dot(n, LUZ));
var f2 = (v) => v.toFixed(2);
var PAL = {
  madeira: { L: "#e0823c", B: "#b4511c", E: "#6a2408", dentro: "#3e1206", dentroL: "#6e2a0c", ol: "#1a0a02", veio: "#5a1e06" },
  roxo: { L: "#b47cff", B: "#8240e0", E: "#3f128a", dentro: "#1e0646", dentroL: "#3c1280", ol: "#12032e", veio: "#38107a" },
  ouro: { L: "#fff27a", B: "#ffc81a", E: "#c47400" }
};
var LI = 1.55;
var ouroN = (n, k = 1) => {
  const c = camN(n), l = luz(n);
  const base = c < 0.35 ? mix(PAL.ouro.E, PAL.ouro.B, c / 0.35) : l > 0.62 ? mix(PAL.ouro.B, PAL.ouro.L, (l - 0.62) / 0.3) : PAL.ouro.B;
  return esc(base, k);
};
var rr = (hx, hz, rc, y, n = 5) => {
  const p = [];
  rc = Math.max(0.01, Math.min(rc, hx, hz));
  for (const [cx, cz, a0] of [[hx - rc, hz - rc, 0], [-hx + rc, hz - rc, 90], [-hx + rc, -hz + rc, 180], [hx - rc, -hz + rc, 270]])
    for (let i = 0; i <= n; i++) {
      const t = (a0 + 90 * i / n) * Math.PI / 180;
      p.push([cx + rc * Math.cos(t), y, cz + rc * Math.sin(t)]);
    }
  return p;
};
var CHAMADA = 0;
function bauSVG(ang, roxo, opt = {}) {
  const C = roxo ? PAL.roxo : PAL.madeira, O = PAL.ouro, a = (ang || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  const uid = opt.id ?? "c" + ++CHAMADA, OLW = opt.ol ?? 3.2, tabuas = opt.tabuas ?? 1;
  const defs = [];
  let ng = 0;
  const id = () => "b" + (roxo ? "r" : "m") + uid + "_" + ng++;
  const path = (q) => "M" + q.map((p) => f2(p[0]) + " " + f2(p[1])).join("L") + "Z";
  const zOf = (pts) => pts.reduce((s2, p) => s2 + cam(p)[2], 0) / pts.length;
  const quad = (o, U, V) => [o, add(o, U), add(add(o, U), V), add(o, V)];
  const tampa = (p) => {
    const dy = p[1] - H, dz = p[2] + D2 / 2;
    return [p[0], H + dy * ca + dz * sa, -D2 / 2 - dy * sa + dz * ca];
  };
  const tampaN = (n) => [n[0], n[1] * ca + n[2] * sa, -n[1] * sa + n[2] * ca];
  const linha = (pts, w = LI, cor = C.ol) => `<path d="M${pts.map((p) => f2(p[0]) + " " + f2(p[1])).join("L")}" stroke="${cor}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const almofada = (o, U, V, pal, k) => {
    const c = cam(add(add(o, mul(U, 0.5)), mul(V, 0.5))), u = cam(add(o, U)), o2 = cam(o), v = cam(add(o, V));
    const Ux = (u[0] - o2[0]) / 2, Uy = (u[1] - o2[1]) / 2, Vx = (v[0] - o2[0]) / 2, Vy = (v[1] - o2[1]) / 2, i = id();
    defs.push(`<radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1.32" fx="-0.18" fy="0.22" gradientTransform="matrix(${f2(Ux)} ${f2(Uy)} ${f2(Vx)} ${f2(Vy)} ${f2(c[0])} ${f2(c[1])})"><stop offset="0" stop-color="${esc(pal.L, k)}"/><stop offset=".55" stop-color="${esc(pal.B, k)}"/><stop offset="1" stop-color="${esc(pal.E, k)}"/></radialGradient>`);
    return `url(#${i})`;
  };
  const linear = (p1, p2, stops) => {
    const i = id(), a1 = cam(p1), b1 = cam(p2);
    defs.push(`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${f2(a1[0])}" y1="${f2(a1[1])}" x2="${f2(b1[0])}" y2="${f2(b1[1])}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`);
    return `url(#${i})`;
  };
  const kFace = (n) => 0.78 + 0.3 * luz(n);
  const ouroV = (topo3, base, k) => linear(topo3, base, [[0, esc("#ffd42e", k)], [0.5, esc("#f7b915", k)], [1, esc("#bf6f00", k)]]);
  const recorte = (ds) => {
    const i = id();
    defs.push(`<clipPath id="${i}">${ds.map((d) => `<path d="${d}"/>`).join("")}</clipPath>`);
    return i;
  };
  const preso = (cid, html) => `<g clip-path="url(#${cid})">${html}</g>`;
  const contorno = (d) => `<path d="${d}" fill="none" stroke="${C.ol}" stroke-width="${LI}" stroke-linejoin="round"/>`;
  const corpo = [], tampaG = [];
  const face = (o, U, V, n, mu, mv) => {
    if (camN(n) <= 0) return;
    const k = kFace(n), lu = len(U), lv = len(V), u = mul(U, 1 / lu), v = mul(V, 1 / lv), z = zOf(quad(o, U, V));
    const g = ouroV(add(o, V), o, k);
    corpo.push({ z, d: path(quad(o, U, V).map(cam)), fill: g, sw: 0.6, st: g });
    const io = add(add(o, mul(u, mu)), mul(v, mv)), iU = mul(u, lu - 2 * mu), iV = mul(v, lv - 2 * mv + 1);
    const dP = path(quad(io, iU, iV).map(cam)), cP = recorte([dP]);
    corpo.push({ z: z + 0.01, d: dP, fill: almofada(io, iU, iV, C, k), sw: LI });
    corpo.push({ z: z + 0.04, raw: contorno(dP) });
    for (let t = 1; t <= tabuas; t++) {
      const a1 = add(io, mul(iV, t / (tabuas + 1))), b1 = add(a1, iU), q = [add(a1, mul(u, 0.8)), add(b1, mul(u, -0.8))].map(cam), q2 = [add(a1, add(mul(v, -1.2), mul(u, 0.8))), add(b1, add(mul(v, -1.2), mul(u, -0.8)))].map(cam);
      corpo.push({ z: z + 0.02, raw: preso(cP, linha(q, 1.2, C.veio) + `<path d="M${f2(q2[0][0])} ${f2(q2[0][1])}L${f2(q2[1][0])} ${f2(q2[1][1])}" stroke="#fff" stroke-width=".8" stroke-linecap="round" opacity=".22"/>`) });
    }
    if (camN(n) > 0.3) {
      const p1 = add(add(io, mul(iV, 0.82)), mul(iU, 0.08)), p2 = add(p1, mul(iU, 0.4)), q = [p1, p2].map(cam);
      corpo.push({ z: z + 0.03, raw: `<path d="M${f2(q[0][0])} ${f2(q[0][1])}L${f2(q[1][0])} ${f2(q[1][1])}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>`.replace(/^/, "").replace(/(.*)/s, (m) => preso(cP, m)) });
    }
  };
  if (ang > 2) {
    const fy = 3, hx = W / 2 - T, hz = D2 / 2 - T;
    const parede = (pts, n, zz, fill) => corpo.push({ z: zz, d: path(pts.map(cam)), fill, sw: LI });
    parede([[-hx, H, -hz], [hx, H, -hz], [hx, fy, -hz], [-hx, fy, -hz]], [0, 0, 1], -999, linear([0, H, -hz], [0, fy, -hz], [[0, C.dentroL], [0.55, C.dentro], [1, esc(C.dentro, 0.8)]]));
    parede([[-hx, H, hz], [-hx, H, -hz], [-hx, fy, -hz], [-hx, fy, hz]], [1, 0, 0], -998, linear([-hx, H, 0], [-hx, fy, 0], [[0, esc(C.dentroL, 0.85)], [1, esc(C.dentro, 0.7)]]));
    parede([[-hx, fy, -hz], [hx, fy, -hz], [hx, fy, hz], [-hx, fy, hz]], [0, 1, 0], -997, esc(C.dentro, 0.75));
    {
      const q = [[-hx, H * 0.55, -hz], [hx, H * 0.55, -hz]].map(cam), cT = recorte([path([[-hx, H, -hz], [hx, H, -hz], [hx, fy, -hz], [-hx, fy, -hz]].map(cam))]);
      corpo.push({ z: -996, raw: preso(cT, linha(q, 1.3, esc(C.dentro, 0.6))) });
    }
  }
  const hx0 = W / 2 - RC, hz0 = D2 / 2 - RC;
  face([-hx0, 0, D2 / 2], [2 * hx0, 0, 0], [0, H, 0], [0, 0, 1], M - RC + 0.8, M);
  face([W / 2, 0, hz0], [0, 0, -2 * hz0], [0, H, 0], [1, 0, 0], M - RC + 0.8, M);
  face([-W / 2, 0, -hz0], [0, 0, 2 * hz0], [0, H, 0], [-1, 0, 0], M - RC + 0.8, M);
  face([hx0, 0, -D2 / 2], [-2 * hx0, 0, 0], [0, H, 0], [0, 0, -1], M - RC + 0.8, M);
  for (const [cx, cz, a0] of [[hx0, hz0, 0], [hx0, -hz0, -90], [-hx0, -hz0, -180], [-hx0, hz0, 90]]) {
    const NS = 5;
    for (let i = 0; i < NS; i++) {
      const b0 = (a0 + 90 * i / NS) * Math.PI / 180, b1 = (a0 + 90 * (i + 1) / NS) * Math.PI / 180, bm = (b0 + b1) / 2;
      const n = [Math.cos(bm), 0, Math.sin(bm)];
      if (camN(n) <= 0) continue;
      const k = kFace(n);
      const p0 = [cx + RC * Math.cos(b0), 0, cz + RC * Math.sin(b0)], p1 = [cx + RC * Math.cos(b1), 0, cz + RC * Math.sin(b1)];
      const q = [p0, p1, [p1[0], H, p1[2]], [p0[0], H, p0[2]]], g = ouroV([0, H, 0], [0, 0, 0], k * (0.92 + 0.16 * Math.max(0, camN(n))));
      corpo.push({ z: zOf(q), d: path(q.map(cam)), fill: g, sw: 0.6, st: g });
    }
  }
  {
    const fora = rr(W / 2, D2 / 2, RC, H), dentro = rr(W / 2 - T, D2 / 2 - T, Math.max(0.6, RC - T), H).reverse();
    corpo.push({ z: 50, d: path(fora.map(cam)) + path(dentro.map(cam)).replace("M", "M"), fill: ang > 2 ? ouroN([0, 1, 0], 1.02) : "none", sw: ang > 2 ? LI : 0, evenodd: true });
  }
  {
    const n = [0, 0, 1], zf = D2 / 2 + 0.25, cyF = H * 0.58, w = 6.2, hh = 6.8, pl = [];
    for (let i = 0; i <= 12; i++) {
      const t = Math.PI * i / 12;
      pl.push([w * Math.cos(t), cyF + Math.sin(t) * w * 0.9, zf]);
    }
    pl.push([-w, cyF - hh, zf], [w, cyF - hh, zf]);
    if (camN(n) > 0) {
      const k = kFace(n);
      const dF = path(pl.map(cam)), cF = recorte([dF]);
      corpo.push({ z: 60, d: dF, fill: almofada([-w, cyF - hh, zf], [2 * w, 0, 0], [0, hh + w * 0.9, 0], O, k), sw: LI });
      const kh = [];
      for (let i = 0; i < 12; i++) {
        const t = 2 * Math.PI * i / 12;
        kh.push([1.8 * Math.cos(t), cyF + 0.4 + 1.8 * Math.sin(t), zf + 0.1]);
      }
      corpo.push({ z: 61, d: path(kh.map(cam)), fill: "#1b1410", sw: 0 });
      corpo.push({ z: 61, d: path([[-1.05, cyF - 0.4, zf + 0.1], [1.05, cyF - 0.4, zf + 0.1], [1.5, cyF - 4.3, zf + 0.1], [-1.5, cyF - 4.3, zf + 0.1]].map(cam)), fill: "#1b1410", sw: 0 });
      const g = cam([-w * 0.45, cyF + w * 0.5, zf + 0.2]);
      corpo.push({ z: 62, raw: preso(cF, `<circle cx="${f2(g[0])}" cy="${f2(g[1])}" r="1.1" fill="#fff" opacity=".85"/>`) + contorno(dF) });
    }
  }
  const NT = 28, NF = 8, xsL = [], LAB = Math.PI / 16;
  const TS = [0, LAB];
  for (let j = 1; j < NT; j++) TS.push(LAB + (Math.PI - LAB) * j / (NT - 1));
  const BORDA = 1.2;
  for (let i = NF; i >= 0; i--) {
    const f = Math.PI / 2 * i / NF;
    xsL.push({ x: -(W / 2 - RC + RC * Math.sin(f)), d: RC * (1 - Math.cos(f)) });
  }
  const xs = [...xsL, { x: -(W / 2 - M), d: 0 }, { x: W / 2 - M, d: 0 }, ...xsL.slice().reverse().map((q) => ({ x: -q.x, d: q.d }))];
  const ptL = (x, t, d = 0, ins = 0) => [x, H + (RV - d - ins) * Math.sin(t), (R - d - ins) * Math.cos(t)];
  const ptT = (x, t, r = R) => tampa([x, H + r * RV / R * Math.sin(t), r * Math.cos(t)]);
  const nT = (t) => {
    const a1 = Math.sin(t) / RV, b1 = Math.cos(t) / R, n = Math.hypot(a1, b1);
    return tampaN([0, a1 / n, b1 / n]);
  };
  const eixo = tampa([0, H, 0]);
  const ex = (() => {
    const p = cam([1, 0, 0]), q = cam([0, 0, 0]), dx = p[0] - q[0], dy = p[1] - q[1], n = Math.hypot(dx, dy);
    return [dx / n, dy / n];
  })(), perp = [-ex[1], ex[0]];
  const amostras = [];
  for (let i = 0; i <= 48; i++) {
    const t = Math.PI * i / 48;
    if (camN(nT(t)) > -0.02) {
      const p = cam(ptT(0, t));
      amostras.push({ t, s: p[0] * perp[0] + p[1] * perp[1], l: luz(nT(t)), p });
    }
  }
  const gradTampa = (pal) => {
    if (amostras.length < 2) return pal.B;
    amostras.sort((p, q) => p.s - q.s);
    const s0 = amostras[0].s, s1 = amostras[amostras.length - 1].s, i = id(), a1 = amostras[0].p;
    const stops = amostras.map((q) => {
      const f = (q.s - s0) / (s1 - s0 || 1), borda = Math.min(f, 1 - f) * 2, kq = 0.72 + 0.45 * q.l;
      const c = borda < 0.25 ? mix(escH(pal.E, kq), escH(pal.B, kq), borda / 0.25) : borda < 0.7 ? mix(escH(pal.B, kq), escH(pal.L, kq), (borda - 0.25) / 0.45 * 0.6) : esc(pal.L, kq * 0.98);
      return `<stop offset="${f.toFixed(3)}" stop-color="${c}"/>`;
    });
    const fim = [a1[0] + perp[0] * (s1 - s0), a1[1] + perp[1] * (s1 - s0)];
    defs.push(`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${f2(a1[0])}" y1="${f2(a1[1])}" x2="${f2(fim[0])}" y2="${f2(fim[1])}">${stops.join("")}</linearGradient>`);
    return `url(#${i})`;
  };
  const gW = gradTampa(C);
  const dFora = [], dMad = [];
  const mid = Math.floor(xs.length / 2) - 1;
  const vis = /* @__PURE__ */ new Set();
  let hL = "", hB = "";
  for (let j = 0; j < NT; j++) {
    const t02 = TS[j], t1 = TS[j + 1];
    for (let i = 0; i < xs.length - 1; i++) {
      const A2 = xs[i], B = xs[i + 1];
      const q = [ptL(A2.x, t02, A2.d), ptL(B.x, t02, B.d), ptL(B.x, t1, B.d), ptL(A2.x, t1, A2.d)].map(tampa);
      let n = unit(cross(sub(q[1], q[0]), sub(q[3], q[0])));
      const cen = mul(q.reduce((s2, p) => add(s2, p), [0, 0, 0]), 0.25);
      if (dot(n, sub(cen, [eixo[0] * 0 + cen[0] * 0 + (A2.x + B.x) / 2, eixo[1], eixo[2]])) < 0) n = mul(n, -1);
      if (camN(n) <= 0) continue;
      const ouro = i !== mid || j === 0, fill = ouro ? ouroN(n, 0.98) : gW;
      const dq = path(q.map(cam));
      dFora.push(dq);
      if (!ouro) dMad.push(dq);
      vis.add(i + "," + j);
      const P2 = (x, t, d) => cam(tampa(ptL(x, t, d))), seg = (p1, p2) => `M${f2(p1[0])} ${f2(p1[1])}L${f2(p2[0])} ${f2(p2[1])}`;
      if (i === mid) {
        hL += seg(P2(A2.x, t02, 0), P2(A2.x, t1, 0)) + seg(P2(B.x, t02, 0), P2(B.x, t1, 0));
        if (j === 0) hL += seg(P2(A2.x, t1, 0), P2(B.x, t1, 0));
      }
      if (j === 0) hB += seg(P2(A2.x, 0, A2.d), P2(B.x, 0, B.d));
      if (j === NT - 1) hB += seg(P2(A2.x, Math.PI, A2.d), P2(B.x, Math.PI, B.d));
      tampaG.push({ z: zOf(q), d: dq, fill, sw: 0.6, st: fill });
    }
  }
  const cFora = dFora.length ? recorte(dFora) : null;
  if (hL) tampaG.push({ z: 500, raw: `<path d="${hL}" stroke="${C.ol}" stroke-width="${LI}" stroke-linecap="round" fill="none"/>` });
  if (hB) tampaG.push({ z: 501, raw: `<path d="${hB}" stroke="${C.ol}" stroke-width="${BORDA}" stroke-linecap="round" fill="none"/>` });
  for (const lado of [-1, 1]) {
    const x = lado * W / 2, n = tampaN([lado, 0, 0]);
    if (camN(n) <= 0) continue;
    const k = kFace(n), arco = [], pain = [];
    for (let j = 0; j <= NT; j++) {
      const t = Math.PI * j / NT;
      arco.push(tampa(ptL(x, t, RC)));
      pain.push(tampa(ptL(x + lado * 0.05, t, RC, 2.6)));
    }
    const z = zOf(arco), g = linear(tampa([x, H + RV - RC, 0]), tampa([x, H, 0]), [[0, esc("#ffd42e", k)], [0.5, esc("#f7b915", k)], [1, esc("#bf6f00", k)]]);
    tampaG.push({ z, d: path(arco.map(cam)), fill: g, sw: 0.6, st: g });
    tampaG.push({ z: z + 0.01, d: path(pain.map(cam)), fill: almofada(tampa([x, H, -(R - RC - 2.6)]), sub(tampa([x, H, R - RC - 2.6]), tampa([x, H, -(R - RC - 2.6)])), sub(tampa([x, H + RV - RC - 2.6, 0]), tampa([x, H, 0])), C, k), sw: LI });
    {
      const c1 = cam(tampa(ptL(x, 0, RC))), c2 = cam(tampa(ptL(x, Math.PI, RC)));
      tampaG.push({ z: z + 0.02, raw: `<path d="M${f2(c1[0])} ${f2(c1[1])}L${f2(c2[0])} ${f2(c2[1])}" stroke="${C.ol}" stroke-width="${BORDA}" stroke-linecap="round"/>` });
    }
  }
  {
    const hx = W / 2 - T;
    for (let j = 0; j < NT; j++) {
      const t02 = TS[j], t1 = TS[j + 1], tm = (t02 + t1) / 2, nIn = mul(nT(tm), -1);
      if (camN(nIn) <= 0) continue;
      const q = [ptL(-hx, t02, 0, T), ptL(hx, t02, 0, T), ptL(hx, t1, 0, T), ptL(-hx, t1, 0, T)].map(tampa), k = 0.8 + 0.35 * luz(nIn), cor = esc(mix(C.dentro, C.dentroL, 0.25 + 0.75 * Math.sin(tm)), k);
      tampaG.push({ z: zOf(q) - 30, d: path(q.map(cam)), fill: cor, sw: 0.6, st: cor });
    }
    for (const lado of [-1, 1]) {
      const n = tampaN([-lado, 0, 0]);
      if (camN(n) <= 0) continue;
      const arco = [];
      for (let j = 0; j <= NT; j++) arco.push(tampa(ptL(lado * hx, Math.PI * j / NT, 0, T)));
      tampaG.push({ z: zOf(arco) - 30, d: path(arco.map(cam)), fill: esc(C.dentro, 0.85), sw: LI });
    }
    const nB = tampaN([0, -1, 0]);
    if (camN(nB) > 0 && camN(nB) <= 0.25) {
      const hz = R - T, lado = (sx) => [[sx * W / 2, H, -(R - RC)], [sx * W / 2, H, R - RC], [sx * (W / 2 - 1.4), H, R - RC], [sx * (W / 2 - 1.4), H, -(R - RC)]].map(tampa);
      for (const sx of [-1, 1]) {
        const q = lado(sx);
        tampaG.push({ z: 450, d: path(q.map(cam)), fill: ouroN(nB, 0.95), sw: 0, st: "none" });
      }
      const fr = [[-W / 2 + RC, H, R], [W / 2 - RC, H, R], [hx, H, hz], [-hx, H, hz]].map(tampa);
      tampaG.push({ z: 451, d: path(fr.map(cam)), fill: C.ol, sw: 0, st: "none" });
    }
    if (camN(nB) > 0.25) {
      const fora = rr(W / 2, R, RC, H).map(tampa), dentro = rr(hx, R - T, Math.max(0.6, RC - T), H).reverse().map(tampa);
      tampaG.push({ z: 450, d: path(fora.map(cam)) + path(dentro.map(cam)), fill: ouroN(nB, 0.95), sw: LI, evenodd: true });
    }
  }
  {
    let best = null;
    for (const q of amostras) {
      const b = q.l * (camN(nT(q.t)) > 0.2 ? 1 : 0);
      if (!best || b > best.b) best = { b, t: q.t };
    }
    if (best && best.b > 0.3 && ang < 50) {
      const tA = best.t - 0.2, tB = best.t + 0.2, xA = -W / 2 + M + 3, xB = W / 2 - M - 14, pts = [];
      for (let i = 0; i <= 6; i++) pts.push(cam(ptT(xA, tA + (tB - tA) * i / 6, R + 0.1)));
      for (let i = 6; i >= 0; i--) pts.push(cam(ptT(xB, tA + (tB - tA) * i / 6, R + 0.1)));
      const dd = "M" + pts.map((p) => f2(p[0]) + " " + f2(p[1])).join("L") + "Z", dt = cam(ptT(W / 2 - M - 8, best.t, R + 0.1));
      if (dMad.length) tampaG.push({ z: 450, raw: preso(recorte(dMad), `<g opacity=".55"><path d="${dd}" fill="#fff" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></g><circle cx="${f2(dt[0])}" cy="${f2(dt[1])}" r="2" fill="#fff" opacity=".55"/>`) });
    }
  }
  const ord = (g) => g.sort((p, q) => p.z - q.z);
  const lista2 = ang < 70 ? ord(corpo).concat(ord(tampaG)) : ord(tampaG).concat(ord(corpo));
  let s = "", sil = "";
  for (const p of lista2) if (p.d && p.fill !== "none") sil += `<path d="${p.d}"/>`;
  s += `<g fill="${C.ol}" stroke="${C.ol}" stroke-width="${OLW}" stroke-linejoin="round">${sil}</g>`;
  const fo = id(), A0 = 0.127, A1 = 0.64, K = 25;
  defs.push(`<filter id="${fo}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b"/><feComponentTransfer in="b" result="f"><feFuncA type="linear" slope="${K}" intercept="${0.5 - A0 * K}"/></feComponentTransfer><feComponentTransfer in="b" result="d"><feFuncA type="linear" slope="${K}" intercept="${0.5 - A1 * K}"/></feComponentTransfer><feComposite in="f" in2="d" operator="out" result="a"/><feFlood flood-color="${C.ol}"/><feComposite in2="a" operator="in"/></filter>`);
  let topo2 = `<g filter="url(#${fo})" fill="#000">${sil}</g>`;
  for (const p of lista2) s += p.raw ? p.raw : `<path d="${p.d}" fill="${p.fill}"${p.evenodd ? ' fill-rule="evenodd"' : ""} stroke="${p.st || C.ol}" stroke-width="${p.sw}" stroke-linejoin="round"/>`;
  s += topo2;
  const sombra = cam([0, 0, 0]);
  return `<svg viewBox="${VB}" aria-hidden="true"><defs>${defs.join("")}</defs><ellipse cx="${sombra[0].toFixed(1)}" cy="${(sombra[1] + 3).toFixed(1)}" rx="${(W * 0.64).toFixed(1)}" ry="${(D2 * 0.34).toFixed(1)}" fill="#0004"/>${s}</svg>`;
}
var VB;
var calcVB = () => {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const pts = [];
  for (const x of [-W / 2, W / 2]) for (const y of [0, H]) for (const z of [-D2 / 2, D2 / 2]) pts.push([x, y, z]);
  for (const a of [0, 105]) {
    const ca = Math.cos(a * Math.PI / 180), sa = Math.sin(a * Math.PI / 180);
    for (const x of [-W / 2, W / 2]) for (let i = 0; i <= 12; i++) {
      const t = Math.PI * i / 12, dy = RV * Math.sin(t), dz = R * Math.cos(t) + D2 / 2;
      pts.push([x, H + dy * ca + dz * sa, -D2 / 2 - dy * sa + dz * ca]);
    }
  }
  for (const p of pts) {
    const c = cam(p);
    x0 = Math.min(x0, c[0]);
    x1 = Math.max(x1, c[0]);
    y0 = Math.min(y0, c[1]);
    y1 = Math.max(y1, c[1]);
  }
  VB = `${(x0 - 3).toFixed(1)} ${(y0 - 3).toFixed(1)} ${(x1 - x0 + 6).toFixed(1)} ${(y1 - y0 + 10).toFixed(1)}`;
};
calcVB();

// src/plump/_bundle_tmp/ads.js
function preparaAnuncios() {
}
function oferece(bt) {
  bt.hidden = true;
  return () => {
  };
}

// src/plump/_bundle_tmp/menu.js
faixa("musica");
var T2 = (k, f) => window.PL_I18N ? window.PL_I18N.t(k, f) : k;
window.addEventListener("pointerdown", () => {
  if (!jogoAberto) musica(true);
}, { once: true });
if (!/jogo=/.test(location.hash)) musica(true);
var $ = (id) => document.getElementById(id);
var EXT = "./extraido/";
libera(1);
var MUNDOS = { 1: { de: 1, tema: "a", part: "folha.png" }, 2: { de: 17, tema: "b", part: "snow.png" }, 3: { de: 33, tema: "c", part: "folha.png" } };
var UNI = 92 / 6.63;
var tela = null;
var mundo = 1;
var t0 = performance.now();
var pop = null;
var saindo = false;
var CA = [[0, 0, 1.8753, 1.8753], [0.2274, 0.4265, -0.0948, -0.0948], [0.6378, -0.4208, -0.4613, -0.4613], [1.0046, -17e-4, 1.1422, 1.1422]];
var CB = [[0, 0, -1.6311, -1.6311], [0.2629, -0.4288, 0.0994, 0.0994], [0.7298, 0.4257, 0.1484, 0.1484], [1.0082, -1e-3, -1.533, -1.533]];
function curva(k, t) {
  if (t <= k[0][0]) return k[0][1];
  const L3 = k[k.length - 1];
  if (t >= L3[0]) return L3[1];
  let i = 0;
  while (k[i + 1][0] < t) i++;
  const [a, v0, , o0] = k[i], [b, v1, i1] = k[i + 1], d = b - a, s = (t - a) / d, s2 = s * s, s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * v0 + (s3 - 2 * s2 + s) * d * o0 + (-2 * s3 + 3 * s2) * v1 + (s3 - s2) * d * i1;
}
function fundo(tema, part) {
  document.getElementById("stage").style.backgroundImage = `url(assets/fundos/mundo${{ a: 1, b: 2, c: 3 }[tema]}.jpg)`;
  $("morros").style.display = "none";
  $("nuvens").innerHTML = "";
  G.part = part;
  $("folhas").innerHTML = "";
  G.folhas = [];
}
var G = { folhas: [], part: "folha.png", acc: 0 };
function abreTitulo() {
  document.documentElement.dataset.mundo = 1;
  $("colecao").classList.remove("on");
  vitrineModo("titulo");
  $("stage").insertBefore($("folhas"), $("stage").firstChild);
  textosTitulo();
  tela = "titulo";
  $("titulo").classList.add("on");
  $("selecao").classList.remove("on");
  fundo("a", "folha.png");
}
var proxima = () => {
  let n = 1;
  while (n < 40 && liberada(n + 1)) n++;
  return n;
};
function textosTitulo() {
  const n = proxima();
  let tot = 0;
  for (let i = 1; i <= 40; i++) tot += estrelas(i);
  $("playSub").textContent = n === 1 && !tot ? T2("playFirst") : T2("playCont", { n });
  $("fasesSub").textContent = tot ? T2("levelsStars", { s: tot }) : T2("levelsSub");
  const M2 = missaoDoDia();
  $("misSub").textContent = M2.ok ? T2("misFeita") : T2(M2.tipo === "todos" ? "misTodos" : "misTermine", { n: M2.fase });
  $("btMissao").classList.toggle("feita", M2.ok);
}
$("btPlay").addEventListener("click", () => toca2($("btPlay"), () => irJogo(proxima())));
$("btMissao").addEventListener("click", () => toca2($("btMissao"), () => irJogo(missaoDoDia().fase, true)));
$("btFases").addEventListener("click", () => toca2($("btFases"), () => irPara("#fases")));
var snd = $("topsnd");
var pintaSom = () => {
  snd.classList.toggle("on", ligado());
  snd.setAttribute("aria-pressed", ligado());
};
pintaSom();
snd.addEventListener("click", () => {
  const on = !ligado();
  A.setItem("plump_som", on ? "1" : "0");
  A.setItem("plump_mus", on ? "1" : "0");
  pintaSom();
  musica(on);
  if (on) toca("pop");
});
$("topinfo").addEventListener("click", () => {
  const d = $("howto");
  d.showModal();
  d.scrollTop = 0;
  $("howto-t").focus({ preventScroll: true });
});
function aviso(t) {
  const e = $("toast");
  e.textContent = t;
  e.classList.add("on");
  clearTimeout(aviso.t);
  aviso.t = setTimeout(() => e.classList.remove("on"), 1800);
}
$("topshare").addEventListener("click", async () => {
  const url = location.origin + location.pathname.replace(/menu\.html$/, ""), text = T2("shareTxt");
  if (navigator.share && matchMedia("(pointer:coarse)").matches) {
    try {
      await navigator.share({ title: "Plump", text, url });
    } catch (e) {
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    aviso(T2("copied"));
  } catch (e) {
    aviso(url);
  }
});
$("btReset").addEventListener("click", () => toca2($("btReset"), () => $("confirma").classList.add("on"), true));
$("cOk").addEventListener("click", () => {
  zera();
  libera(1);
  $("confirma").classList.remove("on");
  textosTitulo();
});
$("cEsc").addEventListener("click", () => $("confirma").classList.remove("on"));
var MUNDO_NOME = { 1: T2("w1"), 2: T2("w2"), 3: T2("w3") };
var mundoDe = (n) => n > 32 ? 3 : n > 16 ? 2 : 1;
var NOS_Y = [];
var NOS_X = [];
var MH = 0;
(function layout() {
  let yb = 48;
  for (let i = 0; i < 40; i++) {
    const n = i + 1;
    if (n === 17 || n === 33) yb += 34;
    NOS_Y.push(yb);
    NOS_X.push(50 + 24 * Math.sin(i * 0.78 + 0.5));
    yb += 25;
  }
  MH = yb + 22;
})();
var topo = (i) => MH - NOS_Y[i];
var COR_MUNDO = { 1: "#ff5d8f", 2: "#3ea8ff", 3: "#b45cff" };
function caminhoSVG(atual) {
  const P2 = NOS_X.map((x, i) => [x, topo(i)]), seg = [];
  for (let i = 0; i < P2.length - 1; i++) {
    const a = P2[Math.max(0, i - 1)], b = P2[i], c = P2[i + 1], e = P2[Math.min(P2.length - 1, i + 2)];
    seg.push(`M${b[0]},${b[1]} C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6},${c[1] - (e[1] - b[1]) / 6} ${c[0]},${c[1]}`);
  }
  const tudo = seg.join(" "), feitos = seg.filter((_, i) => i + 2 <= atual), porMundo = { 1: [], 2: [], 3: [] };
  seg.forEach((d, i) => {
    if (i + 2 <= atual) porMundo[mundoDe(i + 2)].push(d);
  });
  let h = `<svg viewBox="0 0 100 ${MH}" style="height:${MH}cqw" aria-hidden="true"><path d="${tudo}" fill="none" stroke="#4a1d0666" stroke-width="10.5" stroke-linecap="round"/><path d="${tudo}" fill="none" stroke="#fff4dc" stroke-width="7.6" stroke-linecap="round"/>`;
  const resto = seg.filter((_, i) => i + 2 > atual).join(" ");
  if (resto) h += `<path d="${resto}" fill="none" stroke="#c9a77a" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="0.01 4.2"/>`;
  for (const w of [1, 2, 3]) if (porMundo[w].length) h += `<path class="feito" d="${porMundo[w].join(" ")}" fill="none" stroke="${COR_MUNDO[w]}" stroke-width="5.6" stroke-dasharray="2.4 2.4"/>`;
  if (feitos.length) h += `<path d="${feitos.join(" ")}" fill="none" stroke="#fff8" stroke-width="1.3" stroke-linecap="round" transform="translate(-.9 -.9)"/>`;
  return h + "</svg>";
}
var CADEADO = '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="#fff"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="12" cy="15.5" r="1.6" fill="#7d7787"/></svg>';
var mapaFoco = 1;
var bauFluxo = null;
var bauProntoK = () => {
  const t = totalEstrelas(), b = BAUS.find((x) => !bauAberto(x.k) && t >= x.estrelas);
  return b ? b.k : 0;
};
function rolaMapa(cqw, suave) {
  const M2 = $("mapa"), alvo = cqw * $("stage").clientWidth / 100 - M2.clientHeight * 0.58;
  if (suave && MOVE) M2.scrollTo({ top: alvo, behavior: "smooth" });
  else M2.scrollTop = alvo;
  setTimeout(fundoPorRolagem, suave ? 700 : 0);
}
function seguirFluxo() {
  const f = bauFluxo;
  if (!f || tela !== "mapa" || jogoAberto) {
    bauFluxo = null;
    return;
  }
  const k = bauProntoK();
  if (k) {
    rolaMapa(topo(bauNo(k) - 1), true);
    return;
  }
  bauFluxo = null;
  rolaMapa(topo(f.prox - 1), true);
  setTimeout(() => {
    if (tela !== "mapa" || jogoAberto) return;
    if (f.novo) f.novo();
    else pulaPara(f.prox);
    setTimeout(() => {
      if (tela === "mapa" && !jogoAberto) irPara("#jogo=" + f.prox);
    }, f.novo ? 1500 : 1e3);
  }, 750);
}
function abreMapa(foco) {
  tela = "mapa";
  $("selecao").classList.add("on");
  $("titulo").classList.remove("on");
  $("colecao").classList.remove("on");
  pintaDoces();
  $("selecao").insertBefore($("folhas"), $("mapa"));
  G.mundoMapa = 0;
  const atual = proxima(), novo = +(sessionStorage.getItem("plump_novo") || 0);
  sessionStorage.removeItem("plump_novo");
  const zerou = sessionStorage.getItem("plump_zerou");
  sessionStorage.removeItem("plump_zerou");
  if (zerou !== null) setTimeout(() => cartaoZerou($("stage"), { titulo: T2("zerou"), sub: T2(+zerou >= 120 ? "zerouSub3" : "zerouSub"), botao: T2("uhu"), estrelas: +zerou, som: () => toca("festa") }), 500);
  const bf = /bau=(\d+)&prox=(\d+)/.exec(location.hash);
  bauFluxo = null;
  if (bf && bauProntoK()) {
    bauFluxo = { prox: +bf[2] };
    foco = bauNo(bauProntoK());
  }
  if (bf) history.replaceState(history.state, "", "#fases=" + bf[2]);
  mapaFoco = foco || atual;
  const TR = $("trilha");
  TR.style.height = MH + "cqw";
  let h = caminhoSVG(novo ? novo - 1 : atual), tot = 0;
  for (const w of [1, 2, 3]) {
    const f = { 1: 1, 2: 17, 3: 33 }[w] - 1;
    h += `<div class="cap m${w}" style="top:${topo(f) + 30}cqw">${MUNDO_NOME[w]}</div>`;
  }
  for (let i = 0; i < 40; i++) {
    const n = i + 1, livre = liberada(n) && !(novo && n === novo), s = livre ? estrelas(n) : 0;
    tot += s;
    const cls = (!livre ? "tranca" : n === atual && !novo ? "atual" : "") + " m" + mundoDe(n) + (s === 3 ? " ouro" : "");
    if (cls.startsWith("atual")) h += `<i class="pulso" style="left:${NOS_X[i]}cqw;top:${topo(i)}cqw"></i>`;
    h += `<button class="no ${cls}" type="button" data-n="${n}" style="left:${NOS_X[i]}cqw;top:${topo(i)}cqw" aria-label="${T2("lvl", { n })}">${livre ? `<b>${n}</b>` : CADEADO}</button>`;
    if (livre) h += `<div class="estrelas" style="left:${NOS_X[i]}cqw;top:${topo(i) + (cls === "atual" ? 10 : 8.6)}cqw">${[0, 1, 2].map((k) => `<i class="s${k < s ? 1 : 0}"></i>`).join("")}</div>`;
  }
  h += bausHTML() + '<div id="mPlump"></div>';
  TR.innerHTML = h;
  $("mTotal").lastChild.textContent = `${tot}/120`;
  for (const b of TR.querySelectorAll(".bau.pronto")) olhoBau.observe(b);
  for (const b of TR.querySelectorAll(".no")) b.addEventListener("click", () => toqueFase(b));
  for (const b of TR.querySelectorAll(".bau")) b.addEventListener("click", () => toqueBau(b));
  const poe = (n) => {
    const i = n - 1, P2 = $("mPlump");
    P2.style.left = NOS_X[i] + "cqw";
    P2.style.top = topo(i) + "cqw";
    P2.dataset.n = n;
  };
  poe(novo ? novo - 1 : atual);
  vitrineModo("mapa", $("mPlump"));
  if (zerou === null) entrada(TR, mapaFoco);
  const M2 = $("mapa");
  const px = (cqw) => cqw * $("stage").clientWidth / 100;
  M2.scrollTop = px(topo(mapaFoco - 1)) - M2.clientHeight * 0.58;
  fundoPorRolagem();
  const animaNovo = () => {
    pulaPara(novo);
    setTimeout(() => {
      const b = TR.querySelector(`.no[data-n="${novo}"]`);
      b.className = "no atual";
      b.innerHTML = `<b>${novo}</b>`;
      toca("pop");
      b.insertAdjacentHTML("afterend", `<div class="estrelas" style="left:${NOS_X[novo - 1]}cqw;top:${topo(novo - 1) + 10}cqw"><i class="s0"></i><i class="s0"></i><i class="s0"></i></div>`);
      b.animate([{ transform: "scale(.4)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 450, easing: "ease-out" });
    }, 450);
  };
  if (novo) {
    if (bauFluxo) bauFluxo.novo = animaNovo;
    else setTimeout(animaNovo, 700);
  }
}
function fundoPorRolagem() {
  const M2 = $("mapa"), meio = (M2.scrollTop + M2.clientHeight / 2) * 100 / $("stage").clientWidth;
  const w = meio < topo(32) + 17 ? 3 : meio < topo(16) + 17 ? 2 : 1;
  for (const d of $("fundos").children) d.classList.toggle("on", +d.dataset.w === w);
  document.documentElement.dataset.mundo = w;
  if (G.mundoMapa !== w) {
    G.mundoMapa = w;
    G.part = MUNDOS[w].part;
  }
}
function toqueFase(b) {
  if (b.classList.contains("tranca")) {
    toca("tique");
    b.animate([{ translate: "0 0" }, { translate: "-1.5cqw 0", rotate: "-6deg" }, { translate: "1.5cqw 0", rotate: "6deg" }, { translate: "0 0" }], { duration: 260 });
    return;
  }
  if (pop || saindo) return;
  estouro(b);
  pulaPara(+b.dataset.n, 300);
  toca2(b, () => {
    $("fade").style.opacity = 1;
    setTimeout(() => irJogo(+b.dataset.n), 180);
  }, true);
}
var nomeItem = (id) => T2("i_" + id);
var ehAcess = (id) => {
  const it = ITENS.find((x) => x.id === id);
  return !!(it && it.acess);
};
var provaItem = (id, v) => ehAcess(id) ? { cor: v.cor, acess: id } : { cor: id, acess: v.acess };
var corCSS = (id) => {
  const it = ITENS.find((x) => x.id === id);
  if (!it || !it.cor) return "none";
  if (it.cor === "arco") return "conic-gradient(#ff4d4d,#ffb84d,#fff24d,#5dff4d,#4dd2ff,#7a4dff,#ff4dd8,#ff4d4d)";
  const [r, g, b] = it.cor.map((v) => Math.round(255 * v)), c = `rgb(${r},${g},${b})`, c2 = it.cor2 ? `rgb(${it.cor2.map((v) => Math.round(255 * v)).join(",")})` : "#fff", base = `radial-gradient(circle at 35% 30%,rgb(${Math.min(255, r + 70)},${Math.min(255, g + 70)},${Math.min(255, b + 70)}),${c} 60%)`;
  if (it.padrao === 1) return `radial-gradient(circle,${c2} 0 22%,#fff0 26%) 0 0/34% 34%,radial-gradient(circle,${c2} 0 22%,#fff0 26%) 17% 17%/34% 34%,${base}`;
  if (it.padrao === 2) {
    let d = "";
    for (const k of [0, 1, 2]) {
      let s = "";
      for (let i = 0; i <= 40; i++) {
        const t = i / 40, a = k * 2.094 + t * 4.2, r2 = 4 + t * 44;
        s += (i ? "L" : "M") + (50 + r2 * Math.cos(a)).toFixed(1) + " " + (50 + r2 * Math.sin(a)).toFixed(1);
      }
      d += `<path d="${s}" fill="none" stroke="${c2}" stroke-width="11" stroke-linecap="round"/>`;
    }
    return `url(&quot;data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>${d}</svg>`).replace(/'/g, "%27")}&quot;) center/100% 100%,${base}`;
  }
  if (it.padrao === 4) return `radial-gradient(circle,#fff 0 6%,#fff0 9%) 22% 30%/40% 40%,radial-gradient(circle,#fff6c8 0 8%,#fff0 11%) 70% 62%/45% 45%,radial-gradient(circle,#fff 0 5%,#fff0 8%) 40% 78%/35% 35%,radial-gradient(circle at 35% 30%,#6a3cc0,#2a1060 60%,#140630)`;
  if (it.padrao === 3) return `repeating-linear-gradient(45deg,${c} 0 14%,${c2} 14% 24%)`;
  return base;
};
var bolaHTML = (id) => id === "chapeu" ? '<i class="bola ac" style="background-image:url(assets/menu/gorro.webp)"></i>' : ehAcess(id) ? `<i class="bola ac" style="background-image:url(&quot;${svgURL(id)}&quot;)"></i>` : `<i class="bola" style="background:${corCSS(id)}"></i>`;
function pintaDoces(pula) {
  if ($("mColecao")) avisoColecao();
  for (const id of ["mDoces", "cDoces"]) {
    const e = $(id);
    if (!e) continue;
    e.querySelector("span").textContent = doces();
    if (pula && MOVE) {
      e.classList.remove("pula");
      void e.offsetWidth;
      e.classList.add("pula");
    }
  }
}
var bauNo = (k) => Math.min(40, Math.ceil(BAUS[k - 1].estrelas / 3));
var BAU_DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="bzC0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d08a45"/><stop offset=".55" stop-color="#a5602a"/><stop offset="1" stop-color="#6e3a14"/></linearGradient><linearGradient id="bzT0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0b06a"/><stop offset=".6" stop-color="#c47a38"/><stop offset="1" stop-color="#8e5020"/></linearGradient><linearGradient id="bzC1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a46cff"/><stop offset=".55" stop-color="#6a2fd0"/><stop offset="1" stop-color="#3e138a"/></linearGradient><linearGradient id="bzT1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2a8ff"/><stop offset=".6" stop-color="#8f4cec"/><stop offset="1" stop-color="#5a22b0"/></linearGradient><linearGradient id="bzO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6b0"/><stop offset=".45" stop-color="#ffcf2e"/><stop offset="1" stop-color="#c98000"/></linearGradient><radialGradient id="bzJ" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#7ff0ff"/><stop offset="1" stop-color="#0a7ac0"/></radialGradient><radialGradient id="bzL" cx=".5" cy=".85" r=".8"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffe066" stop-opacity=".85"/><stop offset="1" stop-color="#ffb800" stop-opacity="0"/></radialGradient><linearGradient id="bzR" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff3a0" stop-opacity=".95"/><stop offset="1" stop-color="#fff3a0" stop-opacity="0"/></linearGradient></defs></svg>';
function bauSVG2(aberto, roxo) {
  return bauSVG(aberto ? 105 : 0, roxo);
}
var bauRoxo = (b) => typeof b.premio === "string";
var DEITADO = matchMedia("(min-aspect-ratio: 1/1)");
var olhoBau = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) {
    olhoBau.unobserve(e.target);
    aqueceBau(e.target);
    preparaQuadros(e.target);
  }
});
function aqueceBau(el) {
  if (aqueceBau.feito || !MOVE || el.dataset.abrindo) return;
  aqueceBau.feito = 1;
  const roxo = bauRoxo(BAUS[+el.dataset.k - 1]);
  const d = document.createElement("div");
  d.style.cssText = "position:absolute;inset:0;opacity:.01;pointer-events:none";
  d.innerHTML = [30, 60, 85, 105, 125].map((a) => `<div style="position:absolute;inset:0">${bauSVG(a, roxo)}</div>`).join("") + '<i class="bauFlash"></i><i class="fumaca" style="left:50%;top:50%"></i><i class="voaDoce" style="left:50%;top:50%"></i><div class="anel" style="left:50%;top:50%"></div><i class="faisca" style="left:50%;top:50%"></i>';
  el.appendChild(d);
  const P2 = $("premio"), ver = !P2.classList.contains("on");
  if (ver) P2.style.cssText = "display:flex;opacity:.01;pointer-events:none";
  setTimeout(() => {
    d.remove();
    if (ver && !P2.classList.contains("on")) P2.style.cssText = "";
  }, 400);
}
var angQ = (a) => a <= 25 ? Math.round(a) : a < 80 ? Math.round(a / 5) * 5 : Math.round(a / 2.5) * 2.5;
function preparaQuadros(el) {
  if (!MOVE || el._quadros || !window.createImageBitmap || el.dataset.abrindo) return;
  const W0 = el.clientWidth, H0 = el.clientHeight;
  if (!W0 || !H0) return;
  const px = Math.min(2, devicePixelRatio || 1), W2 = Math.round(W0 * px), H2 = Math.round(H0 * px), roxo = bauRoxo(BAUS[+el.dataset.k - 1]);
  const Q = el._quadros = { bm: /* @__PURE__ */ new Map(), ordem: [], para: false, cv: document.createElement("canvas") };
  Q.cv.className = "bauCv";
  Q.cv.width = W2;
  Q.cv.height = H2;
  const angs = [];
  for (let a = 0; a <= 25; a++) angs.push({ a });
  for (let a = 30; a < 80; a += 5) angs.push({ a });
  for (let a = 80; a <= 125; a += 2.5) angs.push({ a });
  for (const p of [8, 4, 2, 1]) for (let j = 0; j < angs.length; j += p) if (!angs[j].ok) {
    angs[j].ok = 1;
    Q.ordem.push(angs[j].a);
  }
  const k = Math.min(W2 / 91.5, H2 / 96.7), dw = 91.5 * k, dh = 96.7 * k, dx = (W2 - dw) / 2, dy = (H2 - dh) / 2;
  let i = 0;
  const um = () => {
    if (i >= Q.ordem.length || Q.para) return;
    const a = Q.ordem[i++], im = new Image();
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(bauSVG(a, roxo).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="91.5" height="96.7" '));
    im.decode().then(() => {
      const c = document.createElement("canvas");
      c.width = W2;
      c.height = H2;
      c.getContext("2d").drawImage(im, dx, dy, dw, dh);
      return createImageBitmap(c);
    }).then((bm) => {
      Q.bm.set(a, bm);
      proxQ(um);
    }).catch(() => {
    });
  };
  proxQ(um);
}
var proxQ = (f) => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 120 }) : setTimeout(f, 30);
function quadroBau(el, a) {
  const Q = el._quadros;
  if (!Q || Q.bm.size < 6) return false;
  let bm = Q.bm.get(a), d = 1e9;
  if (!bm) {
    for (const [b, m] of Q.bm) if (Math.abs(b - a) < d) {
      d = Math.abs(b - a);
      bm = m;
    }
  }
  if (Q.cv.parentNode !== el) {
    const sv = el.querySelector("svg");
    if (sv) sv.replaceWith(Q.cv);
    else el.prepend(Q.cv);
  }
  const c = Q.cv.getContext("2d");
  c.clearRect(0, 0, Q.cv.width, Q.cv.height);
  c.drawImage(bm, 0, 0);
  return true;
}
function bausHTML() {
  const tot = totalEstrelas();
  let h = BAU_DEFS;
  for (const b of BAUS) {
    const n = bauNo(b.k), i = n - 1, x = NOS_X[i] + (NOS_X[i] > 50 ? -1 : 1) * (DEITADO.matches ? 40 : 24), y = topo(i) + 2, aberto = bauAberto(b.k), pronto = !aberto && tot >= b.estrelas;
    h += `<button class="bau ${aberto ? "aberto" : pronto ? "pronto" : "fechado"}" type="button" data-k="${b.k}" style="left:${x}cqw;top:${y}cqw" aria-label="${T2("bauTit")} ${b.estrelas}\u2605">${bauSVG2(aberto, bauRoxo(b))}${aberto ? "" : `<span class="rot">${pronto ? T2("abrir") : `<i class="st"></i>${b.estrelas}`}</span>`}</button>`;
  }
  return h;
}
function voa(el, de, para, ms, atraso, arco) {
  const S = $("stage"), sr = S.getBoundingClientRect(), u = sr.width / 100, x0 = (de.x - sr.left) / u, y0 = (de.y - sr.top) / u, x1 = (para.x - sr.left) / u, y1 = (para.y - sr.top) / u, K = [];
  el.style.left = x0 + "cqw";
  el.style.top = y0 + "cqw";
  S.appendChild(el);
  for (let k = 0; k <= 12; k++) {
    const t = k / 12;
    K.push({ translate: `${(x1 - x0) * t}cqw ${(y1 - y0) * t - Math.sin(Math.PI * t) * arco}cqw`, scale: String(1 - 0.35 * t), opacity: t > 0.92 ? 0 : 1 });
  }
  return el.animate(K, { duration: ms, delay: atraso, easing: "ease-in", fill: "both" }).finished.then(() => el.remove());
}
var centro = (e) => {
  const r = e.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
function doceEstoura(el) {
  const S = $("stage"), sr = S.getBoundingClientRect(), u = sr.width / 100, r = el.getBoundingClientRect();
  const bx = (r.left + r.width / 2 - sr.left) / u, by = (r.top + r.height * 0.42 - sr.top) / u;
  for (let j = 0; j < 11; j++) {
    const d = document.createElement("i");
    d.className = "voaDoce";
    const ang = -Math.PI / 2 + (j / 10 - 0.5) * 2.3 + (Math.random() - 0.5) * 0.25, v = 62 + Math.random() * 30;
    const vx = Math.cos(ang) * v, vy = Math.sin(ang) * v, g = 150, dur = 0.62 + Math.random() * 0.14, gira = (Math.random() < 0.5 ? -1 : 1) * (240 + Math.random() * 300);
    const x0 = bx + Math.cos(ang) * 7, y0 = by + Math.sin(ang) * 5;
    d.style.left = x0 + "cqw";
    d.style.top = y0 + "cqw";
    S.appendChild(d);
    const K = [];
    for (let k = 0; k <= 14; k++) {
      const t = dur * k / 14;
      K.push({ translate: `${(vx * t).toFixed(2)}cqw ${(vy * t + 0.5 * g * t * t).toFixed(2)}cqw`, rotate: (gira * t).toFixed(1) + "deg", scale: String(0.75 + 0.35 * Math.min(1, k / 3) - 0.25 * (k / 14)), opacity: k > 11 ? String(1 - (k - 11) / 3) : "1" });
    }
    d.animate(K, { duration: dur * 1e3, easing: "linear", fill: "both" }).finished.then(() => d.remove());
  }
}
function fumacaEstoura(el) {
  const S = $("stage"), sr = S.getBoundingClientRect(), u = sr.width / 100, r = el.getBoundingClientRect();
  const bx = (r.left + r.width / 2 - sr.left) / u, by = (r.top + r.height * 0.45 - sr.top) / u;
  for (let j = 0; j < 9; j++) {
    const f = document.createElement("i");
    f.className = "fumaca";
    const ang = -Math.PI / 2 + (j / 8 - 0.5) * 3 + (Math.random() - 0.5) * 0.3, dist = 11 + Math.random() * 7, tam = 1.1 + Math.random() * 0.6;
    f.style.left = bx + "cqw";
    f.style.top = by + "cqw";
    S.appendChild(f);
    f.animate(
      [
        { translate: "0 0", scale: String(0.3 * tam), opacity: 0.95 },
        { translate: `${(Math.cos(ang) * dist * 0.7).toFixed(2)}cqw ${(Math.sin(ang) * dist * 0.7).toFixed(2)}cqw`, scale: String(1.1 * tam), opacity: 0.95, offset: 0.3 },
        { translate: `${(Math.cos(ang) * dist * 0.9).toFixed(2)}cqw ${(Math.sin(ang) * dist * 0.9 - 1.5).toFixed(2)}cqw`, scale: String(1.45 * tam), opacity: 0.7, offset: 0.65 },
        { translate: `${(Math.cos(ang) * dist).toFixed(2)}cqw ${(Math.sin(ang) * dist - 3).toFixed(2)}cqw`, scale: String(1.6 * tam), opacity: 0 }
      ],
      { duration: 820 + Math.random() * 220, easing: "cubic-bezier(.1,.8,.3,1)", fill: "both" }
    ).finished.then(() => f.remove());
  }
}
function toqueBau(el) {
  const k = +el.dataset.k, b = BAUS[k - 1];
  if (el.classList.contains("aberto") || el.dataset.abrindo) return;
  if (!el.classList.contains("pronto")) {
    toca("tique");
    el.animate([{ rotate: "0deg" }, { rotate: "-8deg" }, { rotate: "8deg" }, { rotate: "0deg" }], { duration: 300 });
    aviso(T2("bauFalta", { n: b.estrelas }));
    return;
  }
  const antes = doces();
  if (!abreBau(k)) return;
  el.dataset.abrindo = "1";
  if (el._quadros) el._quadros.para = true;
  el.className = "bau abrindo";
  for (const id of ["mDoces", "cDoces"]) if ($(id)) $(id).querySelector("span").textContent = antes;
  const roxo = bauRoxo(b);
  const estoura = () => {
    el.className = "bau aberto";
    delete el.dataset.abrindo;
    toca("festa");
    estouro(el);
    const rot = el.querySelector(".rot");
    if (rot) rot.remove();
    if (!MOVE) return;
    const fl = document.createElement("i");
    fl.className = "bauFlash";
    el.appendChild(fl);
    fl.animate([{ scale: ".3", opacity: 1 }, { scale: "2.8", opacity: 0 }], { duration: 480, easing: "ease-out" }).onfinish = () => fl.remove();
    doceEstoura(el);
    fumacaEstoura(el);
    $("stage").animate([{ translate: "0 0" }, { translate: "-.9cqw .6cqw" }, { translate: ".8cqw -.5cqw" }, { translate: "-.5cqw .3cqw" }, { translate: ".3cqw 0" }, { translate: "0 0" }], { duration: 240, easing: "linear" });
  };
  if (!MOVE) {
    el.innerHTML = bauSVG2(true, roxo);
    estoura();
    setTimeout(() => premio(b, antes), 0);
    return;
  }
  const T1 = 1250, T22 = T1 + 110, T3 = T1 + 520, FIM = T1 + 950;
  const sobe = (f, c, w) => Math.max(0, 1 - Math.abs(f - c) / w);
  const ease = (f) => f * f * (3 - 2 * f);
  for (const ms of [0, 420, 700, 880, 1010, 1100, 1170]) setTimeout(() => toca("tique"), ms);
  el.style.transformOrigin = "50% 88%";
  const t02 = performance.now();
  let estourou = false, ultimoAng = -1;
  const quadro2 = (agora) => {
    const t = agora - t02;
    let sx = 1, sy2 = 1, ty = 0, rot = 0, ang = 0;
    if (t >= T1 && !estourou) {
      estourou = true;
      estoura();
    }
    if (t < T1) {
      const f = t / T1, e = ease(f);
      sx = 1 + 0.15 * e;
      sy2 = 1 - 0.17 * e;
      ty = 0.9 * e;
      const freq = 9 + 34 * f * f, amp = 1 + 4.5 * f;
      rot = Math.sin(t / 1e3 * freq * 2 * Math.PI) * amp;
      ang = 14 * sobe(f, 0.42, 0.07) + 24 * sobe(f, 0.74, 0.06);
    } else if (t < T3) {
      const g = (t - T1) / (T3 - T1);
      ang = t < T22 ? 125 * (1 - Math.pow(1 - (t - T1) / (T22 - T1), 2)) : 105 + 20 * Math.cos((t - T22) / (T3 - T22) * Math.PI * 2.5) * Math.pow(1 - (t - T22) / (T3 - T22), 1.6);
      if (g < 0.35) {
        const h = g / 0.35;
        sx = 1.15 - 0.27 * h;
        sy2 = 0.83 + 0.39 * h;
        ty = 0.9 - 5.4 * Math.sin(h * Math.PI / 2);
      } else {
        const h = (g - 0.35) / 0.65;
        ty = -4.5 * (1 - h) * (1 - h);
        const q = Math.sin(h * Math.PI);
        sx = 0.88 + 0.12 * h + 0.14 * q * (h > 0.6 ? 1 : 0);
        sy2 = 1.22 - 0.22 * h - 0.12 * q * (h > 0.6 ? 1 : 0);
      }
    } else {
      ang = 105;
      const h = Math.min(1, (t - T3) / 250);
      sx = 1 + 0.04 * Math.sin(h * Math.PI);
      sy2 = 1 - 0.04 * Math.sin(h * Math.PI);
    }
    el.style.scale = `${sx.toFixed(3)} ${sy2.toFixed(3)}`;
    el.style.rotate = rot.toFixed(2) + "deg";
    el.style.translate = `0 ${ty.toFixed(2)}cqw`;
    const a = el._quadros && el._quadros.bm.size >= 6 ? angQ(ang) : Math.round(ang * 2) / 2;
    if (a !== ultimoAng && quadroBau(el, a)) ultimoAng = a;
    else if (a !== ultimoAng) {
      const sv = el.querySelector("svg");
      if (sv) sv.outerHTML = bauSVG(a, roxo);
      else el.insertAdjacentHTML("afterbegin", bauSVG(a, roxo));
      ultimoAng = a;
    }
    if (t < FIM) requestAnimationFrame(quadro2);
    else {
      el.style.scale = el.style.rotate = el.style.translate = el.style.transformOrigin = "";
      premio(b, antes);
    }
  };
  requestAnimationFrame(quadro2);
}
var premioAntes = null;
var cancelaX2 = () => {
};
function premio(b, antes) {
  const P2 = $("premio"), item = typeof b.premio === "string";
  premioAntes = item ? null : antes;
  $("pTit").textContent = T2(item ? ehAcess(b.premio) ? "novoItem" : "novoPlump" : "ganhou");
  $("pTxt").innerHTML = item ? `<b class="nome">${nomeItem(b.premio)}</b>` : `<b class="qtd">+${b.premio}</b><span>${T2("docesTxt")}</span>`;
  $("pIcone").innerHTML = item ? '<div id="pPlump"></div>' : '<i class="doceG"></i>';
  $("pUsar").hidden = !item;
  P2.dataset.item = item ? b.premio : "";
  P2.dataset.qtd = item ? "" : b.premio;
  cancelaX2();
  if (!item) cancelaX2 = oferece($("pX2"), () => {
    ganhaDoces(b.premio);
    toca("festa");
    P2.dataset.qtd = 2 * b.premio;
    const q2 = $("pTxt").querySelector(".qtd");
    if (q2) {
      q2.textContent = "+" + 2 * b.premio;
      q2.animate([{ scale: "1" }, { scale: "1.35" }, { scale: "1" }], { duration: 420, easing: "ease-out" });
    }
  }, (on) => musica(on));
  P2.dataset.volta = tela;
  if (item) {
    vitrineModo("premio", $("pPlump"));
    const v = veste();
    if (window.__vitrine) window.__vitrine.veste(provaItem(b.premio, v));
  }
  P2.classList.add("on");
  if (MOVE) chuva(P2, { rodadas: 10, por: 6, passo: 120 });
  if (!MOVE) return;
  $("pTit").animate([{ scale: "0 1", opacity: 0 }, { scale: "1.12 1", opacity: 1 }, { scale: "1 1" }], { duration: 420, easing: "cubic-bezier(.3,1.5,.6,1)" });
  const ic = $("pIcone").firstChild;
  if (ic) ic.animate([{ scale: "0", rotate: "-30deg" }, { scale: "1.25" }, { scale: "1", rotate: "0deg" }], { duration: 560, delay: 120, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" });
  const q = $("pTxt").querySelector(".qtd");
  if (q) {
    const n = b.premio, t02 = performance.now() + 300;
    const passo = (t) => {
      const f = Math.min(1, Math.max(0, (t - t02) / 600));
      q.textContent = "+" + Math.round(n * f);
      if (f < 1) requestAnimationFrame(passo);
    };
    q.textContent = "+0";
    requestAnimationFrame(passo);
  }
  for (const bt of P2.querySelectorAll(".lin button")) bt.animate([{ translate: "0 6cqw", opacity: 0 }, { translate: "0 0", opacity: 1 }], { duration: 360, delay: 520, easing: "cubic-bezier(.3,1.4,.6,1)", fill: "backwards" });
}
function fechaPremio() {
  cancelaX2();
  const P2 = $("premio"), qtd = +P2.dataset.qtd || 0, de = qtd && MOVE ? centro($("pIcone")) : null;
  P2.classList.remove("on");
  if (bauFluxo && tela === "mapa") setTimeout(seguirFluxo, qtd ? 1500 : 600);
  if (window.__vitrine) window.__vitrine.recarrega();
  if (P2.dataset.item && tela === "mapa") vitrineModo("mapa", $("mPlump"));
  if (!qtd) {
    pintaDoces(true);
    return;
  }
  const pil = tela === "colecao" ? $("cDoces") : $("mDoces"), fimV = doces(), ini = premioAntes == null ? fimV - qtd : premioAntes;
  if (!de || !pil || !pil.offsetParent) {
    pintaDoces(true);
    return;
  }
  const para = centro(pil.querySelector(".dc") || pil), n = Math.min(10, Math.max(5, Math.round(qtd / 8)));
  let chegou = 0;
  for (let j = 0; j < n; j++) {
    const d = document.createElement("i");
    d.className = "voaDoce";
    voa(d, { x: de.x + (Math.random() - 0.5) * 40, y: de.y + (Math.random() - 0.5) * 30 }, para, 560, j * 70, 10).then(() => {
      chegou++;
      toca("pop");
      pil.querySelector("span").textContent = Math.round(ini + (fimV - ini) * chegou / n);
      pil.classList.remove("pula");
      void pil.offsetWidth;
      pil.classList.add("pula");
      if (chegou === n) pintaDoces(false);
    });
  }
}
$("pOk").addEventListener("click", () => {
  toca("pop");
  fechaPremio();
});
$("pUsar").addEventListener("click", () => {
  const id = $("premio").dataset.item;
  vesteSalva(provaItem(id, veste()));
  toca("pop");
  fechaPremio();
});
var colSel = null;
var colVolta = "#titulo";
var colAba = "cor";
for (const b of document.querySelectorAll("#cAbas button")) b.addEventListener("click", () => {
  if (colAba === b.dataset.aba) return;
  toca("pop");
  colAba = b.dataset.aba;
  const v = veste();
  colSel = colAba === "cor" ? v.cor : v.acess || "nenhum";
  montaGrade();
  escolhe(colSel, true);
});
function abreColecao() {
  tela = "colecao";
  for (const id of ["titulo", "selecao"]) $(id).classList.remove("on");
  $("colecao").classList.add("on");
  vitrineModo("loja", $("cPlump"));
  const v = veste();
  colAba = "cor";
  colSel = v.cor;
  montaGrade();
  pintaDoces();
  escolhe(colSel, true);
}
var CAD = '<span class="cad"><svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="#fff"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="#fff" stroke-width="2.8"/></svg></span>';
var PROIBIDO = '<svg class="proib" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="#e8384f" stroke-width="2.8"/><path d="M6 18L18 6" stroke="#e8384f" stroke-width="2.8" stroke-linecap="round"/></svg>';
function montaGrade() {
  const v = veste();
  for (const b of document.querySelectorAll("#cAbas button")) b.classList.toggle("on", b.dataset.aba === colAba);
  const daAba = ITENS.filter((x) => !!x.acess === (colAba === "acess"));
  const card = (it) => {
    const meu = tem(it.id), usa = it.acess ? v.acess === it.id : v.cor === it.id;
    const tag = meu ? "" : it.bau ? `<span class="tag">${BAUS[it.bau - 1].estrelas}\u2605</span>` : `<span class="tag"><i class="dc"></i>${it.preco}</span>`;
    return `<button class="item${meu ? "" : " trancado"}${it.bau ? " bauI" : ""}${it.id === colSel ? " sel" : ""}" type="button" data-id="${it.id}" aria-label="${nomeItem(it.id)}">${bolaHTML(it.id)}${tag}${usa ? '<span class="ok">\u2713</span>' : meu ? "" : CAD}</button>`;
  };
  const nada2 = colAba === "acess" ? `<button class="item nada${colSel === "nenhum" ? " sel" : ""}" type="button" data-id="nenhum" aria-label="${T2("semAcess")}">${PROIBIDO}${v.acess ? "" : '<span class="ok">\u2713</span>'}</button>` : "";
  $("cGrade").innerHTML = `<h3 class="sec">${T2("secLoja")}</h3>` + nada2 + daAba.filter((x) => !x.bau).map(card).join("") + `<h3 class="sec">${T2("secBau")}</h3>` + daAba.filter((x) => x.bau).sort((a, b) => a.bau - b.bau).map(card).join("");
  for (const b of $("cGrade").querySelectorAll(".item")) b.addEventListener("click", () => {
    toca("pop");
    escolhe(b.dataset.id);
  });
}
function avisoColecao() {
  const tot = totalEstrelas(), d = doces();
  const tem1 = ITENS.some((it) => !it.bau && !tem(it.id) && d >= it.preco) || BAUS.some((b) => !bauAberto(b.k) && tot >= b.estrelas);
  $("mColecao").classList.toggle("tem", tem1);
}
function escolhe(id, quieto) {
  colSel = id;
  const it = ITENS.find((x) => x.id === id), v = veste(), meu = tem(id), A2 = $("cAcao");
  for (const b of $("cGrade").querySelectorAll(".item")) b.classList.toggle("sel", b.dataset.id === id);
  if (id === "nenhum") {
    $("cNome").textContent = T2("semAcess");
    if (window.__vitrine) window.__vitrine.veste({ cor: v.cor, acess: null });
    cancelaLoja();
    A2.disabled = false;
    if (!v.acess) {
      A2.className = "usando";
      A2.textContent = "\u2713 " + T2("usando");
    } else {
      A2.className = "";
      A2.textContent = T2("usar");
    }
    return;
  }
  $("cNome").textContent = nomeItem(id);
  if (window.__vitrine) window.__vitrine.veste(provaItem(id, v));
  if (!quieto && MOVE) $("cPlump").animate([{ scale: "1 1" }, { scale: "1.1 .9" }, { scale: ".95 1.08" }, { scale: "1 1" }], { duration: 300, easing: "ease-out" });
  const usa = it.acess ? v.acess === id : v.cor === id;
  A2.className = "";
  A2.disabled = false;
  if (meu) {
    if (usa) {
      A2.className = "usando";
      A2.textContent = "\u2713 " + T2("usando");
    } else A2.textContent = T2(usa ? "tirar" : "usar");
  } else if (it.bau) {
    A2.className = "doBau";
    A2.textContent = T2("noBau", { n: BAUS[it.bau - 1].estrelas });
  } else if (doces() >= it.preco) {
    A2.className = "compra";
    A2.innerHTML = `${T2("comprar")} <i class="dc"></i> ${it.preco}`;
  } else {
    A2.className = "caro";
    A2.innerHTML = `<i class="dc"></i> ${T2("faltam", { n: it.preco - doces() })}`;
  }
  cancelaLoja();
  if (A2.className === "caro") cancelaLoja = oferece($("cX2"), () => {
    ganhaDoces(VIDEO_DOCES);
    toca("festa");
    pintaDoces(true);
    avisoColecao();
    escolhe(colSel, true);
  }, (on) => musica(on));
}
var VIDEO_DOCES = 30;
var cancelaLoja = () => {
};
$("cAcao").addEventListener("click", () => {
  const id = colSel, A2 = $("cAcao"), v = veste();
  if (/usando|doBau|caro/.test(A2.className)) {
    if (MOVE) A2.animate([{ translate: "0 0" }, { translate: "-1.5cqw 0" }, { translate: "1.5cqw 0" }, { translate: "0 0" }], { duration: 260 });
    toca("tique");
    return;
  }
  if (A2.className === "compra") {
    if (!compra(id)) return;
    toca("festa");
    pintaDoces(true);
    if (MOVE) {
      {
        const C = $("colecao"), rc = C.getBoundingClientRect(), rp = $("cPlump").getBoundingClientRect();
        estrelinhas(C, rp.left + rp.width / 2 - rc.left, rp.top + rp.height / 2 - rc.top);
      }
      $("cPlump").animate([{ translate: "-50% 0" }, { translate: "-50% -9cqw", scale: ".92 1.1" }, { translate: "-50% 0", scale: "1.15 .85" }, { translate: "-50% 0", scale: "1 1" }], { duration: 560, easing: "ease-out" });
    }
  } else toca("pop");
  if (id === "nenhum") v.acess = null;
  else if (ehAcess(id)) v.acess = id;
  else v.cor = id;
  vesteSalva(v);
  montaGrade();
  escolhe(id, true);
});
function saiColecao() {
  cancelaLoja();
  if (window.__vitrine) window.__vitrine.recarrega();
  irPara(colVolta);
}
$("cVolta").addEventListener("click", () => {
  toca("pop");
  saiColecao();
});
$("mColecao").addEventListener("click", () => toca2($("mColecao"), () => {
  colVolta = location.hash || "#titulo";
  irPara("#colecao");
}));
$("tColecao").dataset.txt = T2("colecao");
$("tColecao").addEventListener("click", () => {
  toca("pop");
  colVolta = "#titulo";
  irPara("#colecao");
});
var MOVE = !matchMedia("(prefers-reduced-motion: reduce)").matches;
function vitrineModo(m, alvo) {
  window.__vitrinePede = [m, alvo];
  if (window.__vitrine && window.__vitrine.modo) window.__vitrine.modo(m, alvo);
}
function pulaPara(n, ms) {
  const P2 = $("mPlump"), de = +(P2.dataset.n || n), i0 = de - 1, i1 = n - 1, x0 = NOS_X[i0], y0 = topo(i0), x1 = NOS_X[i1], y1 = topo(i1);
  P2.style.left = x1 + "cqw";
  P2.style.top = y1 + "cqw";
  P2.dataset.n = n;
  if (!MOVE) return;
  const alto = de === n ? 7 : 10 + Math.min(14, Math.abs(y1 - y0) * 0.25), K = [];
  for (let k = 0; k <= 10; k++) {
    const t = k / 10;
    K.push({ left: x0 + (x1 - x0) * t + "cqw", top: y0 + (y1 - y0) * t - Math.sin(Math.PI * t) * alto + "cqw", scale: t < 0.15 ? "1.08 .9" : t > 0.92 ? "1.12 .86" : ".94 1.08" });
  }
  K[10].scale = "1 1";
  const a = P2.animate(K, { duration: ms || (de === n ? 300 : 420), easing: "linear" });
  a.onfinish = () => {
    toca("quique");
    P2.animate([{ scale: "1.18 .8" }, { scale: ".94 1.06" }, { scale: "1 1" }], { duration: 260, easing: "ease-out" });
  };
}
function estouro(b) {
  if (!MOVE) return;
  const TR = $("trilha"), x = parseFloat(b.style.left), y = parseFloat(b.style.top);
  const anel = document.createElement("div");
  anel.className = "anel";
  anel.style.left = x + "cqw";
  anel.style.top = y + "cqw";
  TR.appendChild(anel);
  anel.animate([{ scale: ".6", opacity: 1 }, { scale: "2", opacity: 0 }], { duration: 420, easing: "ease-out" }).onfinish = () => anel.remove();
  for (let k = 0; k < 8; k++) {
    const e = document.createElement("i");
    e.className = "faisca";
    e.style.left = x + "cqw";
    e.style.top = y + "cqw";
    TR.appendChild(e);
    const ang = k / 8 * Math.PI * 2 + Math.random() * 0.4, r = 11 + Math.random() * 6;
    e.animate(
      [{ translate: "0 0", scale: ".4", rotate: "0deg", opacity: 1 }, { translate: `${Math.cos(ang) * r}cqw ${Math.sin(ang) * r}cqw`, scale: "1", rotate: "160deg", opacity: 0 }],
      { duration: 520 + Math.random() * 160, easing: "cubic-bezier(.2,.7,.4,1)" }
    ).onfinish = () => e.remove();
  }
}
function entrada(TR, foco) {
  if (!MOVE) return;
  for (const b of TR.querySelectorAll(".no")) {
    const n = +b.dataset.n, d = Math.abs(n - foco);
    if (d > 6) continue;
    b.animate([{ scale: "0" }, { scale: "1.18" }, { scale: "1" }], { duration: 380, delay: 60 + d * 55, easing: "cubic-bezier(.3,1.4,.6,1)", fill: "backwards" });
    const st = b.nextElementSibling;
    if (st && st.classList.contains("estrelas")) st.querySelectorAll("i.s1").forEach((e, k) => e.animate([{ scale: "0", rotate: "-90deg" }, { scale: "1.4" }, { scale: "1", rotate: "0deg" }], { duration: 360, delay: 260 + d * 55 + k * 90, easing: "ease-out", fill: "backwards" }));
  }
}
$("mCasa").addEventListener("click", () => toca2($("mCasa"), () => irPara("#titulo")));
$("mapa").addEventListener("scroll", fundoPorRolagem, { passive: true });
{
  const M2 = $("mapa");
  let ini = null, ultY = 0, ultT = 0, vel = 0, moveu = false, raf = 0;
  M2.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    cancelAnimationFrame(raf);
    ini = { y: e.clientY, top: M2.scrollTop };
    ultY = e.clientY;
    ultT = performance.now();
    vel = 0;
    moveu = false;
  });
  addEventListener("pointermove", (e) => {
    if (!ini) return;
    const dy = e.clientY - ini.y;
    if (!moveu && Math.abs(dy) > 6) {
      moveu = true;
      M2.style.cursor = "grabbing";
    }
    if (!moveu) return;
    M2.scrollTop = ini.top - dy;
    const t = performance.now();
    vel = (e.clientY - ultY) / Math.max(1, t - ultT);
    ultY = e.clientY;
    ultT = t;
  });
  addEventListener("pointerup", () => {
    if (!ini) return;
    ini = null;
    M2.style.cursor = "";
    if (moveu && Math.abs(vel) > 0.05) {
      let v = vel * 16;
      const passo = () => {
        M2.scrollTop -= v;
        v *= 0.93;
        if (Math.abs(v) > 0.4) raf = requestAnimationFrame(passo);
      };
      raf = requestAnimationFrame(passo);
    }
  });
  M2.addEventListener("click", (e) => {
    if (moveu) {
      e.stopPropagation();
      e.preventDefault();
      moveu = false;
    }
  }, true);
  M2.addEventListener("dragstart", (e) => e.preventDefault());
}
function toca2(el, depois, semFade) {
  if (pop || saindo) return;
  toca("pop");
  pop = { el, t: 0, depois, semFade, base: el.style.transform || "" };
  if (!semFade) $("fade").style.opacity = 1;
}
function irPara(h) {
  saindo = true;
  $("fade").style.opacity = 1;
  setTimeout(() => {
    location.hash = h;
  }, 450);
}
var cortina = { ok: false, fase: false };
function seguraCortina() {
  if (cortina.esperando) return;
  cortina.esperando = true;
  $("fade").classList.add("carga");
  preCarrega();
  const t02 = performance.now();
  const solta = () => {
    if (cortina.ok) return;
    cortina.ok = true;
    $("fade").classList.remove("carga");
    $("fade").style.opacity = 0;
    carregou();
  };
  const barra = $("cargaT") && $("cargaT").querySelector(".fill");
  const olha = () => {
    if (cortina.ok) return;
    if (performance.now() - t02 > 1e4) return solta();
    if (barra) barra.style.width = 12 + (window.__vitrine ? 40 : Math.min(30, (performance.now() - t02) / 60)) + (cortina.fase ? 48 : 0) + "%";
    if (window.__vitrine && cortina.fase) {
      let n = 0;
      const f = () => ++n < 4 ? requestAnimationFrame(f) : solta();
      return requestAnimationFrame(f);
    }
    setTimeout(olha, 50);
  };
  olha();
}
function rota() {
  saindo = false;
  if (tela === "colecao" && !/colecao/.test(location.hash) && window.__vitrine) window.__vitrine.recarrega();
  const j = /jogo=(\d+)/.exec(location.hash);
  if (j) {
    mostraJogo(Math.max(1, Math.min(40, +j[1])), /missao/.test(location.hash));
    return;
  }
  if (jogoAberto) fechaJogo();
  vitrine();
  const m = /mundo=(\d)/.exec(location.hash), f = /fases=?(\d*)/.exec(location.hash);
  if (/colecao/.test(location.hash)) abreColecao();
  else if (f) abreMapa(f[1] ? Math.max(1, Math.min(40, +f[1])) : 0);
  else if (m) abreMapa({ 1: 1, 2: 17, 3: 33 }[Math.max(1, Math.min(3, +m[1]))]);
  else abreTitulo();
  if (cortina.ok) requestAnimationFrame(() => {
    $("fade").style.opacity = 0;
  });
  else seguraCortina();
}
window.addEventListener("hashchange", rota);
var PAG = "play.html?fase=";
var VIT = "./vitrine.js?v=e0a602ca";
var vitPedida = false;
function vitrine() {
  if (vitPedida) return;
  vitPedida = true;
  for (const h of ["/lib/three/0.186.0/build/three.module.js", "/lib/three/0.186.0/build/three.core.js", "./levels/level1.js"]) {
    const l = document.createElement("link");
    l.rel = "modulepreload";
    l.href = h;
    document.head.appendChild(l);
  }
  import(VIT).catch(() => {
  });
}
var quadroF = null;
var fPronta = false;
var jogoAberto = false;
var pedido = null;
function criaQuadro(n, missao) {
  if (!quadroF && (quadroF = $("jogoF"))) {
    try {
      fPronta = !!quadroF.contentWindow.__plump?.ready;
    } catch (e) {
    }
  }
  if (quadroF) return;
  quadroF = document.createElement("iframe");
  quadroF.id = "jogoF";
  quadroF.title = "Plump";
  quadroF.allow = "autoplay; fullscreen";
  const extra = location.search.replace(/^\?/, "").split("&").filter((p) => p && !/^(fase|missao|dentro)=/.test(p));
  quadroF.src = PAG + n + (missao ? "&missao=1" : "") + "&dentro=1" + (extra.length ? "&" + extra.join("&") : "");
  document.body.appendChild(quadroF);
}
addEventListener("message", (e) => {
  if (e.origin !== location.origin || !quadroF || e.source !== quadroF.contentWindow || !e.data) return;
  const d = e.data;
  if (d.plump === "aquecido") cortina.fase = true;
  if (d.plump === "pronto") {
    fPronta = true;
    if (pedido) {
      quadroF.contentWindow.postMessage({ plump: "abre", ...pedido }, location.origin);
      pedido = null;
    }
  } else if (d.plump === "fase" && jogoAberto) history.replaceState(history.state, "", "#jogo=" + d.n + (d.missao ? "&missao" : ""));
  else if (d.plump === "menu") location.replace(d.hash || "#titulo");
});
function irJogo(n, missao) {
  location.hash = "jogo=" + n + (missao ? "&missao" : "");
}
function mostraJogo(n, missao) {
  criaQuadro(n, missao);
  jogoAberto = true;
  window.__plumpJogo = true;
  musica(false);
  quadroF.classList.add("on");
  quadroF.focus();
  const m = { fase: n, missao: !!missao };
  if (fPronta) quadroF.contentWindow.postMessage({ plump: "abre", ...m }, location.origin);
  else pedido = m;
}
function fechaJogo() {
  jogoAberto = false;
  window.__plumpJogo = false;
  pedido = null;
  quadroF.classList.remove("on");
  quadroF.contentWindow.postMessage({ plump: "oculta" }, location.origin);
  textosTitulo();
  pintaSom();
  musica(true);
}
function preCarrega() {
  if (!quadroF && !jogoAberto) criaQuadro(proxima(), false);
}
{
  const pc = () => setTimeout(() => (window.requestIdleCallback || setTimeout)(preCarrega), 1200);
  if (document.readyState === "complete") pc();
  else addEventListener("load", pc);
}
{
  const aoCarregar = () => {
    if (cortina.ok) carregou();
    setTimeout(preparaAnuncios, 2500);
  };
  if (document.readyState === "complete") aoCarregar();
  else addEventListener("load", aoCarregar);
}
var last = performance.now();
var NUVENS = [...document.querySelectorAll(".nuvem")];
for (const c of NUVENS) c.style.left = "0";
function quadro(now) {
  requestAnimationFrame(quadro);
  const dt = Math.min(0.1, (now - last) / 1e3);
  last = now;
  const t = (now - t0) / 1e3;
  if (jogoAberto) return;
  if (tela === "titulo") {
  }
  if (pop) {
    pop.t += dt * 3;
    const k = Math.min(pop.t, 1), sx = 1 + 0.5 * curva(CA, k), sy2 = 1 + 0.5 * curva(CB, k);
    pop.el.style.transform = `${pop.base} scale(${sx}, ${sy2})`.trim();
    if (pop.t >= 1) {
      const p = pop;
      pop = null;
      p.el.style.transform = p.base;
      p.depois();
    }
  }
  for (const c of NUVENS) {
    let x = +c.dataset.x - dt * 0.02 * 60;
    if (x < -45) x = 100;
    c.dataset.x = x;
    c.style.translate = x + "cqw 0";
  }
  G.acc += dt * 1.5;
  while (G.acc >= 1) {
    G.acc--;
    const d = document.createElement("div");
    d.className = "folha";
    d.style.backgroundImage = `url(${EXT}textures/${G.part})`;
    $("folhas").appendChild(d);
    G.folhas.push({ d, x: Math.random() * 100, y: -6, vx: 0, vy: 2 * 13.3, a: Math.random() * 360, w: (Math.random() - 0.5) * 200, vida: 5 + Math.random() * 3, s: 0.6 + Math.random() * 0.6 });
  }
  for (let i = G.folhas.length - 1; i >= 0; i--) {
    const f = G.folhas[i];
    f.vida -= dt;
    if (f.vida <= 0 || f.y > 190) {
      f.d.remove();
      G.folhas.splice(i, 1);
      continue;
    }
    f.vx += (Math.random() - 0.5) * 7 * 13.3 * dt;
    f.vx *= 0.98;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.a += f.w * dt;
    f.d.style.transform = `translate(${f.x}cqw, ${f.y + 6}cqw) rotate(${f.a}deg) scale(${f.s})`;
  }
}
rota();
requestAnimationFrame(quadro);
window.__menu = { get tela() {
  return tela;
}, get mundo() {
  return mundo;
}, pronto: true };
