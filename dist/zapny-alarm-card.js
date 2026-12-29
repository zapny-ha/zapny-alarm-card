/*!
 * Zapny Alarm Card
 * Lovelace card for alarm_control_panel entities with switchable keypad presets.
 * Part of the ZAPNY family of integrations and cards.
 * https://github.com/zapny-ha/zapny-alarm-card
 */
const CARD_VERSION = "0.2.0";

/* ------------------------------------------------------------------ */
/* Translations                                                        */
/* ------------------------------------------------------------------ */
const I18N = {
  en: {
    "_name": "English",
    "disarmed": "Disarmed",
    "armed_home": "Armed home",
    "armed_away": "Armed away",
    "armed_night": "Armed night",
    "armed_vacation": "Armed vacation",
    "armed_custom_bypass": "Armed custom",
    "pending": "Entry delay",
    "arming": "Arming…",
    "disarming": "Disarming…",
    "triggered": "Alarm",
    "unavailable": "Unavailable",
    "unknown": "Unknown",
    "arm_home": "Home",
    "arm_away": "Away",
    "arm_night": "Night",
    "arm_vacation": "Vacation",
    "arm_custom_bypass": "Custom",
    "disarm": "Disarm",
    "code": "Code",
    "panic": "Panic",
    "panic_hold": "Hold to sound the siren",
    "panic_sent": "Siren triggered",
    "panic_failed": "Panic failed",
    "siren_off": "Siren off",
    "settings": "Settings",
    "preset": "Keypad style",
    "theme": "Theme",
    "auto": "Auto",
    "dark": "Dark",
    "light": "Light",
    "key_size": "Key size",
    "key_gap": "Key spacing",
    "digit_size": "Digit size",
    "key_radius": "Key roundness",
    "colors": "Colors",
    "reset": "Reset",
    "copy_yaml": "Copy YAML",
    "copied": "Copied",
    "close": "Close",
    "background": "Background",
    "key": "Key",
    "key_text": "Digits",
    "accent": "Accent",
    "display": "Display",
    "modes": "Arm modes",
    "clear": "Clear",
    "delete": "Delete last digit",
    "show_name": "Show card name",
    "card_width": "Card width (0 = auto)",
    "align": "Alignment",
    "align_left": "Left",
    "align_center": "Center",
    "align_right": "Right",
    "layout": "Layout",
    "layout_vertical": "Vertical",
    "layout_horizontal": "Horizontal (wide)",
    "layout_auto": "Auto (by width)",
    "fill": "Stretch keypad to full width",
    "key_width": "Key width",
    "language": "Card language",
    "language_auto": "Auto (Home Assistant)",
    "sec_basic": "Basics",
    "sec_look": "Look",
    "sec_layout": "Layout and size",
    "sec_behavior": "Behavior",
    "entity": "Alarm entity",
    "siren_entity": "Siren entity",
    "name": "Name",
    "logo": "Logo",
    "logo_url": "Logo image URL",
    "logo_none": "No logo",
    "logo_custom": "Custom image",
    "panic_mode": "Panic button",
    "panic_disarmed": "Only when disarmed",
    "panic_always": "Always",
    "panic_never": "Never",
    "panic_hold_ms": "Panic hold time (ms)",
    "settings_allow": "Allow settings in the card (gear icon)",
    "code_fixed": "Fixed code (not recommended)",
    "max_width": "Max width (0 = none)",
    "horizontal_min_width": "Horizontal from width (px)",
    "reset_look": "Reset look",
    "modes_hint": "Only modes the entity supports are shown.",
    "siren_hint": "Optional. With a siren, the panic button turns it on and also triggers the alarm when the entity supports it.",
    "code_hint": "The code is stored in the dashboard configuration in plain text.",
    "panic_action": "Panic action",
    "panic_action_auto": "Auto",
    "panic_action_trigger": "Trigger the alarm",
    "panic_action_siren": "Turn on the siren",
    "panic_action_both": "Siren and alarm",
    "none": "None"
  },
  sk: {
    "_name": "Slovenčina",
    "disarmed": "Odistený",
    "armed_home": "Zabezpečený doma",
    "armed_away": "Zabezpečený – preč",
    "armed_night": "Nočný režim",
    "armed_vacation": "Dovolenka",
    "armed_custom_bypass": "Vlastný režim",
    "pending": "Vstupné oneskorenie",
    "arming": "Zabezpečujem…",
    "disarming": "Odisťujem…",
    "triggered": "Alarm",
    "unavailable": "Nedostupný",
    "unknown": "Neznámy",
    "arm_home": "Doma",
    "arm_away": "Preč",
    "arm_night": "Noc",
    "arm_vacation": "Dovolenka",
    "arm_custom_bypass": "Vlastný",
    "disarm": "Odistiť",
    "code": "Kód",
    "panic": "Panic",
    "panic_hold": "Podrž pre spustenie sirény",
    "panic_sent": "Siréna spustená",
    "panic_failed": "Panic zlyhal",
    "siren_off": "Vypnúť sirénu",
    "settings": "Nastavenia",
    "preset": "Štýl klávesnice",
    "theme": "Téma",
    "auto": "Auto",
    "dark": "Tmavá",
    "light": "Svetlá",
    "key_size": "Veľkosť kláves",
    "key_gap": "Vzdialenosť kláves",
    "digit_size": "Veľkosť číslic",
    "key_radius": "Zaoblenie kláves",
    "colors": "Farby",
    "reset": "Obnoviť",
    "copy_yaml": "Kopírovať YAML",
    "copied": "Skopírované",
    "close": "Zavrieť",
    "background": "Pozadie",
    "key": "Kláves",
    "key_text": "Číslice",
    "accent": "Akcent",
    "display": "Displej",
    "modes": "Režimy",
    "clear": "Vymazať",
    "delete": "Zmazať poslednú číslicu",
    "show_name": "Zobraziť názov karty",
    "card_width": "Šírka karty (0 = auto)",
    "align": "Zarovnanie",
    "align_left": "Vľavo",
    "align_center": "Na stred",
    "align_right": "Vpravo",
    "layout": "Rozloženie",
    "layout_vertical": "Zvislé",
    "layout_horizontal": "Vodorovné (na šírku)",
    "layout_auto": "Auto (podľa šírky)",
    "fill": "Roztiahnuť klávesnicu na celú šírku",
    "key_width": "Šírka kláves",
    "language": "Jazyk karty",
    "language_auto": "Auto (Home Assistant)",
    "sec_basic": "Základ",
    "sec_look": "Vzhľad",
    "sec_layout": "Rozloženie a veľkosť",
    "sec_behavior": "Správanie",
    "entity": "Entita alarmu",
    "siren_entity": "Entita sirény",
    "name": "Názov",
    "logo": "Logo",
    "logo_url": "URL obrázka loga",
    "logo_none": "Bez loga",
    "logo_custom": "Vlastný obrázok",
    "panic_mode": "Panic tlačidlo",
    "panic_disarmed": "Iba keď je odistený",
    "panic_always": "Vždy",
    "panic_never": "Nikdy",
    "panic_hold_ms": "Čas podržania panic (ms)",
    "settings_allow": "Povoliť nastavenia v karte (ikona kolieska)",
    "code_fixed": "Pevný kód (neodporúča sa)",
    "max_width": "Max. šírka (0 = bez limitu)",
    "horizontal_min_width": "Vodorovne od šírky (px)",
    "reset_look": "Obnoviť vzhľad",
    "modes_hint": "Zobrazia sa len režimy, ktoré entita podporuje.",
    "siren_hint": "Voliteľné. So sirénou ju panic tlačidlo zapne a spustí aj alarm, ak to entita podporuje.",
    "code_hint": "Kód sa ukladá v konfigurácii dashboardu ako čistý text.",
    "panic_action": "Akcia panic",
    "panic_action_auto": "Auto",
    "panic_action_trigger": "Spustiť alarm",
    "panic_action_siren": "Zapnúť sirénu",
    "panic_action_both": "Siréna aj alarm",
    "none": "Žiadna"
  },
  cs: {
    "_name": "Čeština",
    "disarmed": "Odjištěno",
    "armed_home": "Zajištěno doma",
    "armed_away": "Zajištěno – pryč",
    "armed_night": "Noční režim",
    "armed_vacation": "Dovolená",
    "armed_custom_bypass": "Vlastní režim",
    "pending": "Vstupní zpoždění",
    "arming": "Zajišťuji…",
    "disarming": "Odjišťuji…",
    "triggered": "Alarm",
    "unavailable": "Nedostupný",
    "unknown": "Neznámý",
    "arm_home": "Doma",
    "arm_away": "Pryč",
    "arm_night": "Noc",
    "arm_vacation": "Dovolená",
    "arm_custom_bypass": "Vlastní",
    "disarm": "Odjistit",
    "code": "Kód",
    "panic": "Panic",
    "panic_hold": "Podrž pro spuštění sirény",
    "panic_sent": "Siréna spuštěna",
    "panic_failed": "Panic selhal",
    "siren_off": "Vypnout sirénu",
    "settings": "Nastavení",
    "preset": "Styl klávesnice",
    "theme": "Motiv",
    "auto": "Auto",
    "dark": "Tmavý",
    "light": "Světlý",
    "key_size": "Velikost kláves",
    "key_gap": "Rozestup kláves",
    "digit_size": "Velikost číslic",
    "key_radius": "Zaoblení kláves",
    "colors": "Barvy",
    "reset": "Obnovit",
    "copy_yaml": "Kopírovat YAML",
    "copied": "Zkopírováno",
    "close": "Zavřít",
    "background": "Pozadí",
    "key": "Klávesa",
    "key_text": "Číslice",
    "accent": "Akcent",
    "display": "Displej",
    "modes": "Režimy",
    "clear": "Vymazat",
    "delete": "Smazat poslední číslici",
    "show_name": "Zobrazit název karty",
    "card_width": "Šířka karty (0 = auto)",
    "align": "Zarovnání",
    "align_left": "Vlevo",
    "align_center": "Na střed",
    "align_right": "Vpravo",
    "layout": "Rozložení",
    "layout_vertical": "Svislé",
    "layout_horizontal": "Vodorovné (naležato)",
    "layout_auto": "Auto (podle šířky)",
    "fill": "Roztáhnout klávesnici na celou šířku",
    "key_width": "Šířka kláves",
    "language": "Jazyk karty",
    "language_auto": "Auto (Home Assistant)",
    "sec_basic": "Základ",
    "sec_look": "Vzhled",
    "sec_layout": "Rozložení a velikost",
    "sec_behavior": "Chování",
    "entity": "Entita alarmu",
    "siren_entity": "Entita sirény",
    "name": "Název",
    "logo": "Logo",
    "logo_url": "URL obrázku loga",
    "logo_none": "Bez loga",
    "logo_custom": "Vlastní obrázek",
    "panic_mode": "Tlačítko panic",
    "panic_disarmed": "Jen když je odjištěno",
    "panic_always": "Vždy",
    "panic_never": "Nikdy",
    "panic_hold_ms": "Doba podržení panic (ms)",
    "settings_allow": "Povolit nastavení v kartě (ikona ozubeného kola)",
    "code_fixed": "Pevný kód (nedoporučuje se)",
    "max_width": "Max. šířka (0 = bez limitu)",
    "horizontal_min_width": "Vodorovně od šířky (px)",
    "reset_look": "Obnovit vzhled",
    "modes_hint": "Zobrazí se jen režimy, které entita podporuje.",
    "siren_hint": "Volitelné. Se sirénou ji tlačítko panic zapne a spustí i alarm, pokud to entita podporuje.",
    "code_hint": "Kód se ukládá v konfiguraci dashboardu jako prostý text.",
    "panic_action": "Akce panic",
    "panic_action_auto": "Auto",
    "panic_action_trigger": "Spustit alarm",
    "panic_action_siren": "Zapnout sirénu",
    "panic_action_both": "Siréna i alarm",
    "none": "Žádná"
  },
  de: {
    "_name": "Deutsch",
    "disarmed": "Unscharf",
    "armed_home": "Scharf (Zuhause)",
    "armed_away": "Scharf (Abwesend)",
    "armed_night": "Scharf (Nacht)",
    "armed_vacation": "Scharf (Urlaub)",
    "armed_custom_bypass": "Scharf (Benutzerdefiniert)",
    "pending": "Eingangsverzögerung",
    "arming": "Wird scharf…",
    "disarming": "Wird unscharf…",
    "triggered": "Alarm",
    "unavailable": "Nicht verfügbar",
    "unknown": "Unbekannt",
    "arm_home": "Zuhause",
    "arm_away": "Abwesend",
    "arm_night": "Nacht",
    "arm_vacation": "Urlaub",
    "arm_custom_bypass": "Benutzerdef.",
    "disarm": "Unscharf schalten",
    "code": "Code",
    "panic": "Panik",
    "panic_hold": "Gedrückt halten, um die Sirene auszulösen",
    "panic_sent": "Sirene ausgelöst",
    "panic_failed": "Panik fehlgeschlagen",
    "siren_off": "Sirene aus",
    "settings": "Einstellungen",
    "preset": "Tastaturstil",
    "theme": "Design",
    "auto": "Auto",
    "dark": "Dunkel",
    "light": "Hell",
    "key_size": "Tastengröße",
    "key_gap": "Tastenabstand",
    "digit_size": "Ziffergröße",
    "key_radius": "Tastenrundung",
    "colors": "Farben",
    "reset": "Zurücksetzen",
    "copy_yaml": "YAML kopieren",
    "copied": "Kopiert",
    "close": "Schließen",
    "background": "Hintergrund",
    "key": "Taste",
    "key_text": "Ziffern",
    "accent": "Akzent",
    "display": "Anzeige",
    "modes": "Scharfschaltmodi",
    "clear": "Löschen",
    "delete": "Letzte Ziffer löschen",
    "show_name": "Kartennamen anzeigen",
    "card_width": "Kartenbreite (0 = auto)",
    "align": "Ausrichtung",
    "align_left": "Links",
    "align_center": "Zentriert",
    "align_right": "Rechts",
    "layout": "Layout",
    "layout_vertical": "Vertikal",
    "layout_horizontal": "Horizontal (breit)",
    "layout_auto": "Auto (nach Breite)",
    "fill": "Tastatur auf volle Breite strecken",
    "key_width": "Tastenbreite",
    "language": "Kartensprache",
    "language_auto": "Auto (Home Assistant)",
    "sec_basic": "Grundlagen",
    "sec_look": "Aussehen",
    "sec_layout": "Layout und Größe",
    "sec_behavior": "Verhalten",
    "entity": "Alarm-Entität",
    "siren_entity": "Sirenen-Entität",
    "name": "Name",
    "logo": "Logo",
    "logo_url": "Logo-Bild-URL",
    "logo_none": "Kein Logo",
    "logo_custom": "Eigenes Bild",
    "panic_mode": "Panik-Taste",
    "panic_disarmed": "Nur wenn unscharf",
    "panic_always": "Immer",
    "panic_never": "Nie",
    "panic_hold_ms": "Haltezeit Panik (ms)",
    "settings_allow": "Einstellungen in der Karte erlauben (Zahnrad)",
    "code_fixed": "Fester Code (nicht empfohlen)",
    "max_width": "Max. Breite (0 = keine)",
    "horizontal_min_width": "Horizontal ab Breite (px)",
    "reset_look": "Aussehen zurücksetzen",
    "modes_hint": "Es werden nur Modi angezeigt, die die Entität unterstützt.",
    "siren_hint": "Optional. Mit Sirene schaltet die Panik-Taste sie ein und löst auch den Alarm aus, wenn die Entität das unterstützt.",
    "code_hint": "Der Code wird im Klartext in der Dashboard-Konfiguration gespeichert.",
    "panic_action": "Panik-Aktion",
    "panic_action_auto": "Auto",
    "panic_action_trigger": "Alarm auslösen",
    "panic_action_siren": "Sirene einschalten",
    "panic_action_both": "Sirene und Alarm",
    "none": "Keine"
  },
  pl: {
    "_name": "Polski",
    "disarmed": "Rozbrojony",
    "armed_home": "Uzbrojony (dom)",
    "armed_away": "Uzbrojony (poza domem)",
    "armed_night": "Uzbrojony (noc)",
    "armed_vacation": "Uzbrojony (urlop)",
    "armed_custom_bypass": "Uzbrojony (własny)",
    "pending": "Opóźnienie wejścia",
    "arming": "Uzbrajanie…",
    "disarming": "Rozbrajanie…",
    "triggered": "Alarm",
    "unavailable": "Niedostępny",
    "unknown": "Nieznany",
    "arm_home": "Dom",
    "arm_away": "Poza domem",
    "arm_night": "Noc",
    "arm_vacation": "Urlop",
    "arm_custom_bypass": "Własny",
    "disarm": "Rozbrój",
    "code": "Kod",
    "panic": "Panika",
    "panic_hold": "Przytrzymaj, aby uruchomić syrenę",
    "panic_sent": "Syrena uruchomiona",
    "panic_failed": "Panika nie powiodła się",
    "siren_off": "Wyłącz syrenę",
    "settings": "Ustawienia",
    "preset": "Styl klawiatury",
    "theme": "Motyw",
    "auto": "Auto",
    "dark": "Ciemny",
    "light": "Jasny",
    "key_size": "Rozmiar klawiszy",
    "key_gap": "Odstęp klawiszy",
    "digit_size": "Rozmiar cyfr",
    "key_radius": "Zaokrąglenie klawiszy",
    "colors": "Kolory",
    "reset": "Resetuj",
    "copy_yaml": "Kopiuj YAML",
    "copied": "Skopiowano",
    "close": "Zamknij",
    "background": "Tło",
    "key": "Klawisz",
    "key_text": "Cyfry",
    "accent": "Akcent",
    "display": "Wyświetlacz",
    "modes": "Tryby uzbrajania",
    "clear": "Wyczyść",
    "delete": "Usuń ostatnią cyfrę",
    "show_name": "Pokaż nazwę karty",
    "card_width": "Szerokość karty (0 = auto)",
    "align": "Wyrównanie",
    "align_left": "Do lewej",
    "align_center": "Na środku",
    "align_right": "Do prawej",
    "layout": "Układ",
    "layout_vertical": "Pionowy",
    "layout_horizontal": "Poziomy (szeroki)",
    "layout_auto": "Auto (wg szerokości)",
    "fill": "Rozciągnij klawiaturę na całą szerokość",
    "key_width": "Szerokość klawiszy",
    "language": "Język karty",
    "language_auto": "Auto (Home Assistant)",
    "sec_basic": "Podstawy",
    "sec_look": "Wygląd",
    "sec_layout": "Układ i rozmiar",
    "sec_behavior": "Zachowanie",
    "entity": "Encja alarmu",
    "siren_entity": "Encja syreny",
    "name": "Nazwa",
    "logo": "Logo",
    "logo_url": "URL obrazu logo",
    "logo_none": "Bez logo",
    "logo_custom": "Własny obraz",
    "panic_mode": "Przycisk paniki",
    "panic_disarmed": "Tylko gdy rozbrojony",
    "panic_always": "Zawsze",
    "panic_never": "Nigdy",
    "panic_hold_ms": "Czas przytrzymania paniki (ms)",
    "settings_allow": "Zezwól na ustawienia w karcie (ikona koła zębatego)",
    "code_fixed": "Stały kod (niezalecane)",
    "max_width": "Maks. szerokość (0 = brak)",
    "horizontal_min_width": "Poziomo od szerokości (px)",
    "reset_look": "Resetuj wygląd",
    "modes_hint": "Wyświetlane są tylko tryby obsługiwane przez encję.",
    "siren_hint": "Opcjonalne. Z syreną przycisk paniki włącza ją i uruchamia też alarm, jeśli encja to obsługuje.",
    "code_hint": "Kod jest zapisany w konfiguracji dashboardu jako zwykły tekst.",
    "panic_action": "Akcja paniki",
    "panic_action_auto": "Auto",
    "panic_action_trigger": "Uruchom alarm",
    "panic_action_siren": "Włącz syrenę",
    "panic_action_both": "Syrena i alarm",
    "none": "Brak"
  },
};

/* ------------------------------------------------------------------ */
/* Presets                                                             */
/* ------------------------------------------------------------------ */
/* Every preset provides a dark and a light palette plus shape hints.   */
const PRESETS = {
  zapny: {
    label: "Zapny",
    layout: "grid", keyShape: "rect", modeLabels: {}, haTheme: true, onAccent: "#0F1B2D", zapnyStates: true,
    defaults: { key_size: 64, key_gap: 12, digit_size: 24, key_radius: 12 },
    /* Hard-coded hex values are Zapny brand tokens (navy / amber / paper); used only when the theme is forced to dark or light. */
    dark: { bg: "#0F1B2D", key: "#1A2A42", fg: "#F8FAFC", border: "#2B3B55", accent: "#FFB400", display: "#0A1322", displayFg: "#F8FAFC" },
    light: { bg: "#F8FAFC", key: "#FFFFFF", fg: "#0F1B2D", border: "#D5DCE6", accent: "#FFB400", display: "#EAF0F6", displayFg: "#0F1B2D" },
    /* theme: auto -> Home Assistant theme variables, Zapny only adds the accent */
    ha: (dark) => ({ bg: "var(--card-background-color, " + (dark ? "#1c1c1c" : "#ffffff") + ")", key: "var(--secondary-background-color, " + (dark ? "#282828" : "#e5e5e5") + ")", fg: "var(--primary-text-color, " + (dark ? "#e1e1e1" : "#212121") + ")", border: "var(--divider-color, " + (dark ? "#3a3a3a" : "#dcdcdc") + ")", accent: "var(--zapny-theme-accent, #FFB400)", display: "var(--secondary-background-color, " + (dark ? "#282828" : "#e5e5e5") + ")", displayFg: "var(--primary-text-color, " + (dark ? "#e1e1e1" : "#212121") + ")" }),
  },
  default: {
    label: "Home Assistant",
    layout: "grid", keyShape: "pill",
    defaults: { key_size: 64, key_gap: 10, digit_size: 24, key_radius: 50 },
    dark: { bg: "#1c1c1e", key: "#2c2c30", fg: "#f2f2f2", border: "#3a3a3f", accent: "#03a9f4", display: "#101012", displayFg: "#e8e8e8" },
    light: { bg: "#ffffff", key: "#f0f1f3", fg: "#1c1c1e", border: "#d8dade", accent: "#03a9f4", display: "#f6f7f8", displayFg: "#1c1c1e" },
  },
  jablotron: {
    label: "Jablotron",
    layout: "grid", keyShape: "rect", modeLabels: { arm_home: "A", arm_night: "B", arm_away: "ABC", arm_vacation: "C" },
    defaults: { key_size: 62, key_gap: 8, digit_size: 24, key_radius: 14 },
    dark: { bg: "#17181a", key: "#2d2f33", fg: "#f5f5f5", border: "#0b0b0c", accent: "#e3000f", display: "#0c0d0e", displayFg: "#ffffff" },
    light: { bg: "#e8e9eb", key: "#ffffff", fg: "#222426", border: "#b9bcc1", accent: "#e3000f", display: "#d4d6d9", displayFg: "#222426" },
    fontStyle: "font-weight:600",
  },
  inim: {
    label: "Inim",
    layout: "grid", keyShape: "rect", modeLabels: {},
    defaults: { key_size: 60, key_gap: 6, digit_size: 22, key_radius: 6 },
    dark: { bg: "#202328", key: "#343840", fg: "#e9f4ff", border: "#4a505a", accent: "#00a0e3", display: "#0a2a3a", displayFg: "#7fd8ff" },
    light: { bg: "#d9dde2", key: "#f7f8fa", fg: "#243342", border: "#aeb6c0", accent: "#0078b4", display: "#c8e6f5", displayFg: "#0b4a6b" },
  },
  ring: {
    label: "Ring",
    layout: "grid", keyShape: "circle", modeLabels: {},
    defaults: { key_size: 62, key_gap: 12, digit_size: 26, key_radius: 50 },
    dark: { bg: "#0e1116", key: "#1b2028", fg: "#ffffff", border: "#2a313c", accent: "#1c9ee0", display: "#0e1116", displayFg: "#ffffff" },
    light: { bg: "#f4f6f8", key: "#ffffff", fg: "#10202e", border: "#d3dae1", accent: "#1c9ee0", display: "#ffffff", displayFg: "#10202e" },
    glow: true,
  },
  lcd: {
    label: "LCD (DSC / Paradox)",
    layout: "grid", keyShape: "rect", modeLabels: {},
    defaults: { key_size: 58, key_gap: 7, digit_size: 20, key_radius: 4 },
    dark: { bg: "#2b2d2a", key: "#43463f", fg: "#f1f1e8", border: "#1a1b19", accent: "#8bd450", display: "#26391b", displayFg: "#b9ff7a" },
    light: { bg: "#d8d8cf", key: "#f4f4ea", fg: "#2b2d2a", border: "#9fa096", accent: "#4a8a1e", display: "#b8cf9a", displayFg: "#22340f" },
    mono: true,
  },
  retro_dial: {
    label: "Retro rotary dial",
    layout: "dial", keyShape: "dial", modeLabels: {},
    defaults: { key_size: 64, key_gap: 10, digit_size: 18, key_radius: 50 },
    dark: { bg: "#2a1d14", key: "#14100d", fg: "#f2e4c4", border: "#5c4128", accent: "#d9a441", display: "#1a120c", displayFg: "#f2d58a" },
    light: { bg: "#efe2c6", key: "#2b1d12", fg: "#2b1d12", keyFg: "#f2e4c4", border: "#a98a5a", accent: "#a8431e", display: "#e3d2ad", displayFg: "#4a2c14" },
    serif: true,
  },
};

const STATE_COLORS = {
  disarmed: "#2e9e5b", armed_home: "#e0a100", armed_away: "#d9382c", armed_night: "#6b5bd6",
  armed_vacation: "#2f7fd0", armed_custom_bypass: "#d9382c", pending: "#f08a00", arming: "#f08a00",
  disarming: "#f08a00", triggered: "#e0191b", unavailable: "#7c7c7c", unknown: "#7c7c7c",
};
const MODE_FEATURE = { arm_home: 1, arm_away: 2, arm_night: 4, arm_custom_bypass: 16, arm_vacation: 32 };
const MODE_ORDER = ["arm_away", "arm_home", "arm_night", "arm_vacation", "arm_custom_bypass"];
const TRIGGER_FEATURE = 8;
const ARMED_STATES = ["armed_home", "armed_away", "armed_night", "armed_vacation", "armed_custom_bypass", "pending", "arming", "triggered", "disarming"];
const NUM_SETTINGS = ["key_size", "key_gap", "digit_size", "key_radius"];
const EXTRA_SETTINGS = ["key_width", "layout", "fill", "width", "align", "show_name"];
const COLOR_KEYS = ["background", "key", "key_text", "accent", "display"];


/* Official logos (trademarks of their respective owners), embedded as data URIs.
 * Sources/licences: see dist/logos/README.md. Use `logo: custom` + `logo_url` for anything else. */
