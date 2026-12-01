// Identidade visual dinâmica: aplica nome, logo, slogan e cores definidos no painel admin.
(function () {
  var D = { nome: "Projeto Sentinela", slogan: "", logo: "🛡️", cor1: "#2563eb", cor2: "#06b6d4" };
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function hex(a) { return "#" + a.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
  function escurecer(h, f) { return hex(rgb(h).map(function (v) { return v * (1 - f); })); }
  function preencher() {
    var m = window.BRAND; if (!m) return;
    [["[data-brand-name]", m.nome], ["[data-brand-logo]", m.logo], ["[data-brand-slogan]", m.slogan]].forEach(function (p) {
      document.querySelectorAll(p[0]).forEach(function (e) { e.textContent = p[1]; });
    });
  }
  function aplicar(m, persistir) {
    m = Object.assign({}, D, m || {});
    var r = document.documentElement.style;
    r.setProperty("--b1", m.cor1); r.setProperty("--b2", m.cor2); r.setProperty("--b", m.cor1);
    r.setProperty("--b1d", escurecer(m.cor1, 0.22)); r.setProperty("--b1x", escurecer(m.cor1, 0.45));
    r.setProperty("--azul", m.cor1); r.setProperty("--azul2", escurecer(m.cor1, 0.22));
    window.BRAND = m; preencher();
    if (persistir) { window.BRAND_SERVER = m; try { localStorage.setItem("sentinela_marca", JSON.stringify(m)); } catch (_) {} }
    document.dispatchEvent(new CustomEvent("brand", { detail: m }));
  }
  // aplicarMarca(m, true) grava como marca oficial; aplicarMarca(m, false) é só pré-visualização
  window.aplicarMarca = aplicar;
  var cache = null; try { cache = JSON.parse(localStorage.getItem("sentinela_marca")); } catch (_) {}
  aplicar(cache, true);
  document.addEventListener("DOMContentLoaded", preencher);
  fetch("/api/marca").then(function (r) { return r.json(); }).then(function (m) { if (m && m.cor1) aplicar(m, true); }).catch(function () {});
})();
