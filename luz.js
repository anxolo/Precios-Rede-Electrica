/* Datos y textos compartidos por index.html y historico.html */
const TX = {
  es: {
    t_hoy: "¿Cuánto cuesta la luz?", t_hist: "Histórico del precio de la luz",
    d_hoy: "Mira el precio de la luz en España hora por hora, con datos oficiales de Red Eléctrica. Fácil de entender.",
    d_hist: "Precios de la luz en España de días pasados, con datos oficiales de Red Eléctrica.",
    sub_hoy: "Precio de la luz en España, hora por hora.",
    sub_hist: "Mira cómo ha cambiado el precio en los últimos días y meses.",
    aria_dia: "Elegir día", hoy: "Hoy", manana: "Mañana",
    hist_link: "Ver el histórico: precios de otros días",
    volver_hoy: "‹ Volver a hoy y mañana", volver_hist: "‹ Volver al histórico",
    how_h: "¿Cómo se lee esto?",
    how1: "El precio se da en <strong>céntimos por kWh</strong>. Un kWh es lo que gasta, por ejemplo, un radiador de 1.000 vatios encendido durante una hora.",
    how2: "Los colores comparan las horas de <em>ese mismo día</em>: <strong>verde</strong> es de lo más barato, <strong>rojo</strong> de lo más caro.",
    how3: "Estos son los precios de la tarifa regulada (PVPC). Si tienes una tarifa de precio fijo con una compañía, tu precio no cambia por horas. En tu factura se suman además otros costes e impuestos.",
    how4: "Los precios de mañana suelen salir sobre las 20:30 de hoy.",
    hhow1: "El precio se da en <strong>céntimos por kWh</strong>. Es el precio medio de cada día (o de cada mes) de la tarifa regulada (PVPC).",
    hhow2: "Los colores comparan los días del periodo elegido entre sí: <strong>verde</strong> es de lo más barato, <strong>rojo</strong> de lo más caro.",
    foot_data: 'Datos oficiales de <a href="https://www.ree.es/es/datos/mercados/precios-mercados-tiempo-real" rel="noopener">Red Eléctrica de España</a>.',
    foot_by: 'Web creada por <a href="https://anxolo.github.io" rel="noopener">Anxo López Rodríguez</a>.',
    loading: "Cargando los precios…",
    w_cheap: "Barata", w_mid: "Normal", w_high: "Cara",
    v_cheap: "La luz está barata", v_mid: "La luz está normal", v_high: "La luz está cara",
    a_cheap: "Buen momento para poner la lavadora, el lavavajillas o cargar aparatos.",
    a_mid: "Precio normal. Si puedes esperar, mira las horas baratas aquí abajo.",
    a_high: "Si puedes, espera a una hora más barata para los aparatos que gastan mucho.",
    aria_ahora: "Precio ahora", aria_barata: "Hora más barata", aria_resumen: "Resumen",
    ahora_de: "Ahora, de {r}", ahora: "Ahora",
    precio_linea: "{c} céntimos por kWh", cent: "cént.",
    h_hoy: "La hora más barata de hoy", h_man: "La hora más barata de mañana", h_past: "La hora más barata {r}",
    del_fecha: "del {r}", de_hora: "De {r}",
    adv_best: "Es el mejor momento del día para poner la lavadora o el lavavajillas.",
    adv_past: "Esa fue la hora más barata de ese día.",
    best_worst: "Las mejores y las peores horas", mas_baratas: "Más baratas", mas_caras: "Más caras",
    todas: "Todas las horas",
    e_hist_t: "No hay datos para ese periodo o día.", e_hist_x: "Prueba con otra fecha o inténtalo de nuevo.",
    e_man_t: "Los precios de mañana todavía no están.", e_man_x: "Suelen publicarse sobre las 20:30 de hoy. Vuelve a mirar un poco más tarde.",
    e_gen_t: "No hemos podido cargar los precios.", e_gen_x: "Comprueba que tienes internet y prueba de nuevo.",
    detalle: "Detalle técnico:", reintentar: "Probar otra vez",
    aria_periodo: "Elegir periodo", p7: "7 días", p30: "30 días", p12: "12 meses",
    media_7: "Precio medio de los últimos 7 días", media_30: "Precio medio de los últimos 30 días", media_12: "Precio medio del último año",
    cent_solo: "{c} céntimos", por_kwh: "por kWh", media_nota: "Es la media de todos los precios del periodo.",
    barato_dia: "Día más barato", caro_dia: "Día más caro", barato_mes: "Mes más barato", caro_mes: "Mes más caro",
    serie_dia: "Precio medio de cada día", serie_mes: "Precio medio de cada mes",
    fecha_l: "Ver las horas de un día concreto", fecha_n: "Elige un día y verás el precio de cada hora.",
    aria_idioma: "Idioma",
    inst_q: "¿Quieres añadirme a tu pantalla de inicio?", inst_a: "Descubre cómo",
    t_inst: "Añadir a la pantalla de inicio", d_inst: "Cómo poner esta web como una app en tu móvil u ordenador.",
    sub_inst: "Así la abrirás con un toque, como cualquier otra app, y sin barra del navegador.",
    volver_inicio: "‹ Volver al inicio",
    btn_inst: "Añadir ahora", inst_listo: "Ya estás usando la app. No tienes que hacer nada más.",
    inst_btn_nota: "Tu navegador te deja hacerlo con un solo toque:",
    h_and: "En un móvil Android (Chrome)",
    and1: "Abre esta web con <strong>Chrome</strong>.",
    and2: "Toca los <strong>tres puntitos</strong> (⋮) de arriba a la derecha.",
    and3: "Toca <strong>Instalar aplicación</strong>. Si no la ves, toca <strong>Añadir a la pantalla de inicio</strong>.",
    and4: "Toca <strong>Instalar</strong> para confirmar.",
    and5: "Busca el icono del rayo en tu pantalla de inicio. Al abrirlo se ve como una app.",
    h_ios: "En un iPhone o iPad",
    ios1: "Abre esta web con <strong>Safari</strong> (el navegador azul con una brújula).",
    ios2: "Toca el botón <strong>Compartir</strong>: un cuadrado con una flecha hacia arriba.",
    ios3: "Desliza hacia abajo y toca <strong>Añadir a pantalla de inicio</strong>.",
    ios4: "Toca <strong>Añadir</strong> arriba a la derecha.",
    h_pc: "En un ordenador (Chrome)",
    pc1: "Abre esta web con <strong>Chrome</strong>.",
    pc2: "A la derecha de la barra de direcciones verás un icono para <strong>instalar</strong>. Púlsalo.",
    pc3: "Si no lo ves, pulsa los tres puntitos (⋮), luego <strong>Guardar y compartir</strong> y después <strong>Instalar</strong>.",
    pc4: "Confirma con <strong>Instalar</strong>. Se abrirá en su propia ventana.",
    inst_fin: "Si algo no te sale, no pasa nada: la web funciona igual desde el navegador."
  },
  gl: {
    t_hoy: "Canto custa a luz?", t_hist: "Histórico do prezo da luz",
    d_hoy: "Mira o prezo da luz en España hora a hora, con datos oficiais de Red Eléctrica. Fácil de entender.",
    d_hist: "Prezos da luz en España de días pasados, con datos oficiais de Red Eléctrica.",
    sub_hoy: "Prezo da luz en España, hora a hora.",
    sub_hist: "Mira como cambiou o prezo nos últimos días e meses.",
    aria_dia: "Escoller o día", hoy: "Hoxe", manana: "Mañá",
    hist_link: "Ver o histórico: prezos doutros días",
    volver_hoy: "‹ Volver a hoxe e mañá", volver_hist: "‹ Volver ao histórico",
    how_h: "Como se le isto?",
    how1: "O prezo dáse en <strong>céntimos por kWh</strong>. Un kWh é o que gasta, por exemplo, un radiador de 1.000 vatios aceso durante unha hora.",
    how2: "As cores comparan as horas <em>dese mesmo día</em>: o <strong>verde</strong> é do máis barato, o <strong>vermello</strong> do máis caro.",
    how3: "Estes son os prezos da tarifa regulada (PVPC). Se tes unha tarifa de prezo fixo cunha compañía, o teu prezo non cambia por horas. Na túa factura súmanse ademais outros custos e impostos.",
    how4: "Os prezos de mañá adoitan saír arredor das 20:30 de hoxe.",
    hhow1: "O prezo dáse en <strong>céntimos por kWh</strong>. É o prezo medio de cada día (ou de cada mes) da tarifa regulada (PVPC).",
    hhow2: "As cores comparan os días do período escollido entre si: o <strong>verde</strong> é do máis barato, o <strong>vermello</strong> do máis caro.",
    foot_data: 'Datos oficiais de <a href="https://www.ree.es/es/datos/mercados/precios-mercados-tiempo-real" rel="noopener">Red Eléctrica de España</a>.',
    foot_by: 'Web creada por <a href="https://anxolo.github.io" rel="noopener">Anxo López Rodríguez</a>.',
    loading: "Cargando os prezos…",
    w_cheap: "Barata", w_mid: "Normal", w_high: "Cara",
    v_cheap: "A luz está barata", v_mid: "A luz está normal", v_high: "A luz está cara",
    a_cheap: "Bo momento para poñer a lavadora, o lavalouzas ou cargar aparellos.",
    a_mid: "Prezo normal. Se podes agardar, mira as horas baratas aquí abaixo.",
    a_high: "Se podes, agarda a unha hora máis barata para os aparellos que gastan moito.",
    aria_ahora: "Prezo agora", aria_barata: "Hora máis barata", aria_resumen: "Resumo",
    ahora_de: "Agora, de {r}", ahora: "Agora",
    precio_linea: "{c} céntimos por kWh", cent: "cént.",
    h_hoy: "A hora máis barata de hoxe", h_man: "A hora máis barata de mañá", h_past: "A hora máis barata {r}",
    del_fecha: "do {r}", de_hora: "De {r}",
    adv_best: "É o mellor momento do día para poñer a lavadora ou o lavalouzas.",
    adv_past: "Esa foi a hora máis barata dese día.",
    best_worst: "As mellores e as peores horas", mas_baratas: "Máis baratas", mas_caras: "Máis caras",
    todas: "Todas as horas",
    e_hist_t: "Non hai datos para ese período ou día.", e_hist_x: "Proba con outra data ou téntao de novo.",
    e_man_t: "Os prezos de mañá aínda non están.", e_man_x: "Adoitan publicarse arredor das 20:30 de hoxe. Volve mirar un pouco máis tarde.",
    e_gen_t: "Non puidemos cargar os prezos.", e_gen_x: "Comproba que tes internet e proba de novo.",
    detalle: "Detalle técnico:", reintentar: "Probar de novo",
    aria_periodo: "Escoller o período", p7: "7 días", p30: "30 días", p12: "12 meses",
    media_7: "Prezo medio dos últimos 7 días", media_30: "Prezo medio dos últimos 30 días", media_12: "Prezo medio do último ano",
    cent_solo: "{c} céntimos", por_kwh: "por kWh", media_nota: "É a media de todos os prezos do período.",
    barato_dia: "Día máis barato", caro_dia: "Día máis caro", barato_mes: "Mes máis barato", caro_mes: "Mes máis caro",
    serie_dia: "Prezo medio de cada día", serie_mes: "Prezo medio de cada mes",
    fecha_l: "Ver as horas dun día concreto", fecha_n: "Escolle un día e verás o prezo de cada hora.",
    aria_idioma: "Idioma",
    inst_q: "Queres engadirme á túa pantalla de inicio?", inst_a: "Descubre como",
    t_inst: "Engadir á pantalla de inicio", d_inst: "Como poñer esta web como unha app no teu móbil ou ordenador.",
    sub_inst: "Así abrirala cun toque, coma calquera outra app, e sen barra do navegador.",
    volver_inicio: "‹ Volver ao inicio",
    btn_inst: "Engadir agora", inst_listo: "Xa estás a usar a app. Non tes que facer nada máis.",
    inst_btn_nota: "O teu navegador déixache facelo cun só toque:",
    h_and: "Nun móbil Android (Chrome)",
    and1: "Abre esta web con <strong>Chrome</strong>.",
    and2: "Toca os <strong>tres puntiños</strong> (⋮) de arriba á dereita.",
    and3: "Toca <strong>Instalar aplicación</strong>. Se non a ves, toca <strong>Engadir á pantalla de inicio</strong>.",
    and4: "Toca <strong>Instalar</strong> para confirmar.",
    and5: "Busca a icona do raio na túa pantalla de inicio. Ao abrila vese como unha app.",
    h_ios: "Nun iPhone ou iPad",
    ios1: "Abre esta web con <strong>Safari</strong> (o navegador azul cunha brúxula).",
    ios2: "Toca o botón <strong>Compartir</strong>: un cadrado cunha frecha cara arriba.",
    ios3: "Desliza cara abaixo e toca <strong>Engadir á pantalla de inicio</strong>.",
    ios4: "Toca <strong>Engadir</strong> arriba á dereita.",
    h_pc: "Nun ordenador (Chrome)",
    pc1: "Abre esta web con <strong>Chrome</strong>.",
    pc2: "Á dereita da barra de enderezos verás unha icona para <strong>instalar</strong>. Preméa.",
    pc3: "Se non a ves, preme os tres puntiños (⋮), logo <strong>Gardar e compartir</strong> e despois <strong>Instalar</strong>.",
    pc4: "Confirma con <strong>Instalar</strong>. Abrirase na súa propia xanela.",
    inst_fin: "Se algo non che sae, non pasa nada: a web funciona igual dende o navegador."
  }
};

