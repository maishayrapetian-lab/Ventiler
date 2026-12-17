# Beslutslogg – Ventiler

Varje beslut får ett nummer, datum, vad som bestämdes och varför. Ändras ett beslut senare markeras det gamla som *ersatt av B-nn*.

| # | Datum | Beslut | Motivering |
|---|-------|--------|------------|
| B-01 | 2026-11-01 | Ren HTML/CSS/JS utan byggsteg som startpunkt. | Enkelt att komma igång; kan ändras när kraven är kända. |
| B-02 | 2026-11-01 | Kod skrivs av Sonnet/Haiku-agenter, huvudmodellen orkestrerar och dokumenterar. | Användarens önskemål: lägre kostnad, tydlig rollfördelning. |
| B-03 | 2026-11-01 | Sidan tas fram genom intervju, en fråga i taget; svar loggas här. | Spårbarhet så att framtida sessioner kan fortsätta smidigt. |
| B-04 | 2026-11-01 | Ventiler är en **intern app** för eget/teamets bruk (inte en publik sida). | Svar på fråga 1. |
| B-05 | 2026-11-01 | Kärnfunktion: **visuell identifiering**. Användaren står vid en ventil, bläddrar bland bilder, trycker på den som ser likadan ut och får upp ventilens produktblad. | Svar på fråga 2. Innebär bildgalleri som startvy och mobilanpassning i första hand (används på plats). |
| B-06 | 2026-11-01 | Användaren har redan **produktblad som PDF och bilder** på ventilerna. Appen bygger på dessa egna filer. | Svar på fråga 3. |
| B-07 | 2026-11-01 | Omfång **20–100 ventiler**: ett galleri med enkel indelning i kategorier (t.ex. ventiltyp). Ingen databas behövs; data kan ligga i en JSON-fil. | Svar på fråga 4. |
| B-08 | 2026-11-01 | Två kategorier: **Radiatorventiler** och **Reglerventiler**. *(Kompletteras av B-61: tredje kategorin Tryckoberoende.)* | Svar på fråga 5: det finns bara dessa två typer. |
| B-09 | 2026-11-01 | Publiceras via **GitHub Pages** (publik webbadress, nås från mobilen). Bilder och PDF:er läggs i repot och blir därmed publika. | Svar på fråga 6. |
| B-10 | 2026-11-01 | Tryck på bild → **produktbladet visas inbäddat i appen** med tillbaka-knapp. Rendreras med **PDF.js** (via CDN). | Svar på fråga 7. Mobilwebbläsare (särskilt Android Chrome) visar inte PDF i `<iframe>`, därav PDF.js. |
| B-11 | 2026-11-01 | Under varje bild visas **fabrikat + modell** (t.ex. "TA – TBV-C"). | Svar på fråga 8. Hjälper att skilja snarlika ventiler åt. |
| B-12 | 2026-11-01 | Nya ventiler läggs in **av Claude**: användaren lämnar bild + PDF, Claude (via agent) lägger filerna i `bilder/` och `produktblad/` och lägger till en post i `data/ventiler.json`. | Svar på fråga 9. Enklast för användaren. |
| B-13 | 2026-11-01 | Källmaterial: `C:\Users\mais_\OneDrive\ventiler\Radiatorventiler och injusteringsventiler` (bilder i roten, PDF:er i `Produktdatablad\`). Filerna kopieras in i repot, och bilderna konverteras och förminskas för webben (t.ex. TIF → JPG). | Användaren pekade ut mappen. Webbläsare kan inte visa TIF, och flera bilder är 1–6 MB. |
| B-14 | 2026-11-01 | Version 1 (galleri, flikar, PDF.js-visare, hash-routing) byggd av en Sonnet-agent och testad i mobilvy: galleriet visas och PDF:en renderas. | Grundfunktionen fungerar. |
| B-15 | 2026-11-01 | Fliken heter fortsatt **Reglerventiler** (även om källmappen säger "injusteringsventiler"). | Svar på fråga 10. |
| B-16 | 2026-11-01 | **Appens egentliga mål:** hitta kv-värdet för varje förinställningsläge så att ventilen kan injusteras till rätt kv. Domänkunskap samlas i `docs/DOMAN.md`. | Användaren förklarade syftet. |
| B-17 | 2026-11-01 | Ventilvyn visar en **kv-tabell (förinställningsläge → kv) överst** och produktbladet (PDF) under. Ingen kalkylator. kv-tabellerna läggs som data i `data/ventiler.json`. | Svar på fråga 11. |
| B-18 | 2026-11-01 | Utlästa kv-tabeller visas direkt men märks **"Ej granskad – kontrollera mot PDF"** tills användaren godkänt dem (fält `kvGranskad: false/true` per ventil). | Svar på fråga 12. Fel kv ger fel injustering, så status måste synas. |
| B-19 | 2026-11-01 | TA Trim (båda bilderna/bladen) ligger under **Radiatorventiler**. | Svar på fråga 13. |
| B-20 | 2026-11-01 | Även produktblad utan foto tas med, med platshållarbild: **Siemens VD** under Reglerventiler, **Purmo radiatorkatalog (PROD_212_6738700)** under Radiatorventiler. | Svar på fråga 14. Purmo-katalogen kan innehålla kv-data för radiatorer med inbyggd ventil. |
| B-21 | 2026-11-01 | **MMA FV** får en egen post utan produktblad: ventilvyn visar bilderna (en visar kv-skalan) och texten "Produktblad saknas". `produktblad` får alltså vara tomt. | Svar på fråga 15. |
| B-22 | 2026-11-01 | Bilden "Flamingo vit plast runt piggen" kopplas till **FLA V2-bladet**. Det äldre `Flamingo.pdf` (rev 7) blir då utan foto och tas med med platshållarbild, enligt principen i B-20. | Svar på fråga 16; "allt i mappen ska vara med". |
| B-23 | 2026-11-01 | **Ett kort per ventil** i galleriet (huvudbild = första bilden). Övriga bilder visas i ventilvyn. `bild` blir en lista `bilder`. | Svar på fråga 17. |
| B-24 | 2026-11-01 | MMA FV ligger under **Radiatorventiler**. | Svar på fråga 18. |
| B-25 | 2026-11-01 | Datamodell: `data/ventiler.json` (en post per ventil, id enligt `docs/KALLMATERIAL.md`) och `data/kv.json` (kv-tabeller per ventil-id, med `granskad`, `kalla` och en eller flera tabeller läge → kv). Exempelposterna tas bort. `.gitattributes` markerar PDF/bilder som binära. | Håller kv-data (som granskas separat) isär från ventillistan; git på Windows skulle annars kunna ändra radslut i PDF:er. |
| B-26 | 2026-11-02 | Version 2 klar: 19 ventiler importerade (bilder → JPEG ≤1200 px), kv-tabeller utlästa för 18 av 19 (alla `granskad: false`), testad i mobilvy (kv-tabell, varning, lazy PDF). MMA FV saknar kv – skalan på fotot är oläslig; kräver skarpare foto eller produktblad. | Agentrapport; granskningsordning: FLA V2 (diagramvärden), V2000LX (0,016 vs 0,16), IMI 4340 (intervall), TA Trim (kvs-avvikelser). |

## Granskning av kv-tabeller

Användaren går igenom en ventil i taget mot produktbladet. Godkända ventiler får `granskad: true` i `data/kv.json` (sätts av Haiku-agent i omgångar).

| Ventil-id | Datum | Resultat |
|---|---|---|
| purmo-flamingo-fla-v2 | 2026-11-02 | Godkänd |
| honeywell-v2000lx | 2026-11-02 | Godkänd med rättelse: högslagstabellen läge 2 ändras från 0,016 till **0,16** i alla tre kolumner (tryckfel i bladet s. 5; 0,016 < läge 1 är omöjligt, s. 4 anger 0,16). Noteringen uppdateras. |
| imi-heimeier-4340 | 2026-11-02 | Godkänd, **förenklas**: behåll bara kolumnerna Förinställning, kv P-band 0,5–2,0 K och kvs (ta bort 0,4–1,0 K och tolerans). |
| imi-ta-trim-a | 2026-11-02 | Användaren misstänkte fel; Sonnet-agent verifierade alla 36 värden mot fyra källor (TA 2008, IMI SE 2018, DK 2018, RSK) – identiska. Trolig förväxling med PN10-utförandet (art. 50 009/50 005, finns under imi-ta-trim). **Godkänd**, rubriken ändras till "TRIM A / Trim PN16, art. 50 007". |
| danfoss-ra-g | 2026-11-02 | Godkänd |
| danfoss-ra-n | 2026-11-02 | Godkänd (kontrollerad mot bladet 08/2012 s. 2 och 6). **Lägg till tabell** "RA-N 20 – nyare tillverkning (Danfoss aktuella data, 013G0016)": 1 0,10 · 2 0,15 · 3 0,17 · 4 0,26 · 5 0,35 · 6 0,46 · 7 0,73 · N 1,04 · kvs 1,40; källa Danfoss Design Center/aktuellt datablad. 2012-tabellens RA-N 20 märks "tillverkning t.o.m. ca 2012". |
| calypso-trv-3 | 2026-11-02 | Godkänd (Claude kontrollerade alla 45 värden mot bladet ed.10 05.2022 s. 4–5). |
| imi-eclipse | 2026-11-02 | Godkänd enligt B-27 (exakt överensstämmelse, s. 4–5). |
| purmo-flamingo | 2026-11-02 | Godkänd enligt B-27 (exakt, s. 3). |
| imi-heimeier-4360 | 2026-11-02 | Godkänd enligt B-27 (exakt, s. 5). Notering kompletteras: passar även Henrad, Caradon Stelrad (s. 10). |
| imi-heimeier-4361 | 2026-11-02 | Godkänd enligt B-27 (exakt, s. 6). Samma komplettering som 4360. |
| mma-fvi-hle | 2026-11-02 | Godkänd enligt B-27 (exakt, s. 3). Notering kompletteras: tabellen anger N = 0,55 medan bladets tekniska data anger max 0,56 (inkonsekvens i bladet). |
| purmo-m30 | 2026-11-02 | Godkänd enligt B-27 (exakt, s. 1–2). RD/RDF-tabellerna på s. 3 läggs **inte** in – separata ventiler utan koppling till M30-insatsen. |
| imi-ta-trim | 2026-11-02 | Godkänd enligt B-27 (exakt, alla tre tabeller s. 5–7). |
| lindab-ttr-ttv | 2026-11-02 | Godkänd enligt B-27 (exakt, s. 3–5; kvs i l/h). |
| siemens-vd | 2026-11-02 | Godkänd enligt B-27 (exakt, s. 4). Radetiketten "0 (andra varvet, fullt öppen)" ändras till "0 (slutet av första varvet, 1,5 mm)". |
| imi-ta-ventim-5950 | 2026-11-02 | Godkänd enligt B-27 (exakt, alla 86 rader, s. 4–5). |
| purmo-radiatorer | 2026-11-02 | Godkänd enligt B-27 (exakt, s. 9). Katalogen är Altech/SGDS, inte Purmo – användaren valde att **behålla namnet Purmo**. |

**B-90 (2026-12-17):** De fyra nya korten (B-85) är inlagda, oberoende granskade och markerade som granskade (`granskad: true`):
- **RA-C 15/20:** 1 tabell, 10 celler, exakt.
- **MSV-F2:** 16 tabeller, en per DN 15–400, 336 celler, exakt mot det engelska bladet från 2026.11.
- **ASV-BD:** kv-signal, 67 rader × 7 DN, exakt efter att raden 6,5 lagts till (B-89).
- **LENO MSV-BD:** kv (ventil), 67 rader × 7 DN, och kv-signal, 67 rader × 7 DN, båda exakta mot det svenska bladet.

Det engelska MSV-BD-bladet skiljer sig i sex celler i ventil-kv-tabellerna och saknar en rad för DN 40. Skillnaderna står i noteringen, och svenska värden används (B-88). Röktest i mobilvy: inga varningar, ingen l/s-omräkning, färgerna visas rätt, produktbladen renderas och alla fem Danfoss-kort syns under Reglerventiler. Konsolen var fri från fel. Kort med bara en bild visar ingen fotosektion i ventilvyn, men det är appens vanliga beteende. *Claudes genomförande.*

**B-89 (2026-12-17):** Granskningen av ASV-BD och MSV-BD gav två resultat:
- **Raden 6,5 saknades** i båda kv-signaltabellerna. Bladen har den med DN 50 = 31,47 och "–" för övriga DN, så raden läggs till. Övriga celler var exakta.
- **MSV-BD-bladet har också ventilens eget kv per inställning**, en tabell per DN vid flödesdiagrammen (sv s. 10–16, en s. 9–15). För DN 50 vid 6,6 är kv 40,00, vilket är ventilens kvs, medan kv-signal är 31,61. Frågan i B-86 utgick från att bladen bara hade kv-signal, och det stämde alltså inte för MSV-BD. Kortet visar därför **båda tabellerna**: "kv (ventil)", för tryckfall och val av förinställning, först, och "kv-signal", för mätning med instrument över mätuttagen, efter. *Användarens val.*

Det svenska ASV-bladet har ingen sådan tabell för ASV-BD, bara kv-signal. MSV-BD:s ventil-kv förs inte över till ASV-BD, trots att kv-signaltabellerna är identiska (samma försiktighet som i B-80). *Claudes val.*

**B-88 (2026-12-17):** Det här kom fram när bladen jämfördes (B-87):
- **ASV-BD och MSV-BD:** de engelska bladen från 2026 har tre värden som bryter serien. Det är ASV-BD DN 40 vid inställning 2,5 (6,30 mellan 6,99 och 7,63), och MSV-BD DN 15LF vid 5,8 och 5,9 (2,4 och 2,9 mellan 1,99 och 2,14). De svenska bladen anger 7,30, 2,04 och 2,09, och engelska MSV-BD-bladet har själv 7,30 i den första cellen. kv kan inte sjunka när ventilen öppnas mer, så det är tryckfel. Korten bygger därför på **de svenska bladen**: ASV DN 15–50 AI195886472340sv-000502 (2024.03) och LENO MSV-BD AI144986479776sv (sidfot 001303, 2023.09). Noteringen nämner de tre avvikande cellerna. *Användarens val.*
- **ASV-BD och MSV-BD har identiska kv-signaltabeller** i alla sju DN. ASV-bladet förklarar inte vad kv-signal är, så ASV-BD-kortet återger MSV-BD-bladets förklaring (s. 6) med källa (B-86). *Claudes val.*
- **MSV-F2:** det svenska bladet från 10/2014 stämmer med det engelska från 2026.11 för DN 15–150. För DN 200–400 skiljer sig både kvs och antalet inställningar, så kortet bygger på **det engelska bladet** (B-87). Inne i det engelska bladet stämmer tabellens högsta värde inte med kvs på s. 3 för DN 250–400 (1211/1207, 1643/1636, 2305/2300, 3359/3500). Båda återges som bladet anger dem.
- **Färg:** ASV-BD:s och RA-C:s foton är svartvita, så färgen är okänd. MSV-F2 har svart ratt (foto). MSV-BD har svart ratt (foto) och grönt inställningslås (text).

*Claudes genomförande.*

**B-87 (2026-12-16):** Genomförandet av B-85 och B-86 bestäms så här:
- **Kategori:** alla fyra hamnar under **Reglerventiler**, eftersom de är injusterings- och styrventiler och inte tryckoberoende. Korten läggs efter RA-HC i ordningen RA-C, ASV-BD, MSV-BD, MSV-F2.
- **Blad:** svenskt blad används där det finns (B-65). Agenten jämför det svenska bladets tabell med det senaste engelska bladet, och skiljer de sig används det engelska och avvikelsen rapporteras.
- **Färg:** färg från foto sätts bara om fotot är i färg. Röda och blå hattar på mätuttag räknas inte (B-64), och inte heller färgen i öppen/stängd-indikatorn, eftersom den visar ett läge och inte identifierar ventilen.
- **Tabeller:** alla tabeller granskas oberoende innan `granskad` sätts till true.

*Claudes val.*

**B-86 (2026-12-16):** På ASV-BD och MSV-BD märks tabellen **"kv-signal"**, t.ex. "kv-signal DN 15 (m³/h)", och inte som vanligt kv. Noteringen citerar Danfoss: kv-signalvärden är till för mätinstrument som inte är Danfoss egna, och Δp över mätuttagen (kv-sig) skiljer sig från Δp över ventilen (kv-val) på grund av turbulens, så att ∆Pval = ∆Psig · (kv-sig/kv-val)². *Användarens val.*

**B-85 (2026-12-16):** Kontrollen av missade ventiler (B-83) hittade sju Danfoss-ventiler som saknar kort. Fyra av dem har kv-tabell i bladet och **läggs in**: **ASV-BD** (DN15LF–50), **LENO MSV-BD** (DN15LF–50), **MSV-F2** (DN15–400) och **RA-C 15/20** (fläktkonvektorventil, troligen RA-HC:s föregångare, men bladet säger det inte). Tre saknar kv-tabell och läggs **inte** in nu: ASV-I (äldre partnerventil), ASV-M (avstängning) och ASV-P (Δp-regulator med fast börvärde). Bladen nämner också RLV-CX, ASV-D, MSV-S och 3-vägsventilerna VMV/VRB/VRG, men de är inte utredda. *Användarens val.*

**B-84 (2026-12-16):** RA-HC-kortet (B-83) är inlagt och oberoende granskat mot bladet. **Alla 60 celler är exakta** (15 rader × 4 kolumner, där N och kvs har samma värden enligt bladet). Källa, notering och bilder stämmer också. Noteringen preciserades: förinställningen döljs när *givaren* ("sensor element") är monterad, så ordet ställdon togs bort eftersom det inte står i bladet. Därefter sattes `granskad` till true. Röktest i mobilvy: tabellen visas utan varning och utan l/s-omräkning, den blå hatten och två foton syns, produktbladet renderas och kortet finns under Reglerventiler. Konsolen var fri från fel. *Claudes genomförande.*

**B-83 (2026-12-16):** Användaren skickade Danfoss datablad för **RA-HC** (AI175386404642en-010503, 2023.09, 4 s.), en styrventil för fläktkonvektorer och liknande terminalenheter. Ventilen har förinställning 1–7 i halva steg samt N och finns i DN 15/20/25, med eller utan mätuttag. Den läggs in som eget kort med bladets foton, användarens PDF som produktblad och kv-tabellen från s. 1. **Hatten är blå** enligt användarens iakttagelse i fält (`sakerhet: fält`, B-68), eftersom bladets foton är svartvita och visar ventilen utan hatt. *Användarens val.* Kortet läggs under **Reglerventiler**, bredvid TBV-C/TBV-CM, som är IMI:s motsvarighet för terminalenheter (B-62). *Claudes val.* Användaren bad också om en kontroll av vilka ventiler som saknas. En agent går igenom partnerventilerna i RA-HC-bladet (ASV-I, ASV-BD, ASV-M, MSV-F2), ventiler som nämns i repots Danfoss-blad och RA-HC:s föregångare.

**B-82 (2026-12-03):** Retro S-tabellen (B-81) är inlagd och oberoende granskad mot katalogen s. 32 och s. 27. **Alla 42 celler är exakta**, inklusive ">". Rubriker, enhet, källhänvisning och citat stämmer också. Granskaren kom självständigt fram till samma sak som B-81: raderna skiljer sig i P-band, inte i DN. Noteringen rättades på två punkter. "lückenlos" hänvisar nu till rätt sida (s. 8), och påståendet att kvs gäller utan termostathuvud togs bort eftersom det inte står i katalogen. Därefter sattes `granskad` till true. Röktest i mobilvy: Retro S visar tabellen utan varning och utan l/s-omräkning, och dokumentväljaren laddar katalogen. HE-RVO visar "Produktblad saknas" och Monteringsanvisning. RVT visar "kv-tabell saknas". Konsolen var fri från fel. **Utfall för de åtta korten:** 1 har fått tabell (Retro S-set). 7 saknar fortfarande kv: mma-rvr, mma-tif, mma-he-rvo-insats, mma-hp-insats, imi-ta-rvt, imi-ta-radifix och divello-original-exact. Av dem har HE-RVO fått en monteringsanvisning. *Claudes genomförande.*

**B-81 (2026-12-03):** **Retro S-set** får gamla V-exakts kv-tabell (förinställning 1–6) ur Heimeiers katalog "Thermostat-Ventilunterteile" från januari 2010 (DV1200-01-483-06-0110, s. 32). Det är tillverkarens egen koppling i två dokument. Katalogen s. 27 skriver under Retro S-set 3500-12.800/13.800: "Durchflusswerte entspr. V-exakt; Diagramme siehe Seite 32". Retro S-bladet (ed.5 08.2019, s. 2) skriver: "The Retro S flow rates correspond to the flow rates of V-exakt valves to late 2011." Tabellen skrivs av exakt som den står, med kv min/max per steg vid båda P-banden, kvs och tolerans, inklusive tecknet ">". Katalogen läggs på kortet som extra dokument (B-69). Tabellen läggs in som **en** tabell för alla DN, vilket är en tolkning av sidans uppställning. Fyra skäl: den grå vänstercellen "DN 10/15 ET, DT, AT, WET / DN 20 ET, DT" täcker alla rader, diagrammen är uppdelade efter P-band och inte efter DN, beräkningsexemplet på s. 32 använder båda P-banden för samma ventil, och s. 9 anger värdena vid 2 K för DN 10, 15 och 20. Tabellen granskas oberoende innan `granskad` sätts till true. Katalogen hittades av en sökagent på en grossists filarkiv, men dokumentet är Heimeiers eget (B-77). *Användarens val; tabellens uppställning är Claudes val.*

**B-80 (2026-12-03):** **B-76 upphävs.** RVT-kortets bild visar Tour & Anderssons RVT från 1980, som är för 2-rörssystem och finns som rak, vinkel och omvänd vinkel. TA-UNI-värdet gäller däremot RVT vinkel DN10 från 2022, som enligt bladet inte passar för 2-rörsanläggningar. Det är troligen en annan generation med ett annat användningsområde, så kortet får **ingen kv-tabell**. Det är samma försiktighet som för färgen, där bladets "svart skyddsratt" inte förs över till 1980 års ventil. Granskningen hade visat att siffrorna i sig stämde med TA-UNI-bladet (s. 12). Frågan till användaren i B-76 nämnde inte bildens årgång, och när det kom fram ändrade användaren sig. *Användarens val.*

**B-79 (2026-12-03):** **MMA 21F HP-insatsen** får inte MMA:s anvisning "21 B Utbytesinsats – HP, gängat hus" (4 8210 01 rev 5). Det är okänt om 21F och 21B är samma insats, så kortet lämnas som det är. Obs: anvisningen visar ett separat säte med en kant som ska stå mellan kl. 9 och kl. 12. Det kan vara den svarta plastdelen på kortets bild, men det är inte bekräftat. *Användarens val.*

**B-78 (2026-12-03):** **MMA HE-RVO-insatsen** får MMA:s monteringsanvisning "10 A 15 Utbytesinsats" (1 sida, 4 8203 01 rev 4, 2020-08-17, från RSK) som dokumentet **Monteringsanvisning**. Där står att insatsen passar TA-RVO/DMA från 1974, 1/2", vilket underlättar identifieringen i fält. `produktblad` förblir `null`, så knappen Produktblad visar "saknas". Anvisningen anger inget kv, så kortet får ingen kv-tabell. *Användarens val.*

**B-77 (2026-12-03):** kv hämtas **bara ur tillverkarens egna dokument**, inte från grossisters webbsidor. Ahlsells intervall för MMA RVR och MMA TIF läggs alltså inte in, och korten visar fortfarande "kv-tabell saknas". Skälen är att ett intervall utan inställningssteg inte räcker för att välja förinställning vid injustering, och att en grossistsida inte går att spåra till en version. *Användarens val.*

**B-76 (2026-12-03):** **RVT-kortet** får kv 0,65 (P-band 2 K) och kvs 1,00 ur TA-UNI-bladet (`produktblad/imi-ta-flowrett-tworett-ta-uni.pdf`, s. 12, "Ventildelar utan förinställning – RVT vinkel", DN10). Det är samma komponent från samma tillverkare. Noteringen på kortet säger att värdet gäller RVT vinkel DN10, att det kommer från TA-UNI-bladet och att rak och omvänd variant saknas där. Ventilen har ingen förinställning, så kortet visar ett enda värde och ingen tabell per inställning. Värdet granskas oberoende innan `granskad` sätts till true. *Användarens val.*

**B-75 (2026-12-03):** Sökningen efter kv till de åtta korten utan tabell är klar. Två agenter letade i tillverkarblad, RSK-databasen, grossistsidor och repots egna blad. Resultatet blev att bara **imi-ta-rvt** hade ett värde (se B-76, upphävd i B-80). Ett senare riktat sök hittade underlaget för Retro S (B-81). För de övriga sju finns inget kv per inställning i någon källa som hittades:
- **mma-rvr:** bladet har bara ett diagram utan siffror. Ahlsells webbsida anger intervallet Kv 0,45–1,3.
- **mma-tif:** bladet saknar kv. Ahlsells webbsida anger Kv 0,02–0,82, Kvs 0,82 och Kv 0,4 vid 2 K.
- **mma-he-rvo-insats:** RSK har bara en monteringsanvisning ("10 A 15") utan kv. Den hålls utanför repot tills användaren har bestämt sig.
- **mma-hp-insats:** inget blad hittades. RSK-dokumentet gäller den gängade varianten 21B.
- **imi-ta-radifix:** ingen källa alls.
- **imi-heimeier-retro-s-set:** bladet (ed.5 08.2019, s. 2) säger att flödena motsvarar V-exakt före slutet av 2011. Inget sådant äldre blad med tabell hittades. V-exact II (2012 och senare) har en annan insats och används inte.
- **divello-original-exact:** varken bladet, RSK eller Ahlsell anger kv.

Hur källor utanför tillverkarbladet ska användas avgörs med användaren, en fråga i taget. *Claudes genomförande.*

**B-74 (2026-12-03):** Visningen "l/s / l/h" är byggd och testad i mobilvy. Totalt räknas 86 kolumner om, och alla kv-kolumner är orörda.
- **Kolumner utan enhet i rubriken:** några flödeskolumner saknade enhet och fick den tillagd. Det gäller AB-PM:s flödestabeller (50 %–100 % och varv) och AFPQ:s maxflöde per Δpb (m³/h). Bara rubrikerna ändrades, inga celler.
- **Första kolumnen:** den räknas också om när den är ett flöde. Ett exempel är Eclipse "qdesign".
- **Kontroll mot bladen:** TOV- och Frese-bladen har egna l/s-kolumner. Av 274 jämförda värden skiljer sig 9 med ±0,001, eftersom tillverkarna avrundar olika (45 l/h ger till exempel 0,012 i bladet och 0,013 i appen; exakt värde 0,0125). Appen avrundar matematiskt korrekt.

*Claudes genomförande.*

**B-73 (2026-12-03):** Flödet visas med **l/s först**, sedan l/h, med snedstreck emellan. Ett exempel är rubriken "qmax DN15 (l/s / l/h)" med cellen "0,058 / 210". l/s anges med tre decimaler, precis som i tillverkarnas tabeller (TOV/Frese: 30 l/h = 0,008 l/s). Kolumner i m³/h-flöde visas på samma sätt: STAP qmax 0,5 m³/h blir "0,139 / 500". *Användarens val.*

**B-72 (2026-12-03):** **Bara flödeskolumner** visas med både l/s och l/h. kv-kolumnerna lämnas som de är, eftersom kv är flödet vid exakt 1 bar och inte det verkliga flödet genom ventilen. Omräkningen görs i appen när tabellen visas. Datan i `data/kv.json` behåller bladets enhet, så de granskade värdena ändras inte. Appen känner igen en flödeskolumn på att rubriken har enheten l/h eller m³/h men inte ordet kv. Därför får fem rubriker som är kv men saknar ordet kv ("Fullt öppen ventilkägla (m³/h)" i Calypso F-exact, TRV-2 och Retro AGA) prefixet "kv, ". *Användarens val.*

**B-71 (2026-12-03):** Två beslut:
- **AB-PM:** bladets tabell över min. Δp per varvinställning läggs inte in. *Användarens val.*
- **TBV-C/TBV-CM:** användaren bekräftar från fält att ringen på mätuttaget är **vit vid lågflöde (LF)** och **svart vid normalflöde (NF)**. Det stämmer med bladens text. Ringen syns inte på bladens foton, men nu finns belägg både i text och i fält. Det förs in i `kalla`/`kommentar` för båda korten.

**B-70 (2026-12-03):** Dokumentväljaren (B-69) är byggd och testad i mobilvy. Den syns bara på kort som har extra dokument, och när ett kort öppnas är Produktblad alltid förvalt. På ASV-PV DN50–100 har följande gjorts:
- Monteringsanvisningen ligger som eget dokument.
- Det gamla databladet (VD.A6.E7.02, 2019.04) är ersatt med det nya (553559171883en-010103, 2026.03), sedan en oberoende kontroll visat att appens fyra tabeller är identiska med det nya bladet (0 avvikelser).
- Sidhänvisningarna är uppdaterade och tabellen är fortsatt `granskad: true`. Monteringsanvisningens tabell varv→kPa för DN65–100 är också identisk.

*Claudes genomförande.*

**B-69 (2026-12-03):** Användaren skickade två Danfoss-dokument för ASV-PV:
- ett nytt datablad för ASV-PV DN50–100 (3:e gen.), 553559171883en-010103, utgåva 2026.03, 21 s.;
- en monteringsanvisning för ASV-PV DN65–100 (VI.A6.A3.1T, flerspråkig med svenskt avsnitt).

Ett kort kan nu ha **fler dokument än produktbladet**. Ventilvyn får knappar för att växla mellan "Produktblad" och t.ex. "Monteringsanvisning". Det nya fältet `dokument` i `data/ventiler.json` är valfritt, så att funktionen kan användas för fler ventiler. Inget av dokumenten anger rattens färg, och även det nya bladets omslagsfoto är svartvitt. *Användarens val.*

**B-68 (2026-12-03):** **ASV-PV DN50–100** har blå ratt, precis som ASV-PV DN15–50. Bladets foton är svartvita, så färgen bygger på användarens egen iakttagelse i fält. Ett nytt värde för `sakerhet` införs för detta: `fält`, som betyder användarens egen iakttagelse på plats. Det är dokumenterat i README, och appen påverkas inte. *Användarens val.*

**B-67 (2026-12-03):** Användaren har sett ventilerna i fält och bekräftar att färgerna i appen stämmer, även de som bara bygger på bladens foton. *Användarens bekräftelse.*

**B-66 (2026-12-03):** Resultat från den oberoende granskningen (B-27/B-37/B-50): **alla 21 kort är exakta**. Totalt rör det sig om cirka 2 550 celler i 57 tabeller, fördelade så här:
- IMI: 25 tabeller, cirka 780 celler.
- Danfoss: 23 tabeller, cirka 1 170 celler.
- MMA TOV/Frese: 9 tabeller, cirka 600 celler.

Inga cellvärden avvek. Fem sidhänvisningar och en fotohänvisning i `kalla`/`notering` var fel och är rättade. Sidhänvisningarna gällde TBV-C, TBV-CM, TA-Modulator, TA-PILOT-R och ASV-PV, och fotohänvisningen AB-QM 4.0. Även alla färger stämde mot källorna. Samtliga 21 kort är därför satta till `granskad: true`, och nu är alla 90 kv-tabeller granskade.

Tolkningsfrågor som ligger kvar:
- På TBV-C/TBV-CM syns inte den vita/svarta ringen på bladens foton. Den är bara belagd i text.
- ASV-PV DN50–100 har okänd färg, eftersom alla foton är svartvita.
- AB-PM-bladets tabell över min. Δp per varvinställning är inte inlagd.
- TOV- och Frese-bladen anger olika max Δp (400 mot 800 kPa) och olika min. temperatur.

*Claudes genomförande enligt B-27.*

**B-65 (2026-12-03):** De 21 korten är inlagda med bilder, produktblad, tabeller och färger. Samtliga tabeller är ej granskade. Fynd vid inläggningen:
- **TBV-C/TBV-CM** har kv-tabeller per position 1–10 under diagrammen, så inga kurvor behövde läsas av.
- **TOV-bladet** har flödestabeller (s. 9–10). Av 145 jämförbara flödesvärden är 144 identiska med Frese-bladets. Det skiljer bara vid DN40 inställning 2,6, där TOV anger 5381 l/h och Frese 5380 l/h.
- **AB-QM:** det engelska bladet 2026.01 används, eftersom det svenska 2025-04 har andra Qnom-värden. DN15 har till exempel 650 l/h i det svenska och 700 l/h i det engelska.
- **Blå skyddshatt:** enligt bladet sitter den på AB-QM 4.0 (DN15–32). På DN40–50 syns den bara på foto.
- **ASV-PV:** färgen "blå ratt" bygger på en textrad i bladet, eftersom omslagsfotot är svartvitt.
- **TA-COMPACT-P och TA-Modulator** har både grå och svart, eftersom texten säger grå medan fotot ser svart ut (B-55).
- Huvudbilden för AB-QM 4.0 är ett utsnitt ur Flexo-bladet, eftersom bladets egen bild bara är 119×145 px.
- IMI-bilderna är små (bladens omslagsbilder). Något skarpare blad hittades inte.

En oberoende granskning av tabeller och färger pågår (B-27/B-50). *Claudes genomförande.*

**B-64 (2026-12-03):** Agenterna har kontrollerat användarens lista: **alla produkter finns**, även TA-Nano (lanserad 2025), TA-Smart Dp och TA-Smart Fail-safe (egna produkter) och Danfoss ASV-PV, AVPQ och AFPQ. Rättelser av listan: AB-QM 4.0 har 200–5000 l/h enligt bladet (inte 20–6000). **Optima Compact och MMA TOV är samma ventil:** den tillverkas av Frese (numera Vexve) och säljs som TOV via MMA/Purmo. Användaren avböjde frågan om gränsfall, så Claude valde att ta med **allt i listan**. Uppdelningen blir 21 nya kort:
- **Tryckoberoende, IMI TA:** TA-Modulator, KTM 512, TA-Compact-P, TA-Nano, TA-Smart, TA-Smart Dp, TA-Smart Fail-safe, STAP DN15–50, STAP DN65–100 och TA-PILOT-R.
- **Tryckoberoende, Danfoss:** AB-QM 4.0 DN15–32, AB-QM DN40–250, AB-PM, ASV-PV DN15–50, ASV-PV DN50–100, AVPQ och AFPQ.
- **Tryckoberoende, övriga:** MMA TOV (fabrikat MMA) och Optima Compact (fabrikat Frese, eget kort med det engelska bladet).
- **Reglerventiler:** TBV-C och TBV-CM (B-62).

Svenska blad används där de finns, annars engelska. Tabellerna visar det bladet anger (inställning → flöde l/h, Δp-inställning, flödesområden, kvs). Precis som för Eclipse är det alltså inte alltid kv. Alla tabeller märks ej granskade tills en oberoende kontroll stämmer exakt (B-27). TA-Smart-familjens ställdon sitter fast i ventilen, så kåpans färg räknas där, till skillnad från lösa ställdon (B-63). *Claudes val, användaren kan ändra.*

**B-63 (2026-12-03):** Färgfiltret räknar **alla synliga färgdetaljer** på ventilen: skyddshatt, handratt, inställningsratt och färgad ring (t.ex. vit eller svart ring på TBV-C/TBV-CM). Kommentaren i `data/hattfarg.json` säger vilken del som har vilken färg. **Ställdon räknas inte**, eftersom de byts. Utvidgar B-53. *Användarens val.*

**B-62 (2026-12-03):** **TBV-C och TBV-CM** (IMI TA) läggs också in, med bild, inställningstabell och ringfärg, under **Reglerventiler** eftersom de är injusterings- och styrventiler och inte tryckoberoende. *Användarens val.*

**B-61 (2026-12-03):** Användaren vill lägga till "smarta" ventiler: tryckoberoende injusterings- och styrventiler (PIBCV) och differenstrycksregulatorer från IMI TA, Danfoss och MMA/Purmo, med bild, kategorisering och färgmärkning (hattar, ringar, rattar; t.ex. TBV-C/TBV-CM med vit eller svart ring). De får en **ny, tredje kategori: Tryckoberoende** (PIBCV och Δp-regulatorer), bredvid Radiatorventiler och Reglerventiler. Ändrar B-08. Listan kom delvis från en AI-sökning, så Claude låter agenter kontrollera att varje produkt finns innan något byggs. *Användarens val.*

**B-60 (2026-12-03):** Sessionen avslutas här. **Offline-läge** ligger kvar som framtida förslag. Det innebär en service worker, PDF.js som lokal fil (ändrar B-10) och cache av produktblad som redan har öppnats. Öppen fråga till användaren: bekräfta att ventilen på Fluide-kortets huvudbild (äldre Epecon-termostat) är en Fluide-ventil. *Användarens val.*

**B-59 (2026-12-03):** Sökfältet och det kompakta fasta huvudet är byggda och testade i mobilvy. Claude skärpte matchningen i noteringarna, eftersom delsträngar gav brus ("ran" gav 55 kort, nu 7).
- **Fabrikat och modell:** matchar som delsträng, som förut.
- **Noteringar och källor:** sökordet måste vara början av ett ord. Orden delas på blanksteg och skiljetecken men inte på bindestreck eller punkt, så "RA-N" blir ett ord.
- **Sökord på minst 6 tecken:** matchar även som delsträng i hela noteringen och i tabellcellerna. Därför hittar "4806103" RSK 480 61 03.
- **Exempel:** "ts90" ger 4 Herz-kort, "529014" ger Fluide, "henrad" ger 4360/4361 och "fv5" ger MMA FV-korten.

**B-58 (2026-12-03):** Överst i galleriet ligger en **kompakt fast rad med sökfältet och knappen "Filter (n)"**, där n är antalet valda filter. När man är högst upp syns flikraderna som förut. När man har scrollat ned fäller knappen ut kategori-, märkes- och färgraderna under den fasta raden. *Användarens val (alternativ 1).*

Claude har valt följande detaljer:
- **Sökningen och filtren:** sökningen gäller inom valda filter. Ger den inga träffar där men träffar utan filter, visas en knapp som visar dem och nollställer filtren.
- **Matchning:**
  - Skiftläge, mellanslag, bindestreck och punkter ignoreras, så "ran" hittar "RA-N" och "ts90" hittar "TS-90".
  - Flera ord måste alla matcha.
- **Sortering och märkning:**
  - Med färgfilter gäller först färggrupperingen (B-51) och därefter träfftypen (B-57).
  - Kort som bara träffas via noteringen märks "Träff i notering".
- **Sparat tillstånd:** söktexten sparas i `sessionStorage` som filtren (B-47).

**B-57 (2026-12-03):** Sökfältet söker i fabrikat och modell, och dessutom i källa och notering från kv-tabellen och hattfärgen. Där står bland annat art.nr, RSK-nummer och alternativa namn. Träffar i fabrikat och modell visas före träffar i noteringarna. *Användarens val.*

**B-56 (2026-12-03):** Nästa förslag är **sökfält och fäst flikrad**. Utformningen bestäms genom intervju. Offline-läget ligger kvar som framtida förslag. *Användarens val.*

**B-55 (2026-12-03):** Hattfärgerna är granskade och inlagda i `data/hattfarg.json`. 50 av 77 ventiler har en belagd färg, 33 ur bladens text och 17 ur foton. 27 är okända.
- **Granskning:** en oberoende agent kontrollerade alla 44 färger i utkastet. 40 bekräftades, ingen var fel och 4 var tolkningsfall. Dessutom gjordes stickprov på 18 okända.
- **Konflikt mellan text och foto ger båda färgerna**, så att ventilen aldrig döljs i filtret. Det är användarens val för Lindab TTR/TTV (text orange, bladets foton röda). Claude har tillämpat samma princip på Herz TS-90-V (text "black screw cap", foto röd hatt), som därför får svart och röd.
- **IMI Heimeier 4340** blir vit. Användaren bekräftar att den vita hatten på det egna fotot satt på 4340-insatsen.
- **Handrattar (B-53):** RVO-1 blir vit, Ventim 5950 röd och Radiett/Renovett vit, grå och svart (äldre rattar enligt bladet s. 13–20).
- **Nyanser (B-54):** Flamingo (laxrosa) blir röd, Honeywell V2000VS (beige) vit, FVRe (turkos på foto) grön och VHS-UN (gulorange) gul.
- **Flowrett/Tworett/TA-UNI** behåller svart och röd. RVO med vit handratt har ett eget kort och räknas inte där.
- **Danfoss RA-U** har fått textkälla: bladet s. 1, "den gule beskyttelseshætte".

**B-54 (2026-12-03):** En hatt i en nyans utanför färgorden får **närmaste grundfärg**, och den verkliga nyansen står i kommentaren: laxrosa/korall blir röd, beige blir vit, turkos blir grön och gulorange blir gul. Det håller färgraden kort. *Användarens val.*

**B-53 (2026-12-03):** Ventiler som har en fast **handratt** (vred) i stället för skyddshatt får rattens färg som hattfärg. Det gäller t.ex. IMI TA RVO-1, Radiett/Renovett och Ventim 5950. Kommentaren anger att det är en handratt. Finns flera utföranden med olika rattfärg listas alla belagda färger. *Användarens val.*

**B-52 (2026-12-03):** Hattfärgen visas också **överst i ventilvyn**, som "Skyddshatt: Orange" med prick, och med källan i liten text. *Användarens val.* Datamodellen är Claudes val och följer B-25: färgerna ligger i en egen fil, `data/hattfarg.json`. Nyckeln är ventil-id och värdet har `farger` (lista av vit/grå/svart/röd/orange/gul/grön/blå/brun), `sakerhet` (text/foto), `kalla` och `kommentar`. Saknas id eller är listan tom räknas färgen som okänd. Filen är valfri, precis som kv.json. Det valda färgfiltret sparas i `sessionStorage` som de andra flikarna (B-47).

**B-51 (2026-12-03):** När galleriet filtreras på en hattfärg visas först ventilerna med den färgen. Därefter, under rubriken "Färg okänd – kan också vara rätt", visas ventiler utan belagd färg. Ventiler med en annan, känd färg döljs. Så missar man aldrig rätt ventil bara för att dess färg saknas. *Användarens val.*

**B-50 (2026-12-03):** Hattfärgerna tas fram på samma sätt som kv-granskningen i B-27/B-37. Agenter läser ut färgen ur produktblad och foton och anger en källa per ventil. En annan agent kontrollerar sedan oberoende. Bara färger som går att belägga i en källa sätts; övriga blir "okänd". Avvikelser och tolkningsfrågor tas upp med användaren en i taget. *Användarens val.*

**B-49 (2026-12-03):** Hattfärgen visas på två sätt. Varje kort får en **färgprick med färgnamnet**. En **rad med färgknappar filtrerar galleriet**, i kombination med kategori- och märkesflikarna. *Användarens val (alternativ 1).*

**B-48 (2026-12-03):** Efter navigeringsbuggarna tas **hattfärg på korten** fram. Det bygger vidare på B-43. Utformningen bestäms genom intervju. *Användarens val* framför sökfält och offline-läge, som ligger kvar som framtida förslag.

**B-47 (2026-12-03):** Efter kv-vyn rättas **navigeringsbuggarna**. Det är användarens val.
- **Tillbaka efter direktlänk eller omladdning:** knappen ersätter historikposten i stället för att lägga till en ny, så att telefonens bakåtgest inte hamnar på ventilen igen.
- **Vald flik och vald märkesflik:** sparas i `sessionStorage` och finns kvar efter omladdning, även när mobilwebbläsaren har kastat sidan. De nollställs när en ny flik öppnas. Valet av `sessionStorage` framför `localStorage` är Claudes: appen ska inte öppna med ett gammalt märkesfilter nästa dag.
- **Okänt ventil-id:** ger galleriet med texten "Ventilen hittades inte".
- **Byte av flik:** listan börjar överst.

**B-46 (2026-12-03):** Den läsbarare kv-vyn får två ändringar. Användaren valde bort fast kolumnrubrik, ihopfällda noteringar och snabblänkar.
1. **Markera rad vid tryck.** Ett tryck på en rad i en kv-tabell färgar hela raden, inklusive den fasta första kolumnen. Ett tryck på samma rad avmarkerar den, och ett tryck på en annan rad flyttar markeringen. Varje tabell har högst en markerad rad.
2. **Textceller radbryts.** Långa textvärden, t.ex. i verktygstabellerna, radbryts och vänsterjusteras i stället för att klippas av. Sifferceller ser ut som förut.

**B-45 (2026-12-03):** En sajtgranskning i mobilvy gav fem förslag: läsbarare kv-vy, sökfält med fäst flikrad, offline-läge, hattfärg på korten och små navigeringsbuggar. Användaren valde att **börja med läsbarare kv-vy**. De andra förslagen tas upp en i taget efteråt. Granskningen fann också att textceller i kv-tabellerna inte radbryts, så att värdet klipps av i mobilen (t.ex. verktygstabellerna för MMA FV och Fluide). Det felet ingår i detta förslag.

**B-44 (2026-12-03):** Ny ventil **Fluide DN10 (Epecon)** läggs in under Radiatorventiler, med id `fluide-dn10` och en egen märkesflik "Fluide". Underlaget är Epecons blad "Reservdelar och tillbehör till ventiler av fabrikat Fluide" (nov 2024). Användaren bad om det.
- **Ett kort med en kv-tabell:** tabellen har två kolumner, *I koppel DN10* och *Lös ventil DN10* (lös ventil = monterad med böj eller nippel i radiatorn). Inställningsvärdena är 1–10 och kvs är 0,72 respektive 0,78, vid P-band 2 K. Under tabellen finns verktygstabellen: orange skyddskåpa, förinställningsverktyg art 529014.
- **Bilder:** bladet har inget foto av själva ventilen. Huvudbilden är därför en äldre Epecon-termostat monterad på ventilen. Därefter kommer den andra äldre termostaten, linjeteckningen med verktyget (s. 3), verktyget 529014 och ventilinsatsen 529016. Texten "UTGÅTT" (som gällde termostaterna) är bortretuscherad. *Antagande att bekräfta:* ventilen på huvudbilden är en Fluide-ventil.
- **Granskning:** tabellen är kontrollerad siffra för siffra mot tabellen på s. 4 (text och bild), mot båda diagrammen på s. 5 och av en oberoende agent. Alla värden stämmer exakt, så tabellen är satt till `granskad: true` enligt förfarandet i B-27/B-37.

**B-43 (2026-11-05):** På MMA FV-korten ska galleribilden visa ventilen tillsammans med skyddsratten ("hatten") i rätt färg, eftersom färgen visar vilken serie och vilket verktyg som gäller. Det är användarens önskemål. Grå hatt = FV/FVXR (förinställningsbar), grön = FVRe.
- **Bilder:** FV äldre och FVXR har fått en grå hatt monterad i bilden. Hatten är urklippt ur FV-bladets foto och tonen neutraliserad till grå, eftersom bladen bekräftar att den är grå.
- **Tabeller:** verktygstabellerna har fått raden "Skyddsratt (hatt)".

**B-42 (2026-11-05):** De fem FV-posterna är granskade mot produktbladen av en oberoende agent.
- **Inga kv-intervall var fel.**
- **Rättat:**
  - FV5:s art.nr för rev 8 är FDCL1000500X00SE0; 4873805 är det äldre numret.
  - Sidhänvisningar.
  - Verktygsförfarandet hänvisar nu till FVXR-bladet s. 3. FV-/FVRe-bladen säger bara att verktyget "förenklar inställningen".
  - Verktygets färg anges som "enligt produktfoto".
  - FV21:s art.nr anges som hämtat från Ahlsell/katalog.
- **Bilder:** dubblettbilden mma-fv-3 är borttagen. FVRe-koppel har fått FV21-fotot.
- **Status:** alla fem posterna är satta till `granskad: true`.

**B-41 (2026-11-05):** Fyra FV-ändringar:
- Det befintliga MMA FV-kortet får FV-bladet rev 8 (dec 2025).
- Nytt kort: äldre FV med bladet rev 4 (2017), där minsta kv är 0,01.
- Nytt kort: FVXR.
- Nytt kort: FVRe-koppel.

kv-sektionen för FV-korten visar en verktygstabell: verktyg, färg, art.nr, att skalan läses direkt i kv, och kv-intervall per DN enligt bladet. Någon tabell från varv till kv finns inte, eftersom bladen bara har ett diagram och verktygets skala redan visar kv.

**B-40 (2026-11-05):** MMA FV-ventilerna har ingen skala på själva ventilen. Förinställningen görs med ett verktyg vars urtavla är märkt i kv:
- FV5 (svart, art 4873805) för FVR/FVV/FVAV.
- FV21 (grön, art 4873821) för FVRe.
- FV8 (röd, art 4873808) för FVXR.

Varje FV-ventil får ett eget kort. I ventilvyn visas rätt verktyg med namn, färg och art.nr, ett foto på verktyget och produktbladet. Verktygen får inga egna kort.

**B-39 (2026-11-03):** Den externa faktakollen ("Faktakoll kv-tabeller – Ventiler", 2026-11-03) rättas in, enligt användarens beslut. Faktakollen fann att alla kv-värden stämmer med produktbladen.
- **Två ändrade värden:**
  - Herz TS-90-kv insats E: 0,56 → 0,5, som är det tryckta värdet. Noteringen säger att PDF:ens textlager anger 0,56.
  - Danfoss RAVL RA-N 20 UK vid 3,5: 0,36 → 0,30, efter RA-N-databladet. Noteringen säger att servicehandboken anger 0,36.
- **Nytt fabrikat:** Ventim 5950 ändras från IMI TA till fabrikat **Ventim**, med nytt id `ventim-5950`. Filerna har bytt namn.
- **Oventrop A/RF:** tabellen gäller art.nr 118 10–13 xx och 118 47/48 xx. En tabell för 118 00–04 xx och 118 45/46 xx har lagts till.
- **Övriga rättelser** gäller rubriker, kolumnnamn och noteringar för RA-IN, RA-FN, RA-N, RA-K-VB, VHS-UN 15, TRV-2S, Eclipse, Calypso exact, V2000VS, Flamingo FLA V2, Flex-koppel och AV 6.
- **Källhänvisningar** till filer som inte finns har rättats.

**B-38 (2026-11-02):** Granskningsresultat B-37: 0 avvikelser. 27 tabeller exakta → godkända. 19 tolkningsfall godkända enligt Claudes förslag med förtydligande noteringar (källor som säger emot sig själva, butikssida som källa, värden från diagrametiketter, kv för hela radiatorn m.m.). imi-ta-termostatoverdelar behålls trots samma värden som 4340/4360/4361 (TA-märkt). Evoflow/Evoflow-koppel fick tabeller per varv. Alla 64 kv-tabeller är nu `granskad: true`. *Användarens val: "Ja, godkänn alla".*

**B-37 (2026-11-02):** De 46 nya kv-tabellerna granskas på samma sätt som i B-27: oberoende kontroll siffra för siffra mot produktbladet via Sonnet-agenter. Exakt överensstämmelse → `granskad: true`. Avvikelser och tolkningsfrågor tas upp med användaren en i taget. *Användarens val.*

**B-36 (2026-11-02):** Alla 54 nya kandidater i docs/KANDIDATER.md läggs in i galleriet (dubletterna mma-fv, mma-fvi, danfoss-ra-n-inlodning hoppas över). kv-tabeller läses ut där bladet har tabell (eller fast kv), alla `granskad: false`. Poster med bara diagram eller utan kv visar "kv-tabell saknas – läs av i produktbladet". *Användarens val (alternativ 1).*

**B-35 (2026-11-02):** Märkesflikar: en andra flikrad under kategoriflikarna ("Alla märken" + ett märke per flik, svepbar i sidled på mobil). Kategori och märke kombineras som filter. Närbesläktade märken delar flik: **IMI** (TA + Heimeier) och **MMA/Purmo**. Flikarna genereras från `fabrikat` i ventiler.json. *Användarens val (alternativ 1, slå ihop).*

**B-34 (2026-11-02):** Märken som ska med i kompletteringen: Danfoss, MMA, Purmo, IMI Hydronic (TA, Heimeier), Honeywell (finns redan), samt **Divello, Herz och Oventrop**. AGA, Giacomini och Caleffi tas inte med. *Användarens val efter marknadskartläggning (underlag: docs/MARKNAD.md).*

**B-33 (2026-11-02):** Galleriet ska kompletteras med radiatorventiler (inkl. konvektorventiler och ventilinsatser) som saknas – både aktuella och gamla/utgångna modeller. Krav per post: namnet måste med; bild ska i första hand hittas (annars "Bild saknas" och bild läggs till i efterhand); produktblad och kv-tabell när det finns. Termostathuvuden räknas inte som egna poster. *Användarens önskemål.*

**B-32 (2026-11-02):** Appen används främst i telefoner. Eftersom iPhone/Android saknar Arial Narrow laddas webbtypsnittet **Archivo Narrow** (Google Fonts, 400/700) för kv-tabellen, så att alla telefoner får samma smala tabell. Arial Narrow ligger kvar som reserv. *Användarens val: "det som funkar överallt".*

**B-31 (2026-11-02):** kv-tabellen visas i Arial Narrow 10 pt med tätare celler (reserv: Roboto Condensed / `font-stretch: condensed` på mobiler utan Arial Narrow). *Användarens önskemål.*

**B-30 (2026-11-02):** Ingen inloggning – appen är öppen för alla som har länken. Streamlit och Cloudflare Access avfärdade. *Användarens val.*

**B-29 (2026-11-02):** Repot görs **publikt** så att GitHub Pages fungerar på gratisplanen (privat repo kräver uppgradering). Pages publiceras från `main` / root till https://maishayrapetian-lab.github.io/Ventiler/. *Användarens val (alternativ 1 av: publikt repo, GitHub Pro, annan hosting).*

**B-28 (2026-11-02):** MMA FV får ingen kv-tabell – användaren valde att hoppa över den.

**B-27 (2026-11-02):** Resterande 11 ventiler granskas av Claude (oberoende kontroll siffra för siffra mot PDF:en, via Sonnet-agenter). Exakt överensstämmelse → godkänd. Avvikelser och tolkningsfrågor tas upp med användaren en i taget. *Användarens val – ont om tid för egen granskning.*

## Intervju – frågor och svar

1. **Vad är syftet med webbsidan?** → Intern app (för eget/teamets bruk, t.ex. registrera eller hålla koll på ventiler).
2. **Vad ska appen främst hjälpa till med?** → "Kunna hitta rätt produktblad från att identifiera på plats, sen trycka på bilden med samma ventil för att produktbladet ska dyka upp."
3. **Hur ser materialet ut idag?** → Har PDF:er och bilder.
4. **Hur många ventiler/produktblad?** → 20–100.
5. **Hur dela in galleriet?** → "Det är endast radiatorventiler och reglerventiler."
6. **Hur nås appen på plats?** → GitHub Pages.
7. **Vad händer vid tryck på en bild?** → PDF inbäddad i appen.
8. **Text under bilderna?** → Fabrikat + modell.
9. **Hur läggs nya ventiler till?** → Be Claude.
10. **Namn på andra fliken?** → Reglerventiler.
11. **Hur få fram kv-värdet?** → kv-tabell + PDF (ingen beräkning).
12. **Hur säkra utlästa kv-tabeller?** → Visa direkt, märkta som ogranskade tills godkända.
13. **TA Trim – vilken flik?** → Radiatorventiler.
14. **PDF:er utan bild (Siemens VD, Purmo-katalog)?** → Båda med.
15. **MMA FV utan produktblad?** → Egen post, bara bild.
16. **Flamingo vit – vilket blad?** → FLA V2-bladet.
17. **Flera bilder per ventil?** → Ett kort per ventil, övriga bilder i ventilvyn.
18. **MMA FV – vilken flik?** → Radiatorventiler.
