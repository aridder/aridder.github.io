# Prosjektdemoer

Siden beholder blåtrykket, frisbeetegningen, kastet og prosjektoppsettet. Demoene er selvstendige, forenklede illustrasjoner. De kjører lokalt uten innlogging, persondata eller lyd.

## Designgrunnlag og begrensninger

- **Medro:** offentlig forside på https://www.medro.no/ — varm lys bakgrunn, plommefarger, Inter og serifoverskrifter, timebok og pasientsvar. Miniatyren representerer dette uttrykket; den er ikke en innbygd produksjonsapp.
- **Sveiv:** https://www.sveiv.no/ — Rubik / Baloo 2, bringebær, korall, lyse billetter, innslipp og deltakerantall.
- **Kraft:** offentlig grensesnitt og CSS på https://grid.apps.abcdrime.no/ — mørk blågrønn flate, mintmarkeringer, kart og produksjon/behov. Regnestykket i demoen bruker en oppdiktet region med produksjon, etterspørsel, vær og nettgrense og er ikke spillets faktiske simulator.
- **Landskapshistorie:** offentlig grensesnitt og CSS på https://www.landskapshistorie.no/ — Cormorant Garamond / Hanken Grotesk, kullsvart, isblått, stein og mose. Tverrsnittet er en prinsippskisse, ikke et geografisk kart.
- **Heat Planner:** offentlig README og kortets CSS i https://github.com/aridder/ha-heat-planner — temperaturhierarki og originale farger for komfort, forvarming og sparing. Planen er eksempeldata.
- **Sumro:** offentlig side var utilgjengelig (403 ved tilkobling). Avstemmingsflyten bygger på eksisterende materiale. Fargene er foreløpige og må sammenlignes med appen når tilgang finnes.
- **Recall:** funksjonene er bekreftet i https://github.com/aridder/recall-releases. Ingen offentlig designreferanse ble funnet der; mørkt bibliotek er et foreløpig designforslag, ikke verifisert produktdesign.
- **ID Studio:** https://studio.kantega.id/ bekrefter at plattformen lager, utsteder og verifiserer digitale bevis. Dette sier ikke noe om Asbjørns konkrete ansvar i produktet.

## Fire større forbedringer å prioritere videre

1. **Gjør rollen i Kantega konkret.** Én setning om hva Asbjørn faktisk har ansvar for i ID Studio vil si mer enn flere generelle personbeskrivelser. Krever hans opplysninger.
2. **Vis prosjektenes status.** Skill mellom noe man kan bruke nå, en tidlig versjon og et eksperiment. Status må bekreftes per prosjekt før den legges på siden.
3. **Vis ett konkret resultat per prosjekt.** Et kort eksempel på hvem det hjelper og hva som blir enklere. Bruk dokumenterte eksempler, ikke oppdiktede bruker- eller effektmål.
4. **Knytt demo til virkelig produkt.** Suppler med et oppdatert, godkjent skjermbilde eller en direkte offentlig prøvelenke der det finnes. Prioriter Sumro og Recall, der designgrunnlaget mangler.

## Utførte kontroller

Responsive visninger ved 320, 390, 768 og 1440 px; ingen horisontal overflyt. Kontroller av feil/riktig bilag og angre, pasientsvar, dobbel billettskanning og nullstilling, tidslinjer, søk og tomt søkeresultat, tastatur på slider, Birdie ved bunnen og redusert bevegelse. Ingen JavaScript-feil i nettleseren.

## Sammenhengende produktflyter

