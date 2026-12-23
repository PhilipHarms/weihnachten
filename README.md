# Weihnachten

Drei kleine Spielszenen mit Prinzessin Lotti und Prinz Pip. Jede Karte auf der gedruckten Bühne führt per QR-Code zu einem Kapitel.

| Karte | Adresse | Inhalt |
|---|---|---|
| 1 | `/1/` | Der geheime Gang ins Berliner Ensemble |
| 2 | `/2/` | Zwei Mäuse und ein Buch |
| 3 | `/3/` | Der Helm des Su-Ski-Clans |

Die Startseite verrät nichts und verweist nur auf die Karten.

## Veröffentlichen

GitHub Pages: Settings → Pages → „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
Danach liegen die Kapitel unter `https://philipharms.github.io/weihnachten/1/`, `/2/` und `/3/`.

Die Adressen stehen in den gedruckten QR-Codes. Repository und Ordner deshalb nicht umbenennen.

## Anpassen

- Schriftrolle und Theaterstücke: `assets/kapitel1.js`, `rolleHtml` und `STUECKE`
- Link zur Bibliothek: `assets/kapitel2.js`, `LINK`
- Attribut-Boni: `assets/spiel.js`, `BONUS`
- Farben des Helms: `assets/figuren.js`, `HELM`
- Schneller durchspielen beim Testen: `?tempo=3` an die Adresse hängen

Kein Build-Schritt und keine externen Dienste. Schriften (Cormorant Garamond, Lora, beide SIL OFL) liegen in `assets/schrift`.
