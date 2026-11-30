# Plan – Esmeralda Hagelberg Portfolio

Startsidan byggs i HTML + vanlig CSS (lite JavaScript bara för mobilmenyn) utifrån Figma:
https://www.figma.com/design/dQXAzvdgABbR16IFNcigtt/EsmeraldaHagelberg_Portfolio?node-id=7-3

Två designer finns: **desktop 1440px** och **mobil 375px**. Mellan dem skalar layouten flytande.

## Beslut (från frågorna)

| Fråga | Beslut |
|---|---|
| Omfattning | Bara startsidan. Länkar till projekt/Om mig pekar på `#` tills undersidorna är designade. |
| Repo | Skapas lokalt nu, pushas till GitHub när kontot är kopplat. |
| Mobilmeny | Följer Figma-komponenten *Navigation / Mobile / Open=True* (rosa panel, stora länkar, X-ikon). |
| Innehållsskillnader | Samma innehåll på båda: Education, Indesign (ingen After Effects), Instagram + Linkedin – nu även uppdaterat i Figma. |
| Projektkort (uppifrån) | Spår, Populär, Aja Baja Cancer, Essave – namnet visas i hover-läget (desktop) och under bilden (mobil). |
| Bilder på mobil | Exakt som mobil-Figma: trappbilden fyra gånger. |
| Menyns logik | Liten JavaScript-fil (aria-expanded, Esc stänger). |
| Bredare än 1440px | Innehållet stannar vid 1440px och centreras, bakgrunder går kant i kant. |
| Hero-bild | Exporterad från Figma (desktop + mobil) med överlägget inbakat. |
| Telefonnummer på mobil | Centrerat (uppdaterat i Figma). |
| Kontaktlänkar | instagram.com/esmehagel, linkedin.com/in/esmhag – båda visas på desktop och mobil. |

## Designtokens (från Figma)

- **Färger:** bakgrund `#f8f2f5`, text `#08083a`, hot pink `#ed369e`, bubble gum `#ffcfd2`, bildöverlägg `#08083a66`
- **Typsnitt:** Anton (stora rubriker), Inter 400/500/700 (övrigt)
- **Storlekar desktop:** big heading 200px, link-lg 48px, big text 48px, subheading 32px, body 24px, link-sm 24px
- **Grid:** 12 kolumner, 32px marginal, 32px gap, hörnradie 8px
- **Knapp:** padding 20px, gap 20px

## Filstruktur

```
index.html
css/
  reset.css       – minimal reset
  tokens.css      – CSS-variabler (färger, typsnitt, storlekar, spacing)
  style.css       – layout och sektioner
js/
  menu.js         – öppna/stäng mobilmenyn
assets/
  images/         – exporterade bilder från Figma
  icons/          – pil, X/stäng
```

## Steg (en commit per steg)

Status: steg 1–9 klara. Steg 10 pågår: Om mig, Populär, Aja Baja Cancer och Essave klara; Spår väntar på design. Sajten är redan publicerad på https://esmhag.github.io/portfolio/ och uppdateras vid varje push.

1. **Grund & tokens** – mappstruktur, `index.html`-skelett med semantiska sektioner, reset, CSS-variabler, Google Fonts (Anton + Inter), exportera alla bilder och ikoner från Figma.
2. **Navigation** – desktop-nav (namn vänster, Projects/About/Contact höger) och mobil-nav med "Meny" → öppen panel + `menu.js`. Länkarnas hover-läge enligt komponenten *Link*.
3. **Header/hero** – bakgrundsbild med överlägg, "Esmeralda Hagelberg", PORTFOLIO i Anton, "Digital Designer based in Gothenburg" i bubble gum.
4. **Projects Grid** – "A selection of my work", stor bild / två bilder bredvid varandra / stor bild på desktop, en kolumn på mobil; hover-läge med projektnamn + pil.
5. **About me** – text, "Read more"-knapp med pil (inkl. hover-läge), porträtt; bild överst på mobil.
6. **Kompetenser** – tre kolumner på desktop (rubrik, Tools, Education), staplat på mobil.
7. **Contact** – CONTACT ME i Anton, e-post (mailto), telefon (tel), Instagram + Linkedin.
8. **Responsivitet mellan brytpunkterna** – flytande typografi med `clamp()`, kontroll vid 375, 768, 1024, 1440 och bredare skärmar.
9. **Pixeljämförelse & finputs** – jämför mot Figma-skärmdumpar vid 375 och 1440, justera avstånd/storlekar, tillgänglighet (alt-texter, fokusmarkering, kontrast), validera HTML/CSS.
10. **Undersidor** – byggs när de är designade i Figma: *Om mig* (`om-mig.html`) och projektsidorna *Spår*, *Populär*, *Aja Baja Cancer* och *Essave*. Varje sida återanvänder navigation, footer/kontakt och tokens från startsidan; nya komponenter (t.ex. *Text Section*, *Gallery Slider*, *Link Wide* som redan finns i Components) läggs i `style.css`. Länkarna på startsidan kopplas om från `#` till respektive sida. En commit per sida.
11. **Publicering** – pusha till GitHub (och ev. GitHub Pages) när kontot är kopplat – sist, när allt (även undersidorna) är helt klart.

## Öppna punkter

- Spår är inte designad än – länkarna till den pekar på # tills dess.
- Populär har platshållartext (lorem ipsum) och underrubriken "Arbetet" – byts när riktig text finns.