- Sveiv: arrangementsoversikt, søkbart medlemsutdrag, vaktliste med tildeling/frigivelse, kontingent og en beskjed til riktig mottakergruppe. Endringer vises på tvers av fanene. Meldinger forhåndsvises lokalt; ingenting sendes.
- Medro: valgt avtale, pasientsvar, redigerbart eksempelnotat og markering som signert. Tellere oppdateres på tvers av visningene. Dette er ikke ekte journalføring eller en elektronisk signatur.
- Kraft: illustrert eksempelregion med valgbare anlegg og tre vær-/forbruksscenarioer. Nettkapasitet begrenser levert effekt selv om produksjonen er stor nok. En forenklet demonstrasjon, ikke spillets faktiske modell.
- Heat Planner: separate komfortvalg for stue og bad, oppdaterte kurver og begrunnelse per time.
- Landskapshistorie: sammenheng mellom kapittelvalg, tidsskyver, lag i landskapet og forklaring.
- Recall: typefilter, tekstsøk, oppsett og andre elementer fra samme prosjekt. Fortsatt helt uten lyd.
- Alle miniatyrene kan åpnes i en tastaturtilgjengelig dialog. Samme tilstand beholdes når den lukkes; fokus returnerer til knappen som åpnet den.

Gjenta kontrollene med `tests/demos.cjs` mens den lokale serveren kjører. Se README for avhengigheter.

## Varmere ramme og ID Studio

Beholder layout og typografi, med varmere blå bunn, kremfarget tekst og statiske, organiske konturer. Ingen nye bevegelseseffekter. ID Studio bruker lilla og lyse flater inspirert av den offentlige forsiden på studio.kantega.id; arbeidsflaten er en illustrasjon, ikke en kopi av det innloggede produktet. Fiktivt bevis kan opprettes, utstedes, kontrolleres og trekkes tilbake lokalt, uten ekte identitetskontroll eller utstedelse.

## ID Studio, samfunnsnytte og hull 11

Kilder: https://kantega.id/, https://kantega.id/produkter/studio og https://kantega.id/laer-mer/digitale-lommeboker. EUs beskrivelse av lommeboken: https://ec.europa.eu/digital-building-blocks/sites/display/EUDIGITALIDENTITYWALLET/What+is+the+wallet. Formuleringen er at EU-landene skal tilby lommeboken, ikke at alle blir pålagt å bruke den. Den personlige motivasjonen bygger på Asbjørns egne ønsker i samtalen.

ID Studio-demoen viser bevismal, tilbud, mottak i en illustrert lommebok, forespørsel, godkjenning/avslag, begrenset deling og tilbaketrekking. Student- og medlemsbevis bruker fiktive aktører. Dette er lokal UI-tilstand, ingen ekte utstedelse eller kryptografisk verifisering. Demoen er inspirert av den offentlige produktbeskrivelsen, ikke fremstilt som skjermbilder fra den ekte arbeidsflaten.

Prosjekttekstene forklarer problemene Asbjørn ønsker å bidra til å løse. Kraft viser kvalitative avveininger om produksjon, natur og nett sammen med det forenklede talleksemplet.

Frisbeen følger alltid brukerens scrolling. Ingen av/på-knapp. Trær ligger i mellomrommene ved seksjonsgrensene. Ved kurven på hull 11 viser scorekortet par 3, 2 kast og birdie −1. Publikum løfter armene og gjør tre korte hopp; hoppene slås av ved redusert bevegelse.

## Kortere og mer personlig

Kortet ned prosjekttekstene og ID Studio-introduksjonen. «Bak prosjektene» sier nå eksplisitt at Asbjørn lager ting for å lære, bruker KI underveis og vil lage gode, trygge tjenester som løser problemer. Dette beskriver en ambisjon, ikke en påstand om dokumentert sikkerhet i alle prosjektene.

Åpningsillustrasjonen beholder frisbeen og høydekurvene, men fjerner mållinjer, snitt, tekniske merkelapper og teksten rundt skiven. En liten skog erstatter snittet. Banen har nå 21 trær, et svakt spor etter disken og en kort bevegelse i trekronene ved passering. Redusert bevegelse slår av de ekstra effektene; frisbeen følger fortsatt scrollen.

Frisbeen i åpningen er deretter gitt skrå vinkel, en synlig støpt kant, lys på overflaten og en svak skygge. AR-monogrammet og navnet står som et trykk på selve disken.

