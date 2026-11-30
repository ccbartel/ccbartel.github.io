// Plump - menu (GERADO por src/plump/prebuild.py a partir de src/plump/proto/menu.js; nao editar aqui)

// src/plump/_bundle_tmp/progresso.js
var P = "plump_";
var liberada = (n) => n === 1 || localStorage.getItem(`${P}lock_${n}`) === "1";
var libera = (n) => {
  if (n <= 40) localStorage.setItem(`${P}lock_${n}`, "1");
};
var estrelas = (n) => +(localStorage.getItem(`${P}Level${n}_stars`) || 0);
function zera() {
  for (const k of Object.keys(localStorage)) if (k.startsWith(P + "lock_") || /^plump_Level\d+_/.test(k) || k === P + "tut_giro") localStorage.removeItem(k);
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
  const k = `${P}missao_${dia}`, st = JSON.parse(localStorage.getItem(k) || '{"t":0,"ok":0}');
  return {
    dia,
    num,
    fase,
    tipo: liberada(fase) ? "todos" : "termine",
    tent: st.t,
    ok: !!st.ok,
    salva(o) {
      localStorage.setItem(k, JSON.stringify({ t: o.t ?? st.t, ok: o.ok ?? st.ok }));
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
var ligado = () => localStorage.getItem("plump_som") !== "0";
var musicaLigada = () => localStorage.getItem("plump_mus") !== "0";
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
  if (ctx.state === "suspended") ctx.resume();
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
function faixa(nome) {
  FAIXA = nome;
}
async function musica(on) {
  if (!init()) return;
  if (!on || !musicaLigada()) {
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
    setInterval(() => sessionStorage.setItem(chave, (ctx.currentTime - t02).toFixed(2)), 1e3);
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
function cartaoZerou(alvo, { titulo, sub, botao, estrelas: estrelas2, aoFechar, som }) {
  poeCss();
  const w = document.createElement("div");
  w.id = "fZerou";
  w.innerHTML = `<div class="cartao">${TROFEU}<h2></h2><div class="tot">${ESTRELA}<span></span></div><p></p><button type="button"></button></div>`;
  w.querySelector("h2").textContent = titulo;
  w.querySelector(".tot span").textContent = `${estrelas2}/120`;
  w.querySelector("p").textContent = sub;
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

// src/plump/_bundle_tmp/menu.js
faixa("musica");
var T = (k, f) => window.PL_I18N ? window.PL_I18N.t(k, f) : k;
window.addEventListener("pointerdown", () => musica(true), { once: true });
musica(true);
var $ = (id) => document.getElementById(id);
var EXT = "./extraido/";
libera(1);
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
  const L = k[k.length - 1];
  if (t >= L[0]) return L[1];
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
  $("playSub").textContent = n === 1 && !tot ? T("playFirst") : T("playCont", { n });
  $("fasesSub").textContent = tot ? T("levelsStars", { s: tot }) : T("levelsSub");
  const M = missaoDoDia();
  $("misSub").textContent = M.ok ? T("misFeita") : T(M.tipo === "todos" ? "misTodos" : "misTermine", { n: M.fase });
  $("btMissao").classList.toggle("feita", M.ok);
}
$("btPlay").addEventListener("click", () => toca2($("btPlay"), () => {
  location.href = "play.html?fase=" + proxima();
}));
$("btMissao").addEventListener("click", () => toca2($("btMissao"), () => {
  location.href = "play.html?fase=" + missaoDoDia().fase + "&missao=1";
}));
$("btFases").addEventListener("click", () => toca2($("btFases"), () => irPara("#fases")));
var snd = $("topsnd");
var pintaSom = () => {
  snd.classList.toggle("on", ligado());
  snd.setAttribute("aria-pressed", ligado());
};
pintaSom();
snd.addEventListener("click", () => {
  const on = !ligado();
  localStorage.setItem("plump_som", on ? "1" : "0");
  localStorage.setItem("plump_mus", on ? "1" : "0");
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
  const url = location.origin + location.pathname.replace(/menu\.html$/, ""), text = T("shareTxt");
  if (navigator.share && matchMedia("(pointer:coarse)").matches) {
    try {
      await navigator.share({ title: "Plump", text, url });
    } catch (e) {
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    aviso(T("copied"));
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
var MUNDO_NOME = { 1: T("w1"), 2: T("w2"), 3: T("w3") };
var NOS_Y = [];
var NOS_X = [];
var MH = 0;
(function layout() {
  let yb = 34;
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
function caminhoSVG() {
  const P2 = NOS_X.map((x, i) => [x, topo(i)]);
  let d = `M${P2[0][0]},${P2[0][1]}`;
  for (let i = 0; i < P2.length - 1; i++) {
    const a = P2[Math.max(0, i - 1)], b = P2[i], c = P2[i + 1], e = P2[Math.min(P2.length - 1, i + 2)];
    d += ` C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6},${c[1] - (e[1] - b[1]) / 6} ${c[0]},${c[1]}`;
  }
  return `<svg viewBox="0 0 100 ${MH}" style="height:${MH}cqw" aria-hidden="true"><path d="${d}" fill="none" stroke="#0004" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff6" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-dasharray="0.01 4.2"/></svg>`;
}
var CADEADO = '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="#fff"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="12" cy="15.5" r="1.6" fill="#7d7787"/></svg>';
var mapaFoco = 1;
function abreMapa(foco) {
  tela = "mapa";
  $("selecao").classList.add("on");
  $("titulo").classList.remove("on");
  const atual = proxima(), novo = +(sessionStorage.getItem("plump_novo") || 0);
  sessionStorage.removeItem("plump_novo");
  const zerou = sessionStorage.getItem("plump_zerou");
  sessionStorage.removeItem("plump_zerou");
  if (zerou !== null) setTimeout(() => cartaoZerou($("stage"), { titulo: T("zerou"), sub: T(+zerou >= 120 ? "zerouSub3" : "zerouSub"), botao: T("uhu"), estrelas: +zerou, som: () => toca("festa") }), 500);
  mapaFoco = foco || atual;
  const TR = $("trilha");
  TR.style.height = MH + "cqw";
  let h = caminhoSVG(), tot = 0;
  for (const w of [1, 2, 3]) {
    const f = { 1: 1, 2: 17, 3: 33 }[w] - 1;
    h += `<div class="cap m${w}" style="top:${topo(f) + 17}cqw">${MUNDO_NOME[w]}</div>`;
  }
  for (let i = 0; i < 40; i++) {
    const n = i + 1, livre = liberada(n) && !(novo && n === novo), s = livre ? estrelas(n) : 0;
    tot += s;
    const cls = !livre ? "tranca" : n === atual && !novo ? "atual" : "";
    h += `<button class="no ${cls}" type="button" data-n="${n}" style="left:${NOS_X[i]}cqw;top:${topo(i)}cqw" aria-label="${T("lvl", { n })}">${livre ? `<b>${n}</b>` : CADEADO}</button>`;
    if (livre) h += `<div class="estrelas" style="left:${NOS_X[i]}cqw;top:${topo(i) + (cls === "atual" ? 10 : 8.6)}cqw">${[0, 1, 2].map((k) => `<i class="s${k < s ? 1 : 0}"></i>`).join("")}</div>`;
  }
  h += '<div id="mPlump"></div>';
  TR.innerHTML = h;
  $("mTotal").lastChild.textContent = `${tot}/120`;
  for (const b of TR.querySelectorAll(".no")) b.addEventListener("click", () => toqueFase(b));
  const poe = (n) => {
    const i = n - 1, P2 = $("mPlump"), lado = NOS_X[i] > 50 ? -1 : 1;
    P2.style.left = NOS_X[i] + lado * 17 + "cqw";
    P2.style.top = topo(i) + "cqw";
  };
  poe(novo ? novo - 1 : atual);
  const M = $("mapa");
  const px = (cqw) => cqw * $("stage").clientWidth / 100;
  M.scrollTop = px(topo(mapaFoco - 1)) - M.clientHeight * 0.58;
  fundoPorRolagem();
  if (novo) setTimeout(() => {
    const P2 = $("mPlump");
    P2.classList.remove("pula");
    void P2.offsetWidth;
    P2.classList.add("pula");
    poe(novo);
    setTimeout(() => {
      const b = TR.querySelector(`.no[data-n="${novo}"]`);
      b.className = "no atual";
      b.innerHTML = `<b>${novo}</b>`;
      toca("pop");
      b.insertAdjacentHTML("afterend", `<div class="estrelas" style="left:${NOS_X[novo - 1]}cqw;top:${topo(novo - 1) + 10}cqw"><i class="s0"></i><i class="s0"></i><i class="s0"></i></div>`);
      b.animate([{ transform: "scale(.4)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 450, easing: "ease-out" });
    }, 450);
  }, 700);
}
function fundoPorRolagem() {
  const M = $("mapa"), meio = (M.scrollTop + M.clientHeight / 2) * 100 / $("stage").clientWidth;
  const w = meio < topo(32) + 17 ? 3 : meio < topo(16) + 17 ? 2 : 1;
  for (const d of $("fundos").children) d.classList.toggle("on", +d.dataset.w === w);
}
function toqueFase(b) {
  if (b.classList.contains("tranca")) {
    b.animate([{ translate: "0 0" }, { translate: "-1.5cqw 0" }, { translate: "1.5cqw 0" }, { translate: "0 0" }], { duration: 260 });
    return;
  }
  toca2(b, () => {
    location.href = "play.html?fase=" + b.dataset.n;
  });
}
$("mCasa").addEventListener("click", () => toca2($("mCasa"), () => irPara("#titulo")));
$("mapa").addEventListener("scroll", fundoPorRolagem, { passive: true });
{
  const M = $("mapa");
  let ini = null, ultY = 0, ultT = 0, vel = 0, moveu = false, raf = 0;
  M.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    cancelAnimationFrame(raf);
    ini = { y: e.clientY, top: M.scrollTop };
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
      M.style.cursor = "grabbing";
    }
    if (!moveu) return;
    M.scrollTop = ini.top - dy;
    const t = performance.now();
    vel = (e.clientY - ultY) / Math.max(1, t - ultT);
    ultY = e.clientY;
    ultT = t;
  });
  addEventListener("pointerup", () => {
    if (!ini) return;
    ini = null;
    M.style.cursor = "";
    if (moveu && Math.abs(vel) > 0.05) {
      let v = vel * 16;
      const passo = () => {
        M.scrollTop -= v;
        v *= 0.93;
        if (Math.abs(v) > 0.4) raf = requestAnimationFrame(passo);
      };
      raf = requestAnimationFrame(passo);
    }
  });
  M.addEventListener("click", (e) => {
    if (moveu) {
      e.stopPropagation();
      e.preventDefault();
      moveu = false;
    }
  }, true);
  M.addEventListener("dragstart", (e) => e.preventDefault());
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
function rota() {
  saindo = false;
  const m = /mundo=(\d)/.exec(location.hash), f = /fases=?(\d*)/.exec(location.hash);
  if (f) abreMapa(f[1] ? Math.max(1, Math.min(40, +f[1])) : 0);
  else if (m) abreMapa({ 1: 1, 2: 17, 3: 33 }[Math.max(1, Math.min(3, +m[1]))]);
  else abreTitulo();
  requestAnimationFrame(() => {
    $("fade").style.opacity = 0;
  });
}
window.addEventListener("hashchange", rota);
var last = performance.now();
function quadro(now) {
  requestAnimationFrame(quadro);
  const dt = Math.min(0.1, (now - last) / 1e3);
  last = now;
  const t = (now - t0) / 1e3;
  if (tela === "titulo") {
  }
  if (pop) {
    pop.t += dt * 3;
    const k = Math.min(pop.t, 1), sx = 1 + 0.5 * curva(CA, k), sy = 1 + 0.5 * curva(CB, k);
    pop.el.style.transform = `${pop.base} scale(${sx}, ${sy})`.trim();
    if (pop.t >= 1) {
      const p = pop;
      pop = null;
      p.el.style.transform = p.base;
      p.depois();
    }
  }
  for (const c of document.querySelectorAll(".nuvem")) {
    let x = +c.dataset.x - dt * 0.02 * 60;
    if (x < -45) x = 100;
    c.dataset.x = x;
    c.style.left = x + "cqw";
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
    f.d.style.left = f.x + "cqw";
    f.d.style.top = f.y + "cqw";
    f.d.style.transform = `rotate(${f.a}deg) scale(${f.s})`;
  }
}
rota();
requestAnimationFrame(quadro);
window.__menu = { get tela() {
  return tela;
}, get mundo() {
  return mundo;
}, pronto: true };