const LOGOS = {
  zapny: { label: "Zapny", text: "Zapny", url: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgeG1sbnM6YzJwYT0iaHR0cDovL2MycGEub3JnL21hbmlmZXN0Ij48cGF0aCBkPSJNMTE4IDI0IEwxODYgNDggVjEwOCBDMTg2IDE1MCAxNTggMTc4IDExOCAxOTggQzc4IDE3OCA1MCAxNTAgNTAgMTA4IFY0OCBaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMCA2KSIgZmlsbD0iIzE0QjhBNiIgc3Ryb2tlPSIjMEYxQjJEIiBzdHJva2Utd2lkdGg9IjE0IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAgNikiPjxwYXRoIGQ9Ik0xMzcuMiA4OS4xIEEyOS45IDI5LjkgMCAxIDEgOTguOCA4OS4xIiBmaWxsPSJub25lIiBzdHJva2U9IiMwRjFCMkQiIHN0cm9rZS13aWR0aD0iMTIuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTExOCA3Ny41IFYxMDcuNCIgc3Ryb2tlPSIjMEYxQjJEIiBzdHJva2Utd2lkdGg9IjEyLjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvZz48cmVjdCB4PSIxNTAiIHk9IjE2NCIgd2lkdGg9Ijg4IiBoZWlnaHQ9IjY0IiByeD0iMTYiIGZpbGw9IiNGRkI0MDAiIHN0cm9rZT0iIzBGMUIyRCIgc3Ryb2tlLXdpZHRoPSIxMCIgcGFpbnQtb3JkZXI9InN0cm9rZSIvPjxwYXRoIGQ9Ik0xNjYgMTg0aDQwTTE2NiAyMDRoNTYiIHN0cm9rZT0iIzBGMUIyRCIgc3Ryb2tlLXdpZHRoPSI4IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48bWV0YWRhdGE+PGMycGE6bWFuaWZlc3Q+QUFBV2dtcDFiV0lBQUFBZWFuVnRaR015Y0dFQUVRQVFnQUFBcWdBNG0zRURZekp3WVFBQUFCWmNhblZ0WWdBQUFFZHFkVzFrWXpKdFlRQVJBQkNBQUFDcUFEaWJjUU4xY200Nll6SndZVG95Wm1OaU0yWTBNeTB4WXpNd0xUUm1aVGN0WWpsaVpTMW1Zalk1T0RNM01qUXdNMklBQUFBRGwycDFiV0lBQUFBcGFuVnRaR015WVhNQUVRQVFnQUFBcWdBNG0zRURZekp3WVM1aGMzTmxjblJwYjI1ekFBQUFBTHhxZFcxaUFBQUFSR3AxYldSalltOXlBQkVBRUlBQUFLb0FPSnR4RTJNeWNHRXVhVzVuY21Wa2FXVnVkQzUyTXdBQUFBQVlZekp6YUV5NG5DQjhxNWgrZUNUSVg1aVo5NUFBQUFCd1kySnZjcU5wWkdNNlptOXliV0YwYldsdFlXZGxMM04yWnl0NGJXeHFhVzV6ZEdGdVkyVkpSSGdzZUcxd09tbHBaRG95T0RoalpERTNOUzB5TTJZd0xUUTNOMll0WVRneE1pMWhaak01WmpnM05HVTRNbU5zY21Wc1lYUnBiMjV6YUdsd2FIQmhjbVZ1ZEU5bUFBQUI0bXAxYldJQUFBQkJhblZ0WkdOaWIzSUFFUUFRZ0FBQXFnQTRtM0VUWXpKd1lTNWhZM1JwYjI1ekxuWXlBQUFBQUJoak1uTm82VjU4SHZGUHdlQkcxQ0I5VEFHNS93QUFBWmxqWW05eW9tZGhZM1JwYjI1emdxSm1ZV04wYVc5dWEyTXljR0V1YjNCbGJtVmthbkJoY21GdFpYUmxjbk9oYTJsdVozSmxaR2xsYm5SemdhSmpkWEpzZUMxelpXeG1JMnAxYldKbVBXTXljR0V1WVhOelpYSjBhVzl1Y3k5ak1uQmhMbWx1WjNKbFpHbGxiblF1ZGpOa2FHRnphRmdnTURMbXFCdUV3ZjE1dWFLSDBVR3UxaGV4QVhDTGlZb25odVNsaWhTdkxreWtabUZqZEdsdmJuZ2RZMjl0TG1GdWRHaHliM0JwWXk1amJHRjFaR1V1Y0hKdmRtbGtaV1JxY0dGeVlXMWxkR1Z5YzZGNEgyTnZiUzVoYm5Sb2NtOXdhV011YjNKcFoybHVMV052Ym1acFpHVnVZMlZuZFc1cmJtOTNibXRrWlhOamNtbHdkR2x2Ym5obVEyeGhkV1JsSUhCeWIzWnBaR1ZrSUhSb2FYTWdabWxzWlNCaGRDQjBhR1VnY21WeGRXVnpkQ0J2WmlCaElIVnpaWElnWVc1a0lHMWhlU0JvWVhabElHTnlaV0YwWldRZ2IzSWdiVzlrYVdacFpXUWdkR2hsSUdacGJHVWdZMjl1ZEdWdWRITXViWE52Wm5SM1lYSmxRV2RsYm5TaFpHNWhiV1ZtUTJ4aGRXUmxjbUZzYkVGamRHbHZibk5KYm1Oc2RXUmxaUFVBQUFESWFuVnRZZ0FBQUVCcWRXMWtZMkp2Y2dBUkFCQ0FBQUNxQURpYmNSTmpNbkJoTG1oaGMyZ3VaR0YwWVFBQUFBQVlZekp6YUV0eUJTSkhmbmlJQmJqZXBqOXN4U29BQUFDQVkySnZjcVZqWVd4blpuTm9ZVEkxTm1Od1lXUk1BQUFBQUFBQUFBQUFBQUFBWkdoaGMyaFlJR2xXTHVBZjgxRll2MGFXK1RldDJqcG9rUTE0ZDRSUTZaZzBENTd2bDNpRVpHNWhiV1Z1YW5WdFltWWdiV0Z1YVdabGMzUnFaWGhqYkhWemFXOXVjNEdpWlhOMFlYSjBHUU1lWm14bGJtZDBhQmtlQkFBQUFqNXFkVzFpQUFBQUoycDFiV1JqTW1Oc0FCRUFFSUFBQUtvQU9KdHhBMk15Y0dFdVkyeGhhVzB1ZGpJQUFBQUNEMk5pYjNLbFkyRnNaMlp6YUdFeU5UWnBjMmxuYm1GMGRYSmxlRTF6Wld4bUkycDFiV0ptUFM5ak1uQmhMM1Z5Ympwak1uQmhPakptWTJJelpqUXpMVEZqTXpBdE5HWmxOeTFpT1dKbExXWmlOams0TXpjeU5EQXpZaTlqTW5CaExuTnBaMjVoZEhWeVpXcHBibk4wWVc1alpVbEVlQ3g0YlhBNmFXbGtPbUppTkRjMlpUVm1MVGcxTnpFdE5EWXpZeTA1TVdJMExUUmhaakUyWTJRMVkyTTBabkpqY21WaGRHVmtYMkZ6YzJWeWRHbHZibk9Eb21OMWNteDRMWE5sYkdZamFuVnRZbVk5WXpKd1lTNWhjM05sY25ScGIyNXpMMk15Y0dFdWFXNW5jbVZrYVdWdWRDNTJNMlJvWVhOb1dDQXdNdWFvRzRUQi9YbTVvb2ZSUWE3V0Y3RUJjSXVKaWllRzVLV0tGSzh1VEtKamRYSnNlQ3B6Wld4bUkycDFiV0ptUFdNeWNHRXVZWE56WlhKMGFXOXVjeTlqTW5CaExtRmpkR2x2Ym5NdWRqSmthR0Z6YUZnZy9XZTlIR0ZRRk9ETDJOQUZIeEphSDk2RncwY1lDejBGRnFZNE13Ym0yV2lpWTNWeWJIZ3BjMlZzWmlOcWRXMWlaajFqTW5CaExtRnpjMlZ5ZEdsdmJuTXZZekp3WVM1b1lYTm9MbVJoZEdGa2FHRnphRmdnRVR5MFJEL25LenRWbjh5cmxDQTBJcytzeEw2Q2J1UVpjTjNCTzUxL0RRUjBZMnhoYVcxZloyVnVaWEpoZEc5eVgybHVabStqWkc1aGJXVnZRVzUwYUhKdmNHbGpJRVpwYkdWelozWmxjbk5wYjI1bE1TNHdMakJyYzNCbFkxWmxjbk5wYjI1bE1pNDBMakFBQUJBNGFuVnRZZ0FBQUNocWRXMWtZekpqY3dBUkFCQ0FBQUNxQURpYmNRTmpNbkJoTG5OcFoyNWhkSFZ5WlFBQUFCQUlZMkp2Y3RLRVdRSVNvZ0VtR0NGWkFnb3dnZ0lHTUlJQmphQURBZ0VDQWhSQTVhQUs3c0k1MEw2NGcvb0dRZ1U5WjFVVEFEQUtCZ2dxaGtqT1BRUURBekJKTVJjd0ZRWURWUVFLRXc1QmJuUm9jbTl3YVdNc0lGQkNRekV1TUN3R0ExVUVBeE1sUVc1MGFISnZjR2xqSUVOdmJuUmxiblFnUTNKbFpHVnVkR2xoYkhNZ1VtOXZkQ0JEUVRBZUZ3MHlOakE0TURjeE9EUXpOVFphRncweU9EQTRNRFl4T1RRek5UWmFNRVF4RnpBVkJnTlZCQW9URGtGdWRHaHliM0JwWXl3Z1VFSkRNU2t3SndZRFZRUURFeUJCYm5Sb2NtOXdhV01nUTJ4aGRXUmxJRU52Ym5SbGJuUWdVMmxuYm1sdVp6QlpNQk1HQnlxR1NNNDlBZ0VHQ0NxR1NNNDlBd0VIQTBJQUJKaDZDbXZMVUJnRkZOVTB2VUtsT1Z0RTZkamQxN0w1U3V3WDBMZW1GaXNCTTNka2QvM2N5anhGQTNRbzVTNDZmWDAvaWhZMFZaN21mYjlLRjcwM3Q1T2pXREJXTUE0R0ExVWREd0VCL3dRRUF3SUhnREFWQmdOVkhTVUVEakFNQmdvckJnRUVBWVBvWGdJQk1Bd0dBMVVkRXdFQi93UUNNQUF3SHdZRFZSMGpCQmd3Rm9BVXpsSGlCSUZPWkZzaitPUEV6NW8rbk1IWFhNSXdDZ1lJS29aSXpqMEVBd01EWndBd1pBSXdNWE1kRko0QmV0TExWWTdPUnVFOW5vcWJiQVpPWm4vYUFyWHlUd0ZBWmZLclB6eEYydlBvSk5mMStVQ2RnMVhHQWpCd1gxemQ5V0dxWWtxbUw1U0ZxdzFReVNqcjF6SmZwSk05KzFyZER3U1BMTU9QT2pLdWlYam9VL3BVVWVHOVJ3bWhZM0JoWkZrTm5nQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBUFpZUUYwQU9Vc05JN3NWYjc3VEhiRktXM1ZpT1U4RkZ2cE0vOU9ubFYrRVhTUDQxYTh3SWQrc2RRUkdkOUxtZGJ6bGlBMk5CY3RBV21kSkVoUTI3eFZnWUs0PTwvYzJwYTptYW5pZmVzdD48L21ldGFkYXRhPjwvc3ZnPgo=" },
  alarmo: { label: "Alarmo", text: "Alarmo", url: "data:image/png;base64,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" },
  konnected: { label: "Konnected", text: null, wide: true, url: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjI3IiBoZWlnaHQ9IjQxIiB2aWV3Qm94PSIwIDAgMjI3IDQxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNNzAuNDIzMyAyOC4xNTg4QzcwLjI0NzEgMjguMTY3OSA3MC4wNzA4IDI4LjE0MTEgNjkuOTA1MyAyOC4wODAyQzY5LjczOTcgMjguMDE5MiA2OS41ODgzIDI3LjkyNTQgNjkuNDYwMyAyNy44MDQzQzY5LjM0MSAyNy42ODIzIDY5LjI0OCAyNy41MzcyIDY5LjE4NyAyNy4zNzhDNjkuMTI2IDI3LjIxODggNjkuMDk4MiAyNy4wNDg5IDY5LjEwNTUgMjYuODc4N1YxMS4wNDc0QzY5LjA5MTMgMTAuODcxNCA2OS4xMTU3IDEwLjY5NDMgNjkuMTc2OSAxMC41Mjg2QzY5LjIzODIgMTAuMzYyOCA2OS4zMzQ3IDEwLjIxMjIgNjkuNDYwMSAxMC4wODczQzY5LjU4NTQgOS45NjIzNiA2OS43MzY0IDkuODY2MDEgNjkuOTAyNyA5LjgwNDlDNzAuMDY5IDkuNzQzNzggNzAuMjQ2NiA5LjcxOTM3IDcwLjQyMzMgOS43MzMzNEM3MC41OTQzIDkuNzI2MjMgNzAuNzY0OSA5Ljc1MzkyIDcwLjkyNDggOS44MTQ3MUM3MS4wODQ2IDkuODc1NTEgNzEuMjMwNCA5Ljk2ODE0IDcxLjM1MzEgMTAuMDg2OUM3MS40NzQ1IDEwLjIxNDcgNzEuNTY4NiAxMC4zNjU3IDcxLjYyOTYgMTAuNTMwOUM3MS42OTA2IDEwLjY5NiA3MS43MTcyIDEwLjg3MTcgNzEuNzA4IDExLjA0NzRWMjYuODc3OEM3MS43MTc1IDI3LjA0ODQgNzEuNjkwNyAyNy4yMTkxIDcxLjYyOTUgMjcuMzc4N0M3MS41NjgzIDI3LjUzODMgNzEuNDc0MSAyNy42ODMyIDcxLjM1MjggMjcuODA0QzcxLjIzMTYgMjcuOTI0OSA3MS4wODYxIDI4LjAxODggNzAuOTI2IDI4LjA3OThDNzAuNzY1OCAyOC4xNDA4IDcwLjU5NDUgMjguMTY3NCA3MC40MjMzIDI4LjE1NzlWMjguMTU4OFpNODQuOTU3NiAyOC4xNTg4Qzg0Ljc4MjkgMjguMTY0NyA4NC42MDg4IDI4LjEzNDkgODQuNDQ2MSAyOC4wNzExQzg0LjI4MzQgMjguMDA3NCA4NC4xMzU1IDI3LjkxMTEgODQuMDExNiAyNy43ODgyQzgzLjg5MDUgMjcuNjcwMiA4My43OTUxIDI3LjUyODYgODMuNzMxMSAyNy4zNzIzQzgzLjY2NzEgMjcuMjE2IDgzLjYzNiAyNy4wNDgzIDgzLjYzOTcgMjYuODc5NVYxOC4xMjAzQzgzLjY4NjcgMTYuOTI1MyA4My40MTI1IDE1LjczOTUgODIuODQ1NiAxNC42ODU0QzgyLjM0MjUgMTMuODEyMSA4MS41ODkzIDEzLjEwODMgODAuNjgyNCAxMi42NjQxQzc5LjcxNzggMTIuMjAzNSA3OC42NTg5IDExLjk3MjcgNzcuNTg5NCAxMS45OTAxQzc2LjU1NjUgMTEuOTc1MSA3NS41MzM2IDEyLjE5MzkgNzQuNTk3OSAxMi42MzAxQzczLjc1MiAxMy4wMTk5IDczLjAyMzQgMTMuNjIzOSA3Mi40ODUgMTQuMzgyQzcxLjk2NjggMTUuMTIyMSA3MS42OTUgMTYuMDA1OCA3MS43MDggMTYuOTA4Mkg2OS44NDkzQzY5Ljg3MjggMTUuNTYzNCA3MC4yNzA1IDE0LjI1MTYgNzAuOTk4MyAxMy4xMTg5QzcxLjcxMzggMTIuMDEyIDcyLjcwMzIgMTEuMTA3MiA3My44NzEyIDEwLjQ5MTVDNzUuMDk5IDkuODQzNTkgNzYuNDcwNiA5LjUxMzYgNzcuODU5OCA5LjUzMTg5Qzc5LjM1MDcgOS41MDY4OCA4MC44MjQ5IDkuODQ4MTUgODIuMTUyMSAxMC41MjU1QzgzLjQxMjEgMTEuMTg2NiA4NC40NTE2IDEyLjE5OTEgODUuMTQzNiAxMy40MzkzQzg1LjkxNDMgMTQuODc3NCA4Ni4yOTMxIDE2LjQ5MTcgODYuMjQyMiAxOC4xMjExVjI2Ljg3NjFDODYuMjQ0MiAyNy4wNDQ4IDg2LjIxMjMgMjcuMjEyMSA4Ni4xNDg0IDI3LjM2ODNDODYuMDg0NSAyNy41MjQ1IDg1Ljk5IDI3LjY2NjQgODUuODcwMyAyNy43ODU2Qzg1Ljc1MDYgMjcuOTA0OSA4NS42MDgyIDI3Ljk5OTEgODUuNDUxNSAyOC4wNjI3Qzg1LjI5NDggMjguMTI2NCA4NS4xMjY4IDI4LjE1ODIgODQuOTU3NiAyOC4xNTYyVjI4LjE1ODhaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik05Ni42ODY1IDI4LjE1ODhDOTYuNTEwMyAyOC4xNjc5IDk2LjMzNCAyOC4xNDExIDk2LjE2ODUgMjguMDgwMkM5Ni4wMDI5IDI4LjAxOTIgOTUuODUxNSAyNy45MjU0IDk1LjcyMzUgMjcuODA0M0M5NS42MDQzIDI3LjY4MjIgOTUuNTExMyAyNy41MzcxIDk1LjQ1MDMgMjcuMzc4Qzk1LjM4OTMgMjcuMjE4OCA5NS4zNjE1IDI3LjA0ODkgOTUuMzY4NiAyNi44Nzg3VjExLjA0NzRDOTUuMzU0NSAxMC44NzE0IDk1LjM3ODkgMTAuNjk0MyA5NS40NDAxIDEwLjUyODZDOTUuNTAxMyAxMC4zNjI4IDk1LjU5NzkgMTAuMjEyMiA5NS43MjMyIDEwLjA4NzNDOTUuODQ4NSA5Ljk2MjM2IDk1Ljk5OTYgOS44NjYwMSA5Ni4xNjU5IDkuODA0OUM5Ni4zMzIyIDkuNzQzNzggOTYuNTA5OCA5LjcxOTM3IDk2LjY4NjUgOS43MzMzNEM5Ni44NTc1IDkuNzI2MjMgOTcuMDI4MSA5Ljc1MzkyIDk3LjE4OCA5LjgxNDcxQzk3LjM0NzggOS44NzU1MSA5Ny40OTM2IDkuOTY4MTQgOTcuNjE2MyAxMC4wODY5Qzk3LjczNzcgMTAuMjE0NyA5Ny44MzE4IDEwLjM2NTcgOTcuODkyOCAxMC41MzA5Qzk3Ljk1MzggMTAuNjk2IDk3Ljk4MDQgMTAuODcxNyA5Ny45NzExIDExLjA0NzRWMjYuODc3OEM5Ny45ODA4IDI3LjA0ODQgOTcuOTU0MiAyNy4yMTkgOTcuODkzMSAyNy4zNzg2Qzk3LjgzMiAyNy41MzgyIDk3LjczNzggMjcuNjgzMiA5Ny42MTY2IDI3LjgwNEM5Ny40OTU0IDI3LjkyNDggOTcuMzUgMjguMDE4OCA5Ny4xODk5IDI4LjA3OThDOTcuMDI5OCAyOC4xNDA4IDk2Ljg1ODYgMjguMTY3NCA5Ni42ODc0IDI4LjE1NzlMOTYuNjg2NSAyOC4xNTg4Wk0xMTEuMjIxIDI4LjE1ODhDMTExLjA0NiAyOC4xNjQ3IDExMC44NzIgMjguMTM0OSAxMTAuNzA5IDI4LjA3MTFDMTEwLjU0NyAyOC4wMDc0IDExMC4zOTkgMjcuOTExMSAxMTAuMjc1IDI3Ljc4ODJDMTEwLjE1NCAyNy42NzAyIDExMC4wNTggMjcuNTI4NiAxMDkuOTk0IDI3LjM3MjNDMTA5LjkzIDI3LjIxNiAxMDkuODk5IDI3LjA0ODMgMTA5LjkwMyAyNi44Nzk1VjE4LjEyMDNDMTA5Ljk1IDE2LjkyNTIgMTA5LjY3NiAxNS43MzkzIDEwOS4xMDggMTQuNjg1NEMxMDguNjA1IDEzLjgxMjEgMTA3Ljg1MiAxMy4xMDgzIDEwNi45NDUgMTIuNjY0MUMxMDUuOTggMTIuMjAzNSAxMDQuOTIxIDExLjk3MjcgMTAzLjg1MiAxMS45OTAxQzEwMi44MTkgMTEuOTc1MSAxMDEuNzk2IDEyLjE5MzkgMTAwLjg2IDEyLjYzMDFDMTAwLjAxNCAxMy4wMTk4IDk5LjI4NTcgMTMuNjIzOSA5OC43NDc0IDE0LjM4MkM5OC4yMjg4IDE1LjEyMiA5Ny45NTY3IDE2LjAwNTcgOTcuOTY5NSAxNi45MDgySDk2LjExMTZDOTYuMTM0OSAxNS41NjM0IDk2LjUzMjcgMTQuMjUxNSA5Ny4yNjA2IDEzLjExODlDOTcuOTc2MSAxMi4wMTE5IDk4Ljk2NTQgMTEuMTA3MSAxMDAuMTM0IDEwLjQ5MTVDMTAxLjM2MSA5Ljg0MzUyIDEwMi43MzMgOS41MTM1MyAxMDQuMTIyIDkuNTMxODlDMTA1LjYxMyA5LjUwNjg4IDEwNy4wODcgOS44NDgxNSAxMDguNDE0IDEwLjUyNTVDMTA5LjY3NCAxMS4xODY2IDExMC43MTQgMTIuMTk5MSAxMTEuNDA2IDEzLjQzOTNDMTEyLjE3NiAxNC44Nzc0IDExMi41NTUgMTYuNDkxNyAxMTIuNTA0IDE4LjEyMTFWMjYuODc2MUMxMTIuNTA2IDI3LjA0NDggMTEyLjQ3NCAyNy4yMTIxIDExMi40MSAyNy4zNjgzQzExMi4zNDYgMjcuNTI0NSAxMTIuMjUxIDI3LjY2NjQgMTEyLjEzMiAyNy43ODU2QzExMi4wMTIgMjcuOTA0OSAxMTEuODcgMjcuOTk5MSAxMTEuNzEzIDI4LjA2MjdDMTExLjU1NiAyOC4xMjY0IDExMS4zODggMjguMTU4MiAxMTEuMjE5IDI4LjE1NjJMMTExLjIyMSAyOC4xNTg4WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMTMwLjAxMyAyOC4zMjYyQzEyOC4zMTkgMjguMzU5IDEyNi42NDYgMjcuOTQ2NSAxMjUuMTYzIDI3LjEzMDNDMTIzLjc3MiAyNi4zNTIxIDEyMi42MjYgMjUuMjA0NSAxMjEuODUxIDIzLjgxNTNDMTIxLjAzMyAyMi4zMzA3IDEyMC42MTkgMjAuNjU4NiAxMjAuNjUxIDE4Ljk2NTJDMTIwLjYxNSAxNy4yNzQyIDEyMS4wMDQgMTUuNjAxMSAxMjEuNzgzIDE0LjA5ODFDMTIyLjUwNCAxMi43MzEzIDEyMy41ODUgMTEuNTg1NSAxMjQuOTA5IDEwLjc4MzFDMTI2LjI5OCA5Ljk1ODk3IDEyNy44OSA5LjUzOTA3IDEyOS41MDcgOS41NzA5OEMxMzEuMDc5IDkuNTM0NDEgMTMyLjYzIDkuOTM2OSAxMzMuOTg1IDEwLjczMjlDMTM1LjI1NSAxMS41MDU2IDEzNi4yODEgMTIuNjIwNyAxMzYuOTQyIDEzLjk0OTNDMTM3LjY2IDE1LjQwNDcgMTM4LjAxOSAxNy4wMDk3IDEzNy45OSAxOC42MzExQzEzNy45OTcgMTguNzkwMSAxMzcuOTcxIDE4Ljk0ODggMTM3LjkxMiAxOS4wOTY3QzEzNy44NTMgMTkuMjQ0NyAxMzcuNzY0IDE5LjM3ODYgMTM3LjY0OSAxOS40ODk2QzEzNy40MSAxOS43MDc5IDEzNy4wOTQgMTkuODIyOCAxMzYuNzcxIDE5LjgwOTJIMTIyLjQwOFYxNy42NDg1SDEzNy4wNDRMMTM1LjU5NCAxOC42OTMyQzEzNS42MzYgMTcuNDg2IDEzNS4zOTMgMTYuMjg1OCAxMzQuODg0IDE1LjE4OTVDMTM0LjQyNCAxNC4xOTggMTMzLjY5MiAxMy4zNTcgMTMyLjc3MSAxMi43NjQ0QzEzMS43OTMgMTIuMTYyNSAxMzAuNjU5IDExLjg1ODIgMTI5LjUxIDExLjg4ODlDMTI4LjMxOSAxMS44NjMxIDEyNy4xNDYgMTIuMTc4OCAxMjYuMTMgMTIuNzk4NEMxMjUuMTU4IDEzLjQwNzMgMTI0LjM3OSAxNC4yNzcgMTIzLjg4MSAxNS4zMDc2QzEyMy4zMzUgMTYuNDQ3OSAxMjMuMDYzIDE3LjY5OTQgMTIzLjA4NyAxOC45NjI2QzEyMy4wNjIgMjAuMjMyNCAxMjMuMzcgMjEuNDg2NyAxMjMuOTgzIDIyLjYwMDZDMTI0LjU1OSAyMy42MzU5IDEyNS40MDYgMjQuNDk2OSAxMjYuNDMyIDI1LjA5MjhDMTI3LjUyMiAyNS43MTI5IDEyOC43NiAyNi4wMjcyIDEzMC4wMTUgMjYuMDAyM0MxMzAuODUgMjUuOTk3MSAxMzEuNjc4IDI1Ljg1MzUgMTMyLjQ2NiAyNS41NzczQzEzMy4xODYgMjUuMzUyMSAxMzMuODU3IDI0Ljk5MjEgMTM0LjQ0MyAyNC41MTY1QzEzNC42ODEgMjQuMzE4NCAxMzQuOTc4IDI0LjIwNTYgMTM1LjI4OCAyNC4xOTYxQzEzNS41ODEgMjQuMTc5IDEzNS44NyAyNC4yNjk3IDEzNi4wOTkgMjQuNDUxMUMxMzYuMjMxIDI0LjU1ODcgMTM2LjMzOSAyNC42OTE5IDEzNi40MTggMjQuODQyNkMxMzYuNDk2IDI0Ljk5MzIgMTM2LjU0MyAyNS4xNTgyIDEzNi41NTYgMjUuMzI3NEMxMzYuNTYxIDI1LjQ4MzQgMTM2LjUyOSAyNS42Mzg0IDEzNi40NjEgMjUuNzc5MkMxMzYuMzkzIDI1LjkxOTkgMTM2LjI5MiAyNi4wNDIzIDEzNi4xNjcgMjYuMTM1OEMxMzUuMzIxIDI2LjgyMTggMTM0LjM2IDI3LjM1MjMgMTMzLjMyOCAyNy43MDIzQzEzMi4yNjggMjguMTAxNiAxMzEuMTQ2IDI4LjMxMjcgMTMwLjAxMyAyOC4zMjYyVjI4LjMyNjJaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0xNTMuMzM3IDI4LjMyNjJDMTUxLjY3MSAyOC4zNTYzIDE1MC4wMjggMjcuOTMxMiAxNDguNTg3IDI3LjA5NzFDMTQ3LjIxNCAyNi4yOTA4IDE0Ni4wODMgMjUuMTMzOCAxNDUuMzA5IDIzLjc0NTZDMTQ0LjQ5NyAyMi4yODMxIDE0NC4wODMgMjAuNjM0MSAxNDQuMTA5IDE4Ljk2MjZDMTQ0LjA4IDE3LjI4NjYgMTQ0LjQ3NSAxNS42MzAzIDE0NS4yNTggMTQuMTQ2NUMxNDUuOTg4IDEyLjc3MDcgMTQ3LjA3MyAxMS42MTQgMTQ4LjQwMSAxMC43OTU4QzE0OS43ODYgOS45NjA5OCAxNTEuMzggOS41MzQ3OCAxNTIuOTk5IDkuNTY2NzRDMTU0LjMxMSA5LjU1MzQ4IDE1NS42MDkgOS44Mjk1MiAxNTYuODAyIDEwLjM3NTFDMTU3Ljk5NCAxMC45MzkyIDE1OS4wNDEgMTEuNzY4OSAxNTkuODYgMTIuODAwMUMxNTkuOTc1IDEyLjkwODUgMTYwLjA2IDEzLjA0NDIgMTYwLjEwOCAxMy4xOTQ0QzE2MC4xNTUgMTMuMzQ0NiAxNjAuMTYzIDEzLjUwNDQgMTYwLjEzMiAxMy42NTg2QzE2MC4wNDcgMTMuOTg1NiAxNTkuODQyIDE0LjI2ODcgMTU5LjU1NyAxNC40NTA4QzE1OS40NCAxNC41Mzg0IDE1OS4zMDUgMTQuNjAwMiAxNTkuMTYzIDE0LjYzMjJDMTU5LjAyIDE0LjY2NDEgMTU4Ljg3MiAxNC42NjU1IDE1OC43MjggMTQuNjM2MUMxNTguNDEzIDE0LjU3MzUgMTU4LjEzMiAxNC40IDE1Ny45MzQgMTQuMTQ3NEMxNTcuMzMgMTMuNDM0MSAxNTYuNTczIDEyLjg2NDQgMTU1LjcxOSAxMi40Nzk4QzE1NC44NjYgMTIuMDk1MyAxNTMuOTM2IDExLjkwNTYgMTUzIDExLjkyNDZDMTUxLjgyNiAxMS45MDA4IDE1MC42NzEgMTIuMjE2NCAxNDkuNjczIDEyLjgzMzNDMTQ4LjcxMiAxMy40NDI1IDE0Ny45NCAxNC4zMDU2IDE0Ny40NDIgMTUuMzI2M0MxNDYuODk1IDE2LjQ1OTkgMTQ2LjYyMyAxNy43MDU4IDE0Ni42NDggMTguOTYzNUMxNDYuNjI2IDIwLjIxNjEgMTQ2LjkxNiAyMS40NTQ2IDE0Ny40OTQgMjIuNTY3NUMxNDguMDM1IDIzLjYwMDYgMTQ4Ljg1NCAyNC40NjM0IDE0OS44NTkgMjUuMDU5N0MxNTAuOTEzIDI1LjY3NjcgMTUyLjExOCAyNS45OTE1IDE1My4zNDEgMjUuOTY5MkMxNTQuMTYgMjUuOTc4MSAxNTQuOTc2IDI1Ljg1ODggMTU1Ljc1NyAyNS42MTU2QzE1Ni40NzQgMjUuMzg4NCAxNTcuMTM2IDI1LjAxNTYgMTU3LjcwMSAyNC41MjA4QzE1Ny45MzYgMjQuMzExMyAxNTguMjMyIDI0LjE4MTYgMTU4LjU0NiAyNC4xNTAyQzE1OC42OTIgMjQuMTM5NCAxNTguODM5IDI0LjE1NzYgMTU4Ljk3OSAyNC4yMDM5QzE1OS4xMTggMjQuMjUwMSAxNTkuMjQ3IDI0LjMyMzUgMTU5LjM1NyAyNC40MTk2QzE1OS42MSAyNC42MzM2IDE1OS43NzMgMjQuOTM0MiAxNTkuODE0IDI1LjI2MkMxNTkuODMyIDI1LjQxMjcgMTU5LjgxMiAyNS41NjU2IDE1OS43NTYgMjUuNzA2OEMxNTkuNyAyNS44NDggMTU5LjYxIDI1Ljk3MjkgMTU5LjQ5MyAyNi4wNzAzQzE1Ny44MTIgMjcuNTg5MiAxNTUuNjA1IDI4LjM5OCAxNTMuMzM3IDI4LjMyNjJWMjguMzI2MloiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTE2Ny40MzEgMTIuNjY0MUMxNjcuMjc2IDEyLjY2OTEgMTY3LjEyMSAxMi42NDM0IDE2Ni45NzYgMTIuNTg4NUMxNjYuODMxIDEyLjUzMzcgMTY2LjY5OCAxMi40NTA3IDE2Ni41ODUgMTIuMzQ0NUMxNjYuNDc1IDEyLjI0NDIgMTY2LjM4OCAxMi4xMjE2IDE2Ni4zMjkgMTEuOTg1QzE2Ni4yNyAxMS44NDg0IDE2Ni4yNDEgMTEuNzAxIDE2Ni4yNDQgMTEuNTUyM0MxNjYuMjM5IDExLjM5ODYgMTY2LjI2NyAxMS4yNDU1IDE2Ni4zMjYgMTEuMTAzMkMxNjYuMzg1IDEwLjk2MSAxNjYuNDczIDEwLjgzMjcgMTY2LjU4NSAxMC43MjdDMTY2LjY5OCAxMC42MjA5IDE2Ni44MzEgMTAuNTM4MSAxNjYuOTc2IDEwLjQ4MzJDMTY3LjEyMSAxMC40Mjg0IDE2Ny4yNzYgMTAuNDAyNiAxNjcuNDMxIDEwLjQwNzRIMTc2LjA0NkMxNzYuMjAxIDEwLjQwMjcgMTc2LjM1NSAxMC40Mjg2IDE3Ni41IDEwLjQ4MzRDMTc2LjY0NSAxMC41MzgyIDE3Ni43NzggMTAuNjIxIDE3Ni44OSAxMC43MjdDMTc3LjAwMyAxMC44MzI3IDE3Ny4wOTEgMTAuOTYxIDE3Ny4xNSAxMS4xMDMyQzE3Ny4yMDkgMTEuMjQ1NSAxNzcuMjM3IDExLjM5ODYgMTc3LjIzMiAxMS41NTIzQzE3Ny4yMzQgMTEuNzAxIDE3Ny4yMDUgMTEuODQ4NCAxNzcuMTQ3IDExLjk4NUMxNzcuMDg4IDEyLjEyMTYgMTc3IDEyLjI0NDIgMTc2Ljg5IDEyLjM0NDVDMTc2Ljc3OCAxMi40NTA3IDE3Ni42NDUgMTIuNTMzNiAxNzYuNSAxMi41ODg0QzE3Ni4zNTUgMTIuNjQzMyAxNzYuMjAxIDEyLjY2OSAxNzYuMDQ2IDEyLjY2NDFIMTY3LjQzMVpNMTc1Ljg0NyAyOC4xNTc5QzE3NC43NDIgMjguMTgwNCAxNzMuNjUyIDI3Ljg5ODIgMTcyLjY5OCAyNy4zNDI1QzE3MS43NDQgMjYuNzg2OCAxNzAuOTYyIDI1Ljk3OTEgMTcwLjQzOSAyNS4wMDg3QzE2OS44ODUgMjMuOTc5MSAxNjkuNjA2IDIyLjgyNTEgMTY5LjYyOCAyMS42NTcxVjUuMTg2NjlDMTY5LjYyMiA1LjAxMzg4IDE2OS42NSA0Ljg0MTU2IDE2OS43MTEgNC42Nzk2M0MxNjkuNzcyIDQuNTE3NzEgMTY5Ljg2NCA0LjM2OTM5IDE2OS45ODMgNC4yNDMxOUMxNzAuMTAzIDQuMTE5ODggMTcwLjI0OCA0LjAyMzIxIDE3MC40MDggMy45NTk1QzE3MC41NjggMy44OTU3OSAxNzAuNzQgMy44NjY0NiAxNzAuOTEzIDMuODczNDRDMTcxLjA4NyAzLjg2Njg5IDE3MS4yNjIgMy44OTYzNyAxNzEuNDI1IDMuOTYwMDRDMTcxLjU4OCA0LjAyMzcyIDE3MS43MzUgNC4xMjAyMiAxNzEuODU5IDQuMjQzNUMxNzEuOTgzIDQuMzY2NzggMTcyLjA4IDQuNTE0MTggMTcyLjE0NCA0LjY3NjQ4QzE3Mi4yMDggNC44Mzg3OCAxNzIuMjM3IDUuMDEyNDggMTcyLjIzMSA1LjE4NjY5VjIxLjY1NzFDMTcyLjE4OSAyMi42OTA1IDE3Mi41NTMgMjMuNjk5MiAxNzMuMjQ2IDI0LjQ2OThDMTczLjU3NCAyNC44Mjg2IDE3My45NzcgMjUuMTEyMiAxNzQuNDI3IDI1LjMwMTJDMTc0Ljg3NiAyNS40OTAxIDE3NS4zNjEgMjUuNTggMTc1Ljg0OCAyNS41NjQ2SDE3Ni43NjFDMTc2LjkyNSAyNS41NTkgMTc3LjA4OSAyNS41ODkxIDE3Ny4yNDEgMjUuNjUzQzE3Ny4zOTMgMjUuNzE2OSAxNzcuNTI5IDI1LjgxMjkgMTc3LjYzOSAyNS45MzQzQzE3Ny44NyAyNi4xOTM2IDE3Ny45OTMgMjYuNTMxNCAxNzcuOTgxIDI2Ljg3NzhDMTc3Ljk4NyAyNy4wNTI2IDE3Ny45NTMgMjcuMjI2NCAxNzcuODgzIDI3LjM4NjZDMTc3LjgxMyAyNy41NDY3IDE3Ny43MDcgMjcuNjg5MiAxNzcuNTc1IDI3LjgwMzVDMTc3LjI5MyAyOC4wNDM3IDE3Ni45MzEgMjguMTcwMSAxNzYuNTYgMjguMTU3OUgxNzUuODQ3WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMTkzLjk2MiAyOC4zMjYzQzE5Mi4yNjggMjguMzU5MyAxOTAuNTk1IDI3Ljk0NjggMTg5LjExMiAyNy4xMzAzQzE4Ny43MjEgMjYuMzUyIDE4Ni41NzQgMjUuMjA0NCAxODUuNzk5IDIzLjgxNTNDMTg0Ljk4MSAyMi4zMzA3IDE4NC41NjcgMjAuNjU4NiAxODQuNTk4IDE4Ljk2NTJDMTg0LjU2MyAxNy4yNzQxIDE4NC45NTIgMTUuNjAwOSAxODUuNzMxIDE0LjA5ODFDMTg2LjQ1MyAxMi43MzEzIDE4Ny41MzMgMTEuNTg1NSAxODguODU3IDEwLjc4MzFDMTkwLjI0NiA5Ljk1OTEgMTkxLjgzOCA5LjUzOTIgMTkzLjQ1NCA5LjU3MUMxOTUuMDI3IDkuNTM0MjcgMTk2LjU3OCA5LjkzNjc2IDE5Ny45MzMgMTAuNzMzQzE5OS4yMDQgMTEuNTA1OSAyMDAuMjI5IDEyLjYyMDkgMjAwLjg5MSAxMy45NDkzQzIwMS42MDggMTUuNDA0OCAyMDEuOTY4IDE3LjAwOTggMjAxLjkzOCAxOC42MzEyQzIwMS45NDUgMTguNzkwMSAyMDEuOTE5IDE4Ljk0ODggMjAxLjg2IDE5LjA5NjhDMjAxLjgwMSAxOS4yNDQ3IDIwMS43MTEgMTkuMzc4NiAyMDEuNTk3IDE5LjQ4OTdDMjAxLjM1OCAxOS43MDggMjAxLjA0MiAxOS44MjMgMjAwLjcxOCAxOS44MDkzSDE4Ni4zNlYxNy42NDg2SDIwMC45OTZMMTk5LjU0NiAxOC42OTMyQzE5OS41ODggMTcuNDg2IDE5OS4zNDQgMTYuMjg1OSAxOTguODM2IDE1LjE4OTVDMTk4LjM3NiAxNC4xOTgyIDE5Ny42NDMgMTMuMzU3MyAxOTYuNzIzIDEyLjc2NDVDMTk1Ljc0NCAxMi4xNjI1IDE5NC42MTEgMTEuODU4MiAxOTMuNDYxIDExLjg4ODlDMTkyLjI3IDExLjg2MzIgMTkxLjA5NyAxMi4xNzg5IDE5MC4wODEgMTIuNzk4NUMxODkuMTA5IDEzLjQwNzIgMTg4LjMzIDE0LjI3NyAxODcuODMzIDE1LjMwNzdDMTg3LjI4NyAxNi40NDc5IDE4Ny4wMTQgMTcuNjk5MyAxODcuMDM4IDE4Ljk2MjdDMTg3LjAxMyAyMC4yMzI0IDE4Ny4zMjIgMjEuNDg2NiAxODcuOTM0IDIyLjYwMDdDMTg4LjUxMSAyMy42MzU5IDE4OS4zNTcgMjQuNDk2OSAxOTAuMzg0IDI1LjA5MjlDMTkxLjQ3NCAyNS43MTMxIDE5Mi43MTIgMjYuMDI3NCAxOTMuOTY3IDI2LjAwMjRDMTk0LjgwMiAyNS45OTczIDE5NS42MyAyNS44NTM2IDE5Ni40MTggMjUuNTc3NEMxOTcuMTM5IDI1LjM1MiAxOTcuODEgMjQuOTkyIDE5OC4zOTYgMjQuNTE2NkMxOTguNjMzIDI0LjMxODMgMTk4LjkzMSAyNC4yMDU0IDE5OS4yNDEgMjQuMTk2MUMxOTkuNTM0IDI0LjE3OSAxOTkuODIyIDI0LjI2OTggMjAwLjA1MiAyNC40NTExQzIwMC4xODQgMjQuNTU4OSAyMDAuMjkyIDI0LjY5MjEgMjAwLjM3IDI0Ljg0MjdDMjAwLjQ0OSAyNC45OTMzIDIwMC40OTYgMjUuMTU4MiAyMDAuNTA5IDI1LjMyNzVDMjAwLjUxNCAyNS40ODM0IDIwMC40ODEgMjUuNjM4MyAyMDAuNDEzIDI1Ljc3OTFDMjAwLjM0NiAyNS45MTk4IDIwMC4yNDUgMjYuMDQyMSAyMDAuMTIgMjYuMTM1OEMxOTkuMjc0IDI2LjgyMTcgMTk4LjMxMyAyNy4zNTIyIDE5Ny4yODEgMjcuNzAyNEMxOTYuMjIgMjguMTAyMSAxOTUuMDk2IDI4LjMxMzMgMTkzLjk2MiAyOC4zMjYzVjI4LjMyNjNaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0yMTcuNDUyIDI4LjMyNjJDMjE1Ljc3MSAyOC4zNTE4IDIxNC4xMTQgMjcuOTI3MyAyMTIuNjUzIDI3LjA5NzFDMjExLjI1MyAyNi4yOTc0IDIxMC4wOTMgMjUuMTQwNSAyMDkuMjkgMjMuNzQ1NkMyMDguNDU0IDIyLjI3ODggMjA4LjAyOCAyMC42MTUzIDIwOC4wNTcgMTguOTI4NkMyMDguMDMgMTcuMjU3MiAyMDguNDQ0IDE1LjYwODIgMjA5LjI1NyAxNC4xNDU3QzIxMC4wMzUgMTIuNzM2MyAyMTEuMTg1IDExLjU2NTEgMjEyLjU4MiAxMC43NThDMjEzLjk3OCA5Ljk1MDkxIDIxNS41NjkgOS41Mzg0NyAyMTcuMTg0IDkuNTY1MDRDMjE4LjYwNSA5LjU0NDE5IDIyMC4wMSA5Ljg3Mzg1IDIyMS4yNzMgMTAuNTI0N0MyMjIuNDQ0IDExLjEyNDkgMjIzLjQ1MiAxMS45OTcyIDIyNC4yMTMgMTMuMDY3OVYzLjE2NTM5QzIyNC4yMDQgMi45ODgzOCAyMjQuMjMzIDIuODExNDQgMjI0LjI5NyAyLjY0NjFDMjI0LjM2MSAyLjQ4MDc2IDIyNC40NTkgMi4zMzA3MSAyMjQuNTg1IDIuMjA1NzRDMjI0Ljg0NyAxLjk3NzgzIDIyNS4xODQgMS44NTIyNiAyMjUuNTMxIDEuODUyMjZDMjI1Ljg3OSAxLjg1MjI2IDIyNi4yMTYgMS45Nzc4MyAyMjYuNDc4IDIuMjA1NzRDMjI2LjYwNCAyLjMzMDg4IDIyNi43MDIgMi40ODA5NyAyMjYuNzY2IDIuNjQ2MjlDMjI2LjgzIDIuODExNjEgMjI2Ljg1OCAyLjk4ODQ2IDIyNi44NDkgMy4xNjUzOVYxOS4wNjA0QzIyNi44MjkgMjAuNzIyNiAyMjYuMzgxIDIyLjM1MTkgMjI1LjU0OCAyMy43OTIzQzIyNC43NDcgMjUuMTczIDIyMy41OTIgMjYuMzE3IDIyMi4yMDIgMjcuMTA3M0MyMjAuNzU2IDI3LjkyNzkgMjE5LjExNiAyOC4zNDg3IDIxNy40NTIgMjguMzI2MlpNMjE3LjQ1MiAyNS45NjgzQzIxOC42ODIgMjUuOTg4OSAyMTkuODkzIDI1LjY2ODEgMjIwLjk1IDI1LjA0MThDMjIxLjk2OCAyNC40MzM3IDIyMi44MDkgMjMuNTY5NiAyMjMuMzg3IDIyLjUzNkMyMjMuOTc2IDIxLjQyODIgMjI0LjI4MyAyMC4xOTM5IDIyNC4yODMgMTguOTQwNUMyMjQuMjgzIDE3LjY4NzIgMjIzLjk3NiAxNi40NTI5IDIyMy4zODcgMTUuMzQ1QzIyMi44MTcgMTQuMzA2NSAyMjEuOTc2IDEzLjQzOTggMjIwLjk1NCAxMi44MzU4QzIyMC4xNzEgMTIuMzczMSAyMTkuMzAzIDEyLjA3MDggMjE4LjQwMSAxMS45NDY2QzIxNy40OTkgMTEuODIyNCAyMTYuNTgxIDExLjg3ODggMjE1LjcwMSAxMi4xMTI1QzIxNC44MjEgMTIuMzQ2MSAyMTMuOTk3IDEyLjc1MjQgMjEzLjI3NyAxMy4zMDc1QzIxMi41NTYgMTMuODYyNSAyMTEuOTU0IDE0LjU1NTMgMjExLjUwNiAxNS4zNDVDMjEwLjkwNyAxNi40NDk2IDIxMC41OTQgMTcuNjg1MiAyMTAuNTk0IDE4Ljk0MDVDMjEwLjU5NCAyMC4xOTU5IDIxMC45MDcgMjEuNDMxNSAyMTEuNTA2IDIyLjUzNkMyMTIuMDk1IDIzLjU3MjMgMjEyLjk0NiAyNC40MzcyIDIxMy45NzQgMjUuMDQ1MkMyMTUuMDI2IDI1LjY2NTkgMjE2LjIzIDI1Ljk4NTMgMjE3LjQ1MiAyNS45NjgzVjI1Ljk2ODNaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00OC4yNjc4IDEzLjAyMDNIMzYuNjU2N0wzNC4yODcxIDE1LjM3ODJWMjYuOTY3OUMzNC4yODcxIDI3LjIwOTIgMzQuMzgzMyAyNy40NDA1IDM0LjU1NDQgMjcuNjExMUMzNC43MjU2IDI3Ljc4MTYgMzQuOTU3OCAyNy44Nzc0IDM1LjE5OTggMjcuODc3NEg0OC4yNjc4QzQ4LjUwOTggMjcuODc3NCA0OC43NDIgMjcuNzgxNiA0OC45MTMyIDI3LjYxMTFDNDkuMDg0MyAyNy40NDA1IDQ5LjE4MDUgMjcuMjA5MiA0OS4xODA1IDI2Ljk2NzlWMTMuOTQ1MUM0OS4xODI1IDEzLjgyNTcgNDkuMTYwOSAxMy43MDcgNDkuMTE2OSAxMy41OTU5QzQ5LjA3MjkgMTMuNDg0NyA0OS4wMDc0IDEzLjM4MzMgNDguOTI0MSAxMy4yOTc1QzQ4Ljg0MDcgMTMuMjExNiA0OC43NDEyIDEzLjE0MjkgNDguNjMxMyAxMy4wOTUzQzQ4LjUyMTMgMTMuMDQ3OCA0OC40MDMgMTMuMDIyMyA0OC4yODMxIDEzLjAyMDNINDguMjY3OFpNNDcuNzE5MyAyNi40MDY5SDM1Ljc0ODNWMTYuMDE0TDM3LjI1MDQgMTQuNTE3MUg0Ny43MDk5TDQ3LjcxOTMgMjYuNDA2OVoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTM3LjgyODcgMTEuMDQ4M0gzNi45MDA2VjEyLjI3MjNIMzcuODI4N1YxMS4wNDgzWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMzkuMjgyMSAxMS4wNDgzSDM4LjM1NFYxMi4yNzIzSDM5LjI4MjFWMTEuMDQ4M1oiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTQwLjczOTggMTEuMDQ4M0gzOS44MTE4VjEyLjI3MjNINDAuNzM5OFYxMS4wNDgzWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDIuMTkzNCAxMS4wNDgzSDQxLjI2NTRWMTIuMjcyM0g0Mi4xOTM0VjExLjA0ODNaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00My42NTA1IDExLjA0ODNINDIuNzIyNFYxMi4yNzIzSDQzLjY1MDVWMTEuMDQ4M1oiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTQ2LjU2MDkgMTEuMDQ4M0g0NS42MzI4VjEyLjI3MjNINDYuNTYwOVYxMS4wNDgzWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDUuMTAzOCAxMS4wNDgzSDQ0LjE3NThWMTIuMjcyM0g0NS4xMDM4VjExLjA0ODNaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0zNy41NTQ5IDExLjEwMzVIMzcuMTc5NlY4Ljg0NTkxTDM2LjA3MDcgNy43NDY4NkgzNS43OTM1VjcuMzcyODZIMzYuMjI3NkwzNy41NTQ5IDguNjkxMjFWMTEuMTAzNVoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTM1LjI0MDcgOC4yNDA3NEMzNS4xMDU4IDguMjQwNzQgMzQuOTczOCA4LjIwMDg2IDM0Ljg2MTYgOC4xMjYxNEMzNC43NDk0IDguMDUxNDIgMzQuNjYxOSA3Ljk0NTIyIDM0LjYxMDMgNy44MjA5NkMzNC41NTg2IDcuNjk2NzEgMzQuNTQ1MSA3LjU1OTk4IDM0LjU3MTUgNy40MjgwOEMzNC41OTc4IDcuMjk2MTcgMzQuNjYyOCA3LjE3NSAzNC43NTgyIDcuMDc5OUMzNC44NTM3IDYuOTg0ODEgMzQuOTc1MiA2LjkyMDA0IDM1LjEwNzYgNi44OTM4QzM1LjI0IDYuODY3NTcgMzUuMzc3MiA2Ljg4MTAzIDM1LjUwMTkgNi45MzI1QzM1LjYyNjYgNi45ODM5NyAzNS43MzMyIDcuMDcxMTIgMzUuODA4MSA3LjE4Mjk1QzM1Ljg4MzEgNy4yOTQ3OCAzNS45MjMxIDcuNDI2MjUgMzUuOTIzMSA3LjU2MDc0QzM1LjkyMzEgNy43NDEwOCAzNS44NTEzIDcuOTE0MDUgMzUuNzIzMyA4LjA0MTU3QzM1LjU5NTMgOC4xNjkwOSAzNS40MjE3IDguMjQwNzQgMzUuMjQwNyA4LjI0MDc0VjguMjQwNzRaTTM1LjI0MDcgNy4yNTMwNEMzNS4xNzk4IDcuMjUzMDQgMzUuMTIwMyA3LjI3MTAzIDM1LjA2OTcgNy4zMDQ3NUMzNS4wMTkgNy4zMzg0NyAzNC45Nzk2IDcuMzg2MzkgMzQuOTU2MyA3LjQ0MjQ2QzM0LjkzMjkgNy40OTg1MyAzNC45MjY5IDcuNTYwMjMgMzQuOTM4NyA3LjYxOTc1QzM0Ljk1MDYgNy42NzkyNyAzNC45Nzk5IDcuNzMzOTUgMzUuMDIzIDcuNzc2ODZDMzUuMDY2MSA3LjgxOTc4IDM1LjEyMDkgNy44NDkgMzUuMTgwNyA3Ljg2MDg0QzM1LjI0MDQgNy44NzI2OCAzNS4zMDIzIDcuODY2NiAzNS4zNTg2IDcuODQzMzhDMzUuNDE0OSA3LjgyMDE1IDM1LjQ2MjkgNy43ODA4MiAzNS40OTY4IDcuNzMwMzZDMzUuNTMwNiA3LjY3OTkgMzUuNTQ4NyA3LjYyMDU4IDM1LjU0ODcgNy41NTk4OUMzNS41NDg1IDcuNDc4NTcgMzUuNTE1OSA3LjQwMDY2IDM1LjQ1ODIgNy4zNDMxNkMzNS40MDA1IDcuMjg1NjYgMzUuMzIyMyA3LjI1MzI2IDM1LjI0MDcgNy4yNTMwNFY3LjI1MzA0WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDYuMjg2MiAxMS4xMDM1SDQ1LjkxMDlWOC42OTEyMUw0Ny4yMzM5IDcuMzcyODZINDcuNjY4MVY3Ljc0Njg2SDQ3LjM4OTFMNDYuMjg2MiA4Ljg0NTkxVjExLjEwMzVaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00OC4yMiA4LjI0MDc0QzQ4LjA4NSA4LjI0MDc0IDQ3Ljk1MzEgOC4yMDA4NiA0Ny44NDA5IDguMTI2MTRDNDcuNzI4NyA4LjA1MTQyIDQ3LjY0MTIgNy45NDUyMiA0Ny41ODk1IDcuODIwOTZDNDcuNTM3OSA3LjY5NjcxIDQ3LjUyNDQgNy41NTk5OCA0Ny41NTA3IDcuNDI4MDhDNDcuNTc3IDcuMjk2MTcgNDcuNjQyIDcuMTc1IDQ3LjczNzUgNy4wNzk5QzQ3LjgzMjkgNi45ODQ4MSA0Ny45NTQ1IDYuOTIwMDQgNDguMDg2OSA2Ljg5MzhDNDguMjE5MiA2Ljg2NzU3IDQ4LjM1NjQgNi44ODEwMyA0OC40ODExIDYuOTMyNUM0OC42MDU4IDYuOTgzOTcgNDguNzEyNCA3LjA3MTEyIDQ4Ljc4NzQgNy4xODI5NUM0OC44NjI0IDcuMjk0NzggNDguOTAyNCA3LjQyNjI1IDQ4LjkwMjQgNy41NjA3NEM0OC45MDI0IDcuNzQxMDggNDguODMwNSA3LjkxNDA1IDQ4LjcwMjUgOC4wNDE1N0M0OC41NzQ2IDguMTY5MDkgNDguNDAxIDguMjQwNzQgNDguMjIgOC4yNDA3NFY4LjI0MDc0Wk00OC4yMiA3LjI1MzA0QzQ4LjE1OTEgNy4yNTMwNCA0OC4wOTk2IDcuMjcxMDMgNDguMDQ4OSA3LjMwNDc1QzQ3Ljk5ODMgNy4zMzg0NyA0Ny45NTg4IDcuMzg2MzkgNDcuOTM1NSA3LjQ0MjQ2QzQ3LjkxMjIgNy40OTg1MyA0Ny45MDYxIDcuNTYwMjMgNDcuOTE4IDcuNjE5NzVDNDcuOTI5OSA3LjY3OTI3IDQ3Ljk1OTIgNy43MzM5NSA0OC4wMDIzIDcuNzc2ODZDNDguMDQ1MyA3LjgxOTc4IDQ4LjEwMDIgNy44NDkgNDguMTU5OSA3Ljg2MDg0QzQ4LjIxOTcgNy44NzI2OCA0OC4yODE2IDcuODY2NiA0OC4zMzc4IDcuODQzMzhDNDguMzk0MSA3LjgyMDE1IDQ4LjQ0MjIgNy43ODA4MiA0OC40NzYgNy43MzAzNkM0OC41MDk5IDcuNjc5OSA0OC41Mjc5IDcuNjIwNTggNDguNTI3OSA3LjU1OTg5QzQ4LjUyNzcgNy40Nzg1NyA0OC40OTUyIDcuNDAwNjYgNDguNDM3NSA3LjM0MzE2QzQ4LjM3OTggNy4yODU2NiA0OC4zMDE2IDcuMjUzMjYgNDguMjIgNy4yNTMwNFoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTQxLjkxOCAxMS4xMDM1SDQxLjU0MjdWNy44Mzc4Mkw0Mi44NjU3IDYuNTE5NDdINDMuMzA0MlY2Ljg5MzQ3SDQzLjAyMThMNDEuOTE4OSA3Ljk5MjUyTDQxLjkxOCAxMS4xMDM1WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDMuODU2IDcuMzg4MTdDNDMuNzIxIDcuMzg4MTcgNDMuNTg5MSA3LjM0ODI5IDQzLjQ3NjkgNy4yNzM1N0M0My4zNjQ2IDcuMTk4ODUgNDMuMjc3MiA3LjA5MjY1IDQzLjIyNTUgNi45NjgzOUM0My4xNzM5IDYuODQ0MTQgNDMuMTYwNCA2LjcwNzQxIDQzLjE4NjcgNi41NzU1MUM0My4yMTMgNi40NDM2IDQzLjI3OCA2LjMyMjQ0IDQzLjM3MzUgNi4yMjczNEM0My40Njg5IDYuMTMyMjQgNDMuNTkwNSA2LjA2NzQ3IDQzLjcyMjkgNi4wNDEyM0M0My44NTUyIDYuMDE1IDQzLjk5MjQgNi4wMjg0NiA0NC4xMTcxIDYuMDc5OTNDNDQuMjQxOCA2LjEzMTQgNDQuMzQ4NCA2LjIxODU1IDQ0LjQyMzQgNi4zMzAzOEM0NC40OTg0IDYuNDQyMjEgNDQuNTM4NCA2LjU3MzY4IDQ0LjUzODQgNi43MDgxN0M0NC41Mzg0IDYuODg4NTIgNDQuNDY2NSA3LjA2MTQ4IDQ0LjMzODUgNy4xODlDNDQuMjEwNSA3LjMxNjUzIDQ0LjAzNyA3LjM4ODE3IDQzLjg1NiA3LjM4ODE3VjcuMzg4MTdaTTQzLjg1NiA2LjQwMDQ3QzQzLjc5NTEgNi40MDA0NyA0My43MzU1IDYuNDE4NDcgNDMuNjg0OSA2LjQ1MjE4QzQzLjYzNDMgNi40ODU5IDQzLjU5NDggNi41MzM4MiA0My41NzE1IDYuNTg5ODlDNDMuNTQ4MiA2LjY0NTk2IDQzLjU0MjEgNi43MDc2NiA0My41NTQgNi43NjcxOEM0My41NjU4IDYuODI2NyA0My41OTUyIDYuODgxMzggNDMuNjM4MiA2LjkyNDI5QzQzLjY4MTMgNi45NjcyMSA0My43MzYyIDYuOTk2NDMgNDMuNzk1OSA3LjAwODI3QzQzLjg1NTYgNy4wMjAxMSA0My45MTc2IDcuMDE0MDQgNDMuOTczOCA2Ljk5MDgxQzQ0LjAzMDEgNi45Njc1OSA0NC4wNzgyIDYuOTI4MjYgNDQuMTEyIDYuODc3OEM0NC4xNDU5IDYuODI3MzMgNDQuMTYzOSA2Ljc2ODAxIDQ0LjE2MzkgNi43MDczMkM0NC4xNjM5IDYuNjI1ODYgNDQuMTMxNSA2LjU0NzcyIDQ0LjA3MzggNi40OTAwNEM0NC4wMTYxIDYuNDMyMzYgNDMuOTM3NyA2LjM5OTg0IDQzLjg1NiA2LjM5OTYyVjYuNDAwNDdaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00NC44MjkzIDExLjEwNDRINDQuNDU0VjcuODM3ODRMNDUuNjcwMyA2LjYyOTE0VjYuMTE5MTRMNDQuMTY0OCA0LjYxODg5VjMuNzk2OTRINDQuNTQwMVY0LjQ2NDE5TDQ2LjA0NTcgNS45NjQ0NFY2Ljc4NTU0TDQ0LjgyOTMgNy45OTQyNFYxMS4xMDQ0WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMzkuMDA3NSAxMS4xMDE5SDM4LjYzMjFWNy4yMjVMMzcuNTI5MiA2LjEyNTk1SDM2LjIyMDdWNS43NTE5NUgzNy42ODQ0TDM5LjAwNzUgNy4wNzAzVjExLjEwMTlaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00MC40NjQ0IDUuNDQ1MUg0MC4wODkxVjExLjEwMzVINDAuNDY0NFY1LjQ0NTFaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0zNS42Njg3IDYuNjIwNjVDMzUuNTMzOCA2LjYyMDY1IDM1LjQwMTggNi41ODA3NyAzNS4yODk2IDYuNTA2MDVDMzUuMTc3NCA2LjQzMTMzIDM1LjA4OTkgNi4zMjUxMyAzNS4wMzgzIDYuMjAwODhDMzQuOTg2NiA2LjA3NjYyIDM0Ljk3MzEgNS45Mzk5IDM0Ljk5OTQgNS44MDc5OUMzNS4wMjU4IDUuNjc2MDggMzUuMDkwOCA1LjU1NDkyIDM1LjE4NjIgNS40NTk4MkMzNS4yODE2IDUuMzY0NzIgMzUuNDAzMiA1LjI5OTk1IDM1LjUzNTYgNS4yNzM3MkMzNS42NjggNS4yNDc0OCAzNS44MDUyIDUuMjYwOTUgMzUuOTI5OSA1LjMxMjQxQzM2LjA1NDYgNS4zNjM4OCAzNi4xNjExIDUuNDUxMDQgMzYuMjM2MSA1LjU2Mjg2QzM2LjMxMTEgNS42NzQ2OSAzNi4zNTExIDUuODA2MTYgMzYuMzUxMSA1Ljk0MDY1QzM2LjM1MTEgNi4xMjEgMzYuMjc5MiA2LjI5Mzk2IDM2LjE1MTMgNi40MjE0OEMzNi4wMjMzIDYuNTQ5MDEgMzUuODQ5NyA2LjYyMDY1IDM1LjY2ODcgNi42MjA2NVY2LjYyMDY1Wk0zNS42Njg3IDUuNjMyOTVDMzUuNjA3OCA1LjYzMjk1IDM1LjU0ODMgNS42NTA5NSAzNS40OTc3IDUuNjg0NjZDMzUuNDQ3IDUuNzE4MzggMzUuNDA3NSA1Ljc2NjMgMzUuMzg0MiA1LjgyMjM3QzM1LjM2MDkgNS44Nzg0NCAzNS4zNTQ4IDUuOTQwMTQgMzUuMzY2NyA1Ljk5OTY2QzM1LjM3ODYgNi4wNTkxOSAzNS40MDc5IDYuMTEzODYgMzUuNDUxIDYuMTU2NzhDMzUuNDk0IDYuMTk5NjkgMzUuNTQ4OSA2LjIyODkxIDM1LjYwODYgNi4yNDA3NUMzNS42Njg0IDYuMjUyNTkgMzUuNzMwMyA2LjI0NjUyIDM1Ljc4NjYgNi4yMjMyOUMzNS44NDI4IDYuMjAwMDcgMzUuODkwOSA2LjE2MDc0IDM1LjkyNDggNi4xMTAyOEMzNS45NTg2IDYuMDU5ODIgMzUuOTc2NyA2LjAwMDQ5IDM1Ljk3NjcgNS45Mzk4QzM1Ljk3NjggNS44OTk0MyAzNS45Njg5IDUuODU5NDQgMzUuOTUzNSA1LjgyMjExQzM1LjkzOCA1Ljc4NDc5IDM1LjkxNTQgNS43NTA4NiAzNS44ODY4IDUuNzIyMjhDMzUuODU4MiA1LjY5MzY5IDM1LjgyNDIgNS42NzEwMSAzNS43ODY4IDUuNjU1NTRDMzUuNzQ5MyA1LjY0MDA3IDM1LjcwOTIgNS42MzIxIDM1LjY2ODcgNS42MzIxVjUuNjMyOTVaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00MC4yNzY5IDUuNjI5NTNDNDAuMTQxOSA1LjYyOTUzIDQwLjAxIDUuNTg5NjUgMzkuODk3OCA1LjUxNDkzQzM5Ljc4NTUgNS40NDAyMSAzOS42OTgxIDUuMzM0MDEgMzkuNjQ2NCA1LjIwOTc2QzM5LjU5NDggNS4wODU1IDM5LjU4MTMgNC45NDg3OCAzOS42MDc2IDQuODE2ODdDMzkuNjMzOSA0LjY4NDk2IDM5LjY5ODkgNC41NjM4IDM5Ljc5NDQgNC40Njg3QzM5Ljg4OTggNC4zNzM2IDQwLjAxMTQgNC4zMDg4NCA0MC4xNDM4IDQuMjgyNkM0MC4yNzYxIDQuMjU2MzYgNDAuNDEzMyA0LjI2OTgzIDQwLjUzOCA0LjMyMTI5QzQwLjY2MjcgNC4zNzI3NiA0MC43NjkzIDQuNDU5OTIgNDAuODQ0MyA0LjU3MTc0QzQwLjkxOTMgNC42ODM1NyA0MC45NTkzIDQuODE1MDQgNDAuOTU5MyA0Ljk0OTUzQzQwLjk1OTMgNS4xMjk4OCA0MC44ODc0IDUuMzAyODQgNDAuNzU5NCA1LjQzMDM2QzQwLjYzMTQgNS41NTc4OSA0MC40NTc5IDUuNjI5NTMgNDAuMjc2OSA1LjYyOTUzWk00MC4yNzY5IDQuNjQxODNDNDAuMjE2IDQuNjQxODMgNDAuMTU2NCA0LjY1OTgzIDQwLjEwNTggNC42OTM1NEM0MC4wNTUyIDQuNzI3MjYgNDAuMDE1NyA0Ljc3NTE5IDM5Ljk5MjQgNC44MzEyNUMzOS45NjkxIDQuODg3MzIgMzkuOTYzIDQuOTQ5MDIgMzkuOTc0OSA1LjAwODU0QzM5Ljk4NjcgNS4wNjgwNyA0MC4wMTYxIDUuMTIyNzQgNDAuMDU5MSA1LjE2NTY2QzQwLjEwMjIgNS4yMDg1NyA0MC4xNTcxIDUuMjM3OCA0MC4yMTY4IDUuMjQ5NjRDNDAuMjc2NSA1LjI2MTQ4IDQwLjMzODUgNS4yNTU0IDQwLjM5NDcgNS4yMzIxN0M0MC40NTEgNS4yMDg5NSA0MC40OTkxIDUuMTY5NjIgNDAuNTMyOSA1LjExOTE2QzQwLjU2NjggNS4wNjg3IDQwLjU4NDggNS4wMDkzNyA0MC41ODQ4IDQuOTQ4NjhDNDAuNTg0OCA0Ljg2NzIyIDQwLjU1MjQgNC43ODkwOCA0MC40OTQ3IDQuNzMxNEM0MC40MzcgNC42NzM3MiA0MC4zNTg2IDQuNjQxMjEgNDAuMjc2OSA0LjY0MDk4VjQuNjQxODNaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00NC4zNTE2IDMuOTgyMjJDNDQuMjE2NiAzLjk4MjIyIDQ0LjA4NDcgMy45NDIzNCA0My45NzI1IDMuODY3NjJDNDMuODYwMiAzLjc5MjkgNDMuNzcyOCAzLjY4NjcgNDMuNzIxMSAzLjU2MjQ1QzQzLjY2OTUgMy40MzgxOSA0My42NTYgMy4zMDE0NyA0My42ODIzIDMuMTY5NTZDNDMuNzA4NiAzLjAzNzY1IDQzLjc3MzYgMi45MTY0OSA0My44NjkxIDIuODIxMzlDNDMuOTY0NSAyLjcyNjI5IDQ0LjA4NjEgMi42NjE1MyA0NC4yMTg1IDIuNjM1MjlDNDQuMzUwOCAyLjYwOTA1IDQ0LjQ4OCAyLjYyMjUyIDQ0LjYxMjcgMi42NzM5OUM0NC43Mzc0IDIuNzI1NDUgNDQuODQ0IDIuODEyNjEgNDQuOTE5IDIuOTI0NDRDNDQuOTk0IDMuMDM2MjYgNDUuMDM0IDMuMTY3NzMgNDUuMDM0IDMuMzAyMjJDNDUuMDM0IDMuNDgyNTcgNDQuOTYyMSAzLjY1NTUzIDQ0LjgzNDEgMy43ODMwNkM0NC43MDYxIDMuOTEwNTggNDQuNTMyNiAzLjk4MjIyIDQ0LjM1MTYgMy45ODIyMlYzLjk4MjIyWk00NC4zNTE2IDIuOTkzNjdDNDQuMjkwNyAyLjk5MzY3IDQ0LjIzMTIgMy4wMTE2NyA0NC4xODA1IDMuMDQ1MzlDNDQuMTI5OSAzLjA3OTEgNDQuMDkwNCAzLjEyNzAzIDQ0LjA2NzEgMy4xODMxQzQ0LjA0MzggMy4yMzkxNyA0NC4wMzc3IDMuMzAwODYgNDQuMDQ5NiAzLjM2MDM5QzQ0LjA2MTUgMy40MTk5MSA0NC4wOTA4IDMuNDc0NTkgNDQuMTMzOSAzLjUxNzVDNDQuMTc2OSAzLjU2MDQxIDQ0LjIzMTggMy41ODk2NCA0NC4yOTE1IDMuNjAxNDhDNDQuMzUxMyAzLjYxMzMyIDQ0LjQxMzIgMy42MDcyNCA0NC40Njk0IDMuNTg0MDJDNDQuNTI1NyAzLjU2MDc5IDQ0LjU3MzggMy41MjE0NiA0NC42MDc2IDMuNDcxQzQ0LjY0MTUgMy40MjA1NCA0NC42NTk1IDMuMzYxMjEgNDQuNjU5NSAzLjMwMDUyQzQ0LjY1OTMgMy4yMTkyMSA0NC42MjY4IDMuMTQxMjkgNDQuNTY5MSAzLjA4MzhDNDQuNTExNCAzLjAyNjMgNDQuNDMzMiAyLjk5MzkgNDQuMzUxNiAyLjk5MzY3WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDMuMzc1OCA5LjIyNTA0SDQzLjAwMDVWMTEuMTAzNUg0My4zNzU4VjkuMjI1MDRaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00My4xODcgOS40MTI4OUM0My4wNTIxIDkuNDEyODkgNDIuOTIwMSA5LjM3MzAxIDQyLjgwNzkgOS4yOTgyOUM0Mi42OTU3IDkuMjIzNTcgNDIuNjA4MiA5LjExNzM3IDQyLjU1NjYgOC45OTMxMUM0Mi41MDQ5IDguODY4ODYgNDIuNDkxNCA4LjczMjEzIDQyLjUxNzggOC42MDAyM0M0Mi41NDQxIDguNDY4MzIgNDIuNjA5MSA4LjM0NzE1IDQyLjcwNDUgOC4yNTIwNUM0Mi43OTk5IDguMTU2OTUgNDIuOTIxNSA4LjA5MjE5IDQzLjA1MzkgOC4wNjU5NUM0My4xODYzIDguMDM5NzIgNDMuMzIzNSA4LjA1MzE4IDQzLjQ0ODIgOC4xMDQ2NUM0My41NzI5IDguMTU2MTIgNDMuNjc5NSA4LjI0MzI3IDQzLjc1NDQgOC4zNTUxQzQzLjgyOTQgOC40NjY5MiA0My44Njk0IDguNTk4NCA0My44Njk0IDguNzMyODlDNDMuODY5NCA4LjkxMzI0IDQzLjc5NzUgOS4wODYyIDQzLjY2OTYgOS4yMTM3MkM0My41NDE2IDkuMzQxMjUgNDMuMzY4IDkuNDEyODkgNDMuMTg3IDkuNDEyODlWOS40MTI4OVpNNDMuMTg3IDguNDI1MTlDNDMuMTI2MSA4LjQyNTE5IDQzLjA2NjYgOC40NDMxOCA0My4wMTYgOC40NzY5QzQyLjk2NTMgOC41MTA2MiA0Mi45MjU5IDguNTU4NTQgNDIuOTAyNSA4LjYxNDYxQzQyLjg3OTIgOC42NzA2OCA0Mi44NzMxIDguNzMyMzggNDIuODg1IDguNzkxOUM0Mi44OTY5IDguODUxNDMgNDIuOTI2MiA4LjkwNjEgNDIuOTY5MyA4Ljk0OTAxQzQzLjAxMjQgOC45OTE5MyA0My4wNjcyIDkuMDIxMTUgNDMuMTI3IDkuMDMyOTlDNDMuMTg2NyA5LjA0NDgzIDQzLjI0ODYgOS4wMzg3NiA0My4zMDQ5IDkuMDE1NTNDNDMuMzYxMSA4Ljk5MjMxIDQzLjQwOTIgOC45NTI5OCA0My40NDMxIDguOTAyNTFDNDMuNDc2OSA4Ljg1MjA1IDQzLjQ5NSA4Ljc5MjczIDQzLjQ5NSA4LjczMjA0QzQzLjQ5NTEgOC42OTE2NyA0My40ODcyIDguNjUxNjggNDMuNDcxOCA4LjYxNDM1QzQzLjQ1NjQgOC41NzcwMiA0My40MzM3IDguNTQzMSA0My40MDUxIDguNTE0NTFDNDMuMzc2NSA4LjQ4NTkzIDQzLjM0MjUgOC40NjMyNSA0My4zMDUxIDguNDQ3NzhDNDMuMjY3NyA4LjQzMjMgNDMuMjI3NiA4LjQyNDM0IDQzLjE4NyA4LjQyNDM0VjguNDI1MTlaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00Ni41NjA5IDI4LjYyNjNINDUuNjMyOFYyOS44NTAzSDQ2LjU2MDlWMjguNjI2M1oiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTQ1LjEwNzMgMjguNjI2M0g0NC4xNzkyVjI5Ljg1MDNINDUuMTA3M1YyOC42MjYzWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDMuNjUwNSAyOC42MjYzSDQyLjcyMjRWMjkuODUwM0g0My42NTA1VjI4LjYyNjNaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00Mi4xOTY5IDI4LjYyNjNINDEuMjY4OFYyOS44NTAzSDQyLjE5NjlWMjguNjI2M1oiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTQwLjczOTggMjguNjI2M0gzOS44MTE4VjI5Ljg1MDNINDAuNzM5OFYyOC42MjYzWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMzcuODI4NyAyOC42MjYzSDM2LjkwMDZWMjkuODUwM0gzNy44Mjg3VjI4LjYyNjNaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0zOS4yODY1IDI4LjYyNjNIMzguMzU4NFYyOS44NTAzSDM5LjI4NjVWMjguNjI2M1oiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTQ3LjY2ODkgMzMuNTI0OEg0Ny4yMzM5TDQ1LjkxMDkgMzIuMjAyMlYyOS43ODk5SDQ2LjI4NjJWMzIuMDQ3NUw0Ny4zODkxIDMzLjE1MjVINDcuNjY4MUw0Ny42Njg5IDMzLjUyNDhaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00OC4yMiAzNC4wMjEyQzQ4LjA4NSAzNC4wMjEyIDQ3Ljk1MzEgMzMuOTgxMyA0Ny44NDA5IDMzLjkwNjZDNDcuNzI4NyAzMy44MzE5IDQ3LjY0MTIgMzMuNzI1NyA0Ny41ODk1IDMzLjYwMTRDNDcuNTM3OSAzMy40NzcyIDQ3LjUyNDQgMzMuMzQwNSA0Ny41NTA3IDMzLjIwODZDNDcuNTc3IDMzLjA3NjcgNDcuNjQyIDMyLjk1NTUgNDcuNzM3NSAzMi44NjA0QzQ3LjgzMjkgMzIuNzY1MyA0Ny45NTQ1IDMyLjcwMDUgNDguMDg2OSAzMi42NzQzQzQ4LjIxOTIgMzIuNjQ4MSA0OC4zNTY0IDMyLjY2MTUgNDguNDgxMSAzMi43MTNDNDguNjA1OCAzMi43NjQ1IDQ4LjcxMjQgMzIuODUxNiA0OC43ODc0IDMyLjk2MzRDNDguODYyNCAzMy4wNzUzIDQ4LjkwMjQgMzMuMjA2NyA0OC45MDI0IDMzLjM0MTJDNDguOTAyNCAzMy41MjE2IDQ4LjgzMDUgMzMuNjk0NSA0OC43MDI1IDMzLjgyMjFDNDguNTc0NiAzMy45NDk2IDQ4LjQwMSAzNC4wMjEyIDQ4LjIyIDM0LjAyMTJaTTQ4LjIyIDMzLjAzMjdDNDguMTU5MSAzMy4wMzI3IDQ4LjA5OTYgMzMuMDUwNyA0OC4wNDg5IDMzLjA4NDRDNDcuOTk4MyAzMy4xMTgxIDQ3Ljk1ODggMzMuMTY2IDQ3LjkzNTUgMzMuMjIyMUM0Ny45MTIyIDMzLjI3ODIgNDcuOTA2MSAzMy4zMzk5IDQ3LjkxOCAzMy4zOTk0QzQ3LjkyOTkgMzMuNDU4OSA0Ny45NTkyIDMzLjUxMzYgNDguMDAyMyAzMy41NTY1QzQ4LjA0NTMgMzMuNTk5NCA0OC4xMDAyIDMzLjYyODYgNDguMTU5OSAzMy42NDA1QzQ4LjIxOTcgMzMuNjUyMyA0OC4yODE2IDMzLjY0NjIgNDguMzM3OCAzMy42MjNDNDguMzk0MSAzMy41OTk4IDQ4LjQ0MjIgMzMuNTYwNSA0OC40NzYgMzMuNTFDNDguNTA5OSAzMy40NTk1IDQ4LjUyNzkgMzMuNDAwMiA0OC41Mjc5IDMzLjMzOTVDNDguNTI4IDMzLjI5OTEgNDguNTIwMiAzMy4yNTkxIDQ4LjUwNDggMzMuMjIxN0M0OC40ODkzIDMzLjE4NDMgNDguNDY2NyAzMy4xNTA0IDQ4LjQzODEgMzMuMTIxN0M0OC40MDk1IDMzLjA5MzEgNDguMzc1NSAzMy4wNzAzIDQ4LjMzODEgMzMuMDU0N0M0OC4zMDA3IDMzLjAzOTIgNDguMjYwNSAzMy4wMzExIDQ4LjIyIDMzLjAzMVYzMy4wMzI3WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMzYuMjI3NiAzMy41MjQ4SDM1Ljc5MzVWMzMuMTUwOEgzNi4wNzI0TDM3LjE4MTMgMzIuMDQ1OFYyOS43ODk5SDM3LjU1NjZWMzIuMjAyMkwzNi4yMjc2IDMzLjUyNDhaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0zNS4yNDA3IDM0LjAyMTJDMzUuMTA1OCAzNC4wMjEyIDM0Ljk3MzggMzMuOTgxMyAzNC44NjE2IDMzLjkwNjZDMzQuNzQ5NCAzMy44MzE5IDM0LjY2MTkgMzMuNzI1NyAzNC42MTAzIDMzLjYwMTRDMzQuNTU4NiAzMy40NzcyIDM0LjU0NTEgMzMuMzQwNSAzNC41NzE1IDMzLjIwODZDMzQuNTk3OCAzMy4wNzY3IDM0LjY2MjggMzIuOTU1NSAzNC43NTgyIDMyLjg2MDRDMzQuODUzNyAzMi43NjUzIDM0Ljk3NTIgMzIuNzAwNSAzNS4xMDc2IDMyLjY3NDNDMzUuMjQgMzIuNjQ4MSAzNS4zNzcyIDMyLjY2MTUgMzUuNTAxOSAzMi43MTNDMzUuNjI2NiAzMi43NjQ1IDM1LjczMzIgMzIuODUxNiAzNS44MDgxIDMyLjk2MzRDMzUuODgzMSAzMy4wNzUzIDM1LjkyMzEgMzMuMjA2NyAzNS45MjMxIDMzLjM0MTJDMzUuOTIzMSAzMy41MjE2IDM1Ljg1MTMgMzMuNjk0NSAzNS43MjMzIDMzLjgyMjFDMzUuNTk1MyAzMy45NDk2IDM1LjQyMTcgMzQuMDIxMiAzNS4yNDA3IDM0LjAyMTJaTTM1LjI0MDcgMzMuMDMyN0MzNS4xNzk4IDMzLjAzMjcgMzUuMTIwMyAzMy4wNTA3IDM1LjA2OTcgMzMuMDg0NEMzNS4wMTkgMzMuMTE4MSAzNC45Nzk2IDMzLjE2NiAzNC45NTYzIDMzLjIyMjFDMzQuOTMyOSAzMy4yNzgyIDM0LjkyNjkgMzMuMzM5OSAzNC45Mzg3IDMzLjM5OTRDMzQuOTUwNiAzMy40NTg5IDM0Ljk3OTkgMzMuNTEzNiAzNS4wMjMgMzMuNTU2NUMzNS4wNjYxIDMzLjU5OTQgMzUuMTIwOSAzMy42Mjg2IDM1LjE4MDcgMzMuNjQwNUMzNS4yNDA0IDMzLjY1MjMgMzUuMzAyMyAzMy42NDYyIDM1LjM1ODYgMzMuNjIzQzM1LjQxNDkgMzMuNTk5OCAzNS40NjI5IDMzLjU2MDUgMzUuNDk2OCAzMy41MUMzNS41MzA2IDMzLjQ1OTUgMzUuNTQ4NyAzMy40MDAyIDM1LjU0ODcgMzMuMzM5NUMzNS41NDg4IDMzLjI5OTEgMzUuNTQwOSAzMy4yNTkxIDM1LjUyNTUgMzMuMjIxN0MzNS41MTAxIDMzLjE4NDMgMzUuNDg3NCAzMy4xNTA0IDM1LjQ1ODggMzMuMTIxN0MzNS40MzAyIDMzLjA5MzEgMzUuMzk2MyAzMy4wNzAzIDM1LjM1ODggMzMuMDU0N0MzNS4zMjE0IDMzLjAzOTIgMzUuMjgxMyAzMy4wMzExIDM1LjI0MDcgMzMuMDMxVjMzLjAzMjdaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00MC41OTU3IDM0LjM3NDhINDAuMTU3MlYzNC4wMDA4SDQwLjQ0MDRMNDEuNTQzNCAzMi45MDE4VjI5Ljc5MDhINDEuOTE4N1YzMy4wNTY1TDQwLjU5NTcgMzQuMzc0OFoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTM5LjYwODkgMzQuODY3OEMzOS40NzM5IDM0Ljg2NzggMzkuMzQyIDM0LjgyOCAzOS4yMjk4IDM0Ljc1MzJDMzkuMTE3NiAzNC42Nzg1IDM5LjAzMDEgMzQuNTcyMyAzOC45Nzg1IDM0LjQ0ODFDMzguOTI2OCAzNC4zMjM4IDM4LjkxMzMgMzQuMTg3MSAzOC45Mzk2IDM0LjA1NTJDMzguOTY2IDMzLjkyMzMgMzkuMDMwOSAzMy44MDIxIDM5LjEyNjQgMzMuNzA3QzM5LjIyMTggMzMuNjExOSAzOS4zNDM0IDMzLjU0NzEgMzkuNDc1OCAzMy41MjA5QzM5LjYwODIgMzMuNDk0NyAzOS43NDU0IDMzLjUwODEgMzkuODcwMSAzMy41NTk2QzM5Ljk5NDcgMzMuNjExMSA0MC4xMDEzIDMzLjY5ODIgNDAuMTc2MyAzMy44MTAxQzQwLjI1MTMgMzMuOTIxOSA0MC4yOTEzIDM0LjA1MzMgNDAuMjkxMyAzNC4xODc4QzQwLjI5MTMgMzQuMzY4MiA0MC4yMTk0IDM0LjU0MTEgNDAuMDkxNCAzNC42Njg3QzM5Ljk2MzUgMzQuNzk2MiAzOS43ODk5IDM0Ljg2NzggMzkuNjA4OSAzNC44Njc4VjM0Ljg2NzhaTTM5LjYwODkgMzMuODgwMUMzOS41NDggMzMuODgwMSAzOS40ODg1IDMzLjg5ODEgMzkuNDM3OCAzMy45MzE5QzM5LjM4NzIgMzMuOTY1NiAzOS4zNDc3IDM0LjAxMzUgMzkuMzI0NCAzNC4wNjk2QzM5LjMwMTEgMzQuMTI1NiAzOS4yOTUgMzQuMTg3MyAzOS4zMDY5IDM0LjI0NjlDMzkuMzE4OCAzNC4zMDY0IDM5LjM0ODEgMzQuMzYxMSAzOS4zOTEyIDM0LjQwNEMzOS40MzQyIDM0LjQ0NjkgMzkuNDg5MSAzNC40NzYxIDM5LjU0ODggMzQuNDg3OUMzOS42MDg2IDM0LjQ5OTggMzkuNjcwNSAzNC40OTM3IDM5LjcyNjggMzQuNDcwNUMzOS43ODMgMzQuNDQ3MyAzOS44MzExIDM0LjQwNzkgMzkuODY0OSAzNC4zNTc1QzM5Ljg5ODggMzQuMzA3IDM5LjkxNjggMzQuMjQ3NyAzOS45MTY4IDM0LjE4N0MzOS45MTY2IDM0LjEwNTcgMzkuODg0MSAzNC4wMjc4IDM5LjgyNjQgMzMuOTcwM0MzOS43Njg3IDMzLjkxMjggMzkuNjkwNSAzMy44ODA0IDM5LjYwODkgMzMuODgwMVYzMy44ODAxWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMzkuMjk3NiAzNy4xMDI1SDM4LjkyMjNWMzYuNDMxOEwzNy40MjAyIDM0LjkzNVYzNC4xMTA1TDM4LjYzMzEgMzIuOTAxOFYyOS43OTA4SDM5LjAwODVWMzMuMDU2NUwzNy43OTQ2IDM0LjI2NDNWMzQuNzc5NEwzOS4yOTY4IDM2LjI3NjNMMzkuMjk3NiAzNy4xMDI1WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDcuMjQ0MyAzNS4xNDQ5SDQ1Ljc4MDVMNDQuNDU0MSAzMy44MjIzVjI5Ljc4OTlINDQuODI5NFYzMy42NjkzTDQ1LjkzODMgMzQuNzc0M0g0Ny4yNDY4TDQ3LjI0NDMgMzUuMTQ0OVoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTQzLjM3NTggMjkuNzg5OUg0My4wMDA1VjM1LjQ1MThINDMuMzc1OFYyOS43ODk5WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDcuNzkxOCAzNS42Mzk2QzQ3LjY1NjggMzUuNjM5NiA0Ny41MjQ5IDM1LjU5OTggNDcuNDEyNiAzNS41MjVDNDcuMzAwNCAzNS40NTAzIDQ3LjIxMyAzNS4zNDQxIDQ3LjE2MTMgMzUuMjE5OUM0Ny4xMDk3IDM1LjA5NTYgNDcuMDk2MiAzNC45NTg5IDQ3LjEyMjUgMzQuODI3QzQ3LjE0ODggMzQuNjk1MSA0Ny4yMTM4IDM0LjU3MzkgNDcuMzA5MyAzNC40Nzg4QzQ3LjQwNDcgMzQuMzgzNyA0Ny41MjYzIDM0LjMxODkgNDcuNjU4NiAzNC4yOTI3QzQ3Ljc5MSAzNC4yNjY1IDQ3LjkyODIgMzQuMjc5OSA0OC4wNTI5IDM0LjMzMTRDNDguMTc3NiAzNC4zODI5IDQ4LjI4NDIgMzQuNDcgNDguMzU5MiAzNC41ODE4QzQ4LjQzNDIgMzQuNjkzNyA0OC40NzQyIDM0LjgyNTEgNDguNDc0MiAzNC45NTk2QzQ4LjQ3NDIgMzUuMTQgNDguNDAyMyAzNS4zMTI5IDQ4LjI3NDMgMzUuNDQwNUM0OC4xNDYzIDM1LjU2OCA0Ny45NzI4IDM1LjYzOTYgNDcuNzkxOCAzNS42Mzk2VjM1LjYzOTZaTTQ3Ljc5MTggMzQuNjUxMUM0Ny43MzA5IDM0LjY1MTEgNDcuNjcxMyAzNC42NjkxIDQ3LjYyMDcgMzQuNzAyOEM0Ny41NzAxIDM0LjczNjUgNDcuNTMwNiAzNC43ODQ0IDQ3LjUwNzMgMzQuODQwNUM0Ny40ODQgMzQuODk2NiA0Ny40Nzc5IDM0Ljk1ODMgNDcuNDg5OCAzNS4wMTc4QzQ3LjUwMTYgMzUuMDc3MyA0Ny41MzEgMzUuMTMyIDQ3LjU3NCAzNS4xNzQ5QzQ3LjYxNzEgMzUuMjE3OCA0Ny42NzIgMzUuMjQ3IDQ3LjczMTcgMzUuMjU4OUM0Ny43OTE0IDM1LjI3MDcgNDcuODUzMyAzNS4yNjQ3IDQ3LjkwOTYgMzUuMjQxNEM0Ny45NjU5IDM1LjIxODIgNDguMDE0IDM1LjE3ODkgNDguMDQ3OCAzNS4xMjg0QzQ4LjA4MTcgMzUuMDc4IDQ4LjA5OTcgMzUuMDE4NiA0OC4wOTk3IDM0Ljk1NzlDNDguMDk5NSAzNC44NzY2IDQ4LjA2NyAzNC43OTg3IDQ4LjAwOTMgMzQuNzQxMkM0Ny45NTE2IDM0LjY4MzcgNDcuODczNCAzNC42NTEzIDQ3Ljc5MTggMzQuNjUxMVYzNC42NTExWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDMuMTg3IDM2LjYyODJDNDMuMDUyMSAzNi42MjgyIDQyLjkyMDEgMzYuNTg4MyA0Mi44MDc5IDM2LjUxMzZDNDIuNjk1NyAzNi40Mzg4IDQyLjYwODIgMzYuMzMyNiA0Mi41NTY2IDM2LjIwODRDNDIuNTA0OSAzNi4wODQxIDQyLjQ5MTQgMzUuOTQ3NCA0Mi41MTc4IDM1LjgxNTVDNDIuNTQ0MSAzNS42ODM2IDQyLjYwOTEgMzUuNTYyNCA0Mi43MDQ1IDM1LjQ2NzNDNDIuNzk5OSAzNS4zNzIyIDQyLjkyMTUgMzUuMzA3NSA0My4wNTM5IDM1LjI4MTJDNDMuMTg2MyAzNS4yNTUgNDMuMzIzNSAzNS4yNjg1IDQzLjQ0ODIgMzUuMzE5OUM0My41NzI5IDM1LjM3MTQgNDMuNjc5NSAzNS40NTg1IDQzLjc1NDQgMzUuNTcwNEM0My44Mjk0IDM1LjY4MjIgNDMuODY5NCAzNS44MTM3IDQzLjg2OTQgMzUuOTQ4MkM0My44Njk0IDM2LjEyODUgNDMuNzk3NSAzNi4zMDE1IDQzLjY2OTYgMzYuNDI5QzQzLjU0MTYgMzYuNTU2NSA0My4zNjggMzYuNjI4MiA0My4xODcgMzYuNjI4MlYzNi42MjgyWk00My4xODcgMzUuNjQwNUM0My4xMjYxIDM1LjY0MDUgNDMuMDY2NiAzNS42NTg1IDQzLjAxNiAzNS42OTIyQzQyLjk2NTMgMzUuNzI1OSA0Mi45MjU5IDM1Ljc3MzggNDIuOTAyNSAzNS44Mjk5QzQyLjg3OTIgMzUuODg1OSA0Mi44NzMxIDM1Ljk0NzYgNDIuODg1IDM2LjAwNzJDNDIuODk2OSAzNi4wNjY3IDQyLjkyNjIgMzYuMTIxNCA0Mi45NjkzIDM2LjE2NDNDNDMuMDEyNCAzNi4yMDcyIDQzLjA2NzIgMzYuMjM2NCA0My4xMjcgMzYuMjQ4M0M0My4xODY3IDM2LjI2MDEgNDMuMjQ4NiAzNi4yNTQgNDMuMzA0OSAzNi4yMzA4QzQzLjM2MTEgMzYuMjA3NiA0My40MDkyIDM2LjE2ODIgNDMuNDQzMSAzNi4xMTc4QzQzLjQ3NjkgMzYuMDY3MyA0My40OTUgMzYuMDA4IDQzLjQ5NSAzNS45NDczQzQzLjQ5NTEgMzUuOTA2OSA0My40ODcyIDM1Ljg2NjkgNDMuNDcxOCAzNS44Mjk2QzQzLjQ1NjQgMzUuNzkyMyA0My40MzM3IDM1Ljc1ODQgNDMuNDA1MSAzNS43Mjk4QzQzLjM3NjUgMzUuNzAxMiA0My4zNDI1IDM1LjY3ODUgNDMuMzA1MSAzNS42NjNDNDMuMjY3NyAzNS42NDc2IDQzLjIyNzYgMzUuNjM5NiA0My4xODcgMzUuNjM5NlYzNS42NDA1WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMzkuMTA4OSAzOC4yNzhDMzguOTczOSAzOC4yNzggMzguODQyIDM4LjIzODEgMzguNzI5OCAzOC4xNjM0QzM4LjYxNzYgMzguMDg4NyAzOC41MzAxIDM3Ljk4MjUgMzguNDc4NSAzNy44NTgzQzM4LjQyNjggMzcuNzM0IDM4LjQxMzMgMzcuNTk3MyAzOC40Mzk2IDM3LjQ2NTRDMzguNDY2IDM3LjMzMzUgMzguNTMxIDM3LjIxMjMgMzguNjI2NCAzNy4xMTcyQzM4LjcyMTggMzcuMDIyMSAzOC44NDM0IDM2Ljk1NzMgMzguOTc1OCAzNi45MzExQzM5LjEwODIgMzYuOTA0OSAzOS4yNDU0IDM2LjkxODMgMzkuMzcwMSAzNi45Njk4QzM5LjQ5NDcgMzcuMDIxMyAzOS42MDEzIDM3LjEwODQgMzkuNjc2MyAzNy4yMjAyQzM5Ljc1MTMgMzcuMzMyMSAzOS43OTEzIDM3LjQ2MzUgMzkuNzkxMyAzNy41OThDMzkuNzkxMyAzNy43Nzg0IDM5LjcxOTQgMzcuOTUxMyAzOS41OTE0IDM4LjA3ODlDMzkuNDYzNSAzOC4yMDY0IDM5LjI4OTkgMzguMjc4IDM5LjEwODkgMzguMjc4VjM4LjI3OFpNMzkuMTA4OSAzNy4yOTAzQzM5LjA0OCAzNy4yOTAzIDM4Ljk4ODUgMzcuMzA4MyAzOC45Mzc4IDM3LjM0MkMzOC44ODcyIDM3LjM3NTggMzguODQ3NyAzNy40MjM3IDM4LjgyNDQgMzcuNDc5OEMzOC44MDExIDM3LjUzNTggMzguNzk1IDM3LjU5NzUgMzguODA2OSAzNy42NTdDMzguODE4OCAzNy43MTY2IDM4Ljg0ODEgMzcuNzcxMiAzOC44OTEyIDM3LjgxNDJDMzguOTM0MiAzNy44NTcxIDM4Ljk4OTEgMzcuODg2MyAzOS4wNDg4IDM3Ljg5ODFDMzkuMTA4NiAzNy45MSAzOS4xNzA1IDM3LjkwMzkgMzkuMjI2OCAzNy44ODA3QzM5LjI4MyAzNy44NTc0IDM5LjMzMTEgMzcuODE4MSAzOS4zNjUgMzcuNzY3N0MzOS4zOTg4IDM3LjcxNzIgMzkuNDE2OCAzNy42NTc5IDM5LjQxNjggMzcuNTk3MkMzOS40MTcgMzcuNTU2OCAzOS40MDkxIDM3LjUxNjggMzkuMzkzNyAzNy40Nzk1QzM5LjM3ODIgMzcuNDQyMiAzOS4zNTU2IDM3LjQwODIgMzkuMzI3IDM3LjM3OTZDMzkuMjk4NCAzNy4zNTExIDM5LjI2NDQgMzcuMzI4NCAzOS4yMjcgMzcuMzEyOUMzOS4xODk1IDM3LjI5NzQgMzkuMTQ5NCAzNy4yODk1IDM5LjEwODkgMzcuMjg5NVYzNy4yOTAzWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDAuNDY0NCAyOS43ODk5SDQwLjA4OTFWMzEuNjcxOEg0MC40NjQ0VjI5Ljc4OTlaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik00MC4yNzY5IDMyLjg0NzRDNDAuMTQxOSAzMi44NDc0IDQwLjAxIDMyLjgwNzUgMzkuODk3OCAzMi43MzI4QzM5Ljc4NTUgMzIuNjU4IDM5LjY5ODEgMzIuNTUxOCAzOS42NDY0IDMyLjQyNzZDMzkuNTk0OCAzMi4zMDMzIDM5LjU4MTMgMzIuMTY2NiAzOS42MDc2IDMyLjAzNDdDMzkuNjMzOSAzMS45MDI4IDM5LjY5ODkgMzEuNzgxNiAzOS43OTQ0IDMxLjY4NjVDMzkuODg5OCAzMS41OTE0IDQwLjAxMTQgMzEuNTI2NyA0MC4xNDM4IDMxLjUwMDRDNDAuMjc2MSAzMS40NzQyIDQwLjQxMzMgMzEuNDg3NyA0MC41MzggMzEuNTM5MUM0MC42NjI3IDMxLjU5MDYgNDAuNzY5MyAzMS42Nzc4IDQwLjg0NDMgMzEuNzg5NkM0MC45MTkzIDMxLjkwMTQgNDAuOTU5MyAzMi4wMzI5IDQwLjk1OTMgMzIuMTY3NEM0MC45NTkzIDMyLjM0NzcgNDAuODg3NCAzMi41MjA3IDQwLjc1OTQgMzIuNjQ4MkM0MC42MzE0IDMyLjc3NTcgNDAuNDU3OSAzMi44NDc0IDQwLjI3NjkgMzIuODQ3NFYzMi44NDc0Wk00MC4yNzY5IDMxLjg1ODhDNDAuMjE2IDMxLjg1ODggNDAuMTU2NCAzMS44NzY4IDQwLjEwNTggMzEuOTEwNUM0MC4wNTUyIDMxLjk0NDIgNDAuMDE1NyAzMS45OTIyIDM5Ljk5MjQgMzIuMDQ4MkMzOS45NjkxIDMyLjEwNDMgMzkuOTYzIDMyLjE2NiAzOS45NzQ5IDMyLjIyNTVDMzkuOTg2NyAzMi4yODUxIDQwLjAxNjEgMzIuMzM5NyA0MC4wNTkxIDMyLjM4MjZDNDAuMTAyMiAzMi40MjU2IDQwLjE1NzEgMzIuNDU0OCA0MC4yMTY4IDMyLjQ2NjZDNDAuMjc2NSAzMi40Nzg1IDQwLjMzODUgMzIuNDcyNCA0MC4zOTQ3IDMyLjQ0OTJDNDAuNDUxIDMyLjQyNTkgNDAuNDk5MSAzMi4zODY2IDQwLjUzMjkgMzIuMzM2MUM0MC41NjY4IDMyLjI4NTcgNDAuNTg0OCAzMi4yMjY0IDQwLjU4NDggMzIuMTY1N0M0MC41ODQ2IDMyLjA4NDQgNDAuNTUyMSAzMi4wMDY0IDQwLjQ5NDQgMzEuOTQ4OUM0MC40MzY3IDMxLjg5MTQgNDAuMzU4NSAzMS44NTkgNDAuMjc2OSAzMS44NTg4VjMxLjg1ODhaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik01MS4xNjEyIDE1LjY0SDQ5LjkzMjlWMTYuNTY0OEg1MS4xNjEyVjE1LjY0WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNTEuMTY0NiAxNy4wODg0SDQ5LjkzNjNWMTguMDEzMkg1MS4xNjQ2VjE3LjA4ODRaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik01MS4xNjEyIDE4LjU0MDJINDkuOTMyOVYxOS40NjVINTEuMTYxMlYxOC41NDAyWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNTEuMTY0NiAxOS45OTJINDkuOTM2M1YyMC45MTY4SDUxLjE2NDZWMTkuOTkyWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNTEuMTY0NiAyMS40NDA0SDQ5LjkzNjNWMjIuMzY1Mkg1MS4xNjQ2VjIxLjQ0MDRaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik01MS4xNjQ2IDI0LjM0MDZINDkuOTM2M1YyNS4yNjU0SDUxLjE2NDZWMjQuMzQwNloiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTUxLjE2NDYgMjIuODkzSDQ5LjkzNjNWMjMuODE3OEg1MS4xNjQ2VjIyLjg5M1oiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTUzLjUyOTggMTYuMjkxOUg1MS4xMDgyVjE1LjkxNzFINTMuMzczN0w1NC40NzY3IDE0LjgxOFYxNC41MzY3SDU0Ljg1MlYxNC45NzM2TDUzLjUyOTggMTYuMjkxOVoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTU0LjY2NDYgMTQuNjcxOEM1NC41Mjk2IDE0LjY3MTggNTQuMzk3NyAxNC42MzE5IDU0LjI4NTUgMTQuNTU3MkM1NC4xNzMyIDE0LjQ4MjUgNTQuMDg1OCAxNC4zNzYzIDU0LjAzNDEgMTQuMjUyMUM1My45ODI1IDE0LjEyNzggNTMuOTY5IDEzLjk5MTEgNTMuOTk1MyAxMy44NTkyQzU0LjAyMTYgMTMuNzI3MyA1NC4wODY2IDEzLjYwNjEgNTQuMTgyIDEzLjUxMUM1NC4yNzc1IDEzLjQxNTkgNTQuMzk5MSAxMy4zNTExIDU0LjUzMTQgMTMuMzI0OUM1NC42NjM4IDEzLjI5ODcgNTQuODAxIDEzLjMxMjEgNTQuOTI1NyAxMy4zNjM2QzU1LjA1MDQgMTMuNDE1MSA1NS4xNTcgMTMuNTAyMiA1NS4yMzIgMTMuNjE0QzU1LjMwNyAxMy43MjU5IDU1LjM0NyAxMy44NTczIDU1LjM0NyAxMy45OTE4QzU1LjM0NyAxNC4wODExIDU1LjMyOTMgMTQuMTY5NiA1NS4yOTUgMTQuMjUyMUM1NS4yNjA3IDE0LjMzNDYgNTUuMjEwNSAxNC40MDk1IDU1LjE0NzEgMTQuNDcyN0M1NS4wODM3IDE0LjUzNTggNTUuMDA4NSAxNC41ODU5IDU0LjkyNTcgMTQuNjIwMUM1NC44NDI5IDE0LjY1NDIgNTQuNzU0MiAxNC42NzE4IDU0LjY2NDYgMTQuNjcxOFpNNTQuNjY0NiAxMy42ODQxQzU0LjYwMzcgMTMuNjg0MSA1NC41NDQxIDEzLjcwMjEgNTQuNDkzNSAxMy43MzU4QzU0LjQ0MjkgMTMuNzY5NiA1NC40MDM0IDEzLjgxNzUgNTQuMzgwMSAxMy44NzM2QzU0LjM1NjggMTMuOTI5NiA1NC4zNTA3IDEzLjk5MTMgNTQuMzYyNiAxNC4wNTA4QzU0LjM3NDQgMTQuMTEwNCA1NC40MDM4IDE0LjE2NSA1NC40NDY4IDE0LjIwOEM1NC40ODk5IDE0LjI1MDkgNTQuNTQ0OCAxNC4yODAxIDU0LjYwNDUgMTQuMjkxOUM1NC42NjQyIDE0LjMwMzggNTQuNzI2MiAxNC4yOTc3IDU0Ljc4MjQgMTQuMjc0NUM1NC44Mzg3IDE0LjI1MTIgNTQuODg2OCAxNC4yMTE5IDU0LjkyMDYgMTQuMTYxNUM1NC45NTQ0IDE0LjExMSA1NC45NzI1IDE0LjA1MTcgNTQuOTcyNSAxMy45OTFDNTQuOTcyNyAxMy45NTA1IDU0Ljk2NDkgMTMuOTEwNSA1NC45NDk2IDEzLjg3M0M1NC45MzQyIDEzLjgzNTYgNTQuOTExNSAxMy44MDE2IDU0Ljg4MjkgMTMuNzcyOUM1NC44NTQzIDEzLjc0NDIgNTQuODIwMyAxMy43MjE1IDU0Ljc4MjggMTMuNzA1OUM1NC43NDUzIDEzLjY5MDQgNTQuNzA1MiAxMy42ODI0IDU0LjY2NDYgMTMuNjgyNFYxMy42ODQxWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNTQuODUyOCAyNi4zNzI5SDU0LjQ3NzVWMjYuMDk1TDUzLjM3NDYgMjQuOTlINTEuMTA4MlYyNC42MTZINTMuNTI5OEw1NC44NTI4IDI1LjkzODZWMjYuMzcyOVoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTU0LjY2NDYgMjcuNjAzN0M1NC41Mjk2IDI3LjYwMzcgNTQuMzk3NyAyNy41NjM4IDU0LjI4NTUgMjcuNDg5MUM1NC4xNzMyIDI3LjQxNDQgNTQuMDg1OCAyNy4zMDgyIDU0LjAzNDEgMjcuMTgzOUM1My45ODI1IDI3LjA1OTcgNTMuOTY5IDI2LjkyMyA1My45OTUzIDI2Ljc5MTFDNTQuMDIxNiAyNi42NTkxIDU0LjA4NjYgMjYuNTM4IDU0LjE4MiAyNi40NDI5QzU0LjI3NzUgMjYuMzQ3OCA1NC4zOTkxIDI2LjI4MyA1NC41MzE0IDI2LjI1NjhDNTQuNjYzOCAyNi4yMzA1IDU0LjgwMSAyNi4yNDQgNTQuOTI1NyAyNi4yOTU1QzU1LjA1MDQgMjYuMzQ2OSA1NS4xNTcgMjYuNDM0MSA1NS4yMzIgMjYuNTQ1OUM1NS4zMDcgMjYuNjU3OCA1NS4zNDcgMjYuNzg5MiA1NS4zNDcgMjYuOTIzN0M1NS4zNDcgMjcuMDEzIDU1LjMyOTMgMjcuMTAxNCA1NS4yOTUgMjcuMTgzOUM1NS4yNjA3IDI3LjI2NjQgNTUuMjEwNSAyNy4zNDE0IDU1LjE0NzEgMjcuNDA0NUM1NS4wODM3IDI3LjQ2NzcgNTUuMDA4NSAyNy41MTc4IDU0LjkyNTcgMjcuNTUyQzU0Ljg0MjkgMjcuNTg2MSA1NC43NTQyIDI3LjYwMzcgNTQuNjY0NiAyNy42MDM3Wk01NC42NjQ2IDI2LjYxNkM1NC42MDM3IDI2LjYxNiA1NC41NDQxIDI2LjYzNCA1NC40OTM1IDI2LjY2NzdDNTQuNDQyOSAyNi43MDE0IDU0LjQwMzQgMjYuNzQ5NCA1NC4zODAxIDI2LjgwNTRDNTQuMzU2OCAyNi44NjE1IDU0LjM1MDcgMjYuOTIzMiA1NC4zNjI2IDI2Ljk4MjdDNTQuMzc0NCAyNy4wNDIzIDU0LjQwMzggMjcuMDk2OSA1NC40NDY4IDI3LjEzOThDNTQuNDg5OSAyNy4xODI4IDU0LjU0NDggMjcuMjEyIDU0LjYwNDUgMjcuMjIzOEM1NC42NjQyIDI3LjIzNTcgNTQuNzI2MiAyNy4yMjk2IDU0Ljc4MjQgMjcuMjA2NEM1NC44Mzg3IDI3LjE4MzEgNTQuODg2OCAyNy4xNDM4IDU0LjkyMDYgMjcuMDkzM0M1NC45NTQ0IDI3LjA0MjkgNTQuOTcyNSAyNi45ODM2IDU0Ljk3MjUgMjYuOTIyOUM1NC45NzE0IDI2Ljg0MjEgNTQuOTM4NSAyNi43NjUxIDU0Ljg4MDkgMjYuNzA4M0M1NC44MjMzIDI2LjY1MTYgNTQuNzQ1NiAyNi42MTk2IDU0LjY2NDYgMjYuNjE5NFYyNi42MTZaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik01NS43MDkyIDIyLjAyMDFINTUuMzMzOVYyMS43NDIxTDU0LjIyNSAyMC42NDMxSDUxLjEwODJWMjAuMjcyNUg1NC4zODJMNTUuNzA5MiAyMS41OVYyMi4wMjAxWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNTUuNTIwOCAyMy4yNTI2QzU1LjM4NTggMjMuMjUyNiA1NS4yNTM5IDIzLjIxMjcgNTUuMTQxNyAyMy4xMzhDNTUuMDI5NCAyMy4wNjMzIDU0Ljk0MiAyMi45NTcxIDU0Ljg5MDMgMjIuODMyOEM1NC44Mzg3IDIyLjcwODUgNTQuODI1MiAyMi41NzE4IDU0Ljg1MTUgMjIuNDM5OUM1NC44Nzc4IDIyLjMwOCA1NC45NDI4IDIyLjE4NjggNTUuMDM4MiAyMi4wOTE3QzU1LjEzMzcgMjEuOTk2NiA1NS4yNTUzIDIxLjkzMTkgNTUuMzg3NyAyMS45MDU2QzU1LjUyIDIxLjg3OTQgNTUuNjU3MiAyMS44OTI5IDU1Ljc4MTkgMjEuOTQ0M0M1NS45MDY2IDIxLjk5NTggNTYuMDEzMiAyMi4wODMgNTYuMDg4MiAyMi4xOTQ4QzU2LjE2MzIgMjIuMzA2NiA1Ni4yMDMyIDIyLjQzODEgNTYuMjAzMiAyMi41NzI2QzU2LjIwMzIgMjIuNzUyOSA1Ni4xMzEzIDIyLjkyNTkgNTYuMDAzMyAyMy4wNTM0QzU1Ljg3NTMgMjMuMTgwOSA1NS43MDE4IDIzLjI1MjYgNTUuNTIwOCAyMy4yNTI2VjIzLjI1MjZaTTU1LjUyMDggMjIuMjY0OUM1NS40NTk5IDIyLjI2NDkgNTUuNDAwMyAyMi4yODI5IDU1LjM0OTcgMjIuMzE2NkM1NS4yOTkxIDIyLjM1MDMgNTUuMjU5NiAyMi4zOTgyIDU1LjIzNjMgMjIuNDU0M0M1NS4yMTMgMjIuNTEwNCA1NS4yMDY5IDIyLjU3MjEgNTUuMjE4OCAyMi42MzE2QzU1LjIzMDYgMjIuNjkxMSA1NS4yNiAyMi43NDU4IDU1LjMwMyAyMi43ODg3QzU1LjM0NjEgMjIuODMxNiA1NS40MDEgMjIuODYwOCA1NS40NjA3IDIyLjg3MjdDNTUuNTIwNCAyMi44ODQ1IDU1LjU4MjQgMjIuODc4NCA1NS42Mzg2IDIyLjg1NTJDNTUuNjk0OSAyMi44MzIgNTUuNzQzIDIyLjc5MjcgNTUuNzc2OCAyMi43NDIyQzU1LjgxMDcgMjIuNjkxNyA1NS44Mjg3IDIyLjYzMjQgNTUuODI4NyAyMi41NzE3QzU1LjgyODggMjIuNTMxNCA1NS44MjA5IDIyLjQ5MTQgNTUuODA1NSAyMi40NTRDNTUuNzkwMSAyMi40MTY3IDU1Ljc2NzQgMjIuMzgyOCA1NS43Mzg4IDIyLjM1NDJDNTUuNzEwMiAyMi4zMjU2IDU1LjY3NjIgMjIuMzAyOSA1NS42Mzg4IDIyLjI4NzVDNTUuNjAxNCAyMi4yNzIgNTUuNTYxMyAyMi4yNjQgNTUuNTIwOCAyMi4yNjRWMjIuMjY0OVoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTU2LjI2OCAyNC43NTJINTUuNDQ0TDU0LjIyNjcgMjMuNTQzM0g1MS4xMDgyVjIzLjE2OTNINTQuMzgyTDU1LjU5OTIgMjQuMzc4SDU2LjExMUw1Ny42MTc0IDIyLjg3NzdINTguNDQyM1YyMy4yNTE3SDU3Ljc3MjZMNTYuMjY4IDI0Ljc1MloiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTU1LjE1NjUgMTcuNzQyOUg1MS4xMDgyVjE3LjM2ODlINTQuOTk5NUw1Ni4xMDI1IDE2LjI2MzlWMTQuOTYyNkg1Ni40Nzc4VjE2LjQyMTJMNTUuMTU2NSAxNy43NDI5WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNTYuNzg2NiAxOC44MTczSDUxLjEwODJWMTkuMTkxM0g1Ni43ODY2VjE4LjgxNzNaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik01Ni4yOTEzIDE1LjA5NjhDNTYuMTU2MyAxNS4wOTY4IDU2LjAyNDQgMTUuMDU2OSA1NS45MTIyIDE0Ljk4MjJDNTUuNzk5OSAxNC45MDc1IDU1LjcxMjUgMTQuODAxMyA1NS42NjA4IDE0LjY3N0M1NS42MDkyIDE0LjU1MjggNTUuNTk1NyAxNC40MTYxIDU1LjYyMiAxNC4yODQyQzU1LjY0ODMgMTQuMTUyMiA1NS43MTMzIDE0LjAzMTEgNTUuODA4OCAxMy45MzZDNTUuOTA0MiAxMy44NDA5IDU2LjAyNTggMTMuNzc2MSA1Ni4xNTgyIDEzLjc0OTlDNTYuMjkwNSAxMy43MjM2IDU2LjQyNzcgMTMuNzM3MSA1Ni41NTI0IDEzLjc4ODZDNTYuNjc3MSAxMy44NCA1Ni43ODM3IDEzLjkyNzIgNTYuODU4NyAxNC4wMzlDNTYuOTMzNyAxNC4xNTA5IDU2Ljk3MzcgMTQuMjgyMyA1Ni45NzM3IDE0LjQxNjhDNTYuOTczNyAxNC41OTcyIDU2LjkwMTggMTQuNzcwMSA1Ni43NzM4IDE0Ljg5NzdDNTYuNjQ1OCAxNS4wMjUyIDU2LjQ3MjMgMTUuMDk2OCA1Ni4yOTEzIDE1LjA5NjhaTTU2LjI5MTMgMTQuMTA5MUM1Ni4yMzA0IDE0LjEwOTEgNTYuMTcwOCAxNC4xMjcxIDU2LjEyMDIgMTQuMTYwOEM1Ni4wNjk2IDE0LjE5NDUgNTYuMDMwMSAxNC4yNDI1IDU2LjAwNjggMTQuMjk4NUM1NS45ODM1IDE0LjM1NDYgNTUuOTc3NCAxNC40MTYzIDU1Ljk4OTMgMTQuNDc1OEM1Ni4wMDExIDE0LjUzNTQgNTYuMDMwNSAxNC41OSA1Ni4wNzM1IDE0LjYzMjlDNTYuMTE2NiAxNC42NzU5IDU2LjE3MTUgMTQuNzA1MSA1Ni4yMzEyIDE0LjcxNjlDNTYuMjkwOSAxNC43Mjg4IDU2LjM1MjkgMTQuNzIyNyA1Ni40MDkxIDE0LjY5OTVDNTYuNDY1NCAxNC42NzYyIDU2LjUxMzUgMTQuNjM2OSA1Ni41NDczIDE0LjU4NjRDNTYuNTgxMiAxNC41MzYgNTYuNTk5MiAxNC40NzY3IDU2LjU5OTIgMTQuNDE2QzU2LjU5OSAxNC4zMzQ3IDU2LjU2NjUgMTQuMjU2NyA1Ni41MDg4IDE0LjE5OTJDNTYuNDUxMSAxNC4xNDE3IDU2LjM3MjkgMTQuMTA5MyA1Ni4yOTEzIDE0LjEwOTFWMTQuMTA5MVoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTU3LjI4NTkgMTkuNjg2OEM1Ny4xNTA5IDE5LjY4NjggNTcuMDE5IDE5LjY0NjkgNTYuOTA2OCAxOS41NzIyQzU2Ljc5NDYgMTkuNDk3NSA1Ni43MDcxIDE5LjM5MTMgNTYuNjU1NSAxOS4yNjdDNTYuNjAzOCAxOS4xNDI4IDU2LjU5MDMgMTkuMDA2MSA1Ni42MTY2IDE4Ljg3NDJDNTYuNjQzIDE4Ljc0MjIgNTYuNzA4IDE4LjYyMTEgNTYuODAzNCAxOC41MjZDNTYuODk4OCAxOC40MzA5IDU3LjAyMDQgMTguMzY2MSA1Ny4xNTI4IDE4LjMzOTlDNTcuMjg1MiAxOC4zMTM2IDU3LjQyMjQgMTguMzI3MSA1Ny41NDcxIDE4LjM3ODZDNTcuNjcxNyAxOC40MyA1Ny43NzgzIDE4LjUxNzIgNTcuODUzMyAxOC42MjlDNTcuOTI4MyAxOC43NDA5IDU3Ljk2ODMgMTguODcyMyA1Ny45NjgzIDE5LjAwNjhDNTcuOTY4MyAxOS4xODcyIDU3Ljg5NjQgMTkuMzYwMSA1Ny43Njg0IDE5LjQ4NzZDNTcuNjQwNSAxOS42MTUyIDU3LjQ2NjkgMTkuNjg2OCA1Ny4yODU5IDE5LjY4NjhWMTkuNjg2OFpNNTcuMjg1OSAxOC42OTkxQzU3LjIyNSAxOC42OTkxIDU3LjE2NTUgMTguNzE3MSA1Ny4xMTQ4IDE4Ljc1MDhDNTcuMDY0MiAxOC43ODQ1IDU3LjAyNDcgMTguODMyNSA1Ny4wMDE0IDE4Ljg4ODVDNTYuOTc4MSAxOC45NDQ2IDU2Ljk3MiAxOS4wMDYzIDU2Ljk4MzkgMTkuMDY1OEM1Ni45OTU4IDE5LjEyNTMgNTcuMDI1MSAxOS4xOCA1Ny4wNjgyIDE5LjIyMjlDNTcuMTExMiAxOS4yNjU4IDU3LjE2NjEgMTkuMjk1MSA1Ny4yMjU4IDE5LjMwNjlDNTcuMjg1NiAxOS4zMTg4IDU3LjM0NzUgMTkuMzEyNyA1Ny40MDM4IDE5LjI4OTVDNTcuNDYgMTkuMjY2MiA1Ny41MDgxIDE5LjIyNjkgNTcuNTQyIDE5LjE3NjRDNTcuNTc1OCAxOS4xMjYgNTcuNTkzOCAxOS4wNjY3IDU3LjU5MzggMTkuMDA2QzU3LjU5NCAxOC45NjU2IDU3LjU4NjEgMTguOTI1NSA1Ny41NzA3IDE4Ljg4ODFDNTcuNTU1MyAxOC44NTA4IDU3LjUzMjYgMTguODE2OCA1Ny41MDQgMTguNzg4MUM1Ny40NzU0IDE4Ljc1OTUgNTcuNDQxNCAxOC43MzY3IDU3LjQwNCAxOC43MjEyQzU3LjM2NjYgMTguNzA1NiA1Ny4zMjY1IDE4LjY5NzUgNTcuMjg1OSAxOC42OTc0VjE4LjY5OTFaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik01OC45Mzk3IDIzLjc0OThDNTguODA0OCAyMy43NDk4IDU4LjY3MjggMjMuNzA5OSA1OC41NjA2IDIzLjYzNTJDNTguNDQ4NCAyMy41NjA1IDU4LjM2MDkgMjMuNDU0MyA1OC4zMDkzIDIzLjMzMDFDNTguMjU3NiAyMy4yMDU4IDU4LjI0NDEgMjMuMDY5MSA1OC4yNzA0IDIyLjkzNzJDNTguMjk2OCAyMi44MDUzIDU4LjM2MTggMjIuNjg0MSA1OC40NTcyIDIyLjU4OUM1OC41NTI2IDIyLjQ5MzkgNTguNjc0MiAyMi40MjkxIDU4LjgwNjYgMjIuNDAyOUM1OC45MzkgMjIuMzc2NyA1OS4wNzYyIDIyLjM5MDEgNTkuMjAwOSAyMi40NDE2QzU5LjMyNTYgMjIuNDkzMSA1OS40MzIxIDIyLjU4MDIgNTkuNTA3MSAyMi42OTJDNTkuNTgyMSAyMi44MDM5IDU5LjYyMjEgMjIuOTM1MyA1OS42MjIxIDIzLjA2OThDNTkuNjIyMSAyMy4xNTkxIDU5LjYwNDUgMjMuMjQ3NiA1OS41NzAyIDIzLjMzMDFDNTkuNTM1OSAyMy40MTI2IDU5LjQ4NTYgMjMuNDg3NSA1OS40MjIzIDIzLjU1MDdDNTkuMzU4OSAyMy42MTM4IDU5LjI4MzcgMjMuNjYzOSA1OS4yMDA5IDIzLjY5ODFDNTkuMTE4MSAyMy43MzIyIDU5LjAyOTMgMjMuNzQ5OCA1OC45Mzk3IDIzLjc0OThaTTU4LjkzOTcgMjIuNzYyMUM1OC44Nzg4IDIyLjc2MjEgNTguODE5MyAyMi43ODAxIDU4Ljc2ODYgMjIuODEzOEM1OC43MTggMjIuODQ3NiA1OC42Nzg1IDIyLjg5NTUgNTguNjU1MiAyMi45NTE2QzU4LjYzMTkgMjMuMDA3NiA1OC42MjU4IDIzLjA2OTMgNTguNjM3NyAyMy4xMjg4QzU4LjY0OTYgMjMuMTg4NCA1OC42Nzg5IDIzLjI0MyA1OC43MjIgMjMuMjg2QzU4Ljc2NSAyMy4zMjg5IDU4LjgxOTkgMjMuMzU4MSA1OC44Nzk3IDIzLjM2OTlDNTguOTM5NCAyMy4zODE4IDU5LjAwMTMgMjMuMzc1NyA1OS4wNTc2IDIzLjM1MjVDNTkuMTEzOCAyMy4zMjkzIDU5LjE2MTkgMjMuMjg5OSA1OS4xOTU4IDIzLjIzOTVDNTkuMjI5NiAyMy4xODkgNTkuMjQ3NyAyMy4xMjk3IDU5LjI0NzcgMjMuMDY5QzU5LjI0NyAyMi45ODggNTkuMjE0MiAyMi45MTA2IDU5LjE1NjYgMjIuODUzNkM1OS4wOTg5IDIyLjc5NjcgNTkuMDIwOSAyMi43NjQ3IDU4LjkzOTcgMjIuNzY0N1YyMi43NjIxWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNTIuOTkzMyAyMS43MTc1SDUxLjEwODJWMjIuMDkxNUg1Mi45OTMzVjIxLjcxNzVaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik01My40ODkgMjIuNTg1M0M1My4zNTQxIDIyLjU4NTMgNTMuMjIyMSAyMi41NDU0IDUzLjEwOTkgMjIuNDcwN0M1Mi45OTc3IDIyLjM5NiA1Mi45MTAyIDIyLjI4OTggNTIuODU4NiAyMi4xNjU1QzUyLjgwNjkgMjIuMDQxMyA1Mi43OTM0IDIxLjkwNDYgNTIuODE5OCAyMS43NzI3QzUyLjg0NjEgMjEuNjQwNyA1Mi45MTExIDIxLjUxOTYgNTMuMDA2NSAyMS40MjQ1QzUzLjEwMTkgMjEuMzI5NCA1My4yMjM1IDIxLjI2NDYgNTMuMzU1OSAyMS4yMzg0QzUzLjQ4ODMgMjEuMjEyMSA1My42MjU1IDIxLjIyNTYgNTMuNzUwMiAyMS4yNzcxQzUzLjg3NDkgMjEuMzI4NSA1My45ODE0IDIxLjQxNTcgNTQuMDU2NCAyMS41Mjc1QzU0LjEzMTQgMjEuNjM5MyA1NC4xNzE0IDIxLjc3MDggNTQuMTcxNCAyMS45MDUzQzU0LjE3MTQgMjIuMDg1NyA1NC4wOTk1IDIyLjI1ODYgNTMuOTcxNiAyMi4zODYxQzUzLjg0MzYgMjIuNTEzNyA1My42NyAyMi41ODUzIDUzLjQ4OSAyMi41ODUzWk01My40ODkgMjEuNTk3NkM1My40MjgxIDIxLjU5NzYgNTMuMzY4NiAyMS42MTU2IDUzLjMxOCAyMS42NDkzQzUzLjI2NzMgMjEuNjgzIDUzLjIyNzkgMjEuNzMxIDUzLjIwNDUgMjEuNzg3QzUzLjE4MTIgMjEuODQzMSA1My4xNzUxIDIxLjkwNDggNTMuMTg3IDIxLjk2NDNDNTMuMTk4OSAyMi4wMjM4IDUzLjIyODIgMjIuMDc4NSA1My4yNzEzIDIyLjEyMTRDNTMuMzE0NCAyMi4xNjQ0IDUzLjM2OTIgMjIuMTkzNiA1My40MjkgMjIuMjA1NEM1My40ODg3IDIyLjIxNzMgNTMuNTUwNiAyMi4yMTEyIDUzLjYwNjkgMjIuMTg4QzUzLjY2MzEgMjIuMTY0NyA1My43MTEyIDIyLjEyNTQgNTMuNzQ1MSAyMi4wNzQ5QzUzLjc3ODkgMjIuMDI0NSA1My43OTcgMjEuOTY1MiA1My43OTcgMjEuOTA0NUM1My43OTY3IDIxLjgyMzIgNTMuNzY0MiAyMS43NDUyIDUzLjcwNjUgMjEuNjg3N0M1My42NDg4IDIxLjYzMDIgNTMuNTcwNiAyMS41OTc4IDUzLjQ4OSAyMS41OTc2VjIxLjU5NzZaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0zMy41MzY0IDI0LjM0NDhIMzIuMzA4MVYyNS4yNjk2SDMzLjUzNjRWMjQuMzQ0OFoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTMzLjUzMjMgMjIuODk2NEgzMi4zMDRWMjMuODIxMkgzMy41MzIzVjIyLjg5NjRaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0zMy41MzY0IDIxLjQ0NDZIMzIuMzA4MVYyMi4zNjk0SDMzLjUzNjRWMjEuNDQ0NloiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTMzLjUzMjMgMTkuOTk2MkgzMi4zMDRWMjAuOTIxSDMzLjUzMjNWMTkuOTk2MloiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTMzLjUzNjQgMTguNTQzNkgzMi4zMDgxVjE5LjQ2ODRIMzMuNTM2NFYxOC41NDM2WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMzMuNTM2NCAxNS42NDM0SDMyLjMwODFWMTYuNTY4MkgzMy41MzY0VjE1LjY0MzRaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0zMy41MzIzIDE3LjA5NkgzMi4zMDRWMTguMDIwOEgzMy41MzIzVjE3LjA5NloiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTI4Ljk5MTggMjYuMzcyOUgyOC42MTY1VjI1Ljk0MDNMMjkuOTQyOSAyNC42MTc3SDMyLjM2MTFWMjQuOTkxN0gzMC4wOTlMMjguOTkwMSAyNi4wOTY3TDI4Ljk5MTggMjYuMzcyOVoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTI4LjgwMzIgMjcuNjAzN0MyOC42NjgzIDI3LjYwMzcgMjguNTM2MyAyNy41NjM4IDI4LjQyNDEgMjcuNDg5MUMyOC4zMTE5IDI3LjQxNDQgMjguMjI0NCAyNy4zMDgyIDI4LjE3MjggMjcuMTgzOUMyOC4xMjExIDI3LjA1OTcgMjguMTA3NiAyNi45MjMgMjguMTM0IDI2Ljc5MTFDMjguMTYwMyAyNi42NTkxIDI4LjIyNTMgMjYuNTM4IDI4LjMyMDcgMjYuNDQyOUMyOC40MTYyIDI2LjM0NzggMjguNTM3NyAyNi4yODMgMjguNjcwMSAyNi4yNTY4QzI4LjgwMjUgMjYuMjMwNSAyOC45Mzk3IDI2LjI0NCAyOS4wNjQ0IDI2LjI5NTVDMjkuMTg5MSAyNi4zNDY5IDI5LjI5NTcgMjYuNDM0MSAyOS4zNzA2IDI2LjU0NTlDMjkuNDQ1NiAyNi42NTc4IDI5LjQ4NTYgMjYuNzg5MiAyOS40ODU2IDI2LjkyMzdDMjkuNDg1NiAyNy4xMDQxIDI5LjQxMzggMjcuMjc3IDI5LjI4NTggMjcuNDA0NUMyOS4xNTc4IDI3LjUzMjEgMjguOTg0MiAyNy42MDM3IDI4LjgwMzIgMjcuNjAzN1YyNy42MDM3Wk0yOC44MDMyIDI2LjYxNkMyOC43NDIzIDI2LjYxNiAyOC42ODI4IDI2LjYzNCAyOC42MzIyIDI2LjY2NzdDMjguNTgxNSAyNi43MDE0IDI4LjU0MjEgMjYuNzQ5NCAyOC41MTg4IDI2LjgwNTRDMjguNDk1NCAyNi44NjE1IDI4LjQ4OTQgMjYuOTIzMiAyOC41MDEyIDI2Ljk4MjdDMjguNTEzMSAyNy4wNDIzIDI4LjU0MjQgMjcuMDk2OSAyOC41ODU1IDI3LjEzOThDMjguNjI4NiAyNy4xODI4IDI4LjY4MzQgMjcuMjEyIDI4Ljc0MzIgMjcuMjIzOEMyOC44MDI5IDI3LjIzNTcgMjguODY0OCAyNy4yMjk2IDI4LjkyMTEgMjcuMjA2NEMyOC45Nzc0IDI3LjE4MzEgMjkuMDI1NCAyNy4xNDM4IDI5LjA1OTMgMjcuMDkzM0MyOS4wOTMxIDI3LjA0MjkgMjkuMTExMiAyNi45ODM2IDI5LjExMTIgMjYuOTIyOUMyOS4xMTAxIDI2Ljg0MjEgMjkuMDc3MiAyNi43NjUxIDI5LjAxOTUgMjYuNzA4M0MyOC45NjE5IDI2LjY1MTYgMjguODg0MyAyNi42MTk2IDI4LjgwMzIgMjYuNjE5NFYyNi42MTZaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0zMi4zNjExIDE2LjI5MTlIMjkuOTQzN0wyOC42MTY1IDE0Ljk3MzZWMTQuNTM2N0gyOC45OTE4VjE0LjgxOEwzMC4wOTkgMTUuOTE3MUgzMi4zNjExVjE2LjI5MTlaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0yOC44MDMyIDE0LjY3MThDMjguNjY4MyAxNC42NzE4IDI4LjUzNjMgMTQuNjMxOSAyOC40MjQxIDE0LjU1NzJDMjguMzExOSAxNC40ODI1IDI4LjIyNDQgMTQuMzc2MyAyOC4xNzI4IDE0LjI1MjFDMjguMTIxMSAxNC4xMjc4IDI4LjEwNzYgMTMuOTkxMSAyOC4xMzQgMTMuODU5MkMyOC4xNjAzIDEzLjcyNzMgMjguMjI1MyAxMy42MDYxIDI4LjMyMDcgMTMuNTExQzI4LjQxNjIgMTMuNDE1OSAyOC41Mzc3IDEzLjM1MTEgMjguNjcwMSAxMy4zMjQ5QzI4LjgwMjUgMTMuMjk4NyAyOC45Mzk3IDEzLjMxMjEgMjkuMDY0NCAxMy4zNjM2QzI5LjE4OTEgMTMuNDE1MSAyOS4yOTU3IDEzLjUwMjIgMjkuMzcwNiAxMy42MTRDMjkuNDQ1NiAxMy43MjU5IDI5LjQ4NTYgMTMuODU3MyAyOS40ODU2IDEzLjk5MThDMjkuNDg1NiAxNC4xNzIyIDI5LjQxMzggMTQuMzQ1MSAyOS4yODU4IDE0LjQ3MjdDMjkuMTU3OCAxNC42MDAyIDI4Ljk4NDIgMTQuNjcxOCAyOC44MDMyIDE0LjY3MThaTTI4LjgwMzIgMTMuNjg0MUMyOC43NDIzIDEzLjY4NDEgMjguNjgyOCAxMy43MDIxIDI4LjYzMjIgMTMuNzM1OEMyOC41ODE1IDEzLjc2OTYgMjguNTQyMSAxMy44MTc1IDI4LjUxODggMTMuODczNkMyOC40OTU0IDEzLjkyOTYgMjguNDg5NCAxMy45OTEzIDI4LjUwMTIgMTQuMDUwOEMyOC41MTMxIDE0LjExMDQgMjguNTQyNCAxNC4xNjUgMjguNTg1NSAxNC4yMDhDMjguNjI4NiAxNC4yNTA5IDI4LjY4MzQgMTQuMjgwMSAyOC43NDMyIDE0LjI5MTlDMjguODAyOSAxNC4zMDM4IDI4Ljg2NDggMTQuMjk3NyAyOC45MjExIDE0LjI3NDVDMjguOTc3NCAxNC4yNTEyIDI5LjAyNTQgMTQuMjExOSAyOS4wNTkzIDE0LjE2MTVDMjkuMDkzMSAxNC4xMTEgMjkuMTExMiAxNC4wNTE3IDI5LjExMTIgMTMuOTkxQzI5LjExMTQgMTMuOTUwNSAyOS4xMDM2IDEzLjkxMDUgMjkuMDg4MiAxMy44NzNDMjkuMDcyOSAxMy44MzU2IDI5LjA1MDIgMTMuODAxNiAyOS4wMjE2IDEzLjc3MjlDMjguOTkzIDEzLjc0NDIgMjguOTU5IDEzLjcyMTUgMjguOTIxNSAxMy43MDU5QzI4Ljg4NCAxMy42OTA0IDI4Ljg0MzggMTMuNjgyNCAyOC44MDMyIDEzLjY4MjRWMTMuNjg0MVoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTMyLjM2NDUgMjAuNjQzOUgyOS4wODY0TDI3Ljc2IDE5LjMyMTNWMTguODg4N0gyOC4xMzUzVjE5LjE2NjZMMjkuMjQ0MiAyMC4yNzE2SDMyLjM2NjJMMzIuMzY0NSAyMC42NDM5WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMjcuOTUxIDE5LjAxODhDMjcuODE2IDE5LjAxODggMjcuNjg0MSAxOC45Nzg5IDI3LjU3MTggMTguOTA0MkMyNy40NTk2IDE4LjgyOTQgMjcuMzcyMSAxOC43MjMyIDI3LjMyMDUgMTguNTk5QzI3LjI2ODkgMTguNDc0NyAyNy4yNTUzIDE4LjMzOCAyNy4yODE3IDE4LjIwNjFDMjcuMzA4IDE4LjA3NDIgMjcuMzczIDE3Ljk1MyAyNy40Njg0IDE3Ljg1NzlDMjcuNTYzOSAxNy43NjI4IDI3LjY4NTUgMTcuNjk4MSAyNy44MTc4IDE3LjY3MThDMjcuOTUwMiAxNy42NDU2IDI4LjA4NzQgMTcuNjU5IDI4LjIxMjEgMTcuNzEwNUMyOC4zMzY4IDE3Ljc2MiAyOC40NDM0IDE3Ljg0OTEgMjguNTE4NCAxNy45NjFDMjguNTkzMyAxOC4wNzI4IDI4LjYzMzQgMTguMjA0MyAyOC42MzM0IDE4LjMzODhDMjguNjMzNCAxOC41MTkxIDI4LjU2MTUgMTguNjkyMSAyOC40MzM1IDE4LjgxOTZDMjguMzA1NSAxOC45NDcxIDI4LjEzMTkgMTkuMDE4OCAyNy45NTEgMTkuMDE4OFYxOS4wMTg4Wk0yNy45NTEgMTguMDMxMUMyNy44OTAxIDE4LjAzMTEgMjcuODMwNSAxOC4wNDkgMjcuNzc5OSAxOC4wODI4QzI3LjcyOTIgMTguMTE2NSAyNy42ODk4IDE4LjE2NDQgMjcuNjY2NSAxOC4yMjA1QzI3LjY0MzIgMTguMjc2NSAyNy42MzcxIDE4LjMzODIgMjcuNjQ4OSAxOC4zOTc4QzI3LjY2MDggMTguNDU3MyAyNy42OTAyIDE4LjUxMiAyNy43MzMyIDE4LjU1NDlDMjcuNzc2MyAxOC41OTc4IDI3LjgzMTEgMTguNjI3IDI3Ljg5MDkgMTguNjM4OUMyNy45NTA2IDE4LjY1MDcgMjguMDEyNSAxOC42NDQ2IDI4LjA2ODggMTguNjIxNEMyOC4xMjUxIDE4LjU5ODIgMjguMTczMiAxOC41NTg4IDI4LjIwNyAxOC41MDg0QzI4LjI0MDggMTguNDU3OSAyOC4yNTg5IDE4LjM5ODYgMjguMjU4OSAxOC4zMzc5QzI4LjI1ODkgMTguMjU2NSAyOC4yMjY0IDE4LjE3ODUgMjguMTY4NyAxOC4xMjA5QzI4LjExMDkgMTguMDYzNCAyOC4wMzI2IDE4LjAzMTEgMjcuOTUxIDE4LjAzMTFWMTguMDMxMVoiIGZpbGw9IiMzRjc1RkYiLz4KPHBhdGggZD0iTTI1Ljg1NDUgMTguMDMxSDI1LjAyNTRWMTcuNjU3SDI1LjY5ODRMMjcuMjAwNSAxNi4xNTU5SDI4LjAyNDVMMjkuMjQxOCAxNy4zNjg5SDMyLjM2MzhWMTcuNzQyOUgyOS4wODY1TDI3Ljg2OTMgMTYuNTI5OUgyNy4zNTc1TDI1Ljg1NDUgMTguMDMxWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMjcuMzY1MSAyNS45NDYySDI2Ljk4OTdWMjQuNDkwMkwyOC4zMTcgMjMuMTcyN0gzMi4zNjM2VjIzLjU0NjdIMjguNDcyM0wyNy4zNjM0IDI0LjY0NTdMMjcuMzY1MSAyNS45NDYyWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMzIuMzYzNyAyMS43MTc1SDI2LjY4MTlWMjIuMDkxNUgzMi4zNjM3VjIxLjcxNzVaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0yNy4xNzczIDI3LjE3NzlDMjcuMDQyMyAyNy4xNzc5IDI2LjkxMDQgMjcuMTM4IDI2Ljc5ODIgMjcuMDYzM0MyNi42ODU5IDI2Ljk4ODYgMjYuNTk4NSAyNi44ODI0IDI2LjU0NjggMjYuNzU4MUMyNi40OTUyIDI2LjYzMzkgMjYuNDgxNyAyNi40OTcxIDI2LjUwOCAyNi4zNjUyQzI2LjUzNDMgMjYuMjMzMyAyNi41OTkzIDI2LjExMjIgMjYuNjk0NyAyNi4wMTcxQzI2Ljc5MDIgMjUuOTIyIDI2LjkxMTggMjUuODU3MiAyNy4wNDQxIDI1LjgzMUMyNy4xNzY1IDI1LjgwNDcgMjcuMzEzNyAyNS44MTgyIDI3LjQzODQgMjUuODY5N0MyNy41NjMxIDI1LjkyMTEgMjcuNjY5NyAyNi4wMDgzIDI3Ljc0NDcgMjYuMTIwMUMyNy44MTk3IDI2LjIzMTkgMjcuODU5NyAyNi4zNjM0IDI3Ljg1OTcgMjYuNDk3OUMyNy44NTk3IDI2LjY3ODMgMjcuNzg3OCAyNi44NTEyIDI3LjY1OTggMjYuOTc4N0MyNy41MzE4IDI3LjEwNjMgMjcuMzU4MyAyNy4xNzc5IDI3LjE3NzMgMjcuMTc3OVYyNy4xNzc5Wk0yNy4xNzczIDI2LjE5MDJDMjcuMTE2NCAyNi4xOTAyIDI3LjA1NjggMjYuMjA4MiAyNy4wMDYyIDI2LjI0MTlDMjYuOTU1NiAyNi4yNzU2IDI2LjkxNjEgMjYuMzIzNiAyNi44OTI4IDI2LjM3OTZDMjYuODY5NSAyNi40MzU3IDI2Ljg2MzQgMjYuNDk3NCAyNi44NzUzIDI2LjU1NjlDMjYuODg3MSAyNi42MTY0IDI2LjkxNjUgMjYuNjcxMSAyNi45NTk1IDI2LjcxNEMyNy4wMDI2IDI2Ljc1NjkgMjcuMDU3NSAyNi43ODYyIDI3LjExNzIgMjYuNzk4QzI3LjE3NjkgMjYuODA5OCAyNy4yMzg4IDI2LjgwMzggMjcuMjk1MSAyNi43ODA1QzI3LjM1MTQgMjYuNzU3MyAyNy4zOTk1IDI2LjcxOCAyNy40MzMzIDI2LjY2NzVDMjcuNDY3MSAyNi42MTcxIDI3LjQ4NTIgMjYuNTU3NyAyNy40ODUyIDI2LjQ5NzFDMjcuNDg1MyAyNi40NTY3IDI3LjQ3NzQgMjYuNDE2NyAyNy40NjIgMjYuMzc5NEMyNy40NDY2IDI2LjM0MiAyNy40MjM5IDI2LjMwODEgMjcuMzk1MyAyNi4yNzk1QzI3LjM2NjcgMjYuMjUwOSAyNy4zMzI3IDI2LjIyODMgMjcuMjk1MyAyNi4yMTI4QzI3LjI1NzkgMjYuMTk3MyAyNy4yMTc4IDI2LjE4OTQgMjcuMTc3MyAyNi4xODk0VjI2LjE5MDJaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0yNi4xODYxIDIyLjU4NTNDMjYuMDUxMSAyMi41ODUzIDI1LjkxOTIgMjIuNTQ1NCAyNS44MDY5IDIyLjQ3MDdDMjUuNjk0NyAyMi4zOTYgMjUuNjA3MyAyMi4yODk4IDI1LjU1NTYgMjIuMTY1NUMyNS41MDQgMjIuMDQxMyAyNS40OTA0IDIxLjkwNDYgMjUuNTE2OCAyMS43NzI3QzI1LjU0MzEgMjEuNjQwNyAyNS42MDgxIDIxLjUxOTYgMjUuNzAzNSAyMS40MjQ1QzI1Ljc5OSAyMS4zMjk0IDI1LjkyMDYgMjEuMjY0NiAyNi4wNTI5IDIxLjIzODRDMjYuMTg1MyAyMS4yMTIxIDI2LjMyMjUgMjEuMjI1NiAyNi40NDcyIDIxLjI3NzFDMjYuNTcxOSAyMS4zMjg1IDI2LjY3ODUgMjEuNDE1NyAyNi43NTM1IDIxLjUyNzVDMjYuODI4NCAyMS42MzkzIDI2Ljg2ODUgMjEuNzcwOCAyNi44Njg1IDIxLjkwNTNDMjYuODY4NSAyMi4wODU3IDI2Ljc5NjYgMjIuMjU4NiAyNi42Njg2IDIyLjM4NjFDMjYuNTQwNiAyMi41MTM3IDI2LjM2NyAyMi41ODUzIDI2LjE4NjEgMjIuNTg1M1pNMjYuMTg2MSAyMS41OTc2QzI2LjEyNTIgMjEuNTk3NiAyNi4wNjU2IDIxLjYxNTYgMjYuMDE1IDIxLjY0OTNDMjUuOTY0MyAyMS42ODMgMjUuOTI0OSAyMS43MzEgMjUuOTAxNiAyMS43ODdDMjUuODc4MyAyMS44NDMxIDI1Ljg3MjIgMjEuOTA0OCAyNS44ODQgMjEuOTY0M0MyNS44OTU5IDIyLjAyMzggMjUuOTI1MyAyMi4wNzg1IDI1Ljk2ODMgMjIuMTIxNEMyNi4wMTE0IDIyLjE2NDQgMjYuMDY2MiAyMi4xOTM2IDI2LjEyNiAyMi4yMDU0QzI2LjE4NTcgMjIuMjE3MyAyNi4yNDc2IDIyLjIxMTIgMjYuMzAzOSAyMi4xODhDMjYuMzYwMiAyMi4xNjQ3IDI2LjQwODMgMjIuMTI1NCAyNi40NDIxIDIyLjA3NDlDMjYuNDc1OSAyMi4wMjQ1IDI2LjQ5NCAyMS45NjUyIDI2LjQ5NCAyMS45MDQ1QzI2LjQ5MzggMjEuODIzMiAyNi40NjEzIDIxLjc0NTIgMjYuNDAzNiAyMS42ODc3QzI2LjM0NTkgMjEuNjMwMiAyNi4yNjc3IDIxLjU5NzggMjYuMTg2MSAyMS41OTc2VjIxLjU5NzZaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0yNC41Mjk2IDE4LjUyNjZDMjQuMzk0NiAxOC41MjY2IDI0LjI2MjcgMTguNDg2NyAyNC4xNTA0IDE4LjQxMkMyNC4wMzgyIDE4LjMzNzIgMjMuOTUwOCAxOC4yMzEgMjMuODk5MSAxOC4xMDY4QzIzLjg0NzUgMTcuOTgyNSAyMy44MzM5IDE3Ljg0NTggMjMuODYwMyAxNy43MTM5QzIzLjg4NjYgMTcuNTgyIDIzLjk1MTYgMTcuNDYwOCAyNC4wNDcgMTcuMzY1N0MyNC4xNDI1IDE3LjI3MDYgMjQuMjY0MSAxNy4yMDU5IDI0LjM5NjQgMTcuMTc5NkMyNC41Mjg4IDE3LjE1MzQgMjQuNjY2IDE3LjE2NjkgMjQuNzkwNyAxNy4yMTgzQzI0LjkxNTQgMTcuMjY5OCAyNS4wMjIgMTcuMzU3IDI1LjA5NyAxNy40Njg4QzI1LjE3MTkgMTcuNTgwNiAyNS4yMTIgMTcuNzEyMSAyNS4yMTIgMTcuODQ2NkMyNS4yMTIgMTguMDI2OSAyNS4xNDAxIDE4LjE5OTkgMjUuMDEyMSAxOC4zMjc0QzI0Ljg4NDEgMTguNDU0OSAyNC43MTA2IDE4LjUyNjYgMjQuNTI5NiAxOC41MjY2Wk0yNC41Mjk2IDE3LjUzODlDMjQuNDY4NyAxNy41Mzg5IDI0LjQwOTEgMTcuNTU2OSAyNC4zNTg1IDE3LjU5MDZDMjQuMzA3OSAxNy42MjQzIDI0LjI2ODQgMTcuNjcyMiAyNC4yNDUxIDE3LjcyODNDMjQuMjIxOCAxNy43ODQ0IDI0LjIxNTcgMTcuODQ2MSAyNC4yMjc2IDE3LjkwNTZDMjQuMjM5NCAxNy45NjUxIDI0LjI2ODggMTguMDE5OCAyNC4zMTE4IDE4LjA2MjdDMjQuMzU0OSAxOC4xMDU2IDI0LjQwOTggMTguMTM0OCAyNC40Njk1IDE4LjE0NjdDMjQuNTI5MiAxOC4xNTg1IDI0LjU5MTEgMTguMTUyNCAyNC42NDc0IDE4LjEyOTJDMjQuNzAzNyAxOC4xMDYgMjQuNzUxOCAxOC4wNjY3IDI0Ljc4NTYgMTguMDE2MkMyNC44MTk0IDE3Ljk2NTcgMjQuODM3NSAxNy45MDY0IDI0LjgzNzUgMTcuODQ1N0MyNC44Mzc2IDE3LjgwNTMgMjQuODI5NyAxNy43NjUzIDI0LjgxNDMgMTcuNzI3OUMyNC43OTg5IDE3LjY5MDUgMjQuNzc2MyAxNy42NTY1IDI0Ljc0NzcgMTcuNjI3OUMyNC43MTkxIDE3LjU5OTIgMjQuNjg1MSAxNy41NzY1IDI0LjY0NzcgMTcuNTYwOUMyNC42MTAzIDE3LjU0NTMgMjQuNTcwMSAxNy41MzczIDI0LjUyOTYgMTcuNTM3MlYxNy41Mzg5WiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMzIuMzY0NSAxOC44MTczSDMwLjQ3NTFWMTkuMTkxM0gzMi4zNjQ1VjE4LjgxNzNaIiBmaWxsPSIjM0Y3NUZGIi8+CjxwYXRoIGQ9Ik0yOS45Nzk1IDE5LjY4NjhDMjkuODQ0NiAxOS42ODY4IDI5LjcxMjYgMTkuNjQ2OSAyOS42MDA0IDE5LjU3MjJDMjkuNDg4MiAxOS40OTc1IDI5LjQwMDcgMTkuMzkxMyAyOS4zNDkxIDE5LjI2N0MyOS4yOTc0IDE5LjE0MjggMjkuMjgzOSAxOS4wMDYxIDI5LjMxMDIgMTguODc0MkMyOS4zMzY2IDE4Ljc0MjIgMjkuNDAxNiAxOC42MjExIDI5LjQ5NyAxOC41MjZDMjkuNTkyNCAxOC40MzA5IDI5LjcxNCAxOC4zNjYxIDI5Ljg0NjQgMTguMzM5OUMyOS45Nzg4IDE4LjMxMzYgMzAuMTE2IDE4LjMyNzEgMzAuMjQwNyAxOC4zNzg2QzMwLjM2NTQgMTguNDMgMzAuNDcxOSAxOC41MTcyIDMwLjU0NjkgMTguNjI5QzMwLjYyMTkgMTguNzQwOSAzMC42NjE5IDE4Ljg3MjMgMzAuNjYxOSAxOS4wMDY4QzMwLjY2MTkgMTkuMTg3MiAzMC41OSAxOS4zNjAxIDMwLjQ2MiAxOS40ODc2QzMwLjMzNDEgMTkuNjE1MiAzMC4xNjA1IDE5LjY4NjggMjkuOTc5NSAxOS42ODY4Wk0yOS45Nzk1IDE4LjY5OTFDMjkuOTE4NiAxOC42OTkxIDI5Ljg1OTEgMTguNzE3MSAyOS44MDg0IDE4Ljc1MDhDMjkuNzU3OCAxOC43ODQ1IDI5LjcxODMgMTguODMyNSAyOS42OTUgMTguODg4NUMyOS42NzE3IDE4Ljk0NDYgMjkuNjY1NiAxOS4wMDYzIDI5LjY3NzUgMTkuMDY1OEMyOS42ODk0IDE5LjEyNTMgMjkuNzE4NyAxOS4xOCAyOS43NjE4IDE5LjIyMjlDMjkuODA0OCAxOS4yNjU4IDI5Ljg1OTcgMTkuMjk1MSAyOS45MTk0IDE5LjMwNjlDMjkuOTc5MiAxOS4zMTg4IDMwLjA0MTEgMTkuMzEyNyAzMC4wOTc0IDE5LjI4OTVDMzAuMTUzNiAxOS4yNjYyIDMwLjIwMTcgMTkuMjI2OSAzMC4yMzU2IDE5LjE3NjRDMzAuMjY5NCAxOS4xMjYgMzAuMjg3NSAxOS4wNjY3IDMwLjI4NzUgMTkuMDA2QzMwLjI4NzYgMTguOTY1NiAzMC4yNzk3IDE4LjkyNTUgMzAuMjY0MyAxOC44ODgxQzMwLjI0ODkgMTguODUwOCAzMC4yMjYyIDE4LjgxNjggMzAuMTk3NiAxOC43ODgxQzMwLjE2OSAxOC43NTk1IDMwLjEzNSAxOC43MzY3IDMwLjA5NzYgMTguNzIxMkMzMC4wNjAyIDE4LjcwNTYgMzAuMDIwMSAxOC42OTc1IDI5Ljk3OTUgMTguNjk3NFYxOC42OTkxWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNNDEuNjg5NSA0MC44QzM3LjY0MDYgNDAuOCAzMy42ODI1IDM5LjYwMzYgMzAuMzE1OSAzNy4zNjJDMjYuOTQ5MyAzNS4xMjA0IDI0LjMyNTQgMzEuOTM0NCAyMi43NzU5IDI4LjIwNjhDMjEuMjI2NCAyNC40NzkxIDIwLjgyMSAyMC4zNzc0IDIxLjYxMDkgMTYuNDIwMkMyMi40MDA4IDEyLjQ2MyAyNC4zNTA2IDguODI4MDIgMjcuMjEzNiA1Ljk3NTAzQzMwLjA3NjcgMy4xMjIwNCAzMy43MjQ1IDEuMTc5MTMgMzcuNjk1NiAwLjM5MTk4OUM0MS42NjY4IC0wLjM5NTE0OSA0NS43ODMxIDAuMDA4ODM5MDQgNDkuNTIzOCAxLjU1Mjg3QzUzLjI2NDYgMy4wOTY4OSA1Ni40NjE5IDUuNzExNjEgNTguNzExNCA5LjA2NjM4QzYwLjk2MDkgMTIuNDIxMSA2Mi4xNjE1IDE2LjM2NTMgNjIuMTYxNSAyMC40QzYyLjE1NTQgMjUuODA4NiA1OS45OTY2IDMwLjk5MzkgNTYuMTU4NyAzNC44MTgzQzUyLjMyMDggMzguNjQyNyA0Ny4xMTcyIDQwLjc5MzkgNDEuNjg5NSA0MC44VjQwLjhaTTQxLjY4OTUgMS44NzAwMUMzOC4wMTE3IDEuODcwMDEgMzQuNDE2NSAyLjk1Njc3IDMxLjM1ODUgNC45OTI4OEMyOC4zMDA1IDcuMDI4OTggMjUuOTE3MSA5LjkyMjk3IDI0LjUwOTYgMTMuMzA4OUMyMy4xMDIyIDE2LjY5NDggMjIuNzMzOSAyMC40MjA2IDIzLjQ1MTQgMjQuMDE1QzI0LjE2ODkgMjcuNjA5NSAyNS45NCAzMC45MTEyIDI4LjU0MDYgMzMuNTAyN0MzMS4xNDEyIDM2LjA5NDIgMzQuNDU0NiAzNy44NTkgMzguMDYxNyAzOC41NzRDNDEuNjY4OSAzOS4yODg5IDQ1LjQwNzggMzguOTIyIDQ4LjgwNTcgMzcuNTE5NUM1Mi4yMDM2IDM2LjExNyA1NS4xMDc4IDMzLjc0MiA1Ny4xNTEgMzAuNjk0N0M1OS4xOTQzIDI3LjY0NzUgNjAuMjg0OSAyNC4wNjQ5IDYwLjI4NDkgMjAuNEM2MC4yNzk1IDE1LjQ4NzMgNTguMzE4NiAxMC43NzczIDU0LjgzMjQgNy4zMDM1OUM1MS4zNDYzIDMuODI5ODQgNDYuNjE5NiAxLjg3NjAzIDQxLjY4OTUgMS44NzA4NlYxLjg3MDAxWiIgZmlsbD0iIzNGNzVGRiIvPgo8cGF0aCBkPSJNMS4yODYyNiAyNy44NTE5QzEuMTE1NDkgMjcuODYxNSAwLjk0NDYyMSAyNy44MzUxIDAuNzg0NzcgMjcuNzc0NEMwLjYyNDkxOSAyNy43MTM4IDAuNDc5Njc0IDI3LjYyMDMgMC4zNTg0ODkgMjcuNUMwLjIzNzMwNSAyNy4zNzk4IDAuMTQyODk5IDI3LjIzNTQgMC4wODE0MTY3IDI3LjA3NjRDMC4wMTk5MzQ2IDI2LjkxNzMgLTAuMDA3MjQ0NjcgMjYuNzQ3MiAwLjAwMTY0NzMxIDI2LjU3NjlWMi44Mjg4Qy0wLjAwNDY0NDk5IDIuNjU2NzcgMC4wMjM5MjQzIDIuNDg1MjQgMC4wODU2NDg1IDIuMzI0NDZDMC4xNDczNzMgMi4xNjM2OCAwLjI0MDk4NSAyLjAxNjk0IDAuMzYwODk0IDEuODkzMDJDMC40ODA4MDMgMS43NjkxIDAuNjI0NTQ3IDEuNjcwNTMgMC43ODM1NDEgMS42MDMyMUMwLjk0MjUzNCAxLjUzNTg5IDEuMTEzNTEgMS41MDExOSAxLjI4NjI2IDEuNTAxMTlDMS40NTkwMiAxLjUwMTE5IDEuNjMgMS41MzU4OSAxLjc4ODk5IDEuNjAzMjFDMS45NDc5OCAxLjY3MDUzIDIuMDkxNzMgMS43NjkxIDIuMjExNjQgMS44OTMwMkMyLjMzMTU0IDIuMDE2OTQgMi40MjUxNiAyLjE2MzY4IDIuNDg2ODggMi4zMjQ0NkMyLjU0ODYxIDIuNDg1MjQgMi41NzcxOCAyLjY1Njc3IDIuNTcwODggMi44Mjg4VjI2LjU3NjlDMi41Nzk3NyAyNi43NDcyIDIuNTUyNTkgMjYuOTE3MyAyLjQ5MTExIDI3LjA3NjRDMi40Mjk2MyAyNy4yMzU0IDIuMzM1MjIgMjcuMzc5OCAyLjIxNDA0IDI3LjVDMi4wOTI4NiAyNy42MjAzIDEuOTQ3NjEgMjcuNzEzOCAxLjc4Nzc2IDI3Ljc3NDRDMS42Mjc5MSAyNy44MzUxIDEuNDU3MDQgMjcuODYxNSAxLjI4NjI2IDI3Ljg1MTlWMjcuODUxOVpNMi4xMzE1OSAyMS42ODc3TDAuNTQyNDQ5IDE5Ljk3MzNMMTIuMTAyMyA5LjU2NTA1QzEyLjIxMjIgOS40NTI2OCAxMi4zNDM3IDkuMzYzNDggMTIuNDg4OSA5LjMwMjc0QzEyLjYzNDIgOS4yNDIgMTIuNzkwMSA5LjIxMDk1IDEyLjk0NzYgOS4yMTE0NUMxMy4xMDQ3IDkuMjIzNTggMTMuMjU3NyA5LjI2NzUzIDEzLjM5NzIgOS4zNDA2QzEzLjUzNjcgOS40MTM2OCAxMy42NTk3IDkuNTE0MzUgMTMuNzU4OCA5LjYzNjQ1QzEzLjg3MjggOS43NDg2NCAxMy45NjI5IDkuODgyNTUgMTQuMDIzOSAxMC4wMzAyQzE0LjA4NDkgMTAuMTc3OCAxNC4xMTU0IDEwLjMzNjIgMTQuMTEzNyAxMC40OTU4QzE0LjEwNTIgMTAuNjUwOCAxNC4wNjI2IDEwLjgwMiAxMy45ODg5IDEwLjkzODhDMTMuOTE1MiAxMS4wNzU2IDEzLjgxMjIgMTEuMTk0NSAxMy42ODcyIDExLjI4NzFMMi4xMzE1OSAyMS42ODc3Wk0xMy43OTI5IDI3LjY4MjhDMTMuNjcxNiAyNy43OTY2IDEzLjUyNzcgMjcuODgzOCAxMy4zNzA1IDI3LjkzODhDMTMuMjEzMyAyNy45OTM5IDEzLjA0NjMgMjguMDE1NSAxMi44ODAyIDI4LjAwMjRDMTIuNzE4MSAyNy45ODI0IDEyLjU2MjEgMjcuOTI4NSAxMi40MjIzIDI3Ljg0NDNDMTIuMjgyNSAyNy43NjAxIDEyLjE2MjEgMjcuNjQ3NCAxMi4wNjkgMjcuNTEzNkw0LjUzMTA4IDE4LjI4ODZMNi4zNTY1IDE2LjY3MzZMMTMuOTYxOCAyNi4wMDMyQzE0LjA2NzEgMjYuMTE5MSAxNC4xNDgzIDI2LjI1NDYgMTQuMjAwNiAyNi40MDJDMTQuMjUyOCAyNi41NDk0IDE0LjI3NTIgMjYuNzA1NiAxNC4yNjY0IDI2Ljg2MTdDMTQuMjQ4MSAyNy4wMjQxIDE0LjE5NjYgMjcuMTgxMSAxNC4xMTUgMjcuMzIyOUMxNC4wMzM0IDI3LjQ2NDggMTMuOTIzNSAyNy41ODg0IDEzLjc5MjEgMjcuNjg2MkwxMy43OTI5IDI3LjY4MjhaIiBmaWxsPSIjM0Y3NUZGIi8+Cjwvc3ZnPgo=" },
  homeassistant: { label: "Home Assistant", text: "Home Assistant", url: "data:image/png;base64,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" },
};

/* Material Design Icons paths (Apache-2.0). State is always shown as icon + text, never by colour alone. */
const ICONS = {
  cog: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z",
  backspace: "M22,3H7C6.31,3 5.77,3.35 5.41,3.88L0,12L5.41,20.11C5.77,20.64 6.31,21 7,21H22A2,2 0 0,0 24,19V5A2,2 0 0,0 22,3M19,15.59L17.59,17L14,13.41L10.41,17L9,15.59L12.59,12L9,8.41L10.41,7L14,10.59L17.59,7L19,8.41L15.41,12L19,15.59Z",
  shield_check: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M10,17L6,13L7.41,11.59L10,14.17L16.59,8.58L18,10L10,17Z",
  shield_lock: "M12,12H19C18.47,16.11 15.72,19.78 12,20.93V12H5V6.3L12,3.19M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1Z",
  bell_ring: "M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21",
  clock: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z",
  minus_circle: "M12,2C17.52,2 22,6.48 22,12C22,17.52 17.52,22 12,22C6.48,22 2,17.52 2,12C2,6.48 6.48,2 12,2M7,13H17V11H7",
};
const STATE_ICON = { disarmed: "shield_check", armed_home: "shield_lock", armed_away: "shield_lock", armed_night: "shield_lock", armed_vacation: "shield_lock", armed_custom_bypass: "shield_lock", pending: "clock", arming: "clock", disarming: "clock", triggered: "bell_ring", unavailable: "minus_circle", unknown: "minus_circle" };
const icon = (n, cls) => '<svg class="' + (cls || "ic") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="' + ICONS[n] + '"/></svg>';

/* Language: "auto" (or unset) follows Home Assistant, otherwise a code from I18N (en, sk, cs, de, pl). Missing keys fall back to English. */
function resolveLang(choice, hass) {
  let l = choice && choice !== "auto" ? choice : (hass && ((hass.locale && hass.locale.language) || hass.language)) || "en";
  l = String(l).toLowerCase();
  if (I18N[l]) return l;
  l = l.slice(0, 2);
  return I18N[l] ? l : "en";
}
function translate(lang, key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

class ZapnyAlarmCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._code = "";
    this._showSettings = false;
    this._user = {};
    this._panicTimer = null;
    this._panicFlash = 0;
    this._lastKey = "";
    this._ready = false;
  }

  static getStubConfig(hass) {
    const e = Object.keys(hass.states).find((k) => k.startsWith("alarm_control_panel."));
    return { entity: e || "alarm_control_panel.home_alarm", preset: "zapny" };
  }

  static async getConfigElement() { return document.createElement("zapny-alarm-card-editor"); }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("zapny-alarm-card: 'entity' is required");
    if (config.preset && !PRESETS[config.preset]) throw new Error("zapny-alarm-card: unknown preset '" + config.preset + "'. Available: " + Object.keys(PRESETS).join(", "));
    this._config = {
      preset: "zapny", theme: "auto", settings: true, panic: "disarmed", panic_hold_ms: 1200,
      states: null, colors: {}, ...config,
    };
    this._loadUser();
    this._ready = true;
    this._render();
  }

  set hass(hass) {
    const prev = this._hass && this._hass.states[this._config && this._config.entity];
    this._hass = hass;
    if (!this._ready) return;
    const cur = hass.states[this._config.entity];
    const dark = hass.themes && hass.themes.darkMode;
    const sig = (cur && cur.state) + "|" + dark + "|" + (cur && JSON.stringify(cur.attributes));
    if (sig !== this._sig || !prev) { this._sig = sig; this._onStateChange(prev, cur); this._render(); }
  }

  getCardSize() { return 6; }

  /* ---------------- config / user overrides ---------------- */
  get _storeKey() { return "zapny-alarm-card:" + this._config.entity; }
  _loadUser() {
    this._user = {};
    if (this._config.settings === false) return;
    try { this._user = JSON.parse(localStorage.getItem(this._storeKey) || "{}"); } catch (e) { this._user = {}; }
  }
  _saveUser() {
    try { localStorage.setItem(this._storeKey, JSON.stringify(this._user)); } catch (e) { /* ignore */ }
  }
  _opt(name) {
    if (this._user[name] !== undefined) return this._user[name];
    if (this._config[name] !== undefined) return this._config[name];
    return undefined;
  }
  get _presetKey() { const p = this._opt("preset"); return PRESETS[p] ? p : "zapny"; }
  get _preset() { return PRESETS[this._presetKey]; }
  _num(name) {
    const v = this._opt(name);
    return typeof v === "number" && isFinite(v) ? v : this._preset.defaults[name];
  }
  get _isDark() {
    const t = this._opt("theme");
    if (t === "dark") return true;
    if (t === "light") return false;
    return !!(this._hass && this._hass.themes && this._hass.themes.darkMode);
  }
  _color(name) {
    const u = (this._user.colors || {})[name];
    if (u) return u;
    return (this._config.colors || {})[name] || null;
  }
  _lang() { return resolveLang(this._opt("language") || this._config.language, this._hass); }
  _t(key) { return translate(this._lang(), key); }

  /* ---------------- state ---------------- */
  get _entity() { return this._hass && this._hass.states[this._config.entity]; }
  get _state() { const e = this._entity; return e ? e.state : "unavailable"; }
  _supported() { const e = this._entity; return e ? e.attributes.supported_features || 0 : 0; }
  /* Arm modes the entity supports (from supported_features). */
  _availModes() {
    const sf = this._supported();
    return MODE_ORDER.filter((m) => !this._entity || sf === 0 || sf & MODE_FEATURE[m]);
  }
  /* Modes shown on the card: user choice > YAML `modes` (alias `states`) > everything the entity supports. */
  _modes() {
    const avail = this._availModes();
    const sel = this._opt("modes") || this._config.states;
    return Array.isArray(sel) ? sel.filter((m) => avail.includes(m)) : avail;
  }
  _onStateChange(prev, cur) {
    if (prev && cur && prev.state !== cur.state) { this._code = ""; this._showSettings = this._showSettings && cur.state === "disarmed"; }
  }
  _needsCode(forArm) {
    const e = this._entity;
    if (!e) return false;
    const fmt = e.attributes.code_format;
    if (!fmt) return false;
    return forArm ? e.attributes.code_arm_required !== false : true;
  }

  /* ---------------- services ---------------- */
  _call(service, extra) {
    if (!this._hass) return;
    const data = { entity_id: this._config.entity, ...(extra || {}) };
    this._hass.callService("alarm_control_panel", service, data);
  }
  _arm(mode) {
    if (this._needsCode(true) && !this._code && !this._config.code) { this._flashDisplay(); return; }
    const code = this._config.code || this._code;
    this._call("alarm_" + mode, code ? { code } : {});
    this._code = "";
    this._updateDisplay();
  }
  _disarm() {
    if (this._needsCode(false) && !this._code && !this._config.code) { this._flashDisplay(); return; }
    const code = this._config.code || this._code;
    this._call("alarm_disarm", code ? { code } : {});
    this._code = "";
    this._updateDisplay();
  }
  /* panic_action: auto | trigger | siren | both. auto = trigger only; with siren_entity: both when the alarm supports alarm_trigger, else siren only. */
  _panicActions() {
    const a = this._config.panic_action || "auto";
    const siren = this._config.siren_entity;
    const canTrigger = !!(this._supported() & TRIGGER_FEATURE);
    if (a === "trigger") return { trigger: true, siren: false };
    if (a === "siren") return { trigger: false, siren: !!siren };
    if (a === "both") return { trigger: true, siren: !!siren };
    return { trigger: siren ? canTrigger : true, siren: !!siren };
  }
  _safeCall(domain, service, data) {
    try {
      const r = this._hass.callService(domain, service, data);
      return Promise.resolve(r).then(() => true, (e) => { console.warn("zapny-alarm-card: " + domain + "." + service + " failed", e); return false; });
    } catch (e) { console.warn("zapny-alarm-card: " + domain + "." + service + " failed", e); return Promise.resolve(false); }
  }
  async _panic() {
    if (!this._hass) return;
    const act = this._panicActions();
    const jobs = [];
    if (act.siren) jobs.push(this._safeCall("homeassistant", "turn_on", { entity_id: this._config.siren_entity }));
    if (act.trigger) jobs.push(this._safeCall("alarm_control_panel", "alarm_trigger", { entity_id: this._config.entity, ...(this._config.code ? { code: this._config.code } : {}) }));
    this._panicFlash = Date.now();
    this._panicFailed = false;
    this._render();
    const res = await Promise.all(jobs);
    if (res.length && res.every((x) => !x)) { this._panicFailed = true; this._panicFlash = 0; this._render(); }
    setTimeout(() => { this._panicFlash = 0; this._panicFailed = false; this._render(); }, 2500);
  }
  _sirenOff() { if (this._hass && this._config.siren_entity) this._safeCall("homeassistant", "turn_off", { entity_id: this._config.siren_entity }); }
  _flashDisplay() {
    const d = this.shadowRoot.querySelector(".display");
    if (!d) return;
    d.classList.remove("shake"); void d.offsetWidth; d.classList.add("shake");
  }

  /* ---------------- key input ---------------- */
  _press(k) {
    const fmt = this._entity && this._entity.attributes.code_format;
    if (k === "clear") this._code = "";
    else if (k === "back") this._code = this._code.slice(0, -1);
    else if (k === "enter") {
      if (this._state === "disarmed") { const m = this._modes()[0]; if (m && this._config.enter_arms) this._arm(m); else this._flashDisplay(); }
      else this._disarm();
      return;
    } else if (this._code.length < 12) {
      if (fmt === "number" && !/^\d$/.test(k)) return;
      this._code += k;
    }
    this._updateDisplay();
  }
  _updateDisplay() {
    const dots = this.shadowRoot.querySelector(".dots");
    if (dots) dots.innerHTML = this._dotsHtml();
  }
  _dotsHtml() {
    if (!this._code) return '<span class="ph">' + esc(this._t("code")) + "</span>";
    return this._code.split("").map(() => '<i class="dot"></i>').join("");
  }

  /* ---------------- rendering ---------------- */
  _stateColor(st) {
    if (this._preset.zapnyStates) {
      /* Zapny: teal = ok, amber = active, HA semantic colours for warnings and errors */
      const m = { disarmed: "#14B8A6", armed_home: "#FFB400", armed_away: "#FFB400", armed_night: "#FFB400", armed_vacation: "#FFB400", armed_custom_bypass: "#FFB400",
        pending: "var(--warning-color, #FFA600)", arming: "var(--warning-color, #FFA600)", disarming: "var(--warning-color, #FFA600)", triggered: "var(--error-color, #DB4437)",
        unavailable: "var(--disabled-text-color, #9E9E9E)", unknown: "var(--disabled-text-color, #9E9E9E)" };
      return m[st] || m.unknown;
    }
    return STATE_COLORS[st] || STATE_COLORS.unknown;
  }
  _palette() {
    const p = this._preset;
    const t = this._opt("theme") || "auto";
    if (p.ha && t === "auto") return p.ha(this._isDark);
    return this._isDark ? p.dark : p.light;
  }
  _cssVars() {
    const p = this._preset;
    const pal = this._palette();
    const c = (n, d) => this._color(n) || d;
    const st = this._state;
    const keyR = this._num("key_radius");
    const vars = {
      "--z-bg": c("background", pal.bg), "--z-key": c("key", pal.key), "--z-fg": pal.fg, "--z-keyfg": c("key_text", pal.keyFg || pal.fg),
      "--z-border": pal.border, "--z-accent": c("accent", pal.accent), "--z-display": c("display", pal.display),
      "--z-display-fg": pal.displayFg, "--z-key-size": this._num("key_size") + "px",
      "--z-key-w": (typeof this._opt("key_width") === "number" ? this._opt("key_width") : this._num("key_size")) + "px",
      "--z-gap": this._num("key_gap") + "px", "--z-digit": this._num("digit_size") + "px",
      "--z-radius": (p.keyShape === "circle" ? 999 : keyR) + "px",
      "--z-state": this._stateColor(st),
      "--z-on-accent": p.onAccent || "#fff",
    };
    const round = p.keyShape === "circle" || p.keyShape === "dial";
    if (!round) vars["--z-radius"] = Math.round(this._num("key_size") * keyR / 100) + "px";
    vars["--z-mode-radius"] = round ? "999px" : "calc(var(--z-radius)*.6)";
    const w = this._cardWidth();
    const mw = this._opt("max_width");
    const al = this._opt("align") || "center";
    let box = "margin-left:" + (al === "left" ? "0" : "auto") + ";margin-right:" + (al === "right" ? "0" : "auto") + ";";
    if (w) box += "width:" + w + ";";
    if (mw) box += "max-width:" + (typeof mw === "number" ? mw + "px" : mw) + ";";
    return Object.entries(vars).map(([k, v]) => k + ":" + v).join(";") + ";" + box;
  }

  _render() {
    if (!this._config) return;
    const st = this._state;
    const p = this._preset;
    const disarmed = st === "disarmed";
    const active = ARMED_STATES.includes(st);
    const settingsAllowed = this._config.settings !== false && disarmed;
    const showPanic = this._config.panic === "always" || (this._config.panic === "disarmed" && disarmed);
    const pa = this._panicActions();
    /* Alarm entities without the TRIGGER feature (for example the Alarmo master entity) cannot be triggered, so the button needs a siren entity there. */
    const canPanic = showPanic && (pa.siren || (pa.trigger && !!(this._supported() & TRIGGER_FEATURE)));
    const sirenEnt = this._config.siren_entity && this._hass && this._hass.states[this._config.siren_entity];
    const sirenOn = !!(sirenEnt && sirenEnt.state === "on" && disarmed && this._config.panic !== "never");
    const name = this._config.name || (this._entity && this._entity.attributes.friendly_name) || this._config.entity;
    const horiz = this._horizontal();
    const cls = ["wrap", horiz ? "horiz" : "vert", this._opt("fill") ? "fill" : "", "preset-" + this._presetKey, this._isDark ? "dark" : "light", "st-" + st,
      p.glow ? "glow" : "", p.mono ? "mono" : "", p.serif ? "serif" : ""].join(" ");

    const modeBtns = disarmed ? this._modes().map((m) =>
      '<button class="mode" data-act="arm" data-mode="' + m + '"><span>' + esc((p.modeLabels && p.modeLabels[m]) || this._t(m)) + "</span></button>").join("") : "";
    const disarmBtn = active ? '<button class="mode disarm" data-act="enter"><span>' + esc(this._t("disarm")) + "</span></button>" : "";

    const pad = p.layout === "dial" ? this._dialHtml() : this._gridHtml();
    const sirenBtn = sirenOn ? '<button class="mode siren-off" data-act="siren_off"><span>' + icon("bell_ring") + esc(this._t("siren_off")) + "</span></button>" : "";
    const panic = (canPanic || sirenOn) ? '<div class="panic ' + (this._panicFlash ? "sent" : "") + (this._panicFailed ? " failed" : "") + '">' + sirenBtn + (!canPanic ? "" : '<button class="panic-btn" data-act="panic" aria-label="' + esc(this._t("panic") + ". " + this._t("panic_hold")) + '" style="--hold:' + this._config.panic_hold_ms + 'ms"><span class="fill"></span><span class="lbl">' +
      (this._panicFailed ? esc(this._t("panic_failed")) : this._panicFlash ? esc(this._t("panic_sent")) : icon("bell_ring") + esc(this._t("panic"))) + '</span></button><small>' + esc(this._t("panic_hold")) + "</small>") + "</div>" : "";

    const displayHtml = '<div class="display"><span class="led"></span><div class="status" role="status" aria-live="polite">' + icon(STATE_ICON[st] || "minus_circle", "ic sico") + "<span>" + esc(this._t(st)) + '</span></div><div class="dots">' + this._dotsHtml() + "</div></div>";
    const settingsHtml = this._showSettings && settingsAllowed ? this._settingsHtml() : "";
    const modesHtml = modeBtns ? '<div class="modes">' + modeBtns + "</div>" : "";
    const disarmHtml = disarmBtn ? '<div class="modes">' + disarmBtn + "</div>" : "";
    const body = horiz
      ? '<div class="cols"><div class="left">' + displayHtml + settingsHtml + modesHtml + disarmHtml + panic + "</div>" + pad + "</div>"
      : displayHtml + settingsHtml + modesHtml + pad + disarmHtml + panic;
    this.shadowRoot.innerHTML = "<style>" + CSS + '</style><ha-card><div class="' + cls + '" style="' + this._cssVars() + '">' +
      '<div class="head"><div class="title">' + this._logoHtml() + (this._opt("show_name") === false ? "" : "<span>" + esc(name) + "</span>") + "</div>" +
      (settingsAllowed ? '<button class="gear" data-act="settings" title="' + esc(this._t("settings")) + '" aria-label="' + esc(this._t("settings")) + '" aria-expanded="' + (this._showSettings ? "true" : "false") + '">' + icon("cog") + "</button>" : "") + "</div>" +
      body + "</div></ha-card>";
    this._bind();
  }

  _logoHtml() {
    const l = this._opt("logo");
    if (!l || l === "none") return "";
    if (l === "custom" || (LOGOS[l] === undefined && /[\/.]/.test(l))) {
      const url = l === "custom" ? this._config.logo_url : l;
      return url ? '<img class="logo" alt="" src="' + esc(url) + '">' : "";
    }
    const g = LOGOS[l];
    if (!g) return "";
    return '<span class="logo mark" title="' + esc(g.label) + '"><img class="logo-img' + (g.wide ? " wide" : "") + '" alt="' + esc(g.label) + '" src="' + g.url + '">' + (g.text && this._config.logo_text !== false ? "<em>" + esc(g.text) + "</em>" : "") + "</span>";
  }

  /* Card width: number (px) or any CSS length ("80%"); 0/unset = full width of the dashboard cell. */
  _cardWidth() {
    const w = this._opt("width");
    if (!w) return "";
    return typeof w === "number" ? w + "px" : String(w);
  }
  /* layout: vertical | horizontal | auto (horizontal when the card is wide enough) */
  _horizontal() {
    const l = this._opt("layout") || "vertical";
    if (l === "horizontal") return true;
    if (l === "auto") {
      const w = this._opt("width");
      const eff = typeof w === "number" && w > 0 ? Math.min(this._width, w) : this._width;
      return eff >= (this._config.horizontal_min_width || 520);
    }
    return false;
  }
  connectedCallback() {
    if (typeof ResizeObserver === "undefined") return;
    this._ro = new ResizeObserver((entries) => {
      const w = Math.round(entries[0].contentRect.width);
      if (!w || w === this._width) return;
      const was = this._horizontal();
      this._width = w;
      if (this._ready && this._horizontal() !== was) this._render();
    });
    this._ro.observe(this);
  }
  disconnectedCallback() { if (this._ro) this._ro.disconnect(); }

  _gridHtml() {
    const aria = { clear: this._t("clear"), back: this._t("delete") };
    const key = (k, label, cls) => '<button class="key ' + (cls || "") + '" data-act="key" data-k="' + k + '" aria-label="' + esc(aria[k] || k) + '"><span>' + label + "</span></button>";
    const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => key(d, d)).join("");
    return '<div class="pad grid">' + digits + key("clear", "C", "fn") + key("0", "0") + key("back", icon("backspace"), "fn") + "</div>";
  }

  _dialHtml() {
    const holes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
    const ang = (n) => 60 - 30 * ((n === 0 ? 10 : n) - 1);
    const pos = (a, r) => ({ x: (100 + r * Math.sin(a * Math.PI / 180)).toFixed(2), y: (100 - r * Math.cos(a * Math.PI / 180)).toFixed(2) });
    const fs = Math.round(this._num("digit_size") * 0.9);
    let nums = "", maskHoles = "", hits = "";
    holes.forEach((n) => {
      const a = ang(n), p = pos(a, 68);
      nums += '<text x="' + p.x + '" y="' + p.y + '" text-anchor="middle" dominant-baseline="central" class="dn" font-size="' + fs + '">' + n + "</text>";
      maskHoles += '<circle cx="' + p.x + '" cy="' + p.y + '" r="14.5" fill="black"/>';
      hits += '<circle class="hit" role="button" tabindex="0" aria-label="' + n + '" data-act="dial" data-k="' + n + '" data-a="' + a + '" cx="' + p.x + '" cy="' + p.y + '" r="15"/>';
    });
    const stop = pos(105, 92);
    const size = Math.round(this._num("key_size") * 4.6);
    return '<div class="pad dial"><svg viewBox="0 0 200 200" style="width:' + size + 'px;height:' + size + 'px">' +
      '<defs><mask id="zm"><rect width="200" height="200" fill="white"/>' + maskHoles + "</mask></defs>" +
      '<circle cx="100" cy="100" r="99" class="plate"/>' + nums +
      '<g class="disc" mask="url(#zm)"><circle cx="100" cy="100" r="92" class="discbody"/><circle cx="100" cy="100" r="86" class="discring"/></g>' +
      '<circle cx="100" cy="100" r="22" class="cap"/><circle cx="100" cy="100" r="8" class="capdot"/>' +
      '<path d="M' + stop.x + " " + stop.y + 'l10 -6" class="stop"/>' + hits + "</svg>" +
      '<div class="dialfn"><button class="key fn" data-act="key" data-k="clear" aria-label="' + esc(this._t("clear")) + '"><span>C</span></button><button class="key fn" data-act="key" data-k="back" aria-label="' + esc(this._t("delete")) + '"><span>' + icon("backspace") + "</span></button>" + '</div></div>';
  }

  _settingsHtml() {
    const sl = (name, label, min, max) => { const v = name === "width" ? (typeof this._opt("width") === "number" ? this._opt("width") : 0) : name === "key_width" ? (typeof this._opt("key_width") === "number" ? this._opt("key_width") : this._num("key_size")) : this._num(name); return '<label class="row"><span>' + esc(label) + '</span><input type="range" data-set="' + name + '" min="' + min + '" max="' + max + '" value="' + v + '"><b>' + v + "</b></label>"; };
    const opts = Object.entries(PRESETS).map(([k, v]) => '<option value="' + k + '"' + (k === this._presetKey ? " selected" : "") + ">" + esc(v.label) + "</option>").join("");
    const lgSel = this._opt("language") || "auto";
    const langOpts = ["auto", ...Object.keys(I18N)].map((k) => '<option value="' + k + '"' + (k === lgSel ? " selected" : "") + ">" + esc(k === "auto" ? this._t("language_auto") : I18N[k]._name) + "</option>").join("");
    const th = this._opt("theme") || "auto";
    const themeOpts = ["auto", "dark", "light"].map((k) => '<option value="' + k + '"' + (k === th ? " selected" : "") + ">" + esc(this._t(k)) + "</option>").join("");
    const lg = this._opt("logo") || "none";
    const logoOpts = ["none", ...Object.keys(LOGOS), ...(this._config.logo_url ? ["custom"] : [])].map((k) => '<option value="' + k + '"' + (k === lg ? " selected" : "") + ">" + esc(k === "none" ? "—" : k === "custom" ? "Custom" : LOGOS[k].label) + "</option>").join("");
    const pal = this._palette();
    const hexOf = (v) => (/^#[0-9a-f]{6}$/i.test(v) ? v : (v.match(/#[0-9a-f]{6}/i) || ["#888888"])[0]);
    const map = { background: pal.bg, key: pal.key, key_text: pal.fg, accent: pal.accent, display: pal.display };
    const colors = COLOR_KEYS.map((k) => '<label class="swatch" title="' + esc(this._t(k)) + '"><input type="color" data-color="' + k + '" value="' + (this._color(k) || hexOf(map[k])) + '"><small>' + esc(this._t(k)) + "</small></label>").join("");
    return '<div class="settings"><div class="row"><span>' + esc(this._t("language")) + '</span><select data-set="language">' + langOpts + "</select></div>" +
      '<div class="row"><span>' + esc(this._t("preset")) + '</span><select data-set="preset">' + opts + "</select></div>" +
      '<div class="row"><span>' + esc(this._t("theme")) + '</span><select data-set="theme">' + themeOpts + "</select></div>" +
      '<div class="row modesrow"><span>' + esc(this._t("modes")) + "</span><div>" + this._availModes().map((m) => '<label class="chk"><input type="checkbox" data-mode="' + m + '"' + (this._modes().includes(m) ? " checked" : "") + ">" + esc((this._preset.modeLabels && this._preset.modeLabels[m]) || this._t(m)) + "</label>").join("") + "</div></div>" +
      '<div class="row"><span>Logo</span><select data-set="logo">' + logoOpts + "</select></div>" +
      '<div class="row"><span>' + esc(this._t("show_name")) + '</span><input type="checkbox" data-bool="show_name"' + (this._opt("show_name") === false ? "" : " checked") + "></div>" +
      '<div class="row"><span>' + esc(this._t("layout")) + '</span><select data-set="layout">' + ["vertical", "horizontal", "auto"].map((k) => '<option value="' + k + '"' + (k === (this._opt("layout") || "vertical") ? " selected" : "") + ">" + esc(this._t("layout_" + k)) + "</option>").join("") + "</select></div>" +
      '<div class="row"><span>' + esc(this._t("fill")) + '</span><input type="checkbox" data-bool="fill"' + (this._opt("fill") ? " checked" : "") + "></div>" +
      sl("width", this._t("card_width"), 0, 1200) +
      '<div class="row"><span>' + esc(this._t("align")) + '</span><select data-set="align">' + ["left", "center", "right"].map((k) => '<option value="' + k + '"' + (k === (this._opt("align") || "center") ? " selected" : "") + ">" + esc(this._t("align_" + k)) + "</option>").join("") + "</select></div>" +
      sl("key_width", this._t("key_width"), 36, 240) + sl("key_size", this._t("key_size"), 44, 110) + sl("key_gap", this._t("key_gap"), 0, 30) +
      sl("digit_size", this._t("digit_size"), 12, 48) + sl("key_radius", this._t("key_radius"), 0, 50) +
      '<div class="row colors"><span>' + esc(this._t("colors")) + "</span><div>" + colors + "</div></div>" +
      '<div class="row btns"><button data-act="reset">' + esc(this._t("reset")) + '</button><button data-act="yaml">' + esc(this._t("copy_yaml")) + "</button></div></div>";
  }

  _yaml() {
    const lines = ["type: custom:zapny-alarm-card", "entity: " + this._config.entity, "preset: " + this._presetKey, "theme: " + (this._opt("theme") || "auto")];
    if (this._opt("language") && this._opt("language") !== "auto") lines.push("language: " + this._opt("language"));
    if (this._opt("logo") && this._opt("logo") !== "none") lines.push("logo: " + this._opt("logo"));
    NUM_SETTINGS.forEach((n) => lines.push(n + ": " + this._num(n)));
    if (typeof this._opt("key_width") === "number") lines.push("key_width: " + this._opt("key_width"));
    if (this._opt("layout") && this._opt("layout") !== "vertical") lines.push("layout: " + this._opt("layout"));
    if (this._opt("fill")) lines.push("fill: true");
    if (this._opt("show_name") === false) lines.push("show_name: false");
    if (this._opt("width")) lines.push("width: " + this._opt("width"));
    if (this._opt("max_width")) lines.push("max_width: " + this._opt("max_width"));
    if (this._opt("align") && this._opt("align") !== "center") lines.push("align: " + this._opt("align"));
    if (this._opt("modes") || this._config.states) lines.push("modes: [" + this._modes().join(", ") + "]");
    const uc = { ...(this._config.colors || {}), ...(this._user.colors || {}) };
    if (Object.keys(uc).length) { lines.push("colors:"); Object.entries(uc).forEach(([k, v]) => lines.push("  " + k + ": '" + v + "'")); }
    return lines.join("\n");
  }

  /* ---------------- events ---------------- */
  _bind() {
    const root = this.shadowRoot;
    root.querySelectorAll("[data-act]").forEach((el) => {
      const act = el.dataset.act;
      if (act === "panic") {
        const start = (ev) => { ev.preventDefault(); this._panicStart(el); };
        const stop = () => this._panicStop(el);
        el.addEventListener("pointerdown", start);
        ["pointerup", "pointerleave", "pointercancel"].forEach((n) => el.addEventListener(n, stop));
        el.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") start(e); });
        el.addEventListener("keyup", stop);
        return;
      }
      el.addEventListener("click", (ev) => this._click(el, ev));
      if (act === "dial") el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._click(el, e); } });
    });
    root.querySelectorAll("[data-set]").forEach((el) => {
      const name = el.dataset.set;
      if (el.type === "range") {
        el.addEventListener("input", () => {
          this._user[name] = Number(el.value); el.nextElementSibling.textContent = el.value;
          this._saveUser(); this._refreshLayoutOnly(name);
        });
      } else {
        el.addEventListener("change", () => { this._user[name] = el.value; if (name === "preset") this._resetNumbers(); this._saveUser(); this._render(); });
      }
    });
    root.querySelectorAll("[data-bool]").forEach((el) => {
      el.addEventListener("change", () => { this._user[el.dataset.bool] = el.checked; this._saveUser(); this._render(); });
    });
    root.querySelectorAll("[data-mode]").forEach((el) => {
      el.addEventListener("change", () => {
        const on = [...root.querySelectorAll("[data-mode]")].filter((x) => x.checked).map((x) => x.dataset.mode);
        this._user.modes = this._availModes().filter((m) => on.includes(m));
        this._saveUser(); this._render();
      });
    });
    root.querySelectorAll("[data-color]").forEach((el) => {
      el.addEventListener("input", () => {
        this._user.colors = { ...(this._user.colors || {}), [el.dataset.color]: el.value };
        this._saveUser(); this._applyVars();
      });
    });
  }
  _resetNumbers() { NUM_SETTINGS.concat(["key_width"]).forEach((n) => delete this._user[n]); }
  _applyVars() { const w = this.shadowRoot.querySelector(".wrap"); if (w) w.setAttribute("style", this._cssVars()); }
  _refreshLayoutOnly(name) {
    this._applyVars();
    if (name === "width") { const b = this.shadowRoot.querySelector('[data-set="width"]'); if (b) b.nextElementSibling.textContent = Number(b.value) ? b.value : "auto"; if (this._opt("layout") === "auto") this._render(); }
    if (this._preset.layout === "dial" && (name === "key_size" || name === "digit_size")) {
      const svg = this.shadowRoot.querySelector(".dial svg");
      const size = Math.round(this._num("key_size") * 4.6);
      if (svg) { svg.style.width = size + "px"; svg.style.height = size + "px"; }
      this.shadowRoot.querySelectorAll(".dn").forEach((t) => t.setAttribute("font-size", Math.round(this._num("digit_size") * 0.9)));
    }
  }
  _click(el) {
    const act = el.dataset.act;
    if (act === "key") this._press(el.dataset.k);
    else if (act === "arm") this._arm(el.dataset.mode);
    else if (act === "enter") this._disarm();
    else if (act === "siren_off") this._sirenOff();
    else if (act === "settings") { this._showSettings = !this._showSettings; this._render(); }
    else if (act === "reset") { this._user = {}; this._saveUser(); this._render(); }
    else if (act === "yaml") {
      const txt = this._yaml();
      const done = () => { el.textContent = this._t("copied"); setTimeout(() => (el.textContent = this._t("copy_yaml")), 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, done); else done();
      this.dispatchEvent(new CustomEvent("zapny-yaml", { detail: txt, bubbles: true, composed: true }));
    } else if (act === "dial") this._dialPress(el);
  }
  _dialPress(el) {
    if (this._dialBusy) return;
    this._dialBusy = true;
    const a = Number(el.dataset.a), k = el.dataset.k;
    const delta = (((105 - a) % 360) + 360) % 360;
    const disc = this.shadowRoot.querySelector(".disc");
    const t = 0.25 + (delta / 360) * 0.7;
    disc.style.transition = "transform " + t + "s ease-in";
    disc.style.transform = "rotate(" + delta + "deg)";
    setTimeout(() => {
      this._press(k);
      disc.style.transition = "transform " + (t * 1.2) + "s linear";
      disc.style.transform = "rotate(0deg)";
      setTimeout(() => { this._dialBusy = false; }, t * 1200);
    }, t * 1000);
  }
  _panicStart(el) {
    el.classList.add("holding");
    clearTimeout(this._panicTimer);
    this._panicTimer = setTimeout(() => { el.classList.remove("holding"); this._panicTimer = null; this._panic(); }, this._config.panic_hold_ms);
  }
  _panicStop(el) {
    if (this._panicTimer) { clearTimeout(this._panicTimer); this._panicTimer = null; }
    el.classList.remove("holding");
  }
}

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */
const CSS = `
:host{display:block}
ha-card{background:transparent;box-shadow:none;border:none}
*{box-sizing:border-box}
.wrap{background:var(--z-bg);color:var(--z-fg);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:14px;align-items:center;font-family:var(--paper-font-body1_-_font-family,Roboto,system-ui,sans-serif);transition:background .3s,color .3s;border:1px solid var(--z-border);position:relative;user-select:none;-webkit-user-select:none}
.horiz .cols{display:flex;gap:calc(var(--z-gap)*2 + 12px);align-items:center;width:100%}
.horiz .left{flex:1 1 0;min-width:200px;display:flex;flex-direction:column;gap:14px;align-items:center}
.horiz .pad{flex:0 0 auto}
.horiz.fill .pad{flex:1 1 0;min-width:0}
.horiz .pad.dial{flex:0 0 auto}
.head{display:flex;width:100%;align-items:center;justify-content:space-between}
.title{font-weight:600;font-size:15px;display:flex;align-items:center;gap:8px}
.logo{height:22px;display:inline-flex;align-items:center;gap:5px;color:var(--z-accent)}
.logo-img{height:24px;width:24px;object-fit:contain;border-radius:5px}
.logo-img.wide{width:auto;height:20px;max-width:130px;border-radius:0}
.logo em{font-style:normal;font-weight:700;font-size:13px;letter-spacing:.3px;color:var(--z-fg);opacity:.85}
img.logo{width:auto;max-width:120px;object-fit:contain}
.gear{background:none;border:none;color:inherit;cursor:pointer;opacity:.75;width:44px;height:44px;margin:-8px -8px -8px 0;display:inline-flex;align-items:center;justify-content:center;border-radius:50%}
.ic{width:1.25em;height:1.25em;flex:none}
.gear .ic{width:24px;height:24px}
.status{display:flex;align-items:center;gap:8px}
.sico{color:var(--z-state)}
.key .ic{width:1.1em;height:1.1em}
.panic-btn{display:flex;align-items:center;justify-content:center;gap:8px}
.panic-btn .lbl{display:inline-flex;align-items:center;gap:8px}
.key,.mode,.gear,.panic-btn,.btns button,.hit{outline:none}
:focus-visible,.hit:focus-visible{outline:2px solid #FFB400;outline-offset:2px}
.key{min-width:44px;min-height:44px}
.mode{min-height:44px}
.panic-btn{min-height:44px}
.settings input[type=checkbox],.chk input{width:20px;height:20px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.gear:hover{opacity:1}
.display{width:100%;background:var(--z-display);color:var(--z-display-fg);border-radius:12px;padding:12px 14px;display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:10px;align-items:center;border:1px solid var(--z-border);min-height:70px}
.led{width:14px;height:14px;border-radius:50%;background:var(--z-state);box-shadow:0 0 10px var(--z-state);grid-row:1}
.status{font-weight:700;font-size:18px;letter-spacing:.3px}
.dots{grid-column:1/3;min-height:26px;display:flex;gap:8px;align-items:center;margin-top:6px}
.dot{width:12px;height:12px;border-radius:50%;background:var(--z-display-fg)}
.ph{opacity:.4;font-size:13px}
.shake{animation:shake .35s}
@keyframes shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.st-pending .led,.st-arming .led,.st-disarming .led{animation:blink .8s infinite}
.st-triggered .led{animation:blink .25s infinite}
.st-triggered .display{animation:alarm .5s infinite alternate}
.st-triggered .status{color:var(--z-state)}
@keyframes blink{50%{opacity:.15}}
@keyframes alarm{to{box-shadow:0 0 22px var(--z-state);border-color:var(--z-state)}}
.pad.grid{display:grid;grid-template-columns:repeat(3,var(--z-key-w));gap:var(--z-gap)}
.fill .pad.grid{grid-template-columns:repeat(3,1fr);width:100%}
.fill .pad.grid .key{width:100%}
.key,.mode{font:inherit;color:var(--z-keyfg);cursor:pointer;-webkit-tap-highlight-color:transparent}
.key{width:var(--z-key-w);height:var(--z-key-size);border-radius:var(--z-radius);background:var(--z-key);border:1px solid var(--z-border);display:flex;align-items:center;justify-content:center;padding:0;font-size:var(--z-digit);font-weight:500;transition:transform .08s,background .15s,box-shadow .15s;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.key:active{transform:translateY(2px);box-shadow:none;background:var(--z-accent);color:var(--z-on-accent)}
.key.fn{font-size:calc(var(--z-digit)*.8);opacity:.85}
.modes{display:flex;gap:var(--z-gap);flex-wrap:wrap;justify-content:center;width:100%}
.mode{flex:1 1 auto;min-width:56px;padding:0 8px;height:calc(var(--z-key-size)*.7);border-radius:var(--z-mode-radius);background:var(--z-key);border:1px solid var(--z-border);font-weight:600;font-size:calc(var(--z-digit)*.7);transition:background .15s,transform .08s;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.mode:hover{border-color:var(--z-accent)}
.mode:active{transform:translateY(2px);background:var(--z-accent);color:var(--z-on-accent);box-shadow:none}
.mode.disarm{background:var(--z-accent);color:var(--z-on-accent)}
.panic{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%}
.panic small{opacity:.55;font-size:11px}
.panic-btn{position:relative;overflow:hidden;width:100%;height:calc(var(--z-key-size)*.75);border-radius:var(--z-mode-radius);border:2px solid #e0191b;background:transparent;color:#e0191b;font-weight:800;letter-spacing:1.5px;font-size:15px;cursor:pointer;font-family:inherit}
.panic-btn .fill{position:absolute;inset:0;background:#e0191b;transform:scaleX(0);transform-origin:left;transition:transform .15s}
.panic-btn.holding .fill{transform:scaleX(1);transition:transform var(--hold) linear}
.panic-btn.holding{color:#fff}
.panic-btn .lbl{position:relative}
.panic.failed .panic-btn{border-color:var(--error-color,#db4437);color:var(--error-color,#db4437)}
.siren-off{width:100%;border-color:var(--z-accent)}
.siren-off .ic{margin-right:6px;vertical-align:middle}
.panic.sent .panic-btn{background:#e0191b;color:#fff;animation:blink .3s 6}
.settings{width:100%;background:rgba(127,127,127,.12);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:9px;font-size:13px}
.settings .row{display:flex;align-items:center;gap:10px;justify-content:space-between}
.settings .row>span{flex:0 0 120px;opacity:.8}
.settings input[type=range]{flex:1;accent-color:var(--z-accent)}
.settings b{width:28px;text-align:right;font-weight:600}
.settings select{flex:1;background:var(--z-key);color:var(--z-fg);border:1px solid var(--z-border);border-radius:8px;padding:6px;font:inherit}
.settings .modesrow>div{display:flex;gap:10px;flex:1;flex-wrap:wrap;justify-content:flex-end}
.chk{display:flex;align-items:center;gap:4px;cursor:pointer}
.chk input{accent-color:var(--z-accent)}
.settings .colors>div{display:flex;gap:8px;flex:1;justify-content:flex-end;flex-wrap:wrap}
.swatch{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;opacity:.9}
.swatch input{width:34px;height:26px;border:none;background:none;padding:0;cursor:pointer}
.btns{justify-content:flex-end!important}
.btns button{background:var(--z-key);color:var(--z-fg);border:1px solid var(--z-border);border-radius:8px;padding:6px 12px;cursor:pointer;font:inherit}
.btns button:hover{border-color:var(--z-accent)}
/* ---- presets ---- */
.glow .key{box-shadow:0 0 0 1px var(--z-border),0 0 14px rgba(28,158,224,.0)}
.glow.dark .key:active,.glow.dark .key:hover{box-shadow:0 0 16px var(--z-accent);border-color:var(--z-accent)}
.glow .display{border-radius:999px}
.glow .led{width:18px;height:18px}
.preset-jablotron .wrap,.wrap.preset-jablotron{border-radius:10px}
.preset-jablotron .key{background:linear-gradient(var(--z-key),color-mix(in srgb,var(--z-key) 80%,black));font-weight:700;box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 3px 0 rgba(0,0,0,.45)}
.preset-jablotron .mode{background:linear-gradient(var(--z-key),color-mix(in srgb,var(--z-key) 80%,black));font-weight:800}
.preset-jablotron .led{border-radius:3px;width:22px;height:8px}
.preset-inim .key{box-shadow:inset 0 0 0 1px rgba(255,255,255,.06);border-bottom:3px solid var(--z-border)}
.preset-inim .display{border-radius:4px;font-family:"Courier New",monospace}
.preset-inim.dark .key{color:#bfe8ff}
.mono .display,.mono .status{font-family:"Courier New",monospace}
.mono .display{text-shadow:0 0 6px var(--z-display-fg);border-radius:4px;box-shadow:inset 0 0 12px rgba(0,0,0,.45)}
.mono .key{font-family:"Courier New",monospace;font-weight:700}
.serif,.serif .key,.serif .mode{font-family:Georgia,"Times New Roman",serif}
.preset-retro_dial{border:6px solid #1a110a;background:radial-gradient(circle at 30% 20%,color-mix(in srgb,var(--z-bg) 85%,white),var(--z-bg));box-shadow:inset 0 0 40px rgba(0,0,0,.35)}
.preset-retro_dial .display{border-radius:6px;font-style:italic}
.pad.dial{display:flex;flex-direction:column;align-items:center;gap:var(--z-gap)}
.dial svg{filter:drop-shadow(0 6px 8px rgba(0,0,0,.4))}
.dial .plate{fill:#e9dfc7;stroke:var(--z-border);stroke-width:2}
.dial .dn{fill:#1a110a;font-family:Georgia,serif;font-weight:700}
.dial .discbody{fill:var(--z-accent);opacity:.92}
.dial .discring{fill:none;stroke:rgba(0,0,0,.25);stroke-width:2}
.dial .disc{transform-origin:100px 100px;transform-box:view-box}
.dial .cap{fill:#e9dfc7;stroke:var(--z-border);stroke-width:2}
.dial .capdot{fill:var(--z-border)}
.dial .stop{stroke:#c7c7c7;stroke-width:6;stroke-linecap:round;fill:none}
.dial .hit{fill:transparent;cursor:pointer}
.dial .hit:hover{fill:rgba(255,255,255,.18)}
.dialfn{display:flex;gap:var(--z-gap)}
.dialfn .key{width:calc(var(--z-key-w)*.8);height:calc(var(--z-key-size)*.6);border-radius:999px}
`;

