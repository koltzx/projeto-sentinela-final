// Gerador de código de barras Code 39 (aceito por praticamente todos os leitores).
(function () {
  var P = { "0": "nnnwwnwnn", "1": "wnnwnnnnw", "2": "nnwwnnnnw", "3": "wnwwnnnnn", "4": "nnnwwnnnw", "5": "wnnwwnnnn", "6": "nnwwwnnnn", "7": "nnnwnnwnw", "8": "wnnwnnwnn", "9": "nnwwnnwnn",
    A: "wnnnnwnnw", B: "nnwnnwnnw", C: "wnwnnwnnn", D: "nnnnwwnnw", E: "wnnnwwnnn", F: "nnwnwwnnn", G: "nnnnnwwnw", H: "wnnnnwwnn", I: "nnwnnwwnn", J: "nnnnwwwnn",
    K: "wnnnnnnww", L: "nnwnnnnww", M: "wnwnnnnwn", N: "nnnnwnnww", O: "wnnnwnnwn", P: "nnwnwnnwn", Q: "nnnnnnwww", R: "wnnnnnwwn", S: "nnwnnnwwn", T: "nnnnwnwwn",
    U: "wwnnnnnnw", V: "nwwnnnnnw", W: "wwwnnnnnn", X: "nwnnwnnnw", Y: "wwnnwnnnn", Z: "nwwnwnnnn", "-": "nwnnnnwnw", ".": "wwnnnnwnn", " ": "nwwnnnwnn", "*": "nwnnwnwnn" };
  function barras(texto, o) {
    o = o || {};
    var n = o.n || 2, h = o.h || 60;
    var s = "*" + String(texto).toUpperCase().replace(/[^0-9A-Z\-. ]/g, "") + "*", x = 0, r = "";
    for (var i = 0; i < s.length; i++) {
      var p = P[s[i]];
      for (var k = 0; k < 9; k++) {
        var w = p[k] === "w" ? n * 3 : n;
        if (k % 2 === 0) r += '<rect x="' + x + '" y="0" width="' + w + '" height="' + h + '"/>';
        x += w;
      }
      x += n;
    }
    x -= n;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + x + " " + h + '" preserveAspectRatio="none" style="width:' + (o.largura || "100%") + ";height:" + h + 'px" fill="' + (o.cor || "#000") + '" shape-rendering="crispEdges" role="img" aria-label="Código ' + String(texto).replace(/[^0-9A-Za-z\- .]/g, "") + '">' + r + "</svg>";
  }
  window.codigo39 = barras; window.CODE39 = P;
})();
