// Recursos sociais (Supabase): contador de partidas, likes por aparelho e ranking.
// Ranking com APELIDO (decisao dele 2026-11-17): o apelido pode ser do aparelho (bg_device + token secreto bg_dtok, so o hash
// fica no servidor) ou da conta Google (opcional: guarda apelido e recorde em qualquer aparelho). Nome e foto do Google nunca aparecem.
// A chave abaixo e a chave PUBLICA do projeto (feita para ficar no navegador); as tabelas so aceitam as funcoes rpc.
(function () {
  var BASE = "https://yaznxsbhissyhvvyhweu.supabase.co";
  var URL_ = BASE + "/rest/v1/rpc/";
  var KEY = "sb_publishable_eWUCNrYZoIoBOsbw48UYDg_cDZAfsIa";
  var SBJS = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.0/+esm";
  function rpc(fn, body, keep) {   // keep: keepalive (envio ao sair da pagina)
    return fetch(URL_ + fn, {method: "POST", keepalive: !!keep, headers: {"apikey": KEY, "Content-Type": "application/json"}, body: JSON.stringify(body || {})})
      .then(function (r) { if (!r.ok) throw new Error(fn + " " + r.status); return r.json(); });
  }
  function device() {
    var k = "bg_device", d = null;
    try { d = localStorage.getItem(k); } catch (e) {}
    if (!d) {
      d = (crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, function (c) { return (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16); }));
      try { localStorage.setItem(k, d); } catch (e) {}
    }
    return d;
  }
  function compact(n, lang) {
    try { return new Intl.NumberFormat(lang || document.documentElement.lang || "en", {notation: "compact", maximumFractionDigits: 1}).format(n); } catch (e) { return String(n); }
  }
  // testes no PC (localhost) nao gravam nada no banco de verdade
  var LOCAL = /^(localhost|127\.|\[::1\])/.test(location.hostname);
  if (LOCAL) { var _rpc = rpc; rpc = function (fn, body) {
    if (fn === "record_play") return Promise.resolve(0);
    if (fn === "toggle_like") return Promise.resolve([{liked: true, likes: 1}]);
    // apelido do aparelho: so no navegador (nomes "Speedy"/"Maria Turbo" fingem estar em uso)
    if (fn === "my_device_name") { var fn0 = null; try { fn0 = localStorage.getItem("bg_fake_dev_name"); } catch (e) {} return Promise.resolve(fn0 ? [{name: fn0, can_change_at: null}] : []); }
    if (fn === "set_device_name") { var n = String(body.p_name || "").trim(); var c = n.length < 3 || n.length > 16 ? "len" : /^(maria ?turbo|speedy)$/i.test(n) ? "taken" : /porra|fuck/i.test(n) ? "bad" : "ok";
      if (c === "ok") try { localStorage.setItem("bg_fake_dev_name", n); } catch (e) {} return Promise.resolve(c); }
    if (fn === "submit_score_device") { console.info("[ranking] (teste local, nao grava) pontuacao do aparelho:", body.p_game, body.p_score); return Promise.resolve(1); }
    if (fn === "top_scores") { var me0 = null; try { me0 = localStorage.getItem("bg_fake_dev_name"); } catch (e) {}
      return Promise.resolve([{rank: 1, name: "MariaTurbo", score: 2380, is_me: false}].concat(me0 ? [{rank: 2, name: me0, score: 1835, is_me: true}] : [], [{rank: me0 ? 3 : 2, name: "Speedy", score: 1420, is_me: false}])); }
    return _rpc(fn, body); }; }
  // mural falso do teste local (localStorage bg_fake_posts): mesmas regras e codigos do servidor (src/supabase/2026-11-21_mural.sql)
  function fakeWall(fn, b) {
    var L = []; try { L = JSON.parse(localStorage.getItem("bg_fake_posts") || "[]"); } catch (e) {}
    var me = null; try { me = localStorage.getItem("bg_fake_dev_name"); } catch (e) {}
    if (!L.length) L = [{id: 2, game: b.p_game, kind: "mate", body: "Alguem quer jogar agora? Criei a sala.", room: "KJ4P", name: "Speedy", at: new Date(Date.now() - 6e5).toISOString(), mine: false, parent: null},
      {id: 1, game: b.p_game, kind: "idea", body: "Podia ter um modo com 8 jogadores!", room: null, name: "MariaTurbo", at: new Date(Date.now() - 864e5).toISOString(), mine: false, parent: null}];
    function save() { try { localStorage.setItem("bg_fake_posts", JSON.stringify(L)); } catch (e) {} }
    function row(p) { var o = JSON.parse(JSON.stringify(p)); o.mine = !!(me && p.name === me); o.replies = L.filter(function (r) { return r.parent === p.id && !r.hidden; }).length; return o; }
    if (fn === "post_list") {
      if (b.p_parent) return L.filter(function (p) { return p.parent === b.p_parent && !p.hidden; }).sort(function (a, c) { return a.id - c.id; }).map(row);
      return L.filter(function (p) { return !p.parent && !p.hidden && (!b.p_kind || p.kind === b.p_kind) && (!b.p_before || p.id < b.p_before); }).sort(function (a, c) { return c.id - a.id; }).slice(0, b.p_limit || 20).map(row);
    }
    if (fn === "post_recent") return L.filter(function (p) { return !p.parent && !p.hidden; }).sort(function (a, c) { return c.id - a.id; }).slice(0, b.p_limit || 6).map(function (p) { var o = row(p); o.game = p.game || "bumpets"; return o; });
    if (fn === "post_add") {
      if (!me) return {code: "name"};
      var t = String(b.p_body || "").trim();
      if (t.length < 2 || t.length > 400) return {code: "len"};
      if (/porra|fuck/i.test(t)) return {code: "bad"};
      if (/(https?:\/\/|www\.|\.com\b)/i.test(t)) return {code: "link"};
      var id = L.reduce(function (m, p) { return Math.max(m, p.id); }, 0) + 1, room = String(b.p_room || "").toUpperCase().replace(/[^A-Z0-9]/g, "") || null;
      L.push({id: id, game: b.p_game, kind: b.p_parent ? "chat" : b.p_kind, body: t, room: b.p_parent ? null : room, name: me, at: new Date().toISOString(), parent: b.p_parent || null});
      save(); return {code: "ok", id: id};
    }
    if (fn === "post_report") { if (!me) return "name"; L.forEach(function (p) { if (p.id === b.p_id) { p.reports = (p.reports || 0) + 1; if (p.reports >= 3) p.hidden = true; } }); save(); return "ok"; }
    if (fn === "post_delete") { if (!L.some(function (p) { return p.id === b.p_id && p.name === me; })) return "no"; L = L.filter(function (p) { return p.id !== b.p_id && p.parent !== b.p_id; }); save(); return "ok"; }
    return null;
  }
  // token secreto do aparelho: prova que o apelido do aparelho e deste navegador (o servidor guarda so o hash)
  function dtok() {
    var k = "bg_dtok", t = null;
    try { t = localStorage.getItem(k); } catch (e) {}
    if (!t || t.length < 32) { t = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(24)), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); try { localStorage.setItem(k, t); } catch (e) {} }
    return t;
  }

  // ---- login Google (supabase-js carregado so quando o jogo precisa do ranking) ----
  // Botao oficial do Google Identity Services (janela mostra "Bartel Games", nao sai da pagina) + signInWithIdToken com nonce;
  // sem Client ID ou se o GIS falhar, volta ao redirect OAuth do Supabase (reserva).
  var GSI_CLIENT_ID = "517130945498-dhisrma92ccd9h4kqrtrq5n4monhmtu7.apps.googleusercontent.com"; // Client ID PUBLICO do cliente Web "Bartel Games Web" (projeto bartel-games-515023)
  var sbP = null, client = null, session = null, me = null, subs = [], dev = null, devP = null; // dev = apelido do aparelho {name, canChangeAt}
  var FAKE = LOCAL && /[?&]fakeauth=1/.test(location.search); // teste visual no PC: finge uma conta (nada vai ao banco)
  var fireT = 0, fakeName = ""; // teste: comeca sem apelido
  // fora do callback do onAuthStateChange: chamar o supabase la dentro trava o lock do auth (o envio da pontuacao ficava preso)
  function fire() { clearTimeout(fireT); fireT = setTimeout(function () { var u = user(); for (var i = 0; i < subs.length; i++) { try { subs[i](u); } catch (e) { console.error("[ranking] erro no aviso de login", e); } } }, 0); }
  // quem aparece no ranking: conta Google (kind "google") ou apelido do aparelho (kind "device"); sem nenhum = null
  function user() {
    if (FAKE) return {kind: "google", name: fakeName, avatar: null, ready: true, id: "fake", custom: !!fakeName, canChangeAt: null};
    if (session) return {kind: "google", name: me ? me.name : "", avatar: null, ready: !!me, id: session.user && session.user.id, custom: !!(me && me.custom), canChangeAt: me ? me.canChangeAt : null};
    if (dev && dev.name) return {kind: "device", name: dev.name, avatar: null, ready: true, id: "dev:" + device(), custom: true, canChangeAt: dev.canChangeAt};
    return null;
  }
  function loadDev() {
    if (devP) return devP;
    devP = rpc("my_device_name", {p_device: device(), p_token: dtok()}).then(function (r) { var x = r && r[0]; dev = x ? {name: x.name, canChangeAt: x.can_change_at} : null; fire(); return dev; },
      function (e) { console.warn("[ranking] apelido do aparelho indisponivel", e); dev = null; return null; });
    return devP;
  }
  function loadMe() {
    if (!client || !session) return;
    // ao entrar com Google: o apelido e as pontuacoes do aparelho passam para a conta (se a conta ja tem apelido, vale o da conta)
    var claim = dev && dev.name ? client.rpc("claim_device", {p_device: device(), p_token: dtok()}).then(function (r) { if (r && r.error) console.error("[ranking] claim_device falhou", r.error); else { dev = null; devP = null; } }, function () {}) : Promise.resolve();
    claim.then(function () { return client.rpc("my_name"); }).then(function (r) { if (r && r.error) console.error("[ranking] my_name falhou", r.error); var x = r && r.data && r.data[0]; me = {name: x ? x.name || "" : "", avatar: x ? x.avatar : null, custom: !!(x && x.custom), canChangeAt: x ? x.can_change_at : null}; fire(); }, function (e) { console.error("[ranking] my_name falhou", e); me = {name: "", avatar: null}; fire(); });
  }
  function sb() {
    if (sbP) return sbP;
    sbP = import(SBJS).then(function (m) {
      client = m.createClient(BASE, KEY, {auth: {persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce", storageKey: "bg_auth"}});
      client.auth.onAuthStateChange(function (ev, s) {
        if (ev === "SIGNED_IN" && !session && s) setTimeout(function () { event(null, "login"); }, 0);
        var had = !!session; session = s || null; if (!session) me = null;
        if (session && (!had || !me)) setTimeout(loadMe, 0);
        fire();
      });
      return client.auth.getSession().then(function (r) {
        session = (r && r.data && r.data.session) || null; if (session && !me) loadMe(); fire();
        try { var u = new URL(location.href); if (u.searchParams.has("code")) { u.searchParams.delete("code"); history.replaceState(null, "", u.pathname + u.search + u.hash); } } catch (e) {}
        return client;
      });
    });
    sbP.catch(function (e) { console.error("[ranking] supabase-js nao carregou", e); sbP = null; });
    return sbP;
  }
  function redirectLogin() {
    return sb().then(function (c) { return c.auth.signInWithOAuth({provider: "google", options: {redirectTo: location.origin + location.pathname}}); });
  }
  // ---- Google Identity Services ----
  var gsiP = null, gsiNonce = null;
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); }
  function gsi() {
    if (!GSI_CLIENT_ID || FAKE) return Promise.reject(new Error("sem GIS"));
    if (gsiP) return gsiP;
    gsiP = new Promise(function (res, rej) {
      var sc = document.createElement("script"); sc.src = "https://accounts.google.com/gsi/client"; sc.async = true;
      sc.onload = function () { res(); }; sc.onerror = function () { rej(new Error("gsi nao carregou")); };
      document.head.appendChild(sc); setTimeout(function () { rej(new Error("gsi demorou")); }, 6000);
    }).then(function () {
      var raw = hex(crypto.getRandomValues(new Uint8Array(16)));
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw)).then(function (h) {
        gsiNonce = raw;
        google.accounts.id.initialize({client_id: GSI_CLIENT_ID, nonce: hex(h), ux_mode: "popup", itp_support: true, use_fedcm_for_prompt: true,
          callback: function (r) {
            sb().then(function (c) { return c.auth.signInWithIdToken({provider: "google", token: r.credential, nonce: gsiNonce}); })
              .then(function (x) { if (x && x.error) throw x.error; })
              .catch(function (e) { console.error("[ranking] login Google (GIS) falhou, usando o redirect", e); redirectLogin(); });
          }});
      });
    });
    gsiP.catch(function (e) { console.warn("[ranking] GIS indisponivel:", e && e.message); });
    return gsiP;
  }
  var auth = {
    ready: function () { if (FAKE) { fire(); return Promise.resolve(null); } return sb(); },
    dev: loadDev, // carrega o apelido do aparelho (sem baixar o supabase-js)
    user: user,
    on: function (cb) { subs.push(cb); },
    // botao de login: o oficial do Google (GIS) quando houver Client ID; senao o nosso botao com redirect
    button: function (box, fallbackBtn) {
      box.appendChild(fallbackBtn);
      gsi().then(function () {
        var w = Math.min(300, Math.max(240, box.clientWidth || 260)), d = document.createElement("div");
        // iframe do GIS: com color-scheme escuro na pagina o iframe ganha fundo branco opaco (cantos brancos); light + recorte arredondado
        d.style.cssText = "color-scheme:light;border-radius:999px;overflow:hidden;display:inline-flex;background:transparent"; /* sem line-height:0: esmagava o texto do botao (so o G aparecia, 2026-11-18) */
        google.accounts.id.renderButton(d, {type: "standard", theme: "outline", size: "large", shape: "pill", text: "signin_with", logo_alignment: "left", width: w, locale: document.documentElement.lang || "en"});
        box.replaceChild(d, fallbackBtn);
      }).catch(function () {});
    },
    // nome de usuario escolhido (opcional, unico, 1 troca a cada 24 h): devolve ok | len | bad | taken | wait | off
    setName: function (name) {
      if (!FAKE && !session) return rpc("set_device_name", {p_device: device(), p_token: dtok(), p_name: name}).then(function (code) { if (code === "ok") { devP = null; return loadDev().then(function () { return code; }); } return code; },
        function (e) { console.error("[ranking] set_device_name falhou", e); return "off"; });
      if (FAKE) { var n = String(name || "").trim(); var c = (n.length < 3 || n.length > 16 ? "len" : (/^(maria l\.?|speedy)$/i.test(n) ? "taken" : (/porra|fuck/i.test(n) ? "bad" : "ok"))); if (c === "ok") { fakeName = n; fire(); } return Promise.resolve(c); }
      return sb().then(function (c) { return c.rpc("set_username", {p_name: name}); }).then(function (r) {
        if (r.error) { console.error("[ranking] set_username falhou", r.error); return "off"; }
        if (r.data === "ok") loadMe(); return r.data;
      }, function (e) { console.error("[ranking] set_username falhou", e); return "off"; });
    },
    signIn: function () {
      if (FAKE) return Promise.resolve();
      return redirectLogin();
    },
    signOut: function () { if (FAKE) return Promise.resolve(); try { window.google && google.accounts && google.accounts.id.disableAutoSelect(); } catch (e) {} return sb().then(function (c) { return c.auth.signOut(); }).then(function () { session = null; me = null; fire(); }); }
  };
  if (GSI_CLIENT_ID && document.getElementById("rank")) sb(); // so nas paginas de jogo: com GIS o supabase-js precisa estar pronto quando o Google responder

  // ---- uso anonimo dos jogos (pedido dele 2026-11-18): sem nome, e-mail nem conta; so o ID anonimo do aparelho ----
  var EV = {t0: 0, ended: false, game: null};
  // teste (2026-11-26): ?teste=1 marca o aparelho como teste (fica salvo; ?teste=0 desmarca); navegador automatico (webdriver) tambem.
  // Eventos de teste sao gravados com test=true (o servidor mantem a marca do aparelho) e nao somam no contador de partidas.
  function isTest() {
    try { var q = new URLSearchParams(location.search).get("teste"); if (q === "1") localStorage.setItem("bg_test", "1"); else if (q === "0") localStorage.removeItem("bg_test"); } catch (e) {}
    var t = false; try { t = localStorage.getItem("bg_test") === "1"; } catch (e) {}
    try { if (navigator.webdriver) t = true; } catch (e) {}
    return t;
  }
  var TEST = isTest();
  // familia do navegador e sistema, curto (ex.: chrome-android); o user agent inteiro nao vai ao servidor
  function uaShort() {
    var u = ""; try { u = navigator.userAgent || ""; } catch (e) {}
    var os = /Android/i.test(u) ? "android" : /iPhone|iPad|iPod/i.test(u) ? "ios" : /Windows/i.test(u) ? "windows" : /Mac OS X/i.test(u) ? "mac" : /CrOS/i.test(u) ? "chromeos" : /Linux/i.test(u) ? "linux" : "other";
    var br = /HeadlessChrome/i.test(u) ? "headless" : /FBAN|FBAV|FB_IAB/i.test(u) ? "facebook" : /Instagram/i.test(u) ? "instagram" : /TikTok|musical_ly|BytedanceWebview/i.test(u) ? "tiktok" : /WhatsApp/i.test(u) ? "whatsapp" : /SamsungBrowser/i.test(u) ? "samsung" : /Edg\//i.test(u) ? "edge" : /OPR\//i.test(u) ? "opera" : /Firefox|FxiOS/i.test(u) ? "firefox" : /CriOS|Chrome/i.test(u) ? "chrome" : /Safari/i.test(u) ? "safari" : "other";
    return br + "-" + os;
  }
  function evBase() {
    // Origem marcada no link (?src=tiktok etc.), guardada na sessao para as paginas seguintes (2026-12-12)
    var ref = ""; try { var sq = new URLSearchParams(location.search).get("src"); if (sq) { sq = sq.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30); if (sq) sessionStorage.setItem("bg_src", sq); } var ss = sessionStorage.getItem("bg_src"); if (ss) ref = "src:" + ss; } catch (e) {}
    if (!ref) try { if (document.referrer) { var h = new URL(document.referrer).hostname.toLowerCase(); if (h && h !== location.hostname) ref = h.replace(/^www\./, "").slice(0, 80); } } catch (e) {}
    var mob = false; try { mob = matchMedia("(pointer:coarse)").matches; } catch (e) {}
    return {lang: String(document.documentElement.lang || "").slice(0, 2).toLowerCase(), mobile: mob, ref: ref};
  }
  // Pagina de fase aberta num quadro DENTRO do menu do mesmo jogo (?dentro=1, Plump 2026-12-03): abertura, carregamento e saida
  // ja sao gravados pela pagina do menu; as partidas vao pelo BG_SOCIAL do menu (o jogo chama parent.BG_SOCIAL).
  var EMBED = false; try { EMBED = window.parent !== window && /[?&]dentro=1(&|$)/.test(location.search); } catch (e) {}
  function event(game, kind, d) {
    if (EMBED && (kind === "open" || kind === "ready" || kind === "leave")) return Promise.resolve(false);
    d = d || {}; game = game || EV.game; if (!game) return Promise.resolve(false);
    var b = evBase(), body = {p_game: game, p_kind: kind, p_device: device(), p_mode: d.mode || null, p_secs: d.secs == null ? null : Math.round(d.secs),
      p_score: d.score == null ? null : Math.round(d.score), p_reason: d.reason || null, p_lang: b.lang || null, p_mobile: b.mobile, p_ref: b.ref || null, p_test: TEST, p_ua: uaShort()};
    if (LOCAL) { console.info("[uso] (teste local, nao grava)", kind, JSON.stringify(body)); return Promise.resolve(true); }
    return rpc("log_event", body, d.keep).catch(function () { return false; });
  }

  // ---- multijogador ao vivo (Candy Line, 2026-11-17): RPC com a identidade do jogador (apelido do aparelho ou conta Google) + canal do Realtime ----
  // Em localhost NADA vai ao banco: as RPCs vao ao servidor falso do teste (/__mp/, script de teste mp_mock.mjs); o canal do Realtime e o de verdade, com prefixo de teste.
  var mp = {
    call: function (fn, body) {
      body = body || {}; body.p_device = device(); body.p_token = dtok();
      if (LOCAL) { var u = user(); body.p_lname = u && u.custom ? u.name || "" : "";
        return fetch(location.origin + "/__mp/" + fn, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(body)}).then(function (r) { if (!r.ok) throw new Error(fn + " " + r.status); return r.json(); }); }
      if (session) return sb().then(function (c) { return c.rpc(fn, body); }).then(function (r) { if (r.error) throw r.error; return r.data; });
      return rpc(fn, body);
    },
    channel: function (code, key) { return sb().then(function (c) { return c.channel((LOCAL ? "cl-mp-local-" : "cl-mp-") + code, {config: {broadcast: {self: false, ack: false}, presence: {key: key}}}); }); },
    drop: function (ch) { try { if (client && ch) client.removeChannel(ch); } catch (e) {} },
    // canal ao vivo generico sem banco (Candy Shot coop, 2026-11-26): so broadcast/presence; em localhost ganha prefixo de teste
    room: function (name, key) { return sb().then(function (c) { return c.channel((LOCAL ? "local-" : "") + name, {config: {broadcast: {self: false, ack: false}, presence: {key: key || "x"}}}); }); }
  };

  window.BG_SOCIAL = {
    mp: mp,
    event: event,
    game: function (g) { if (g) { EV.game = g; sendReady(); } return EV.game; },
    ready: function () { readyNow(); },   // jogo avisa que terminou de carregar (quem define window.BG_READY_MANUAL = true); senao vale o "load" da pagina
    // fim de partida: o jogo manda pontuacao e motivo; a duracao e medida aqui (desde o play)
    end: function (game, mode, score, reason) { try { window.dispatchEvent(new CustomEvent("bg-end", {detail: {game: game, mode: mode, score: score, reason: reason}})); } catch (e) {} EV.ended = true; var now = performance.now(), secs = EV.t0 ? (now - EV.t0) / 1000 : null; EV.t0 = now; /* 2026-11-26: tempo desta partida/fase, nao o acumulado desde o play */ return event(game, "end", {mode: mode, score: score, reason: reason, secs: secs}); },
    device: device, compact: compact, auth: auth,
    // mural da comunidade (2026-11-21, community.js): RPC com a identidade (apelido do aparelho ou conta Google). Em localhost nada vai ao banco.
    wallRecent: function (n) { return LOCAL ? Promise.resolve(fakeWall("post_recent", {p_limit: n})) : rpc("post_recent", {p_limit: n || 6}); }, // vitrine da home (sem identidade)
    wall: function (fn, body) {
      body = body || {}; body.p_device = device(); body.p_token = dtok();
      if (LOCAL) return Promise.resolve(fakeWall(fn, body));
      if (session) return sb().then(function (c) { return c.rpc(fn, body); }).then(function (r) { if (r.error) throw r.error; return r.data; });
      return rpc(fn, body);
    },
    // identidade para um servidor proprio conferir o apelido no Supabase (Bumpets: Worker do multijogador); o token do aparelho so vai ao nosso servidor
    ident: function () { return {dev: device(), tok: dtok(), jwt: session && session.access_token ? session.access_token : ""}; },
    // nome exibido da conta logada (o mesmo do ranking); sem login = "" (o apelido livre saiu)
    name: function () { var u = user(); return u ? u.name || "" : ""; },
    stats: function (games) { return rpc("get_stats", {p_games: games, p_device: device()}); },
    play: function (game, mode) {
      try { window.dispatchEvent(new CustomEvent("bg-play", {detail: {game: game, mode: mode}})); } catch (e) {}
      // sequencia de dias e "continue jogando" da home (2026-11-21): so no aparelho (localStorage bg_days / bg_recent), nada vai ao servidor
      try { var dd = new Date().toLocaleDateString("sv"), pg = (location.pathname.replace(/^\/(pt|es)\//, "/").split("/")[1] || "");
        if (pg) { var RC = JSON.parse(localStorage.getItem("bg_recent") || "[]").filter(function (x) { return x.p !== pg; }); RC.unshift({p: pg, d: dd}); localStorage.setItem("bg_recent", JSON.stringify(RC.slice(0, 6))); }
        var DY = JSON.parse(localStorage.getItem("bg_days") || "[]"); if (DY.indexOf(dd) < 0) { DY.push(dd); localStorage.setItem("bg_days", JSON.stringify(DY.slice(-60))); } } catch (e) {}
      EV.game = game; EV.played = true; if (EV.ended) event(game, "replay", {mode: mode}); EV.ended = false; EV.t0 = performance.now(); event(game, "start", {mode: mode});
      // modos irmaos do Bumpets contam na propria capa (bumpets-soccer etc.); os eventos continuam em "bumpets"
      var pm = game === "bumpets" && /-(soccer|race|zone|flag|paint|cards|pinball)$/.exec(mode || "");
      if (TEST) return Promise.resolve(0); // teste nao soma no contador publico
      return rpc("record_play", {p_game: pm ? "bumpets-" + (pm[1] === "pinball" ? "pinball-soccer" : pm[1]) : game}) /* pinball: pagina /bumpets-pinball-soccer/ (nome novo 2026-11-24) */.catch(function () {});
    },
    like: function (game) { return rpc("toggle_like", {p_game: game, p_device: device()}).then(function (r) { return r[0]; }); },
    // so com login (o servidor recusa sem conta); em localhost finge sucesso
    submit: function (game, mode, score, day) {
      if (LOCAL) { console.info("[ranking] (teste local, nao grava) pontuacao enviada:", game, mode, score); return Promise.resolve(2); } // 2 = a posicao do jogador no ranking falso local
      if (!session && dev && dev.name) return rpc("submit_score_device", {p_device: device(), p_token: dtok(), p_game: game, p_mode: mode, p_score: score, p_day: day || null}).then(function (r) { console.info("[ranking] pontuacao enviada (aparelho):", game, mode, score, "posicao", r); return r; });
      return sb().then(function (c) {
        if (!session) throw new Error("login");
        return c.rpc("submit_score", {p_game: game, p_mode: mode, p_score: score, p_day: day || null}).then(function (r) {
          if (r.error) { console.error("[ranking] submit_score falhou", r.error); throw r.error; }
          console.info("[ranking] pontuacao enviada:", game, mode, score, "posicao", r.data); return r.data;
        });
      });
    },
    top: function (game, mode, day, limit) {
      var body = {p_game: game, p_mode: mode, p_day: day || null, p_limit: limit || 10, p_device: device()};
      if (FAKE) return Promise.resolve([{rank: 1, name: "MariaTurbo", score: 2380, is_me: false, avatar: null, tag: ""}].concat(fakeName ? [{rank: 2, name: fakeName, score: 1835, is_me: true, avatar: null, tag: ""}] : [],
        [{rank: fakeName ? 3 : 2, name: "Speedy", score: 1420, is_me: false, avatar: null, tag: ""}, {rank: fakeName ? 4 : 3, name: "Lukas_M", score: 610, is_me: false, avatar: null, tag: ""}])); // so teste local
      if (!session) return rpc("top_scores", body); // sem conta: nao precisa baixar o supabase-js
      return sb().then(function (c) { return c.rpc("top_scores", body).then(function (r) { if (r.error) throw r.error; return r.data || []; }); }, function () { return rpc("top_scores", body); });
    }
  };

  // vitrine: "Played N times · ♥ N" embaixo de cada capa com data-game
  // 2026-11-26 (pedido dele): pouca gente jogando, esconder "Jogado N vezes · ♥ N"; true volta a mostrar
  var SHOW_PLAYS = false;
  function portal() {
    var cards = document.querySelectorAll("[data-game]");
    if (!cards.length) return;
    var games = [].map.call(cards, function (c) { return c.getAttribute("data-game"); });
    window.BG_SOCIAL.stats(games).then(function (rows) {
      rows.forEach(function (r) {
        var el = document.querySelector('[data-game="' + r.game + '"] .meta');
        if (!SHOW_PLAYS) return; // escondido: nem partidas nem coracoes
        if (!(r.plays > 0)) return; // sem partidas ainda: nao mostra "Jogado 0 vezes"
        if (el) var L = window.SITE_I18N; el.textContent = L ? L.t("played", {p: compact(r.plays, L.tag), l: compact(r.likes, L.tag)}) : "Played " + compact(r.plays, "en") + " times · ♥ " + compact(r.likes, "en");
      });
    }).catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", portal); else portal();
  // visita a pagina que NAO e de jogo (home, categorias, sobre...) — pedido dele 2026-11-27 para o funil: entrou no site -> abriu jogo -> jogou.
  // Pagina de jogo ja grava "open" pelo social-ui.js; aqui vai game "site", kind "open", mode = caminho da pagina (ex.: "/", "/pt/", "/car-games/").
  function siteOpen() { if (document.querySelector('script[src*="social-ui.js"]')) return; try { var pg = (location.pathname || "/").replace(/index\.html$/, "").replace(/^\/+|\/+$/g, "").replace(/\//g, "-").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 20) || "home"; event("site", "open", {mode: pg}); } catch (e) {} }   // banco aceita modo ^[a-z0-9-]{1,20}$: "/"->home, "/pt/"->pt, "/pt/jogos-de-carro/"->pt-jogos-de-carro
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", siteOpen); else siteOpen();
  // ONDE A PESSOA DESISTE (pedido dele 2026-11-27): "ready" quando o jogo terminou de carregar (secs desde a abertura) e "leave" na 1a vez
  // que a pagina some (fechou, trocou de aba ou de app): mode carregado|carregando, reason jogou|nao-jogou, secs = tempo na pagina. So em pagina de jogo.
  var PV = {readyAt: 0, readySent: false, left: false};
  function sendReady() { if (PV.readySent || !PV.readyAt || !EV.game) return; PV.readySent = true; event(EV.game, "ready", {secs: PV.readyAt / 1000}); }
  function readyNow() { if (PV.readyAt) return; PV.readyAt = performance.now(); sendReady(); }
  function leaveNow() { if (PV.left || !EV.game) return; PV.left = true; event(EV.game, "leave", {secs: performance.now() / 1000, mode: PV.readyAt ? "carregado" : "carregando", reason: EV.played ? "jogou" : "nao-jogou", keep: true}); }
  function onLoad() { setTimeout(function () { if (!window.BG_READY_MANUAL) readyNow(); }, 0); }
  if (document.readyState === "complete") onLoad(); else addEventListener("load", onLoad);
  addEventListener("pagehide", leaveNow);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") leaveNow(); });
})();
