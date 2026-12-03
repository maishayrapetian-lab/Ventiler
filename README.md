# Ventiler

Intern webbapp för att identifiera en ventil på plats: bläddra bland bilder, tryck på den som liknar ventilen du står vid och se ventilens produktblad (PDF) direkt i appen. Byggd för mobilen, i ren HTML, CSS och JavaScript – inget byggsteg, inga npm-paket.

Publiceras via GitHub Pages: https://maishayrapetian-lab.github.io/Ventiler/

## Så fungerar den

- Startvyn är ett bildgalleri med flikarna **Alla**, **Radiatorventiler**, **Reglerventiler** och **Tryckoberoende**. Under varje bild står fabrikat och modell, och om hattfärgen är känd en färgprick med färgnamnet. Under märkesraden finns en **färgrad** som filtrerar på skyddshattens färg (kombineras med kategori och märke; raden döljs om ingen ventil i urvalet har känd färg). När en färg är vald visas först ventilerna med den färgen och sedan, under rubriken "Färg okänd – kan också vara rätt", ventilerna där färgen saknas.
- Överst finns ett **sökfält** (B-57) som söker i fabrikat, modell och id och, som noteringsträff, i källa och notering i kv-tabellerna och hattfärgsdatan (art.nr, alternativa namn m.m.). Skiftläge, mellanslag, bindestreck och punkter ignoreras ("ran" hittar RA-N, "ts90" hittar TS-90) och alla ord måste matcha. Sökningen gäller inom vald kategori, märke och färg; träffar i fabrikat/modell visas före träffar i noteringen (märkta "Träff i notering"). Ger filtren inga träffar men det finns träffar i alla, visas en knapp som nollställer filtren. Söktexten sparas som filtren tills fliken stängs.
- Sökraden är fast överst (B-58). När man scrollat förbi flikraderna visas knappen **Filter (n)**, som fäller ut kategori-, märkes- och färgraderna under sökraden. Panelen stängs med knappen, Escape, tryck utanför, ett val i raderna eller när man scrollar tillbaka till toppen.
- Tryck på ett kort så öppnas ventilvyn: kv-tabell överst, sedan foton (om fler än ett) och produktbladet (renderas med PDF.js, sida för sida när den kommer nära synfältet). Använd knappen **Tillbaka** eller telefonens bakåtgest för att komma tillbaka till galleriet; vald flik behålls.
- Adressen blir `#ventil/<id>`, så en ventil kan länkas direkt.
- PDF.js hämtas från cdnjs (version 3.11.174), så internetuppkoppling krävs för PDF-visningen.

## Struktur

- `index.html` – sidans markup (galleri- och visarvy)
- `style.css` – stilar (ljust/mörkt tema via färgvariabler)
- `app.js` – logik: galleri, flikar, PDF-visare, hash-routing
- `data/ventiler.json` – lista över alla ventiler
- `data/kv.json` – kv-tabeller per ventil-id (valfri)
- `data/hattfarg.json` – skyddshattens färg per ventil-id (valfri)
- `bilder/` – ventilfoton (JPEG, max 1200 px)
- `produktblad/` – produktblad som PDF
- `docs/BESLUT.md` – beslutslogg

Alla sökvägar är relativa, så appen fungerar under underkatalogen `/Ventiler/` på GitHub Pages.

## Lägga till en ny ventil

1. Konvertera fotona till JPEG, max 1200 px på längsta sidan, kvalitet ca 82, och lägg dem i `bilder/` som `<id>.jpg`, `<id>-2.jpg`, `<id>-3.jpg` ... (första bilden är huvudbild i galleriet). TIF/PNG/GIF ska alltså konverteras och förminskas innan de checkas in.
2. Lägg produktbladet i `produktblad/` (t.ex. `produktblad/<id>.pdf`; flera ventiler får peka på samma PDF).
3. Lägg till en post i `data/ventiler.json` (ordningen i filen är ordningen i galleriet):

```json
{
  "id": "ta-tbv-c",
  "kategori": "radiator",
  "fabrikat": "TA",
  "modell": "TBV-C",
  "bilder": ["bilder/ta-tbv-c.jpg", "bilder/ta-tbv-c-2.jpg"],
  "produktblad": "produktblad/ta-tbv-c.pdf"
}
```

