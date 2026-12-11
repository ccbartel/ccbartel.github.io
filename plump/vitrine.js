// Plump - Plump 3D do titulo (GERADO por src/plump/prebuild.py a partir de src/plump/proto/vitrine.js; nao editar aqui)
import * as THREE from "three";

// src/plump/_bundle_tmp/vitrine.js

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

// src/plump/_bundle_tmp/progresso.js
var P = "plump_";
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
var lista = () => {
  try {
    return JSON.parse(A.getItem(P + "itens") || "[]");
  } catch (e) {
    return [];
  }
};
var tem = (id) => id === "laranja" || lista().includes(id);
function veste() {
  let v = {};
  try {
    v = JSON.parse(A.getItem(P + "veste") || "{}");
  } catch (e) {
  }
  const ac = v.acess || (v.chapeu ? "chapeu" : null);
  return { cor: tem(v.cor) ? v.cor : "laranja", acess: ac && tem(ac) ? ac : null };
}
function corPlump(id, t = 0) {
  const it = ITENS.find((x) => x.id === id) || ITENS[0];
  if (it.cor === "arco") {
    const h = t * 0.15 % 1, f = (n) => {
      const k = (n + h * 12) % 12;
      return 0.5 - 0.5 * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    };
    return [f(0), f(8), f(4)];
  }
  if (it.cor === "ouro") {
    const b = 0.08 * Math.sin(t * 3);
    return [Math.min(1, 1 + b), 0.76 + b, 0.18 + b * 0.5];
  }
  return it.cor || ITENS[0].cor;
}
var corAnimada = (id) => id === "arco";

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
var urlDe = (vb, svg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${svg}</svg>`);
var cache = {};
function textura(THREE2, id, a = ACESS[id]) {
  if (cache[id]) return cache[id];
  const [, , w, h] = a.vb.split(" ").map(Number), k = 512 / Math.max(w, h), cv = document.createElement("canvas");
  cv.width = Math.round(w * k);
  cv.height = Math.round(h * k);
  const t = new THREE2.CanvasTexture(cv);
  t.colorSpace = THREE2.SRGBColorSpace;
  t.anisotropy = 4;
  if (id === "oculos") {
    t.magFilter = THREE2.NearestFilter;
    t.generateMipmaps = false;
    t.minFilter = THREE2.LinearFilter;
  }
  const img = new Image();
  img.onload = () => {
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    t.needsUpdate = true;
  };
  img.src = urlDe(a.vb, a.svg);
  return cache[id] = t;
}
function baseAcessorio(THREE2, no) {
  if (no.userData.baseAcess) return no.userData.baseAcess;
  no.updateWorldMatrix(true, false);
  const base2 = new THREE2.Object3D();
  base2.matrixAutoUpdate = false;
  base2.name = "acessorios";
  const p = new THREE2.Vector3().setFromMatrixPosition(no.matrixWorld);
  base2.matrix.copy(no.matrixWorld).invert().multiply(new THREE2.Matrix4().makeTranslation(p.x, p.y, p.z));
  no.add(base2);
  return no.userData.baseAcess = base2;
}
function poeAcessorio(THREE2, no, id) {
  if (!no) return null;
  const base2 = baseAcessorio(THREE2, no);
  base2.clear();
  const a = ACESS[id];
  if (!a) return null;
  const peca = (p, key) => {
    const m2 = new THREE2.Mesh(new THREE2.PlaneGeometry(p.t[0], p.t[1]), new THREE2.MeshBasicMaterial({ map: textura(THREE2, key, p), transparent: true, depthWrite: false, side: THREE2.DoubleSide, forceSinglePass: true }));
    m2.position.set(p.c[0], p.c[1], p.c[2]);
    m2.rotation.set(0, Math.PI, p.rot || 0);
    if (p.gira) m2.userData.gira = p.gira;
    m2.name = "acessorio_" + key;
    base2.add(m2);
    return m2;
  };
  const m = peca(a, id);
  (a.extra || []).forEach((e, i) => peca(e, id + "_" + i));
  return m;
}
function animaAcessorios(no, t) {
  const b = no && no.userData.baseAcess;
  if (!b) return;
  for (const m of b.children) if (m.userData.gira) m.scale.x = Math.max(0.08, Math.abs(Math.cos(t * m.userData.gira)));
}
function aplicaPadrao(THREE2, mt) {
  if (mt.userData.padrao) return mt.userData.padrao;
  const u = { uSuper: { value: 0 }, uTipo: { value: 0 }, uCor2: { value: new THREE2.Color(1, 1, 1) }, uT: { value: 0 }, uOff: { value: new THREE2.Vector2(0, 0) }, uRep: { value: new THREE2.Vector2(1, 1) } };
  if (mt.map) {
    u.uOff.value.copy(mt.map.offset);
    u.uRep.value.copy(mt.map.repeat);
  }
  mt.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.fragmentShader = "uniform float uSuper; uniform int uTipo; uniform vec3 uCor2; uniform float uT; uniform vec2 uOff; uniform vec2 uRep;\nfloat sdEstrela5(vec2 p, float r, float rf) { const vec2 k1 = vec2(0.809016994375, -0.587785252292); const vec2 k2 = vec2(-k1.x, k1.y); p.x = abs(p.x); p -= 2.0 * max(dot(k1, p), 0.0) * k1; p -= 2.0 * max(dot(k2, p), 0.0) * k2; p.x = abs(p.x); p.y -= r; vec2 ba = rf * vec2(-k1.y, k1.x) - vec2(0.0, 1.0); float h = clamp(dot(p, ba) / dot(ba, ba), 0.0, r); return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y); }\n" + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      if (uTipo > 0) {
        // projecao numa esfera (pedido dele: o Plump e uma bola, o desenho encolhe perto da borda): ponto da frente da esfera -> longitude/latitude
        vec2 pu = (vMapUv - uOff) / uRep; vec2 p = (pu - 0.5) * 2.0; float z = sqrt(max(0.0, 1.0 - dot(p, p))); float m = 0.0;
        float lon = atan(p.x, z), lat = asin(clamp(p.y, -1.0, 1.0)), th = acos(z);
        if (uTipo == 1) { vec2 q = vec2(lon, lat) * 2.6; q.x += 0.5 * mod(floor(q.y), 2.0); vec2 g = fract(q) - 0.5; g.x *= cos(lat) * 1.0 + 0.0; m = 1.0 - smoothstep(0.17, 0.21, length(g)); }
        else if (uTipo == 2) { float a = atan(p.y, p.x) / 6.2832; float s = fract(a * 3.0 + th * 2.6 - uT * 0.25); m = smoothstep(0.46, 0.5, s) - smoothstep(0.96, 1.0, s); }
        else if (uTipo == 4) { vec2 q = vec2(lon, lat) * 3.4; vec2 cel = floor(q); float h = fract(sin(dot(cel, vec2(12.9898, 78.233))) * 43758.5453);
          float ci = uT * 1.7 + h; float n = floor(ci), f = fract(ci); float h2 = fract(sin(dot(cel + n * 17.31, vec2(39.346, 11.135))) * 43758.5453);
          vec2 po = vec2(fract(h2 * 7.13), fract(h2 * 3.71)) * 0.6 + 0.2; vec2 v = fract(q) - po; float an = (h2 - 0.5) * 0.6; v = mat2(cos(an), -sin(an), sin(an), cos(an)) * v; v.y = -v.y; float r = mix(0.15, 0.24, fract(h2 * 13.7)) * sin(3.14159 * f);
          m = step(0.35, h2) * (1.0 - smoothstep(-0.012, 0.012, sdEstrela5(v, r, 0.45))); m = max(m, 0.12 * (1.0 - smoothstep(0.0, 0.5, abs(p.y + p.x * 0.4)))); }
        // galaxia = purpurina em ESTRELINHAS de 5 pontas (teste dele 2026-12-04): cada brilho nasce crescendo, some encolhendo e reaparece noutro ponto do rosto (~0.6 s por ciclo)
        else { float s = fract((lon + lat) * 1.3); m = smoothstep(0.48, 0.52, s) - smoothstep(0.96, 1.0, s); }
        float lum = dot(sampledDiffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        diffuseColor.rgb = mix(diffuseColor.rgb, uCor2 * lum, m * smoothstep(0.35, 0.55, lum));
      }
      // Super Plump (pedido dele 2026-12-06): estrelinhas douradas piscando no corpo, como a galaxia; na skin Galaxia nao precisa (ja tem)
      if (uSuper > 0.5 && uTipo != 4) {
        vec2 pu = (vMapUv - uOff) / uRep; vec2 p = (pu - 0.5) * 2.0; float z = sqrt(max(0.0, 1.0 - dot(p, p)));
        float lon = atan(p.x, z), lat = asin(clamp(p.y, -1.0, 1.0)); vec2 q = vec2(lon, lat) * 3.4 + 7.7; vec2 cel = floor(q); float h = fract(sin(dot(cel, vec2(12.9898, 78.233))) * 43758.5453);
        float ci = uT * 1.7 + h; float n = floor(ci), f = fract(ci); float h2 = fract(sin(dot(cel + n * 17.31, vec2(39.346, 11.135))) * 43758.5453);
        vec2 po = vec2(fract(h2 * 7.13), fract(h2 * 3.71)) * 0.6 + 0.2; vec2 v = fract(q) - po; float an = (h2 - 0.5) * 0.6; v = mat2(cos(an), -sin(an), sin(an), cos(an)) * v; v.y = -v.y; float r = mix(0.2, 0.3, fract(h2 * 13.7)) * sin(3.14159 * f);
        float ms = step(0.12, h2) * (1.0 - smoothstep(-0.012, 0.012, sdEstrela5(v, r, 0.45)));
        float lum2 = dot(sampledDiffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.78, 0.12), ms * smoothstep(0.1, 0.25, lum2));
      }`);
  };
  mt.customProgramCacheKey = () => "plumpPadrao";
  mt.needsUpdate = true;
  return mt.userData.padrao = u;
}
function poePadrao(mt, it, t = 0) {
  const u = mt && mt.userData.padrao;
  if (!u) return;
  u.uTipo.value = it && it.padrao || 0;
  u.uT.value = t;
  if (it && it.cor2) u.uCor2.value.setRGB(...it.cor2, "srgb");
}

