<p align="center">
  <img src="docs/logo.png" width="128" alt="Zapny Alarm Card">
</p>

<h1 align="center">Zapny Alarm Card</h1>

<p align="center">
  <a href="README.md">English</a> · Slovensky · <a href="https://zapny.eu">zapny.eu</a>
</p>

<p align="center">
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img src="https://img.shields.io/badge/Marketplace-Custom-orange.svg" alt="Marketplace: custom repository"></a>
  <a href="https://github.com/zapny-ha/zapny-alarm-card/releases"><img src="https://img.shields.io/github/v/release/zapny-ha/zapny-alarm-card" alt="Release"></a>
</p>

**Zapny Alarm Card** je karta dashboardu Home Assistantu pre entity `alarm_control_panel`. Má klávesnicu, ktorej vzhľad vieš meniť (Zapny, Jablotron, Inim, Ring, LCD, retro ciferník), stavy zabezpečenia a alarmu ukazuje textom aj ikonou a v odistenom stave ponúka panic tlačidlo, ktoré treba podržať. Súčasť rodiny [Zapny](https://zapny.eu): malé, spoľahlivé doplnky pre Home Assistant.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/card-light.png">
  <img src="docs/screenshots/card-dark.png" width="404" alt="Zapny Alarm Card, disarmed">
</picture>

> [!WARNING]
> Skorá verzia. Karta iba posiela príkazy tvojej entite alarmu a nenahrádza certifikovaný zabezpečovací systém. Panic tlačidlo a režimy si najprv vyskúšaj s vlastným alarmom. Kód sa zadáva na dashboarde, preto kartu ukazuj len ľuďom, ktorým veríš.

## Inštalácia

Vyžaduje Home Assistant 2025.7 alebo novší.

1. Otvor **Nastavenia → Marketplace**, vyber **Pridať z odkazu** a vlož `https://github.com/zapny-ha/zapny-alarm-card`.
2. Nainštaluj **Zapny Alarm Card** a obnov stránku v prehliadači.
3. Uprav dashboard, vyber **Pridať kartu** a použi `type: custom:zapny-alarm-card`.

V Home Assistante 2026.10 a staršom pridaj ten istý odkaz v HACS cez **Vlastné repozitáre**, typ **Dashboard**.

Pri ručnej inštalácii skopíruj `dist/zapny-alarm-card.js` do `/config/www/` a pridaj `/local/zapny-alarm-card.js` ako zdroj typu JavaScript module.

## Konfigurácia

Všetky voľby sú vo vizuálnom editore (**Upraviť kartu**), YAML netreba. Voľby vzhľadu vieš meniť aj priamo v karte ikonou ozubeného kolieska, ale iba keď je alarm odistený; zmeny sa ukladajú v prehliadači a **Copy YAML** ich exportuje.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/editor-light.png">
  <img src="docs/screenshots/editor-dark.png" width="700" alt="Vizuálny editor vedľa karty">
</picture>

| Voľba | Predvolené | Popis |
|---|---|---|
| `entity` | povinné | Entita `alarm_control_panel` (Alarmo, Konnected, manuálny alarm, ...). |
| `name` | názov entity | Názov karty. |
| `show_name` | `true` | `false` skryje text názvu (logo ostane). |
| `preset` | `zapny` | Vzhľad klávesnice: `zapny`, `default`, `jablotron`, `inim`, `ring`, `lcd`, `retro_dial`. |
| `theme` | `auto` | `auto` sleduje tému Home Assistantu, alebo vynúť `dark` / `light`. |
| `modes` | všetky podporované | Tlačidlá režimov v poradí: `arm_away`, `arm_home`, `arm_night`, `arm_vacation`, `arm_custom_bypass`. Zobrazia sa len režimy, ktoré entita podporuje. `states` je alias. |
| `logo` | `none` | `zapny`, `alarmo`, `konnected`, `homeassistant`, `custom` alebo cesta k obrázku. |
| `logo_url` | | Obrázok pre `logo: custom`. |
| `layout` | `vertical` | `vertical`, `horizontal` (displej vľavo, klávesnica vpravo) alebo `auto` (vodorovne, keď je karta široká). |
| `horizontal_min_width` | `520` | Šírka v px, pri ktorej `layout: auto` prepne. |
| `width` / `max_width` | celá šírka | Šírka karty: číslo (px) alebo CSS dĺžka, napr. `80%`. Hodí sa v panel móde. |
| `align` | `center` | `left`, `center` alebo `right`, keď je karta užšia ako jej bunka. |
| `fill` | `false` | `true` roztiahne klávesnicu na celú šírku karty. |
| `key_size` | podľa presetu | Veľkosť kláves v px (pre dotyk min. 44). |
| `key_width` | `key_size` | Šírka kláves v px, na vodorovné roztiahnutie. |
| `key_gap` | podľa presetu | Medzera medzi klávesmi v px. |
| `digit_size` | podľa presetu | Veľkosť číslic v px. |
| `key_radius` | podľa presetu | Zaoblenie kláves, 0 až 50. |
| `colors` | | `background`, `key`, `key_text`, `accent`, `display` (ľubovoľná CSS farba). |
| `panic` | `disarmed` | Kedy zobraziť panic tlačidlo: `disarmed`, `always` alebo `never`. |
| `panic_hold_ms` | `1200` | Ako dlho treba panic tlačidlo držať. |
| `siren_entity` | | Entita `siren.*` alebo `switch.*`, ktorú panic tlačidlo zapne (pozri [Panic tlačidlo](#panic-tlačidlo-a-siréna)). |
| `panic_action` | `auto` | `auto`, `trigger` (alarm_trigger), `siren` alebo `both`. |
| `settings` | `true` | Povoliť nastavenia v karte (ikona ozubeného kolieska), keď je alarm odistený. |
| `language` | `auto` | Jazyk karty: `auto` (podľa Home Assistantu), `en`, `sk`, `cs`, `de`, `pl`. Chýbajúce texty sa berú z angličtiny. |
| `code` | | Pevný kód posielaný s každým príkazom. Neodporúča sa, je vidno v konfigurácii dashboardu. |

Príklad:

```yaml
type: custom:zapny-alarm-card
entity: alarm_control_panel.home_alarm
preset: zapny
modes: [arm_away, arm_home]
logo: zapny
layout: auto
width: 600
```

Tlačidlá režimov sa riadia tým, čo entita alarmu hlási v `supported_features`, takže alarm bez nočného režimu ho nikdy neukáže.

## Panic tlačidlo a siréna

Panic tlačidlo treba podržať `panic_hold_ms` (predvolene 1,2 s) a zobrazuje sa pri odistenom alarme (`panic: always` ho ukáže v každom stave). Čo robí:

- **Bez `siren_entity`** volá `alarm_control_panel.alarm_trigger` na entite alarmu. Tlačidlo sa ukáže, iba keď entita hlási vlastnosť `TRIGGER`; inak nie je čo volať.
- **So `siren_entity`** (entita `siren.*` alebo `switch.*`) zapne sirénu cez `homeassistant.turn_on` a zavolá aj `alarm_trigger`, ak ho alarm podporuje. Cez `panic_action` vyberieš: `siren` (len siréna), `trigger` (len alarm) alebo `both`.
- Kým je siréna zapnutá a alarm odistený, objaví sa tlačidlo **Vypnúť sirénu**. Karta nevie, kedy sirénu zapnutú priamo vypnúť, preto jej nastav trvanie alebo automatizáciu, ktorá ju vypne.
- Ak zlyhajú všetky volania (napr. entita nepodporuje `alarm_trigger`), tlačidlo ukáže „Panic zlyhal" a chyba je v konzole prehliadača.

**Alarmo** (overené v zdrojovom kóde): entity oblastí podporujú `alarm_trigger`; spustí alarm hneď, preskočí vstupné oneskorenie, ignoruje kód a funguje aj pri odistenom alarme (čas trvania je najdlhší z povolených režimov, alebo kým alarm neodistíš, ak je 0). Alarmo samo sirénu nevlastní: zaznie, len ak nastavíš akciu pre udalosť spustenia v Alarmo, alebo tu nastavíš `siren_entity`. Hlavná (master) entita Alarma nehlási žiadne vlastnosti, takže `alarm_trigger` na nej nie je dostupný; nasmeruj kartu na entitu oblasti.

**Manuálny alarm Home Assistantu**: `alarm_trigger` vyžaduje kód, ak nie je nastavené `code_trigger_required: false` (podľa dokumentácie Home Assistantu, tu neskúšané). Nastav to, alebo použi `siren_entity`, alebo nastav `code` na karte (neodporúča sa).

**Konnected**: neoverené. Pokiaľ viem, Konnected samotný entitu `alarm_control_panel` neposkytuje (robí to Alarmo alebo manuálny alarm) a jeho výstup na sirénu je entita `switch.*`, ktorú `siren_entity` akceptuje. Over si to vo svojom nastavení.

## Jazyky

`language: auto` sleduje jazyk Home Assistantu. Nastav `language: sk` (alebo `en`, `cs`, `de`, `pl`), ak chceš jazyk vynútiť; rovnakú voľbu ponúka ozubené koleso na karte aj vizuálny editor. Samotný editor vždy sleduje jazyk Home Assistantu. Čeština, nemčina a poľština sú prvé návrhy a môžu potrebovať kontrolu rodeným hovorcom.

Nový jazyk pridáš tak, že skopíruješ blok `EN` v `tools/i18n_source.py`, preložíš hodnoty, pridáš ho do `LANGS` a spustíš `python3 tools/build_i18n.py`; `npm test` kontroluje, že každý jazyk má všetky kľúče. Funguje aj skratka v prehliadači: `window.ZAPNY_ALARM_I18N.xx = {_name: "...", ...}` pred načítaním karty (chýbajúce kľúče sa berú z angličtiny).

## Vzhľad

Predvolený preset `zapny` berie farby z témy Home Assistantu a pridáva len jantárový akcent Zapny (`zapny-theme-accent` v téme ho zmení). Stav je vždy ikona a text, nikdy len farba, a nepretržité animácie sa vypnú, keď systém žiada obmedzený pohyb. Ostatné presety sú inšpirované známymi klávesnicami, nie sú to kópie.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/mobile-light.png">
  <img src="docs/screenshots/mobile-dark.png" width="300" alt="Zapny Alarm Card na mobile">
</picture>

Interaktívne demo so všetkými presetmi a simulovaným alarmom je v `demo/index.html`.

## Logá

Voliteľné logo môže byť `zapny`, `alarmo`, `konnected` alebo `homeassistant`. Sú to ochranné známky ich vlastníkov, použité len na označenie platformy; zdroje sú v `dist/logos/README.md`. Súbory loga Zapny sú v `brand/`.

## Podpora

- Chyby a nápady: [Issues](https://github.com/zapny-ha/zapny-alarm-card/issues)
- Pri hlásení uveď verziu Home Assistantu, verziu karty a log z konzoly prehliadača.
- Dokumentácia a novinky: [zapny.eu](https://zapny.eu)

## Licencia

MIT, pozri [LICENSE](LICENSE).

---
<sub>Zapny je nezávislý projekt a nie je spojený s Home Assistant, Nabu Casa, Alarmo, Konnected, Jablotron, Inim ani Ring.</sub>
