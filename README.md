<img src="bilder/logo-rwtec.png" width="72" alt="RwTec">

# AbsichLeitung

**Normgerechte Absicherung einer 1,5-mm²-Leitung (14 m): B13 oder B16?**

Eine kurze Abhandlung mit Simulation und Querschnitt-Rechner für Elektrofachkräfte und alle, die es werden. Am Beispiel eines Steckdosenstromkreises mit 3 × 1,5 mm² wird Schritt für Schritt geprüft, welche Sicherung zulässig ist, und gezeigt, wie man den Leitungsquerschnitt selbst berechnet.

- 📄 **Abhandlung:** [AbsichLeitung.pdf](AbsichLeitung.pdf) (7 Seiten)
- ⚡ **Simulation:** [im Browser öffnen](https://claude.ai/artifact/2Q6R1bhMQcZbVcyA8eoheR) oder [index.html](index.html) herunterladen und doppelklicken
- 🧮 **Querschnitt-Rechner:** [im Browser öffnen](https://claude.ai/artifact/MjPX9neQYWJ5a14me6JEuB) oder [querschnitt.html](querschnitt.html) herunterladen und doppelklicken

[![Vorschau der Simulation](bilder/simulation.jpg)](https://claude.ai/artifact/2Q6R1bhMQcZbVcyA8eoheR)

## Ergebnis in Kürze

| Absicherung | 1,5 mm² auf 14 m |
|---|---|
| **B13** | Auch in gedämmter Wand (einzeln verlegt) zulässig, mit Reserve beim Spannungsfall |
| **B16** | Nur unter günstigen Bedingungen: Massivwand, keine Häufung, höchstens 30 °C, geringer Spannungsfall vor dem Verteiler |
| **16 A ohne Einschränkung** | Querschnitt auf 2,5 mm² erhöhen |

## Inhalt der Abhandlung

1. Kurzantwort
2. Überlastschutz nach DIN VDE 0100-430 und DIN VDE 0298-4: Verlegeart, Häufung, Temperatur, Querschnitt nach Strombelastbarkeit
3. Spannungsfall nach DIN 18015-1, Querschnitt nach Spannungsfall
4. Kurzschlussauslösung und Abschaltbedingung nach DIN VDE 0100-410 und 0100-600, Kurzschlussfestigkeit der Leitung
5. Querschnitt berechnen: Schritt für Schritt
6. Rechtliche Einordnung und „Bestandsschutz“
7. Gesamtfazit

## Querschnitt berechnen

Sind Verbraucher und Leitungslänge bekannt, ergibt sich der Querschnitt aus drei Prüfungen. Der größte Wert gilt, aufgerundet auf den nächsten Normquerschnitt.

| Prüfung | Rechnung (Wechselstrom) | Beispiel: 3,5 kW, 230 V, 25 m, Verlegeart C |
|---|---|---|
| Betriebsstrom | I_B = P / (U · cos φ) | 15,2 A, also B16 |
| Strombelastbarkeit | I_z (Tabelle) ≥ I_n / (f₁ · f₂) | 1,5 mm² |
| Spannungsfall | A = 2 · L · I · cos φ / (κ · ΔU) | 1,97 mm², also **2,5 mm²** |
| Kurzschluss und Abschaltung | Z_S ≤ 2/3 · U₀ / I_a und A ≥ I_k · √t / k | 1,5 mm² |

Das Beispiel gilt für die kalte Leitung und die vollen 3 % Spannungsfall. Mit warmer Leitung und 0,5 % auf der Steigleitung sind 4 mm² nötig; die Gegenprobe steht in Abschnitt 5.

### Querschnitt-Rechner

[![Vorschau des Querschnitt-Rechners](bilder/querschnitt-rechner.png)](https://claude.ai/artifact/MjPX9neQYWJ5a14me6JEuB)

Der Rechner führt alle Schritte mit eigenen Werten aus. Er zeigt den nötigen Querschnitt, welche Prüfung entscheidet, den Rechenweg mit eingesetzten Zahlen und die Strombelastbarkeitstabelle mit markiertem Treffer.

**Einstellbar:** Leistung oder Strom, Wechsel-, Dreh- oder Gleichstrom, cos φ, Leitungslänge, Sicherung (automatisch oder 6 bis 63 A, Typ B oder C), Verlegeart (A1, A2, B1, B2, C), Temperatur, Häufung, zulässiger Spannungsfall, kalte oder warme Leitung, Vorimpedanz. Der Rechner reicht bis 16 mm² Kupfer. Bei Gleichstrom prüft er nur Strombelastbarkeit und Spannungsfall.

**Beispiele zum Direktaufruf:** [3,5 kW, 25 m](https://claude.ai/artifact/MjPX9neQYWJ5a14me6JEuB#beispiel) · [Mit Reserve](https://claude.ai/artifact/MjPX9neQYWJ5a14me6JEuB#reserve) · [Gebündelt in Dämmwand](https://claude.ai/artifact/MjPX9neQYWJ5a14me6JEuB#gebuendelt) · [Drehstrom 11 kW](https://claude.ai/artifact/MjPX9neQYWJ5a14me6JEuB#drehstrom)

## Simulation

Die Simulation prüft drei Bedingungen gleichzeitig und zeigt das Urteil als Zulässig, Grenzfall oder Unzulässig:

| Prüfung | Bedingung | Rechnung |
|---|---|---|
| Überlast | I_B ≤ I_N ≤ I_Z′ | I_Z′ = Tabellenwert × Temperaturfaktor × Häufungsfaktor |
| Spannungsfall | höchstens 3 % einschließlich Anteil vor dem Verteiler | ΔU = 2 · l · I_B / (κ · A), bei Drehstrom √3 statt 2; κ = 56 m/(Ω·mm²), warme Leitung × 1,2 |
| Abschaltung in 0,4 s | Z_S ≤ 2/3 · 230 V / I_a | Z_S = Vorimpedanz + 2 · l / (κ · A); I_a = 5 · I_N (Typ B), 10 · I_N (Typ C) |

**Einstellbar:** Querschnitt (1,5 bis 10 mm² oder automatisch), Sicherung (10 bis 25 A; LS-Schalter B oder C, Schmelzsicherung gL/gG), Betriebsstrom, Leitungslänge, Verlegeart (A2, B2, C), Wechsel- oder Drehstrom, Temperatur, Häufung, Spannungsfall und Impedanz vor dem Verteiler.

**Beispiele zum Direktaufruf:** [B13, 14 m](https://claude.ai/artifact/2Q6R1bhMQcZbVcyA8eoheR#b13) · [B16, 14 m](https://claude.ai/artifact/2Q6R1bhMQcZbVcyA8eoheR#b16) · [B16 in Dämmwand](https://claude.ai/artifact/2Q6R1bhMQcZbVcyA8eoheR#daemmwand) · [Lehrbuch](https://claude.ai/artifact/2Q6R1bhMQcZbVcyA8eoheR#lehrbuch)

Simulation und Rechner sind je eine einzelne HTML-Datei ohne Installation und ohne Bibliotheken. Nur die Schrift Barlow wird von Google Fonts geladen; ohne Internet erscheint eine Ersatzschrift.

## Dateien

| Pfad | Inhalt |
|---|---|
| `AbsichLeitung.pdf` | Abhandlung |
| `index.html` | Simulation |
| `querschnitt.html` | Querschnitt-Rechner |
| `bilder/` | Logo und Vorschaubilder |
| `quelle/abhandlung.html` | Quelltext der Abhandlung |
| `quelle/build.js` | setzt die Formeln (KaTeX) und erzeugt die Druckfassung |

## PDF selbst bauen

Voraussetzungen: Node.js und Google Chrome oder Microsoft Edge.

```bash
cd quelle
npm install
npm run build
```

Danach `quelle/abhandlung_druck.html` in Chrome oder Edge öffnen und als PDF speichern (A4, ohne Kopf- und Fußzeilen).

## Verwandtes Projekt

[WohnEnorm](https://github.com/RwHexa/WohnEnorm): Normen und Vorschriften für elektrische Anlagen im Wohnungsbau

## Hinweis

Abhandlung, Simulation und Rechner dienen zum Lernen und Überschlagen. Sie ersetzen weder den Normtext noch Fachplanung und Messung. Ausgabestände der Normen sind vor jeder Verwendung zu prüfen. Arbeiten an elektrischen Anlagen gehören in die Hand einer Elektrofachkraft.

## Lizenz

[MIT](LICENSE) · © 2026 RwTec