// src/plump/_bundle_tmp/vitrine.js
var __lvl = (n) => "./levels/level" + n + ".js";
var itemDe = (id) => ITENS.find((x) => x.id === id);
var LV = (await import(__lvl(1))).default;
var EXT = "./extraido/";
var NOS = LV.nos;
var ATLAS = "./assets/elementosglobais_doces.webp";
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
var WEBP_EXT = /textures\/(bkg_1|choco|bocamonstro|corpomonstro)\.png$/;
var tex = (path) => TEX[path] ??= new Promise((res, rej) => texLoader.load(path.replace(WEBP_EXT, "textures/$1.webp"), (t) => {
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
  const L3 = keys[keys.length - 1];
  if (t >= L3[0]) return L3[1];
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
var SKIP = new Set(LV.refs.skip.filter((id) => id !== LV.refs.chapeu));
var V = veste();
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
  const mt = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true });
  if (m.tex) {
    let t = await tex(m.tex === "textures/elementosglobais.png" ? ATLAS : EXT + m.tex);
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
  if (m.nome === "corpomonstro") {
    mt.color.setRGB(...corPlump(V.cor), THREE.SRGBColorSpace);
    G.corpo = mt;
    aplicaPadrao(THREE, mt);
  }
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
var usadas = LV.render.filter((e) => e.grupo in raiz && !SKIP.has(e.id));
await Promise.all(usadas.flatMap((e) => [glbGeo(e.glb), e.mat && e.mat.tex ? tex(e.mat.tex === "textures/elementosglobais.png" ? ATLAS : EXT + e.mat.tex) : null]));
for (const e of usadas) {
  const mesh = new THREE.Mesh(await glbGeo(e.glb), await material(e));
  nodeObj(e.id, raiz[e.grupo]).add(mesh);
  if (e.grupo === "canoAP") malhasCano.push(mesh);
  if (e.id === LV.refs.chapeu) G.chapeu = mesh;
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
function vesteVitrine(v) {
  V = v;
  if (G.corpo) {
    G.corpo.color.setRGB(...corPlump(V.cor), THREE.SRGBColorSpace);
    poePadrao(G.corpo, itemDe(V.cor));
  }
  if (G.chapeu) {
    G.chapeu.visible = V.acess === "chapeu";
    poeAcessorio(THREE, G.chapeu.parent, V.acess);
  }
}
vesteVitrine(V);
var caixa = new THREE.Box3();
for (const m of malhasCano) {
  m.updateWorldMatrix(true, false);
  m.geometry.computeBoundingBox();
  caixa.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
}
var cx = (caixa.min.x + caixa.max.x) / 2;
var base = caixa.min.y;
var caixaP = new THREE.Box3();
G.nodes[LV.plump.id].updateWorldMatrix(true, true);
G.nodes[LV.plump.id].traverse((o) => {
  if (o.isMesh) {
    o.geometry.computeBoundingBox();
    caixaP.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));
  }
});
var cxP = (caixaP.min.x + caixaP.max.x) / 2;
var baseP = caixaP.min.y;
var lugar0 = { pai: canvas.parentElement, depois: canvas.nextSibling };
var modo = "titulo";
function poeModo(m, alvo) {
  if ((m === "mapa" || m === "loja" || m === "premio") && alvo) {
    if (canvas.parentElement !== alvo) alvo.appendChild(canvas);
  } else if (canvas.parentElement !== lugar0.pai) lugar0.pai.insertBefore(canvas, lugar0.depois);
  modo = (m === "mapa" || m === "loja" || m === "premio") && alvo ? m : "titulo";
  canvas.classList.toggle("noMapa", modo !== "titulo");
  for (const x of malhasCano) x.visible = modo === "titulo";
  tamanho();
  requestAnimationFrame(() => requestAnimationFrame(tamanho));
}
function tamanho() {
  const r = { width: canvas.clientWidth, height: canvas.clientHeight };
  if (!r.width) return;
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.setSize(r.width, r.height, false);
  const st = (document.getElementById("stage") || canvas.parentElement).clientWidth, k = K * ({ mapa: 0.8, loja: 1.36, premio: 1.9 }[modo] || 1) * (modo === "loja" ? Math.min(1, r.height / (st / 100) / 42) : 1);
  const w = r.width / (st / 100) / k, h = r.height / (st / 100) / k;
  const sem = modo !== "titulo", x = sem ? cxP : cx, y = sem ? baseP : base;
  camera.left = -w / 2;
  camera.right = w / 2;
  camera.top = h;
  camera.bottom = 0;
  camera.updateProjectionMatrix();
  camera.position.set(x, y, -80);
  camera.up.set(0, 1, 0);
  camera.lookAt(x, y, 0);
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
  if (!canvas.offsetParent || window.__plumpJogo) return;
  const dt = Math.min(0.1, (now - ult) / 1e3);
  ult = now;
  const T = (now - t0) / 1e3;
  if (G.corpo && corAnimada(V.cor)) G.corpo.color.setRGB(...corPlump(V.cor, T), THREE.SRGBColorSpace);
  if (G.corpo && G.corpo.userData.padrao) G.corpo.userData.padrao.uT.value = T;
  if (G.chapeu) animaAcessorios(G.chapeu.parent, T);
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
window.__vitrine = { G, scene, camera, modo: poeModo, get modoAtual() {
  return modo;
}, veste: vesteVitrine, recarrega: () => vesteVitrine(veste()) };
if (window.__vitrinePede) poeModo(...window.__vitrinePede);
