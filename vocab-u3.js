/* Orange Line 4 – Unit 3 "In the Northeast" – Vokabeln (SB S. 201–206)
   Format: [englisch, deutsch]  – Klammern im Englischen = optional beim Eintippen
   from: Boss erscheint erst ab diesem Tag (Stunde, in der die Wörter drankommen) */
window.VOCAB = window.VOCAB || {};
VOCAB["u3"] = {
  unit: "Unit 3 · In the Northeast",
  sections: [
    { id: "boss-u3-wayin", part: "Way in", title: "Way in", from: "2026-12-11", pages: "p. 201–202 (to stretch – to sign autographs)", boss: "daredevil", bossName: "Barrel Bill, the Daredevil",
      words: [
        ["to stretch", "sich strecken; erstrecken; dehnen"], ["whale watching", "Walbeobachtung"], ["lobster", "Hummer"], ["leaf", "Blatt (Pl.: leaves)"],
        ["member", "Mitglied"], ["apart", "auseinander; entfernt"], ["to get together", "zusammenkommen; zusammenfinden"], ["celebration", "Feier"],
        ["Thanksgiving", "Erntedankfest"], ["turkey", "Truthahn; Pute"], ["dinner", "Essen (Abendessen)"], ["president", "Präsident; Präsidentin"],
        ["to pardon", "begnadigen; entschuldigen; verzeihen"], ["creepy", "gruselig"], ["novel", "Roman"], ["forest", "Wald"],
        ["few", "wenige"], ["mystery story", "Krimi; Detektivgeschichte"], ["land of the free", "Land der Freien"], ["control", "Kontrolle; Steuerung"],
        ["the Amish", "die Amischen"], ["Christian", "christlich"], ["barrel", "Fass; Tonne"], ["stuntman", "Stuntman"],
        ["daredevil", "Draufgänger; Draufgängerin"], ["amazed", "erstaunt; verblüfft"], ["to sign autographs", "Autogramme geben"]
      ] },
    { id: "boss-u3-s1", part: "Station 1", title: "A family Thanksgiving", from: "2026-12-15", pages: "p. 202–203 (Small talk + to get ready – stress)", boss: "turkey", bossName: "Gobbler the Turkey",
      words: [
        ["What's up?", "Wie geht's?; Was geht? (What's …?)"], ["How's it going?", "Wie läuft's? (How's …?)"], ["How are you doing?", "Wie geht's dir? (How are …?)"],
        ["What have you been up to?", "Was hast du (in letzter Zeit) gemacht?"],
        ["to get ready", "sich vorbereiten; sich fertig machen"], ["husband", "Ehemann"], ["teenage", "jugendlich"], ["to get stuck", "stecken bleiben"],
        ["doorbell", "Türklingel"], ["elderly", "älter"], ["neighbo(u)r", "Nachbar; Nachbarin"], ["freezing", "eiskalt; gefrierend"],
        ["glad", "froh"], ["to make it", "es schaffen"], ["to enter", "hineingehen; hereinkommen; betreten"], ["Have a seat.", "Setz dich.; Setzen Sie sich."],
        ["original", "ursprünglich; original"], ["across", "hinüber; herüber; quer durch"], ["a little something", "eine Kleinigkeit"], ["chocolate", "Praline"],
        ["video", "Video"], ["thankful", "dankbar"], ["engine", "Motor"], ["to land", "landen"],
        ["to save", "aufheben (für später)"], ["bored", "gelangweilt"], ["stress", "Stress"]
      ] }
  ].filter(s => !s.from || new Date() >= new Date(s.from + "T00:00:00"))
};
