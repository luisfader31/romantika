/* Luz Romántica — «oyentes en vivo»: chip en la cabecera con cuántas personas escuchan ahora.
 * Mismo sistema que las demás radios de Radio Fader (player/listeners.js), sin servidor propio
 * y sin cuentas: cada reproductor que está sonando deja una marca «retenida» en un broker MQTT
 * público (HiveMQ) en radiofader/v1/romantika/listeners/<id>. Si la pestaña se cierra o se corta
 * la conexión, el broker borra la marca solo (Last Will). Todos los que abren la página se
 * suscriben y cuentan las marcas vivas. Solo cuenta quien está escuchando, no quien mira la página.
 * index.html avisa si suena o no con el evento «lr-playing» (y window.LR_PLAYING).
 * Para pruebas: ?presence=ws://localhost:9001 usa otro broker.
 */
(function () {
  const STATION = "romantika";
  const BROKER = new URLSearchParams(location.search).get("presence") || "wss://broker.hivemq.com:8884/mqtt";
  const LIB = "https://cdn.jsdelivr.net/npm/mqtt@5.17.0/dist/mqtt.min.js";
  const BEAT = 60e3, STALE = 150e3; // latido cada minuto; sin latido en 2,5 min = ya no está
  const TEXT = {
    es: n => `<b>${n}</b> ${n === 1 ? "oyente" : "oyentes"} ahora`,
    ru: n => `Сейчас слушают: <b>${n}</b>`,
    it: n => `<b>${n}</b> in ascolto ora`,
    en: n => `<b>${n}</b> listening now`,
  };
  const ARIA = { es: "Oyentes en este momento", ru: "Слушателей сейчас", it: "Ascoltatori in questo momento", en: "Listeners right now" };

  const header = document.querySelector("header");
  if (!header) return;
  const el = document.createElement("span");
  el.className = "chip listeners";
  el.hidden = true;
  el.setAttribute("aria-live", "polite");
  const css = document.createElement("style");
  css.textContent = `.chip.listeners[hidden]{display:none}.chip.listeners b{font-variant-numeric:tabular-nums}.chip.listeners .ear{width:15px;height:15px;flex:none}`;
  document.head.appendChild(css);
  const chips = header.querySelector(".chips");
  (chips || header).appendChild(el);

  const root = `radiofader/v1/${STATION}/listeners/`;
  const me = sessionStorage.getItem("lr-lid") || Math.random().toString(36).slice(2, 12);
  sessionStorage.setItem("lr-lid", me);
  const mine = root + me;
  const seen = new Map(); // id -> momento (reloj local) del último latido
  let client = null, playing = false, beat = null;

  const lang = () => {
    const l = (document.documentElement.lang || "es").slice(0, 2);
    return TEXT[l] ? l : "es";
  };
  function show() {
    const t = Date.now();
    for (const [id, at] of seen) if (t - at > STALE) seen.delete(id);
    let n = seen.size;
    if (playing && !seen.has(me)) n++; // me cuento aunque mi latido todavía no volvió
    const l = lang();
    el.innerHTML = '<svg class="ear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="1.6"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.6"/></svg> ' + TEXT[l](n);
    el.setAttribute("aria-label", ARIA[l] + ": " + n);
    el.hidden = !client || !client.connected;
  }
  function send() {
    if (!client || !client.connected) return;
    client.publish(mine, playing ? JSON.stringify({ t: Date.now() }) : "", { retain: true, qos: 1 });
  }
  function setPlaying(on) {
    on = !!on;
    if (on === playing) return;
    playing = on;
    clearInterval(beat);
    if (on) beat = setInterval(send, BEAT);
    else seen.delete(me);
    send();
    show();
  }

  const s = document.createElement("script");
  s.src = LIB;
  s.onload = () => {
    client = window.mqtt.connect(BROKER, {
      clientId: "lr-" + me + "-" + Math.random().toString(36).slice(2, 6),
      keepalive: 30,
      clean: true,
      reconnectPeriod: 5000,
      will: { topic: mine, payload: "", retain: true, qos: 1 },
    });
    client.on("connect", () => { client.subscribe(root + "+", { qos: 0 }); send(); show(); });
    client.on("close", show);
    client.on("message", (topic, buf, pkt) => {
      const id = topic.slice(root.length);
      if (!/^[a-z0-9]{4,16}$/.test(id)) return;
      let t = 0;
      try { t = +JSON.parse(buf.toString() || "null")?.t || 0; } catch { }
      if (!t) seen.delete(id);
      else if (pkt.retain && Date.now() - t > STALE) {
        seen.delete(id);
        if (id !== me) client.publish(topic, "", { retain: true, qos: 1 }); // limpiamos un fantasma
      } else seen.set(id, Date.now());
      show();
    });
  };
  document.head.appendChild(s);
  setInterval(show, 15e3);
  new MutationObserver(show).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  addEventListener("lr-playing", e => setPlaying(e.detail));
  addEventListener("pagehide", () => { if (playing) { playing = false; send(); } });
  setPlaying(window.LR_PLAYING);
})();