/* ------------------------------------------------------------------ */
/* Visual editor (Lovelace card editor)                                */
/* ------------------------------------------------------------------ */
const EDITOR_CSS = `
:host{display:block;color:var(--primary-text-color)}
*{box-sizing:border-box}
details{border:1px solid var(--divider-color,rgba(127,127,127,.3));border-radius:12px;margin:0 0 12px;background:var(--card-background-color,transparent)}
summary{cursor:pointer;padding:12px 14px;font-weight:600;list-style:none;display:flex;align-items:center;gap:8px;min-height:44px}
summary::-webkit-details-marker{display:none}
summary::before{content:"";width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(-45deg);transition:transform .15s}
details[open]>summary::before{transform:rotate(45deg)}
.body{padding:4px 14px 14px;display:flex;flex-direction:column;gap:12px}
.row{display:flex;align-items:center;gap:12px;min-height:40px}
.row>label,.row>.lbl{flex:0 0 42%;font-size:14px}
.row>.ctl{flex:1;min-width:0;display:flex;align-items:center;gap:8px}
select,input[type=text],input[type=number]{width:100%;min-height:40px;padding:6px 10px;border-radius:8px;border:1px solid var(--divider-color,rgba(127,127,127,.4));background:var(--secondary-background-color,transparent);color:var(--primary-text-color);font:inherit}
input[type=range]{flex:1;min-width:0;accent-color:var(--zapny-theme-accent,#FFB400)}
input[type=checkbox]{width:22px;height:22px;accent-color:var(--zapny-theme-accent,#FFB400)}
input[type=color]{width:44px;height:36px;padding:0;border:1px solid var(--divider-color,rgba(127,127,127,.4));border-radius:8px;background:none;cursor:pointer}
output{min-width:44px;text-align:right;font-variant-numeric:tabular-nums}
.hint{font-size:12px;color:var(--secondary-text-color);margin:-6px 0 0}
.chips{display:flex;flex-wrap:wrap;gap:6px 14px}
.chips label{display:flex;align-items:center;gap:6px;font-size:14px}
.colors{display:flex;flex-wrap:wrap;gap:10px}
.sw{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px}
.sw button{font-size:11px}
button{font:inherit;cursor:pointer;min-height:32px;padding:4px 10px;border-radius:8px;border:1px solid var(--divider-color,rgba(127,127,127,.4));background:transparent;color:var(--primary-text-color)}
button:hover{border-color:var(--zapny-theme-accent,#FFB400)}
:focus-visible{outline:2px solid #FFB400;outline-offset:2px}
.actions{display:flex;justify-content:flex-end}
[hidden]{display:none!important}
@media (max-width:480px){.row{flex-direction:column;align-items:stretch;gap:4px}.row>label,.row>.lbl{flex:none}}
`;

class ZapnyAlarmCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._sig = "";
    this._last = "";
  }

  setConfig(config) {
    const json = JSON.stringify(config || {});
    if (json === this._last && this._built) return; /* our own change coming back: keep focus */
    this._config = { ...(config || {}) };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const sig = this._entities("alarm_control_panel").join("|") + "#" + this._entities("siren", "switch").join("|") + "#" + (hass && hass.language);
    if (!this._built || sig !== this._sig) this._render();
  }

  get _lang() { return resolveLang("auto", this._hass); }
  _t(k) { return translate(this._lang, k); }
  _entities(...domains) {
    const st = (this._hass && this._hass.states) || {};
    return Object.keys(st).filter((id) => domains.includes(id.split(".")[0])).sort();
  }
  get _presetKey() { return PRESETS[this._config.preset] ? this._config.preset : "zapny"; }
  _def(name) {
    const d = PRESETS[this._presetKey].defaults;
    if (name === "key_width") return typeof this._config.key_size === "number" ? this._config.key_size : d.key_size;
    return d[name];
  }
  _val(name) { return typeof this._config[name] === "number" ? this._config[name] : this._def(name); }
  _supportedModes() {
    const e = this._hass && this._hass.states && this._hass.states[this._config.entity];
    const sf = e ? e.attributes.supported_features || 0 : 0;
    return MODE_ORDER.filter((m) => !e || sf === 0 || sf & MODE_FEATURE[m]);
  }
  _modesOn() {
    const avail = this._supportedModes();
    const sel = this._config.modes || this._config.states;
    return Array.isArray(sel) ? sel.filter((m) => avail.includes(m)) : avail;
  }

  _sel(key, options, current, attrs) {
    return '<select data-k="' + key + '" data-t="str"' + (attrs || "") + ">" + options.map(([v, l]) => '<option value="' + esc(v) + '"' + (String(v) === String(current) ? " selected" : "") + ">" + esc(l) + "</option>").join("") + "</select>";
  }
  _row(label, ctl, id) { return '<div class="row"><label' + (id ? ' for="' + id + '"' : "") + ">" + esc(label) + '</label><div class="ctl">' + ctl + "</div></div>"; }
  _slider(key, min, max, step) {
    const v = key === "width" || key === "max_width" ? (typeof this._config[key] === "number" ? this._config[key] : 0) : this._val(key);
    return this._row(this._t(key === "card_width" ? "card_width" : key), '<input type="range" id="f_' + key + '" data-k="' + key + '" data-t="num" min="' + min + '" max="' + max + '" step="' + (step || 1) + '" value="' + v + '"><output>' + (v === 0 && (key === "width" || key === "max_width") ? "auto" : v) + "</output>", "f_" + key);
  }

  _render() {
    if (!this.shadowRoot) return;
    const c = this._config;
    const t = (k) => this._t(k);
    const alarms = this._entities("alarm_control_panel");
    if (c.entity && !alarms.includes(c.entity)) alarms.unshift(c.entity);
    const sirens = this._entities("siren", "switch");
    if (c.siren_entity && !sirens.includes(c.siren_entity)) sirens.unshift(c.siren_entity);
    const fname = (id) => ((this._hass && this._hass.states && this._hass.states[id] && this._hass.states[id].attributes.friendly_name) || id);
    const ent = (id) => [id, fname(id) === id ? id : fname(id) + " (" + id + ")"];
    const pal = (() => { const p = PRESETS[this._presetKey]; const x = p.ha ? p.ha(true) : p.dark; const hex = (v) => (/^#[0-9a-f]{6}$/i.test(v) ? v : (String(v).match(/#[0-9a-f]{6}/i) || ["#888888"])[0]); return { background: hex(x.bg), key: hex(x.key), key_text: hex(x.fg), accent: hex(x.accent), display: hex(x.display) }; })();
    const colors = COLOR_KEYS.map((k) => '<div class="sw"><input type="color" aria-label="' + esc(t(k)) + '" data-k="colors.' + k + '" data-t="color" value="' + ((c.colors && c.colors[k]) || pal[k]) + '"><span>' + esc(t(k)) + '</span>' + ((c.colors && c.colors[k]) ? '<button type="button" data-clear="' + k + '" aria-label="' + esc(t("reset") + " " + t(k)) + '">×</button>' : "") + "</div>").join("");
    const modes = this._supportedModes();
    const on = this._modesOn();
    const logoOpts = [["none", t("logo_none")], ...Object.keys(LOGOS).map((k) => [k, LOGOS[k].label]), ["custom", t("logo_custom")]];
    const logoSel = c.logo || "none";
    const layout = c.layout || "vertical";
    const langOpts = [["auto", t("language_auto")], ...Object.keys(I18N).map((k) => [k, I18N[k]._name])];
    const presetOpts = Object.entries(PRESETS).map(([k, v]) => [k, v.label]);

    const basic = this._row(t("entity"), this._sel("entity", [["", "—"], ...alarms.map(ent)], c.entity || "")) +
      this._row(t("name"), '<input type="text" data-k="name" data-t="text" value="' + esc(c.name || "") + '">') +
      this._row(t("show_name"), '<input type="checkbox" data-k="show_name" data-t="boolfalse"' + (c.show_name === false ? "" : " checked") + ">") +
      this._row(t("language"), this._sel("language", langOpts, c.language || "auto")) +
      this._row(t("logo"), this._sel("logo", logoOpts, logoSel)) +
      '<div data-show="logo_url"' + (logoSel === "custom" ? "" : " hidden") + ">" + this._row(t("logo_url"), '<input type="text" data-k="logo_url" data-t="text" placeholder="/local/logo.svg" value="' + esc(c.logo_url || "") + '">') + "</div>";
    const modesHtml = this._row(t("modes"), '<div class="chips">' + modes.map((m) => '<label><input type="checkbox" data-mode="' + m + '"' + (on.includes(m) ? " checked" : "") + ">" + esc((PRESETS[this._presetKey].modeLabels && PRESETS[this._presetKey].modeLabels[m]) || t(m)) + "</label>").join("") + "</div>") + '<p class="hint">' + esc(t("modes_hint")) + "</p>";
    const look = this._row(t("preset"), this._sel("preset", presetOpts, this._presetKey, ' data-reset="1"')) +
      this._row(t("theme"), this._sel("theme", [["auto", t("auto")], ["dark", t("dark")], ["light", t("light")]], c.theme || "auto")) +
      this._slider("key_size", 44, 110) + this._slider("key_width", 44, 240) + this._slider("key_gap", 0, 30) + this._slider("digit_size", 12, 48) + this._slider("key_radius", 0, 50) +
      '<div class="row"><span class="lbl">' + esc(t("colors")) + '</span><div class="ctl colors">' + colors + "</div></div>" +
      '<div class="actions"><button type="button" data-act="reset_look">' + esc(t("reset_look")) + "</button></div>";
    const layoutHtml = this._row(t("layout"), this._sel("layout", [["vertical", t("layout_vertical")], ["horizontal", t("layout_horizontal")], ["auto", t("layout_auto")]], layout)) +
      '<div data-show="hmin"' + (layout === "auto" ? "" : " hidden") + ">" + this._row(t("horizontal_min_width"), '<input type="number" data-k="horizontal_min_width" data-t="numopt" min="200" max="2000" step="10" placeholder="520" value="' + (typeof c.horizontal_min_width === "number" ? c.horizontal_min_width : "") + '">') + "</div>" +
      this._row(t("fill"), '<input type="checkbox" data-k="fill" data-t="booltrue"' + (c.fill ? " checked" : "") + ">") +
      this._slider("width", 0, 1200, 10) + this._slider("max_width", 0, 1400, 10) +
      this._row(t("align"), this._sel("align", [["center", t("align_center")], ["left", t("align_left")], ["right", t("align_right")]], c.align || "center"));
    const behavior = this._row(t("panic_mode"), this._sel("panic", [["disarmed", t("panic_disarmed")], ["always", t("panic_always")], ["never", t("panic_never")]], c.panic || "disarmed")) +
      this._row(t("siren_entity"), this._sel("siren_entity", [["", t("none")], ...sirens.map(ent)], c.siren_entity || "")) + '<p class="hint">' + esc(t("siren_hint")) + "</p>" +
      this._row(t("panic_action"), this._sel("panic_action", [["auto", t("panic_action_auto")], ["trigger", t("panic_action_trigger")], ["siren", t("panic_action_siren")], ["both", t("panic_action_both")]], c.panic_action || "auto")) +
      this._row(t("panic_hold_ms"), '<input type="number" data-k="panic_hold_ms" data-t="numopt" min="300" max="5000" step="100" placeholder="1200" value="' + (typeof c.panic_hold_ms === "number" ? c.panic_hold_ms : "") + '">') +
      this._row(t("settings_allow"), '<input type="checkbox" data-k="settings" data-t="boolfalse"' + (c.settings === false ? "" : " checked") + ">") +
      this._row(t("code_fixed"), '<input type="text" data-k="code" data-t="text" autocomplete="off" value="' + esc(c.code || "") + '">') + '<p class="hint">' + esc(t("code_hint")) + "</p>";

    this._sig = this._entities("alarm_control_panel").join("|") + "#" + this._entities("siren", "switch").join("|") + "#" + (this._hass && this._hass.language);
    const sec = (id, title, body, open) => '<details data-sec="' + id + '"' + (open ? " open" : "") + "><summary>" + esc(title) + '</summary><div class="body">' + body + "</div></details>";
    const openSecs = this._openSecs || { basic: true };
    this.shadowRoot.innerHTML = "<style>" + EDITOR_CSS + "</style>" +
      sec("basic", t("sec_basic"), basic + modesHtml, openSecs.basic) + sec("look", t("sec_look"), look, openSecs.look) +
      sec("layout", t("sec_layout"), layoutHtml, openSecs.layout) + sec("behavior", t("sec_behavior"), behavior, openSecs.behavior);
    this._built = true;
    this._bind();
  }

  _bind() {
    const r = this.shadowRoot;
    r.querySelectorAll("details").forEach((d) => d.addEventListener("toggle", () => { this._openSecs = { ...(this._openSecs || {}), [d.dataset.sec]: d.open }; }));
    r.querySelectorAll("[data-k]").forEach((el) => {
      const evt = el.type === "range" || el.type === "color" || el.type === "text" || el.type === "number" ? "input" : "change";
      el.addEventListener(evt, () => this._onField(el));
      if (evt === "input" && (el.type === "color")) el.addEventListener("change", () => this._onField(el));
    });
    r.querySelectorAll("[data-mode]").forEach((el) => el.addEventListener("change", () => {
      const on = [...r.querySelectorAll("[data-mode]")].filter((x) => x.checked).map((x) => x.dataset.mode);
      const all = this._supportedModes();
      const next = { ...this._config };
      if (on.length === all.length) { delete next.modes; delete next.states; } else { next.modes = all.filter((m) => on.includes(m)); delete next.states; }
      this._emit(next, false);
    }));
    r.querySelectorAll("[data-clear]").forEach((el) => el.addEventListener("click", () => {
      const colors = { ...(this._config.colors || {}) };
      delete colors[el.dataset.clear];
      const next = { ...this._config, colors };
      if (!Object.keys(colors).length) delete next.colors;
      this._emit(next, true);
    }));
    const reset = r.querySelector('[data-act="reset_look"]');
    if (reset) reset.addEventListener("click", () => {
      const next = { ...this._config };
      ["key_size", "key_width", "key_gap", "digit_size", "key_radius", "colors"].forEach((k) => delete next[k]);
      this._emit(next, true);
    });
  }

  _onField(el) {
    const k = el.dataset.k, type = el.dataset.t;
    const next = { ...this._config };
    let v;
    if (type === "num") {
      v = Number(el.value);
      const out = el.parentElement.querySelector("output");
      const zeroIsAuto = k === "width" || k === "max_width";
      if (out) out.textContent = zeroIsAuto && v === 0 ? "auto" : String(v);
      if (zeroIsAuto && v === 0) v = undefined;
    } else if (type === "numopt") { v = el.value === "" ? undefined : Number(el.value); }
    else if (type === "text") { v = el.value.trim() === "" ? undefined : el.value; }
    else if (type === "boolfalse") v = el.checked ? undefined : false;
    else if (type === "booltrue") v = el.checked ? true : undefined;
    else if (type === "color") {
      const name = k.split(".")[1];
      next.colors = { ...(next.colors || {}), [name]: el.value };
      this._emit(next, false);
      return;
    } else {
      v = el.value;
      if (v === "" || (k === "language" && v === "auto") || (k === "theme" && v === "auto") || (k === "layout" && v === "vertical") || (k === "align" && v === "center") ||
        (k === "panic" && v === "disarmed") || (k === "panic_action" && v === "auto") || (k === "logo" && v === "none")) v = undefined;
      if (k === "preset" && v === "zapny") v = undefined;
    }
    if (v === undefined) delete next[k]; else next[k] = v;
    if (k === "preset") ["key_size", "key_width", "key_gap", "digit_size", "key_radius", "colors"].forEach((x) => delete next[x]);
    /* conditional rows */
    if (k === "logo") { const row = this.shadowRoot.querySelector('[data-show="logo_url"]'); if (row) row.hidden = v !== "custom"; }
    if (k === "layout") { const row = this.shadowRoot.querySelector('[data-show="hmin"]'); if (row) row.hidden = v !== "auto"; }
    this._emit(next, k === "preset" || k === "entity");
  }

  _emit(config, rerender) {
    this._config = config;
    this._last = JSON.stringify(config);
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
    if (rerender) this._render();
  }
}

customElements.define("zapny-alarm-card", ZapnyAlarmCard);
customElements.define("zapny-alarm-card-editor", ZapnyAlarmCardEditor);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "zapny-alarm-card",
  name: "Zapny Alarm Card",
  description: "Alarm panel with switchable keypad presets (Jablotron, Inim, Ring, LCD, retro rotary dial), theming and a panic button.",
  preview: false,
});
window.ZAPNY_ALARM_PRESETS = PRESETS;
window.ZAPNY_ALARM_I18N = I18N;
console.info("%c ZAPNY ALARM CARD %c v" + CARD_VERSION, "color:#0F1B2D;background:#FFB400;font-weight:700", "color:#14B8A6");