## Personlig bilde

Bildet ved «Litt om meg» er hentet fra iCloud-albumet brukeren delte. Brukerens foto er beholdt uten beskjæring eller generative endringer. To eksisterende JPEG-størrelser fra albumet brukes med srcset, faste dimensjoner og lazy loading. Filene lagres i assets, slik at nettsiden ikke avhenger av den tidsbegrensede albumlenken.

Etter tilbakemelding er bildet flyttet fra «Litt om meg» til kontaktdelen. Det vises mindre (180 px på desktop og 160 px på mobil), med hele motivet bevart. Om-seksjonen har igjen den opprinnelige tekstbredden.

## Små interesser og ny jubel

Fem egne SVG-strektegninger viser musikk i skogen (uten lyd), topptur på ski, bading ved hytta, skogstur og laptop/3D-printer/CNC. De har korte, begrensede bevegelser første gang de kommer til syne. Teksten under frisbeen er fjernet.

Ved birdie velges en av tre feiringer: bølge, hopp og dans, med et kort partikkelutbrudd. «Ny jubel» bytter variant og spiller feiringen på nytt uten å endre score eller flytte tastaturfokus. Knappen er deaktivert før landing. Ved redusert bevegelse vises jubelposituren og teksten uten animasjon. Kontroller dekker gjentatt jubel, ulike varianter, stabil score og skjermbredder 320–1440 px.

Familietid er lagt først i illustrasjonsrekken, med teksten «Tid med Jonathan og Madeleine», etter brukerens uttrykkelige ønske. Seks illustrasjoner vises i seks, tre eller to kolonner etter skjermbredde.

## Liv i illustrasjonene

Hver illustrasjon har nå en egen, lydløs animasjon: familie/hjerte, musikk, skitur, vannringer, skogstur og verktøybevegelse. De spilles én gang ved innrulling og kan spilles på nytt med klikk, berøring eller tastatur. Musepeker spiller også en ny runde når scenen er i ro. Hver runde stopper etter 4,2 sekunder; ingen uendelige løkker. Redusert bevegelse viser bare en rolig fargemarkering. Kontroller omfatter alle seks scener, tastatur, redusert bevegelse og mobilbredde.

## Ti jubelanimasjoner og rolige interessetegninger

Feilen med bare endret jubeltekst ble gjenskapt under «redusert bevegelse»: CSS stoppet også animasjon ved uttrykkelig trykk. Jubelen bruker nå nye Web Animations-objekter hver gang; forrige runde avbrytes. Automatisk jubel er fortsatt stille i redusert bevegelse, men «Ny jubel» spiller av den aktivt forespurte animasjonen. Ti ulike koreografier vises før sekvensen gjentas. Testen tests/celebrations.cjs kontrollerer faktisk bevegelse, ti ulike kropps-/armpositurer, raske gjentatte trykk, tastatur, stabil score og eksplisitt avspilling under redusert bevegelse på mobil og desktop.

Etter brukerens tilbakemelding er interessetegningene gjort statiske igjen: ingen automatisk avspilling, musepekeravspilling eller animasjonsknapper. Undertittelen er «Om meg og det jeg arbeider og sysler med.»

## Tydeligere prosjekter og små oppdagelser

Alle syv prosjekter har nå introduksjon før demoen, med egen kategori og nummer. Kraft beholder sin brede presentasjon. De seks øvrige vises i to brede kolonner på desktop og én på mobil, med egen ramme, farget kant og mer luft mellom hvert prosjekt. Dette endrer ikke demoenes særpreg eller innhold.

«Ny jubel» og navnet på varianten er flyttet ut av scorekortet og plassert rett over tilskuerne. Scorekortet viser kun resultatet igjen. AR-disken kan snurres med klikk eller tastatur. Lyset i hytta kan slås av/på med en liten knapp; ingen automatisk animasjon er lagt tilbake på interessetegningene. tests/details.cjs dekker plassering, prosjektstruktur, de nye detaljene og mobilbredder.
