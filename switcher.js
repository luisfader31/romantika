// «Cambiar de radio»: botón en la cabecera que abre la lista de emisoras de Radio Fader.
// Es el mismo menú que tienen las demás radios. Para sumar una emisora, agregar una línea a STATIONS.
(function () {
  const BASE = "https://luisfader.github.io/radiofader/";
  const STATIONS = [
    { href: BASE + "ru/", name: "Radio Fader", note: "по-русски" },
    { href: BASE + "es/", name: "Radio Fader", note: "en español" },
    { href: BASE + "it/", name: "Onda alla Fader", note: "in italiano" },
    { href: BASE + "onde/", name: "Волны любви", note: "музыка романа" },
    { href: BASE + "faderok/", name: "Faderok", note: "только рок" },
    { href: BASE + "tango/", name: "Radio Tango", note: "solo tango" },
    { href: "https://luisfader31.github.io/luisfadermusica/", name: "Radio Fader", note: "instrumental" },
    { href: "./", name: "Luz Romántica", note: "24 h", current: true },
  ];
  const LABEL = { es: "Cambiar de radio", ru: "Сменить радио", it: "Cambia radio", en: "Change station" };
  const SHORT = { es: "Radios", ru: "Радио", it: "Radio", en: "Stations" };
  const HOME = { es: "Todas las radios", ru: "Все радио", it: "Tutte le radio", en: "All stations" };
  const header = document.querySelector("header");
  if (!header) return;

  const css = document.createElement("style");
  css.textContent = `
.rf-switch{position:relative}
.rf-switch>button{display:inline-flex;align-items:center;gap:6px;font:700 12px/1 var(--sans,system-ui);letter-spacing:.08em;color:var(--cream,#f4e7d3);border:1px solid rgba(217,167,95,.4);border-radius:999px;padding:8px 14px;background:rgba(21,4,9,.5);cursor:pointer;white-space:nowrap}
.rf-switch>button:hover,.rf-switch>button[aria-expanded=true]{background:rgba(217,167,95,.16)}
.rf-switch ul{text-align:left;position:absolute;z-index:50;top:calc(100% + 8px);right:0;min-width:230px;margin:0;padding:6px;list-style:none;background:#2a0a14;border:1px solid rgba(217,167,95,.35);border-radius:14px;box-shadow:0 14px 36px rgba(0,0,0,.55)}
.rf-switch ul[hidden]{display:none}
.rf-switch a{display:block;white-space:nowrap;padding:9px 11px;border-radius:9px;color:var(--cream,#f4e7d3);text-decoration:none;font:15px var(--sans,system-ui)}
.rf-switch a:hover{background:rgba(217,167,95,.12)}
.rf-switch a small{color:var(--muted,#c9a4a4);margin-left:6px}
.rf-switch a[aria-current]{color:var(--gold,#d9a75f);pointer-events:none}
.rf-short{display:none}
@media (max-width:600px){.rf-switch>button{font-size:11px;padding:7px 11px}.rf-long{display:none}.rf-short{display:inline}.rf-switch ul{max-width:calc(100vw - 24px)}}`;
  document.head.appendChild(css);

  const box = document.createElement("div");
  box.className = "rf-switch";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-haspopup", "true");
  btn.setAttribute("aria-expanded", "false");
  const list = document.createElement("ul");
  list.hidden = true;

  const lang = () => {
    const l = (document.documentElement.lang || "es").slice(0, 2);
    return LABEL[l] ? l : "es";
  };
  const render = () => {
    const l = lang();
    btn.innerHTML = '📻 <span class="rf-long"></span><span class="rf-short"></span>';
    btn.querySelector(".rf-long").textContent = LABEL[l];
    btn.querySelector(".rf-short").textContent = SHORT[l];
    btn.setAttribute("aria-label", LABEL[l]);
    list.textContent = "";
    add(BASE, "🏠 " + HOME[l]);
    for (const s of STATIONS) add(s.href, s.name, s.note, s.current);
  };
  const add = (href, text, note, current) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    if (note) {
      const small = document.createElement("small");
      small.textContent = note;
      a.appendChild(small);
    }
    if (current) a.setAttribute("aria-current", "page");
    li.appendChild(a);
    list.appendChild(li);
  };
  render();
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  const toggle = open => { list.hidden = !open; btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", e => { e.stopPropagation(); toggle(list.hidden); });
  document.addEventListener("click", e => { if (!box.contains(e.target)) toggle(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });
  box.append(btn, list);
  const chips = header.querySelector(".chips");
  if (chips) chips.appendChild(box); else header.appendChild(box);
})();
