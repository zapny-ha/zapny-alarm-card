/*!
 * ZAPNY Alarm Card
 * Lovelace card for alarm_control_panel entities with switchable keypad presets.
 * Part of the ZAPNY family of integrations and cards.
 * https://github.com/zapny-ha/zapny-alarm-card
 */
const CARD_VERSION = "0.1.0";

/* ------------------------------------------------------------------ */
/* Translations                                                        */
/* ------------------------------------------------------------------ */
const I18N = {
  en: {
    disarmed: "Disarmed", armed_home: "Armed home", armed_away: "Armed away",
    armed_night: "Armed night", armed_vacation: "Armed vacation",
    armed_custom_bypass: "Armed custom", pending: "Entry delay", arming: "Arming…",
    disarming: "Disarming…", triggered: "ALARM!", unavailable: "Unavailable", unknown: "Unknown",
    arm_home: "Home", arm_away: "Away", arm_night: "Night", arm_vacation: "Vacation",
    arm_custom_bypass: "Custom", disarm: "Disarm", code: "Code", panic: "PANIC",
    panic_hold: "Hold to sound the siren", panic_sent: "Siren triggered",
    settings: "Settings", preset: "Keypad style", theme: "Theme", auto: "Auto",
    dark: "Dark", light: "Light", key_size: "Key size", key_gap: "Key spacing",
    digit_size: "Digit size", key_radius: "Key roundness", colors: "Colors",
    reset: "Reset", copy_yaml: "Copy YAML", copied: "Copied!", close: "Close",
    background: "Background", key: "Key", key_text: "Digits", accent: "Accent", display: "Display",
    settings_hint: "Settings are only available while the alarm is disarmed.",
  },
  sk: {
    disarmed: "Odistený", armed_home: "Zabezpečený doma", armed_away: "Zabezpečený – preč",
    armed_night: "Nočný režim", armed_vacation: "Dovolenka",
    armed_custom_bypass: "Vlastný režim", pending: "Vstupné oneskorenie", arming: "Zabezpečujem…",
    disarming: "Odisťujem…", triggered: "ALARM!", unavailable: "Nedostupný", unknown: "Neznámy",
    arm_home: "Doma", arm_away: "Preč", arm_night: "Noc", arm_vacation: "Dovolenka",
    arm_custom_bypass: "Vlastný", disarm: "Odistiť", code: "Kód", panic: "PANIC",
    panic_hold: "Podrž pre spustenie sirény", panic_sent: "Siréna spustená",
    settings: "Nastavenia", preset: "Štýl klávesnice", theme: "Téma", auto: "Auto",
    dark: "Tmavá", light: "Svetlá", key_size: "Veľkosť kláves", key_gap: "Vzdialenosť kláves",
    digit_size: "Veľkosť číslic", key_radius: "Zaoblenie kláves", colors: "Farby",
    reset: "Obnoviť", copy_yaml: "Kopírovať YAML", copied: "Skopírované!", close: "Zavrieť",
    background: "Pozadie", key: "Kláves", key_text: "Číslice", accent: "Akcent", display: "Displej",
    settings_hint: "Nastavenia sú dostupné iba keď je alarm odistený.",
  },
  cs: {
    disarmed: "Odjištěno", armed_home: "Zajištěno doma", armed_away: "Zajištěno – pryč",
    armed_night: "Noční režim", armed_vacation: "Dovolená",
    armed_custom_bypass: "Vlastní režim", pending: "Vstupní zpoždění", arming: "Zajišťuji…",
    disarming: "Odjišťuji…", triggered: "ALARM!", unavailable: "Nedostupný", unknown: "Neznámý",
    arm_home: "Doma", arm_away: "Pryč", arm_night: "Noc", arm_vacation: "Dovolená",
    arm_custom_bypass: "Vlastní", disarm: "Odjistit", code: "Kód", panic: "PANIC",
    panic_hold: "Podrž pro spuštění sirény", panic_sent: "Siréna spuštěna",
    settings: "Nastavení", preset: "Styl klávesnice", theme: "Motiv", auto: "Auto",
    dark: "Tmavý", light: "Světlý", key_size: "Velikost kláves", key_gap: "Rozestup kláves",
    digit_size: "Velikost číslic", key_radius: "Zaoblení kláves", colors: "Barvy",
    reset: "Obnovit", copy_yaml: "Kopírovat YAML", copied: "Zkopírováno!", close: "Zavřít",
    background: "Pozadí", key: "Klávesa", key_text: "Číslice", accent: "Akcent", display: "Displej",
    settings_hint: "Nastavení jsou dostupná jen když je alarm odjištěn.",
  },
};