/* ---------- idioma ---------- */
let LANG = "es";
(function () {
  const nav = (navigator.language || "").toLowerCase().startsWith("gl") ? "gl" : "es";
  try { const g = localStorage.getItem("luz-idioma"); LANG = (g === "es" || g === "gl") ? g : nav; }
  catch (e) { LANG = nav; }
})();
const LOC = () => (LANG === "gl" ? "gl-ES" : "es-ES");
const t = (k, p) => {
  let s = TX[LANG][k] ?? TX.es[k] ?? k;
  if (p) for (const n in p) s = s.split("{" + n + "}").join(p[n]);
  return s;
};

function aplicarTextos() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(e => { e.innerHTML = t(e.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach(e => e.setAttribute("aria-label", t(e.dataset.i18nAria)));
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === LANG));
  if (document.body.dataset.title) document.title = t(document.body.dataset.title);
  const md = document.querySelector('meta[name="description"]');
  if (md && document.body.dataset.desc) md.setAttribute("content", t(document.body.dataset.desc));
}
function ponerIdioma(l) {
  LANG = l;
  try { localStorage.setItem("luz-idioma", l); } catch (e) {}
  aplicarTextos();
  if (typeof mostrar === "function") mostrar();
}
const enApp = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
function iniciarInstalar() {
  if (enApp()) document.querySelectorAll(".instalar-link").forEach(e => { e.hidden = true; });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
}
let avisoInstalar = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); avisoInstalar = e;
  const b = document.getElementById("instalarAhora"); if (b) b.hidden = false;
});
function iniciarIdioma() {
  iniciarInstalar();
  document.querySelectorAll("[data-lang]").forEach(b => { b.onclick = () => ponerIdioma(b.dataset.lang); });
  aplicarTextos();
}

