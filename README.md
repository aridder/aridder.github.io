# aridder.github.io

Nettsiden til Asbjørn Riddervold: <https://aridder.github.io>

Statisk side uten byggesteg. `index.html` inneholder siden og frisbeekastet. `demos.css` og `demos.js` inneholder prosjektdemoene.
GitHub Pages legger ut `main` ved hver push.

Se den lokalt:

```bash
python3 -m http.server 3000
```

Åpne <http://localhost:3000>. Designgrunnlag, avgrensninger og forslag til videre forbedringer finnes i [DESIGN-NOTES.md](DESIGN-NOTES.md).

## Nettleserkontroll

Kontrollen bruker Node.js, Playwright og Chromium. Med disse installert, og serveren over i gang:

```bash
node tests/demos.cjs
```

Bruk `CHROMIUM_PATH=/usr/bin/chromium` hvis du vil bruke systemets Chromium. `DEMO_URL` kan peke på en annen lokal server. Valgfri `DEMO_CAPTURES` angir hvor skjermbilder skal lagres. Testene kontrollerer arbeidsflytene, feiltilstander, tilstand mellom visninger, modal og tastatur, mobilbredder, birdie og redusert bevegelse.

Frisbeekastet har en egen regresjonskontroll: `node tests/flight.cjs` (samme miljøvariabler). Den sjekker synlighet gjennom scrollingen og at «Vis kastet» fungerer når redusert bevegelse er aktivert.

Kontroller alle ti jubelvariantene og gjentatt avspilling med `CHROMIUM_PATH=/usr/bin/chromium node tests/celebrations.cjs` mens serveren kjører.
Kontroller prosjektinndelingen, små interaksjoner og jubelknappens plassering med `CHROMIUM_PATH=/usr/bin/chromium node tests/details.cjs`.
