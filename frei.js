/* Neue Spiele zuerst nur für die Lehrkraft (Nr. 30). Freigabe für alle: false durch true ersetzen und ?v= in den HTML-Dateien erhöhen. */
(function () {
  var offen = { "if-two": false };
  window.FREI = function (id) {
    if (offen[id] !== false) return true;
    try { var s = window.E8 && E8.getSession && E8.getSession(); return !!(s && String(s.nr) === "30"); } catch (e) { return false; }
  };
})();