- `id` ska vara unikt och helst bara innehålla små bokstäver, siffror och bindestreck.
- `kategori` är `radiator`, `regler` eller `tryckoberoende`.
- `bilder` är en lista och får vara tom (`[]`); då visas en platshållare "Bild saknas".
- `produktblad` får vara `null`; då visas "Produktblad saknas" i ventilvyn.
- `dokument` är valfritt (B-69): en lista med extra dokument, t.ex. en monteringsanvisning, `[{"titel": "Monteringsanvisning", "fil": "produktblad/<fil>.pdf"}]`. Poster utan `titel` eller `fil` (strängar) ignoreras. Ventilvyn visar en väljare ("Produktblad" + en knapp per dokument) bara när kortet har minst ett extra dokument; annars ser vyn ut som vanligt.
- Tänk på att allt i repot blir publikt via GitHub Pages.

### kv-tabeller (`data/kv.json`)

kv-värdena per förinställning ligger separat i `data/kv.json`, nycklade på ventilens `id`. Filen är valfri: saknas den, eller saknas ett id, visas "kv-tabell saknas" och appen fungerar som vanligt.

```json
{
  "ta-tbv-c": {
    "granskad": false,
    "kalla": "Produktblad s. 3, tabell kv-värden",
    "notering": "Valfri kommentar",
    "tabeller": [
      {
        "rubrik": "DN15, P-band 2K",
        "kolumner": ["Förinställning", "kv (m³/h)"],
        "rader": [["1", "0,04"], ["2", "0,07"]]
      }
    ]
  }
}
```

- Alla värden är strängar (svenskt decimalkomma). En tabell kan ha fler kolumner (t.ex. flera DN-storlekar); första kolumnen hålls fast vid sidscroll.
- `granskad: false` ger en gul varning "Ej granskad – kontrollera mot produktbladet". Sätt `true` först när värdena kontrollerats mot produktbladet.
- `kalla` och `notering` visas som liten text under tabellerna.
- **Flödeskolumner** (B-72/B-73): en kolumn vars rubrik har enheten l/h eller m³/h men inte ordet "kv" visas som "l/s / l/h" (t.ex. "0,058 / 210"). Omräkningen sker i appen vid visning; datan behåller bladets enhet. En kv-kolumn måste därför ha ordet "kv" i rubriken för att inte räknas om (t.ex. "kv, fullt öppen ventilkägla (m³/h)").

### Hattfärg (`data/hattfarg.json`)

Skyddshattens färg ligger separat i `data/hattfarg.json`, nycklad på ventilens `id`. Filen är valfri: saknas den, eller saknas ett id, eller är `farger` tom, är färgen **okänd** och inget visas på kortet eller i ventilvyn.

```json
{
  "imi-eclipse": {
    "farger": ["orange"],
    "sakerhet": "text",
    "kalla": "produktblad/imi-eclipse.pdf s. 1",
    "kommentar": ""
  }
}
```

- `farger` är en lista med ord ur: vit, grå, svart, röd, orange, gul, grön, blå, brun (flera färger är tillåtna).
- `sakerhet` anger hur färgen belagts: `text` (står i bladet), `foto` (syns på foto) eller `fält` (användarens egen iakttagelse på plats). `kalla` och `kommentar` visas som liten text i ventilvyn.
- Det här räknas som färg: alla synliga färgdetaljer på ventilen, det vill säga skyddshatt, handratt eller inställningsratt, färgad insats, identifieringsring (t.ex. vit/svart på TBV-C), färgkodad pilot-topp och synlig färgkodad fjäder. Även kåpan på ett ställdon som sitter fast i ventilen räknas (TA-Smart). Lösa ställdon räknas inte, inte heller husets material eller de vanliga röda/blå hattarna på mätuttag (B-53, B-63, B-64). `kommentar` säger vilken del som har vilken färg.

## Testa lokalt

Att öppna `index.html` direkt (file://) fungerar **inte**, eftersom webbläsaren blockerar `fetch()` av JSON-filen. Starta i stället en lokal server i projektmappen:

```powershell
python -m http.server 8000
```

och öppna http://localhost:8000/. På den här datorn finns Python (`python` och `py`), så kommandot ovan fungerar (alternativt `py -m http.server 8000`). Stoppa servern med Ctrl+C.