/* ---------- datos ---------- */
const API = "https://apidatos.ree.es/es/datos/mercados/precios-mercados-tiempo-real";
const TZ = "Europe/Madrid";
const cache = {};
let dia = "hoy";

const $ = id => document.getElementById(id);
const cent = p => (p * 100).toLocaleString(LOC(), {minimumFractionDigits: 1, maximumFractionDigits: 1});
const euro = p => p.toLocaleString(LOC(), {minimumFractionDigits: 3, maximumFractionDigits: 3});
const hh = h => h + ":00";
const tramo = h => `${hh(h)} a ${String((parseInt(h, 10) + 1) % 24).padStart(2, "0")}:00`;

function fechas() {
  const hoy = new Date().toLocaleDateString("sv-SE", {timeZone: TZ});
  const d = new Date(hoy + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + 1);
  return {hoy, manana: d.toISOString().slice(0, 10)};
}
function horaActual() {
  return new Intl.DateTimeFormat("es-ES", {hour: "2-digit", hourCycle: "h23", timeZone: TZ}).format(new Date()).padStart(2, "0");
}
function buscarPVPC(j) {
  const it = (j.included || []).find(i => i.id === "1001") || (j.included || []).find(i => /pvpc/i.test(i.attributes.title));
  if (!it || !it.attributes.values.length) throw new Error("sin datos");
  return it.attributes.values;
}
async function cargar(fecha) {
  if (cache[fecha]) return cache[fecha];
  const r = await fetch(`${API}?start_date=${fecha}T00:00&end_date=${fecha}T23:59&time_trunc=hour`);
  if (!r.ok) throw new Error("http " + r.status);
  const v = buscarPVPC(await r.json()).filter(x => x.datetime.slice(0, 10) === fecha).map(x => ({h: x.datetime.slice(11, 13), p: x.value / 1000}));
  if (!v.length) throw new Error("sin datos");
  return (cache[fecha] = v);
}
function clasificar(datos) {
  const ord = datos.map(d => d.p).sort((a, b) => a - b);
  const bajo = ord[Math.floor(ord.length / 3)], alto = ord[Math.floor(ord.length * 2 / 3)];
  datos.forEach(d => d.c = d.p < bajo ? "cheap" : d.p >= alto ? "high" : "mid");
}
const horasLista = arr => [...arr].sort((a, b) => a.h - b.h).map(d => `<li>${tramo(d.h)}</li>`).join("");
const leyenda = () => `<p class="leyenda"><span class="c">${t("w_cheap")}</span><span class="m">${t("w_mid")}</span><span class="h">${t("w_high")}</span></p>`;
const precioHTML = p => `${t("precio_linea", {c: cent(p)})} <small>(${euro(p)} €/kWh)</small>`;

