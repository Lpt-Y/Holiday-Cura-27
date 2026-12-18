# Curaçao 2027 op Netlify

## Zo zet je hem online (ongeveer 5 minuten)
1. Maak een gratis account op netlify.com en log in.
2. Zet deze map in een GitHub-repository (Netlify Drop werkt niet, omdat de app een serverfunctie gebruikt).
3. Kies in Netlify "Add new site" > "Import an existing project" > je GitHub-repository.
4. Laat de build-instellingen leeg; netlify.toml regelt alles. Klik "Deploy".
5. Deel de link (bijv. curacao2027.netlify.app) in de familie-app. Op de iPhone: in Safari "Deel" > "Zet op beginscherm".

## Hoe het werkt
- Plekken, tips en foto's worden opgeslagen in Netlify Blobs; iedereen met de link ziet ze binnen ongeveer 8 seconden.
- Bij de eerste toevoeging vraagt de app je voornaam. Die staat daarna bij alles wat je toevoegt.
- Je kunt alleen je eigen toevoegingen verwijderen.

## Let op
- Er is geen login: iedereen die de link heeft, kan toevoegen. Deel hem alleen in de familie.
- Satellietbeeld: Sentinel-2 cloudless by EOX (Copernicus 2021), CC BY-NC-SA 4.0. Laat de bronvermelding staan en gebruik de site niet commercieel.

## Prompt om verder te bouwen (voor Claude of een andere AI)
"Dit is een statische Netlify-site (index.html, Leaflet) met één Netlify Function (netlify/functions/api.mjs) die plekken, tips, namen en foto's opslaat in Netlify Blobs. De kaart is één satellietfoto (satelliet.jpg) als Leaflet imageOverlay. Vaste plekken staan in de array VAST in index.html. Houd de iPhone-layout (kaart schermvullend, paneel onderaan) en de bestaande functies intact. Wijzig alleen wat ik vraag: ..."
