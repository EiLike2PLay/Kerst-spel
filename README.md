# Kerstspellen

Een spelavond voor op de tv. Iedereen speelt mee met de eigen telefoon in de browser: QR-code scannen, naam kiezen, klaar. 24 korte spellen, daarna een plottwist met 5 spellen voor dubbele punten.

> **Speel je zelf mee? Open `public/questions.js` niet.** Daar staan alle vragen, antwoorden en woorden in.

## Starten op je eigen computer

Nodig: [Node.js](https://nodejs.org).

```sh
cp src/nhi.example.js src/nhi.js   # één keer; het echte bestand staat niet in deze repo
npx wrangler dev
```

Open het adres dat verschijnt: dat is het tv-scherm. De telefoonpagina is hetzelfde adres met `/join` erachter.

## Online zetten

Het spel draait op Cloudflare Workers, met een Durable Object per spelkamer.

```sh
npx wrangler login
npx wrangler deploy
```

Dit gaat naar het Cloudflare-account waarmee je zelf bent ingelogd. De camera en de bewegingssensor van een telefoon werken alleen via https (of op localhost).

## Wat staat waar

| Bestand | Wat |
|---|---|
| `public/index.html` | Het tv-scherm: alle spellen, punten, programma en camera |
| `public/join.html` | De telefoon |
| `public/questions.js` | Alle vragen en woorden (spoilers) |
| `public/evenings.js` | De avonden, de gasten en de prijs |
| `public/music.js` | De kerstdeuntjes, gemaakt door de browser zelf |
| `public/pose-worker.js` | Herkent houdingen voor de cameraspellen |
| `src/worker.js` | De server: verbindt de tv met de telefoons |

De stand, de volgorde en de al gebruikte vragen staan in de browser van de tv (localStorage). Gebruik dus elke avond hetzelfde apparaat en dezelfde browser.

## Een spel toevoegen

1. Schrijf de ronde in `public/index.html`. Kijk naar `herdRound` voor een simpel voorbeeld; `collect()` stuurt een scherm naar elke telefoon en wacht op de antwoorden.
2. Zet het spel in `PARTY_ROUNDS` (titel, uitleg, voorbeeld, punten) en in `PHONE_GAMES`.
3. Voeg een plaatje toe in `MOTIF` en een deuntje in `TUNE_OF` (`public/music.js`).
4. Vermenigvuldig punten met `x2`, anders telt de dubbele ronde niet dubbel.

## Controleren

```sh
node music-check.js
node math-check.js
node pose-check.js
```

## Nog te proberen met echte mensen

- **Glas vol glühwein:** hoe snel het glas leegloopt is geschat. Bijstellen kan met `FREE`, `SPILL` en `DUEL` in `public/join.html`.
- **De 4 cameraspellen:** in de kamer waar gespeeld wordt, met genoeg licht en ruimte.