function pintar(datos, esHoy, op = {}) {
  clasificar(datos);
  const max = Math.max(...datos.map(d => d.p));
  const porPrecio = [...datos].sort((a, b) => a.p - b.p);
  const baratas = porPrecio.slice(0, 3), caras = porPrecio.slice(-3);
  const ahora = esHoy ? datos.find(d => d.h === horaActual()) : null;

  let hero;
  if (ahora) {
    hero = `<section class="hero ${ahora.c}" aria-label="${t("aria_ahora")}">
      <p class="when">${t("ahora_de", {r: tramo(ahora.h)})}</p>
      <p class="verdict">${t("v_" + ahora.c)}</p>
      <p class="price">${precioHTML(ahora.p)}</p>
      <p class="advice">${t("a_" + ahora.c)}</p></section>`;
  } else {
    const b = porPrecio[0];
    const cuando = op.pasado ? t("h_past", {r: op.etiqueta}) : esHoy ? t("h_hoy") : t("h_man");
    hero = `<section class="hero cheap" aria-label="${t("aria_barata")}">
      <p class="when">${cuando}</p>
      <p class="verdict">${t("de_hora", {r: tramo(b.h)})}</p>
      <p class="price">${precioHTML(b.p)}</p>
      <p class="advice">${op.pasado ? t("adv_past") : t("adv_best")}</p></section>`;
  }

  const filas = datos.map(d => {
    const esAhora = ahora && d === ahora;
    return `<li class="row ${d.c}${esAhora ? " now" : ""}">
      <span class="hora">${hh(d.h)}${esAhora ? `<span class="ahora">${t("ahora")}</span>` : ""}</span>
      <span class="bar" aria-hidden="true"><i style="width:${Math.max(4, d.p / max * 100)}%"></i></span>
      <span class="txt">${cent(d.p)} ${t("cent")}<span class="eur">${t("w_" + d.c)}</span></span>
    </li>`;
  }).join("");

  $("contenido").innerHTML = (op.pasado ? `<button class="volver" id="volver">${t("volver_hist")}</button>` : "") + hero + `
    <h2>${t("best_worst")}</h2>
    <div class="two">
      <div class="box cheap"><h3>${t("mas_baratas")}</h3><ul>${horasLista(baratas)}</ul></div>
      <div class="box high"><h3>${t("mas_caras")}</h3><ul>${horasLista(caras)}</ul></div>
    </div>
    <h2>${t("todas")}</h2>
    <ul class="rows">${filas}</ul>` + leyenda();
}

function error(esMan, esHist, e) {
  const k = esHist ? "e_hist" : esMan ? "e_man" : "e_gen";
  const detalle = e ? `<p class="sub" style="font-size:.85rem">${t("detalle")} ${String(e.message || e)}</p>` : "";
  $("contenido").innerHTML = `<div class="msg"><strong>${t(k + "_t")}</strong><p>${t(k + "_x")}</p>${detalle}<button id="reint">${t("reintentar")}</button></div>`;
  $("reint").onclick = mostrar;
}