/* ------------------------------------------------------------------ */
/* Presets                                                             */
/* ------------------------------------------------------------------ */
/* Every preset provides a dark and a light palette plus shape hints.   */
const PRESETS = {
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
const COLOR_KEYS = ["background", "key", "key_text", "accent", "display"];


/* Simplified placeholder marks (not the official artwork). Use `logo: custom` + `logo_url` for official logos. */
const LOGOS = {
  zapny: { label: "ZAPNY", svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 2 5 13.5h5.5L9.5 22 19 9.5h-5.8z"/></svg>', text: "ZAPNY" },
  alarmo: { label: "Alarmo", svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5zm0 5a2 2 0 0 1 2 2v1.5h.5V15h-5v-4.5H10V9a2 2 0 0 1 2-2zm0 1.2a.8.8 0 0 0-.8.8v1.5h1.6V9a.8.8 0 0 0-.8-.8z"/></svg>', text: "Alarmo" },
  konnected: { label: "Konnected", svg: '<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="3" fill="currentColor"/><circle cx="18" cy="6" r="3" fill="currentColor"/><circle cx="18" cy="18" r="3" fill="currentColor"/><path d="M8.5 11 15.5 7M8.5 13l7 4" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>', text: "Konnected" },
  homeassistant: { label: "Home Assistant", svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3 2 12h3v8h6v-5h2v5h6v-8h3z"/></svg>', text: "Home Assistant" },
};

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
    return { entity: e || "alarm_control_panel.home_alarm", preset: "default" };
  }

  static getConfigElement() { return undefined; }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("zapny-alarm-card: 'entity' is required");
    if (config.preset && !PRESETS[config.preset]) throw new Error("zapny-alarm-card: unknown preset '" + config.preset + "'. Available: " + Object.keys(PRESETS).join(", "));
    this._config = {
      preset: "default", theme: "auto", settings: true, panic: "disarmed", panic_hold_ms: 1200,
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
  get _presetKey() { const p = this._opt("preset"); return PRESETS[p] ? p : "default"; }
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
  _t(key) {
    const lang = ((this._hass && this._hass.language) || "en").slice(0, 2);
    return (I18N[this._config.language || lang] || I18N.en)[key] || I18N.en[key] || key;
  }

  /* ---------------- state ---------------- */
  get _entity() { return this._hass && this._hass.states[this._config.entity]; }
  get _state() { const e = this._entity; return e ? e.state : "unavailable"; }
  _supported() { const e = this._entity; return e ? e.attributes.supported_features || 0 : 0; }
  _modes() {
    const sf = this._supported();
    const list = this._config.states || MODE_ORDER.map((m) => m);
    return list.filter((m) => MODE_FEATURE[m] && (!this._entity || sf === 0 || sf & MODE_FEATURE[m]));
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
  _panic() {
    if (!this._hass) return;
    const siren = this._config.siren_entity;
    if (siren) this._hass.callService("siren", "turn_on", { entity_id: siren });
    else this._call("alarm_trigger", this._config.code ? { code: this._config.code } : {});
    this._panicFlash = Date.now();
    this._render();
    setTimeout(() => { this._panicFlash = 0; this._render(); }, 2500);
  }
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
  _cssVars() {
    const p = this._preset;
    const pal = (this._isDark ? p.dark : p.light);
    const c = (n, d) => this._color(n) || d;
    const st = this._state;
    const keyR = this._num("key_radius");
    const vars = {
      "--z-bg": c("background", pal.bg), "--z-key": c("key", pal.key), "--z-fg": pal.fg, "--z-keyfg": c("key_text", pal.keyFg || pal.fg),
      "--z-border": pal.border, "--z-accent": c("accent", pal.accent), "--z-display": c("display", pal.display),
      "--z-display-fg": pal.displayFg, "--z-key-size": this._num("key_size") + "px",
      "--z-gap": this._num("key_gap") + "px", "--z-digit": this._num("digit_size") + "px",
      "--z-radius": (p.keyShape === "circle" ? 50 : keyR) + "%",
      "--z-state": STATE_COLORS[st] || STATE_COLORS.unknown,
    };
    const round = p.keyShape === "circle" || p.keyShape === "dial";
    if (!round) vars["--z-radius"] = Math.round(this._num("key_size") * keyR / 100) + "px";
    vars["--z-mode-radius"] = round ? "999px" : "calc(var(--z-radius)*.6)";
    return Object.entries(vars).map(([k, v]) => k + ":" + v).join(";");
  }

  _render() {
    if (!this._config) return;
    const st = this._state;
    const p = this._preset;
    const disarmed = st === "disarmed";
    const active = ARMED_STATES.includes(st);
    const settingsAllowed = this._config.settings !== false && disarmed;
    const showPanic = this._config.panic === "always" || (this._config.panic === "disarmed" && disarmed);
    const canPanic = showPanic && (this._config.siren_entity || (this._supported() & TRIGGER_FEATURE) || !this._entity || this._supported() === 0);
    const name = this._config.name || (this._entity && this._entity.attributes.friendly_name) || this._config.entity;
    const cls = ["wrap", "preset-" + this._presetKey, this._isDark ? "dark" : "light", "st-" + st,
      p.glow ? "glow" : "", p.mono ? "mono" : "", p.serif ? "serif" : ""].join(" ");

    const modeBtns = disarmed ? this._modes().map((m) =>
      '<button class="mode" data-act="arm" data-mode="' + m + '"><span>' + esc((p.modeLabels && p.modeLabels[m]) || this._t(m)) + "</span></button>").join("") : "";
    const disarmBtn = active ? '<button class="mode disarm" data-act="enter"><span>' + esc(this._t("disarm")) + "</span></button>" : "";

    const pad = p.layout === "dial" ? this._dialHtml() : this._gridHtml();
    const panic = canPanic ? '<div class="panic ' + (this._panicFlash ? "sent" : "") + '"><button class="panic-btn" data-act="panic" style="--hold:' + this._config.panic_hold_ms + 'ms"><span class="fill"></span><span class="lbl">' +
      esc(this._panicFlash ? this._t("panic_sent") : "🚨 " + this._t("panic")) + '</span></button><small>' + esc(this._t("panic_hold")) + "</small></div>" : "";

    this.shadowRoot.innerHTML = "<style>" + CSS + '</style><ha-card><div class="' + cls + '" style="' + this._cssVars() + '">' +
      '<div class="head"><div class="title">' + this._logoHtml() + "<span>" + esc(name) + "</span></div>" +
      (settingsAllowed ? '<button class="gear" data-act="settings" title="' + esc(this._t("settings")) + '">⚙</button>' : "") + "</div>" +
      '<div class="display"><span class="led"></span><div class="status">' + esc(this._t(st)) + '</div><div class="dots">' + this._dotsHtml() + "</div></div>" +
      (this._showSettings && settingsAllowed ? this._settingsHtml() : "") +
      (modeBtns ? '<div class="modes">' + modeBtns + "</div>" : "") +
      pad + (disarmBtn ? '<div class="modes">' + disarmBtn + "</div>" : "") + panic +
      "</div></ha-card>";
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
    return '<span class="logo mark" title="' + esc(g.label) + '">' + g.svg + (this._config.logo_text === false ? "" : "<em>" + esc(g.text) + "</em>") + "</span>";
  }

  _gridHtml() {
    const key = (k, label, cls) => '<button class="key ' + (cls || "") + '" data-act="key" data-k="' + k + '"><span>' + label + "</span></button>";
    const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => key(d, d)).join("");
    return '<div class="pad grid">' + digits + key("clear", "C", "fn") + key("0", "0") + key("back", "⌫", "fn") + "</div>";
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
      hits += '<circle class="hit" data-act="dial" data-k="' + n + '" data-a="' + a + '" cx="' + p.x + '" cy="' + p.y + '" r="15"/>';
    });
    const stop = pos(105, 92);
    const size = Math.round(this._num("key_size") * 4.6);
    return '<div class="pad dial"><svg viewBox="0 0 200 200" style="width:' + size + 'px;height:' + size + 'px">' +
      '<defs><mask id="zm"><rect width="200" height="200" fill="white"/>' + maskHoles + "</mask></defs>" +
      '<circle cx="100" cy="100" r="99" class="plate"/>' + nums +
      '<g class="disc" mask="url(#zm)"><circle cx="100" cy="100" r="92" class="discbody"/><circle cx="100" cy="100" r="86" class="discring"/></g>' +
      '<circle cx="100" cy="100" r="22" class="cap"/><circle cx="100" cy="100" r="8" class="capdot"/>' +
      '<path d="M' + stop.x + " " + stop.y + 'l10 -6" class="stop"/>' + hits + "</svg>" +
      '<div class="dialfn"><button class="key fn" data-act="key" data-k="clear"><span>C</span></button><button class="key fn" data-act="key" data-k="back"><span>⌫</span></button></div></div>';
  }

  _settingsHtml() {
    const sl = (name, label, min, max) => '<label class="row"><span>' + esc(label) + '</span><input type="range" data-set="' + name + '" min="' + min + '" max="' + max + '" value="' + this._num(name) + '"><b>' + this._num(name) + "</b></label>";
    const opts = Object.entries(PRESETS).map(([k, v]) => '<option value="' + k + '"' + (k === this._presetKey ? " selected" : "") + ">" + esc(v.label) + "</option>").join("");
    const th = this._opt("theme") || "auto";
    const themeOpts = ["auto", "dark", "light"].map((k) => '<option value="' + k + '"' + (k === th ? " selected" : "") + ">" + esc(this._t(k)) + "</option>").join("");
    const lg = this._opt("logo") || "none";
    const logoOpts = ["none", ...Object.keys(LOGOS), ...(this._config.logo_url ? ["custom"] : [])].map((k) => '<option value="' + k + '"' + (k === lg ? " selected" : "") + ">" + esc(k === "none" ? "—" : k === "custom" ? "Custom" : LOGOS[k].label) + "</option>").join("");
    const pal = this._isDark ? this._preset.dark : this._preset.light;
    const map = { background: pal.bg, key: pal.key, key_text: pal.fg, accent: pal.accent, display: pal.display };
    const colors = COLOR_KEYS.map((k) => '<label class="swatch" title="' + esc(this._t(k)) + '"><input type="color" data-color="' + k + '" value="' + (this._color(k) || map[k]) + '"><small>' + esc(this._t(k)) + "</small></label>").join("");
    return '<div class="settings"><div class="row"><span>' + esc(this._t("preset")) + '</span><select data-set="preset">' + opts + "</select></div>" +
      '<div class="row"><span>' + esc(this._t("theme")) + '</span><select data-set="theme">' + themeOpts + "</select></div>" +
      '<div class="row"><span>Logo</span><select data-set="logo">' + logoOpts + "</select></div>" +
      sl("key_size", this._t("key_size"), 36, 110) + sl("key_gap", this._t("key_gap"), 0, 30) +
      sl("digit_size", this._t("digit_size"), 12, 48) + sl("key_radius", this._t("key_radius"), 0, 50) +
      '<div class="row colors"><span>' + esc(this._t("colors")) + "</span><div>" + colors + "</div></div>" +
      '<div class="row btns"><button data-act="reset">' + esc(this._t("reset")) + '</button><button data-act="yaml">' + esc(this._t("copy_yaml")) + "</button></div></div>";
  }

  _yaml() {
    const lines = ["type: custom:zapny-alarm-card", "entity: " + this._config.entity, "preset: " + this._presetKey, "theme: " + (this._opt("theme") || "auto")];
    if (this._opt("logo") && this._opt("logo") !== "none") lines.push("logo: " + this._opt("logo"));
    NUM_SETTINGS.forEach((n) => lines.push(n + ": " + this._num(n)));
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
    root.querySelectorAll("[data-color]").forEach((el) => {
      el.addEventListener("input", () => {
        this._user.colors = { ...(this._user.colors || {}), [el.dataset.color]: el.value };
        this._saveUser(); this._applyVars();
      });
    });
  }
  _resetNumbers() { NUM_SETTINGS.forEach((n) => delete this._user[n]); }
  _applyVars() { const w = this.shadowRoot.querySelector(".wrap"); if (w) w.setAttribute("style", this._cssVars()); }
  _refreshLayoutOnly(name) {
    this._applyVars();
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
.head{display:flex;width:100%;align-items:center;justify-content:space-between}
.title{font-weight:600;font-size:15px;display:flex;align-items:center;gap:8px}
.logo{height:22px;display:inline-flex;align-items:center;gap:5px;color:var(--z-accent)}
.logo svg{height:22px;width:22px}
.logo em{font-style:normal;font-weight:800;font-size:13px;letter-spacing:.5px}
img.logo{width:auto;max-width:120px;object-fit:contain}
.gear{background:none;border:none;color:inherit;font-size:20px;cursor:pointer;opacity:.7;padding:2px 6px}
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
.pad.grid{display:grid;grid-template-columns:repeat(3,var(--z-key-size));gap:var(--z-gap)}
.key,.mode{font:inherit;color:var(--z-keyfg);cursor:pointer;-webkit-tap-highlight-color:transparent}
.key{width:var(--z-key-size);height:var(--z-key-size);border-radius:var(--z-radius);background:var(--z-key);border:1px solid var(--z-border);display:flex;align-items:center;justify-content:center;padding:0;font-size:var(--z-digit);font-weight:500;transition:transform .08s,background .15s,box-shadow .15s;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.key:active{transform:translateY(2px);box-shadow:none;background:var(--z-accent);color:#fff}
.key.fn{font-size:calc(var(--z-digit)*.8);opacity:.85}
.modes{display:flex;gap:var(--z-gap);flex-wrap:wrap;justify-content:center;width:100%}
.mode{flex:1;min-width:0;padding:0 8px;height:calc(var(--z-key-size)*.7);border-radius:var(--z-mode-radius);background:var(--z-key);border:1px solid var(--z-border);font-weight:600;font-size:calc(var(--z-digit)*.7);transition:background .15s,transform .08s;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.mode:hover{border-color:var(--z-accent)}
.mode:active{transform:translateY(2px);background:var(--z-accent);color:#fff;box-shadow:none}
.mode.disarm{background:var(--z-accent);color:#fff}
.panic{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%}
.panic small{opacity:.55;font-size:11px}
.panic-btn{position:relative;overflow:hidden;width:100%;height:calc(var(--z-key-size)*.75);border-radius:var(--z-mode-radius);border:2px solid #e0191b;background:transparent;color:#e0191b;font-weight:800;letter-spacing:1.5px;font-size:15px;cursor:pointer;font-family:inherit}
.panic-btn .fill{position:absolute;inset:0;background:#e0191b;transform:scaleX(0);transform-origin:left;transition:transform .15s}
.panic-btn.holding .fill{transform:scaleX(1);transition:transform var(--hold) linear}
.panic-btn.holding{color:#fff}
.panic-btn .lbl{position:relative}
.panic.sent .panic-btn{background:#e0191b;color:#fff;animation:blink .3s 6}
.settings{width:100%;background:rgba(127,127,127,.12);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:9px;font-size:13px}
.settings .row{display:flex;align-items:center;gap:10px;justify-content:space-between}
.settings .row>span{flex:0 0 120px;opacity:.8}
.settings input[type=range]{flex:1;accent-color:var(--z-accent)}
.settings b{width:28px;text-align:right;font-weight:600}
.settings select{flex:1;background:var(--z-key);color:var(--z-fg);border:1px solid var(--z-border);border-radius:8px;padding:6px;font:inherit}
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
.dialfn .key{width:calc(var(--z-key-size)*.8);height:calc(var(--z-key-size)*.6);border-radius:999px}
`;

customElements.define("zapny-alarm-card", ZapnyAlarmCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "zapny-alarm-card",
  name: "ZAPNY Alarm Card",
  description: "Alarm panel with switchable keypad presets (Jablotron, Inim, Ring, LCD, retro rotary dial), theming and a panic button.",
  preview: false,
});
window.ZAPNY_ALARM_PRESETS = PRESETS;
console.info("%c ZAPNY-ALARM-CARD %c v" + CARD_VERSION, "color:#fff;background:#d9382c;font-weight:700", "color:#d9382c");
