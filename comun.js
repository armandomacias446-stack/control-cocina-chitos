/* ===================================================================
   LOS CHITOS · utilidades compartidas por las dos páginas
   =================================================================== */
(function (global) {
  "use strict";

  var CFG = global.CHITOS || {};
  var AREAS = ["Carnes y guisos", "Salsas y caldos", "Bebidas", "Verduras y prep", "Base y fritos", "Otros"];
  var MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  var DIAS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];

  /* ---------- fechas (siempre en hora local, nunca UTC) ---------- */
  function p2(n) { return n < 10 ? "0" + n : "" + n; }
  function isoDe(d) { return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); }
  function hoyISO() { return isoDe(new Date()); }
  function dLocal(iso) { var a = String(iso).slice(0, 10).split("-"); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function sumaDias(iso, n) { var d = dLocal(iso); d.setDate(d.getDate() + n); return isoDe(d); }
  function fmtFecha(iso) { var d = dLocal(iso); return d.getDate() + " " + MESES[d.getMonth()]; }
  function fmtFechaLarga(iso) { var d = dLocal(iso); return DIAS[d.getDay()] + " " + d.getDate() + " " + MESES[d.getMonth()]; }

  /* ---------- números ---------- */
  function num(n, dec) {
    if (n == null || isNaN(n)) return "0";
    dec = dec == null ? 2 : dec;
    var f = Math.pow(10, dec);
    return (Math.round(n * f) / f).toLocaleString("es-MX", { maximumFractionDigits: dec });
  }
  function pesos(n) {
    if (n == null || isNaN(n)) return "—";
    return "$" + Math.round(n).toLocaleString("es-MX");
  }

  /* ---------- texto ---------- */
  function sinAcentos(s) {
    return String(s == null ? "" : s).normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function slug(s) {
    return sinAcentos(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "x";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- almacenamiento local (tolerante a fallos) ---------- */
  function lee(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function guarda(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function leeJSON(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function guardaJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }

  /* ---------- interfaz ---------- */
  function el(id) { return document.getElementById(id); }

  function toast(msg) {
    var cont = el("toasts");
    if (!cont) return;
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    t.setAttribute("role", "status");
    cont.appendChild(t);
    setTimeout(function () { t.remove(); }, 2800);
  }

  function abreModal(html, bind) {
    var cont = el("modales");
    cont.innerHTML = html;
    var root = cont.firstChild;
    if (bind) bind(root);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", escCierra);
    return root;
  }
  function cierraModal() {
    var cont = el("modales");
    if (cont) cont.innerHTML = "";
    document.body.style.overflow = "";
    document.removeEventListener("keydown", escCierra);
  }
  function escCierra(e) { if (e.key === "Escape") cierraModal(); }

  /* ---------- cliente de Supabase ---------- */
  function conecta() {
    if (!global.supabase || !global.supabase.createClient) return null;
    var url = CFG.SUPABASE_URL, llave = CFG.SUPABASE_ANON_KEY;
    if (!url || !llave || url.indexOf("PEGA_AQUI") === 0 || llave.indexOf("PEGA_AQUI") === 0) return null;
    try {
      return global.supabase.createClient(url, llave, { auth: { persistSession: true } });
    } catch (e) { return null; }
  }
  function configurado() {
    var u = CFG.SUPABASE_URL || "";
    return u.indexOf("PEGA_AQUI") !== 0 && u.indexOf("supabase.co") > 0;
  }

  /* ---------- cálculos del negocio ---------- */

  // Suma producción y merma por producto, respetando que kg y L no se mezclan.
  function resumenProductos(regs, catalogo, costos) {
    var porId = {};
    catalogo.forEach(function (p) { porId[p.id] = p; });
    var m = {};
    regs.forEach(function (r) {
      var p = porId[r.producto_id];
      if (!p) return;
      if (!m[r.producto_id]) m[r.producto_id] = { id: r.producto_id, nombre: p.nombre, unidad: p.unidad, prod: 0, merma: 0 };
      var q = +r.cantidad || 0;
      if (r.tipo === "merma") m[r.producto_id].merma += q; else m[r.producto_id].prod += q;
    });
    return Object.keys(m).map(function (k) {
      var o = m[k];
      o.pct = o.prod > 0 ? (o.merma / o.prod * 100) : null;
      var c = costos && costos[o.id];
      o.costo = (c != null) ? o.merma * c : null;
      return o;
    });
  }

  // Totales separados por unidad; el dinero solo se suma donde hay costo capturado.
  function totales(regs, catalogo, costos) {
    var porId = {};
    catalogo.forEach(function (p) { porId[p.id] = p; });
    var t = { kg: { p: 0, m: 0 }, L: { p: 0, m: 0 }, pz: { p: 0, m: 0 }, pesos: 0, pesosParcial: false };
    regs.forEach(function (r) {
      var p = porId[r.producto_id];
      var u = p ? p.unidad : "kg";
      if (!t[u]) t[u] = { p: 0, m: 0 };
      var q = +r.cantidad || 0;
      if (r.tipo === "merma") {
        t[u].m += q;
        var c = costos && costos[r.producto_id];
        if (c != null) t.pesos += q * c; else t.pesosParcial = true;
      } else t[u].p += q;
    });
    return t;
  }

  function diasSinRegistro(regs, desde, hasta) {
    var con = {}, faltan = [], hoy = hoyISO(), cur = desde, guard = 0;
    regs.forEach(function (r) { con[String(r.fecha).slice(0, 10)] = true; });
    while (cur <= hasta && cur <= hoy && guard++ < 400) {
      if (!con[cur]) faltan.push(cur);
      cur = sumaDias(cur, 1);
    }
    return faltan;
  }

  /* ---------- calidad de la captura ---------- */

  // Una cantidad así en kg o L casi siempre son gramos o mililitros mal escritos.
  // La más grande bien capturada hasta dic 2026 es 13.2; la menor equivocada, 260.
  var LIMITE = CFG.LIMITE_CANTIDAD || 50;
  var CONFIRMADA = "cantidad confirmada";
  function esExcesiva(cantidad, unidad) {
    return (unidad === "kg" || unidad === "L") && +cantidad >= LIMITE;
  }
  function esRara(r) {
    return esExcesiva(r.cantidad, r.unidad) && String(r.nota || "").indexOf(CONFIRMADA) < 0;
  }
  function agregaNota(nota, texto) { return nota ? nota + " · " + texto : texto; }

  // Se capturó el mismo día. Lo anotado hasta las 4 am cuenta como del día anterior (cierre).
  function aTiempo(r) {
    if (!r.creado_en) return true;
    return isoDe(new Date(new Date(r.creado_en).getTime() - 4 * 3600e3)) <= String(r.fecha).slice(0, 10);
  }

  global.CH = {
    CONFIRMADA: CONFIRMADA, esExcesiva: esExcesiva, esRara: esRara, agregaNota: agregaNota, aTiempo: aTiempo,
    CFG: CFG, AREAS: AREAS, MESES: MESES,
    p2: p2, isoDe: isoDe, hoyISO: hoyISO, dLocal: dLocal, sumaDias: sumaDias,
    fmtFecha: fmtFecha, fmtFechaLarga: fmtFechaLarga,
    num: num, pesos: pesos, sinAcentos: sinAcentos, slug: slug, esc: esc,
    lee: lee, guarda: guarda, leeJSON: leeJSON, guardaJSON: guardaJSON,
    el: el, toast: toast, abreModal: abreModal, cierraModal: cierraModal,
    conecta: conecta, configurado: configurado,
    resumenProductos: resumenProductos, totales: totales, diasSinRegistro: diasSinRegistro
  };
})(window);
