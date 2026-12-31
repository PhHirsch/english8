/* Skills der Profilkarte (card.html) und der Lehrkraft-Ansicht (lehrer.html). Neues Spiel? Hier seine id beim passenden Skill
   eintragen und Link + Name unter GAMES ergänzen. re = Muster für ids, die auch ohne Eintrag zählen. of = so viele Spiele geben den vollen Bonus. */
window.SKILLS = [
  {k:"VOC", s:"VOCAB", n:"Vocabulary", de:"Vokabeln", ids:["daily", "arcade-pong"], re:/^(boss-|copy-|daily$|review$)/, of:8},
  {k:"VERBS", s:"VERBS", n:"Irregular verbs", de:"Unregelmäßige Verben", ids:["verbs", "arcade-snake", "arcade-tor"]},
  {k:"MODALS", s:"MODALS", n:"Modal auxiliaries", de:"Modalverben", ids:["modals-time", "modals-storm"]},
  {k:"IF", s:"IF", n:"If clauses", de:"If-Sätze", ids:["if-clauses", "if-two"].filter(function (g) { return !window.FREI || FREI(g); })},
  {k:"ONE/ONES", s:"ONE/ONES", n:"one / ones", de:"one / ones", ids:["one-ones"]},
  {k:"TAGS", s:"TAGS", n:"Question tags", de:"Question tags", ids:["tags-thanksgiving"]},
  {k:"ACCURACY", s:"ACCURACY", n:"Finding mistakes", de:"Fehler finden", ids:["gremlin-u2"]},
  {k:"BOSS", s:"BOSS", n:"Final bosses", de:"Endgegner", ids:["final-u2"]}
];
window.GAMES = {
  "arcade-snake": ["arcade.html?g=snake", "Verb-Snake"],
  "arcade-pong": ["arcade.html?g=pong", "Vocab Pong"],
  "arcade-tor": ["arcade.html?g=tor", "Penalty Kick"],
  "modals-time": ["time-machine.html", "The Time Machine"],
  "modals-storm": ["storm-chasers.html", "Storm Chasers"],
  "if-clauses": ["if-clauses.html", "Mission Orion"],
  "if-two": ["what-if.html", "The What-If Machine"],
  "one-ones": ["one-ones.html", "The Camden Market Case"],
  "tags-thanksgiving": ["thanksgiving.html", "The Missing Turkey"],
  "daily": ["boss.html?id=daily", "Boss of the Day"],
  "review": ["boss.html?id=review", "The Mistake Monster"],
  "advent": ["advent.html", "Advent Calendar"],
  "christmas-escape": ["christmas-escape.html", "Operation Snow Globe"],
  "verbs": ["verbs.html", "Verb Blaster"],
  "series": ["series.html", "Exchange Year"],
  "soon": ["", "New games are coming"],
  "final-u2": ["final.html?u=2", "Big Bad Bison"],
  "gremlin-u2": ["gremlin.html", "The Typo Gremlin"]
};
/* Werte: 40–99. Trefferquote (beste der letzten 3 Runden je Spiel) zählt am meisten, dazu ein Bonus für viele verschiedene Spiele.
   Gesamtwert: Durchschnitt aller Skills, noch nicht gespielte zählen 40. */
window.SKILL = (function () {
  const hit = (sk, g) => sk.ids.indexOf(g) >= 0 || (sk.re && sk.re.test(g));
  function calc(acc) {
    const list = SKILLS.map(sk => {
      const G = Object.keys(acc).filter(g => acc[g] !== null && hit(sk, g)), of = sk.of || sk.ids.length || 1;
      const o = { k: sk.k, s: sk.s, n: sk.n, de: sk.de, played: G.length, of: of, acc: null, v: null, train: null };
      const low = G.slice().sort((a, b) => acc[a] - acc[b])[0], open = sk.ids.find(g => G.indexOf(g) < 0 && GAMES[g]);
      const t = low && acc[low] < .85 && GAMES[low] ? low : open || (GAMES[low] ? low : null) || sk.ids.find(g => GAMES[g]);
      if (t) o.train = GAMES[t];
      if (G.length) { o.acc = G.reduce((a, g) => a + acc[g], 0) / G.length; const a = Math.max(0, Math.min(1, (o.acc - .4) / .6)); o.v = Math.round(40 + 40 * a + 19 * Math.min(1, G.length / of)); }
      return o;
    });
    const got = list.filter(x => x.v !== null);
    return { list: list, all: got.length ? Math.round(list.reduce((a, x) => a + (x.v === null ? 40 : x.v), 0) / list.length) : null };
  }
  /* Neue Code.gs liefert state.acc = {spiel: [jetzt, Stand Montag]}, sonst aus den Sternen schätzen */
  function fromState(s) {
    const now = {}, old = {};
    if (s.acc) Object.keys(s.acc).forEach(g => { now[g] = s.acc[g][0]; old[g] = s.acc[g][1]; });
    else Object.keys(s.stars || {}).forEach(g => { const b = g.replace(/-(hard|dificil)$/, ""); now[b] = Math.max(now[b] || 0, [0.4, 0.6, 0.8, 0.95][s.stars[g]] || .4); });
    return { now: now, old: old, dated: !!s.acc };
  }
  return { calc: calc, fromState: fromState, of: g => { const b = String(g).replace(/-(hard|dificil)$/, ""); return SKILLS.find(sk => hit(sk, b)); }, tier: v => v === null || v < 60 ? 0 : v < 80 ? 1 : 2 };
})();
