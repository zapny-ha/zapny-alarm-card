// Smoke tests: the card renders every preset and state and respects the modes / layout options.
// Runs in plain Node with a tiny DOM stub (no dependencies).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

class Root {
  constructor() { this.html = ""; }
  set innerHTML(v) { this.html = v; }
  get innerHTML() { return this.html; }
  querySelector() { return null; }
  querySelectorAll() { return []; }
}
globalThis.HTMLElement = class {
  constructor() { this.events = []; }
  attachShadow() { this.shadowRoot = new Root(); return this.shadowRoot; }
  dispatchEvent(e) { this.events.push(e); return true; }
};
globalThis.document = { createElement: (n) => new registry[n]() };
const registry = {};
globalThis.customElements = { define: (n, c) => { registry[n] = c; } };
globalThis.window = globalThis;
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };

const here = dirname(fileURLToPath(import.meta.url));
// eslint-disable-next-line no-eval
(0, eval)(readFileSync(join(here, "..", "dist", "zapny-alarm-card.js"), "utf8"));
const Card = registry["zapny-alarm-card"];

const make = (config, state = "disarmed", attrs = {}, extra = {}) => {
  const el = new Card();
  el.setConfig({ entity: "alarm_control_panel.home", ...config });
  el.hass = {
    language: "en", themes: { darkMode: true }, callService() {},
    states: { "alarm_control_panel.home": { state, attributes: { friendly_name: "Home", supported_features: 1 | 2 | 4 | 8 | 32, code_format: "number", ...attrs } }, ...(extra.states || {}) },
    ...(extra.hass || {}),
  };
  return el;
};

test("registers the custom element and card metadata", () => {
  assert.ok(Card);
  assert.ok(window.customCards.some((c) => c.type === "zapny-alarm-card" && c.name === "Zapny Alarm Card"));
});

test("requires an entity and rejects unknown presets", () => {
  assert.throws(() => new Card().setConfig({}), /entity/);
  assert.throws(() => new Card().setConfig({ entity: "alarm_control_panel.x", preset: "nope" }), /unknown preset/);
});

test("renders every preset in every state with a text status", () => {
  for (const preset of Object.keys(window.ZAPNY_ALARM_PRESETS)) {
    for (const state of ["disarmed", "armed_away", "armed_home", "arming", "pending", "triggered", "unavailable"]) {
      const html = make({ preset }, state).shadowRoot.innerHTML;
      assert.match(html, /role="status"/, `${preset}/${state}`);
      assert.ok(html.includes("<svg"), `${preset}/${state} has an icon`);
    }
  }
});

test("arm modes follow supported_features and the modes option", () => {
  const all = make({}, "disarmed", { supported_features: 1 | 2 }).shadowRoot.innerHTML;
  assert.match(all, /data-mode="arm_away"/);
  assert.match(all, /data-mode="arm_home"/);
  assert.doesNotMatch(all, /data-mode="arm_night"/);
  const only = make({ modes: ["arm_home"] }).shadowRoot.innerHTML;
  assert.match(only, /data-mode="arm_home"/);
  assert.doesNotMatch(only, /data-mode="arm_away"/);
  const unsupported = make({ modes: ["arm_vacation"] }, "disarmed", { supported_features: 1 }).shadowRoot.innerHTML;
  assert.doesNotMatch(unsupported, /data-mode="arm_vacation"/);
});

test("settings and panic are offered only while disarmed", () => {
  const d = make({}).shadowRoot.innerHTML;
  assert.match(d, /data-act="settings"/);
  assert.match(d, /data-act="panic"/);
  const a = make({}, "armed_away").shadowRoot.innerHTML;
  assert.doesNotMatch(a, /data-act="settings"/);
  assert.doesNotMatch(a, /data-act="panic"/);
  assert.match(make({ panic: "always" }, "armed_away").shadowRoot.innerHTML, /data-act="panic"/);
  assert.doesNotMatch(make({ panic: "never" }).shadowRoot.innerHTML, /data-act="panic"/);
});

test("layout, width, name and logo options", () => {
  assert.match(make({ layout: "horizontal" }).shadowRoot.innerHTML, /class="wrap horiz/);
  assert.match(make({}).shadowRoot.innerHTML, /class="wrap vert/);
  assert.match(make({ width: 500, align: "left" }).shadowRoot.innerHTML, /width:500px;/);
  assert.doesNotMatch(make({ show_name: false, name: "UNIQUE-NAME" }).shadowRoot.innerHTML, /UNIQUE-NAME/);
  assert.match(make({ name: "UNIQUE-NAME" }).shadowRoot.innerHTML, /UNIQUE-NAME/);
  assert.match(make({ logo: "konnected" }).shadowRoot.innerHTML, /logo-img wide/);
  assert.match(make({ logo: "custom", logo_url: "/local/x.svg" }).shadowRoot.innerHTML, /src="\/local\/x.svg"/);
});

test("keys have accessible names and touch-size CSS", () => {
  const html = make({}).shadowRoot.innerHTML;
  assert.match(html, /aria-label="Clear"/);
  assert.match(html, /min-height:44px/);
  assert.match(html, /prefers-reduced-motion/);
  assert.doesNotMatch(html, /[\u{1F300}-\u{1FAFF}]/u, "no emoji in the UI");
});

test("every language has the same keys as English", () => {
  const i18n = window.ZAPNY_ALARM_I18N;
  const en = Object.keys(i18n.en).sort();
  for (const [code, dict] of Object.entries(i18n)) {
    assert.deepEqual(Object.keys(dict).sort(), en, `language ${code}`);
    assert.ok(dict._name, `${code} has a _name`);
  }
  for (const code of ["en", "sk", "cs"]) assert.ok(i18n[code], code);
});

test("language option, auto and fallback", () => {
  assert.match(make({ language: "sk" }).shadowRoot.innerHTML, /Odistený/);
  assert.match(make({ language: "cs" }).shadowRoot.innerHTML, /Odjištěno/);
  assert.match(make({}, "disarmed", {}, { hass: { language: "sk" } }).shadowRoot.innerHTML, /Odistený/);
  assert.match(make({ language: "auto" }, "disarmed", {}, { hass: { language: "cs-CZ" } }).shadowRoot.innerHTML, /Odjištěno/);
  assert.match(make({ language: "xx" }).shadowRoot.innerHTML, /Disarmed/);
  assert.match(make({}, "disarmed", {}, { hass: { language: "ja" } }).shadowRoot.innerHTML, /Disarmed/);
});

test("panic needs the trigger feature or a siren entity", () => {
  assert.doesNotMatch(make({}, "disarmed", { supported_features: 1 | 2 }).shadowRoot.innerHTML, /data-act="panic"/);
  assert.match(make({ siren_entity: "siren.house" }, "disarmed", { supported_features: 1 | 2 }).shadowRoot.innerHTML, /data-act="panic"/);
});

test("panic actions: auto, siren only without trigger, both", async () => {
  const calls = [];
  const run = async (config, attrs) => {
    const el = make(config, "disarmed", attrs);
    el._hass.callService = (d, s, data) => { calls.push(d + "." + s + ":" + data.entity_id); return Promise.resolve(); };
    calls.length = 0;
    await el._panic();
    return [...calls];
  };
  assert.deepEqual(await run({}), ["alarm_control_panel.alarm_trigger:alarm_control_panel.home"]);
  assert.deepEqual(await run({ siren_entity: "siren.house" }), ["homeassistant.turn_on:siren.house", "alarm_control_panel.alarm_trigger:alarm_control_panel.home"]);
  assert.deepEqual(await run({ siren_entity: "siren.house" }, { supported_features: 1 | 2 }), ["homeassistant.turn_on:siren.house"]);
  assert.deepEqual(await run({ siren_entity: "siren.house", panic_action: "siren" }), ["homeassistant.turn_on:siren.house"]);
  assert.deepEqual(await run({ siren_entity: "switch.konnected_siren", panic_action: "trigger" }), ["alarm_control_panel.alarm_trigger:alarm_control_panel.home"]);
});

test("panic failure is reported and the siren off button shows while the siren runs", async () => {
  const el = make({}, "disarmed");
  el._hass.callService = () => Promise.reject(new Error("not supported"));
  const warn = console.warn; console.warn = () => {};
  await el._panic();
  console.warn = warn;
  assert.match(el.shadowRoot.innerHTML, /Panic failed/);
  const withSiren = make({ siren_entity: "siren.house" }, "disarmed", {}, { states: { "siren.house": { state: "on", attributes: {} } } });
  assert.match(withSiren.shadowRoot.innerHTML, /data-act="siren_off"/);
  const armed = make({ siren_entity: "siren.house" }, "armed_away", {}, { states: { "siren.house": { state: "on", attributes: {} } } });
  assert.doesNotMatch(armed.shadowRoot.innerHTML, /data-act="siren_off"/);
});

const editor = (config, hass) => {
  const ed = new registry["zapny-alarm-card-editor"]();
  ed.setConfig(config);
  ed.hass = hass || {
    language: "en",
    states: {
      "alarm_control_panel.home": { state: "disarmed", attributes: { friendly_name: "Home", supported_features: 1 | 2 | 8 } },
      "alarm_control_panel.other": { state: "disarmed", attributes: { supported_features: 2 } },
      "siren.house": { state: "off", attributes: { friendly_name: "House siren" } },
      "switch.konnected_siren": { state: "off", attributes: {} },
      "light.kitchen": { state: "off", attributes: {} },
    },
  };
  return ed;
};
const field = (k, t, value, extra = {}) => ({ dataset: { k, t }, value, tagName: "SELECT", type: "select-one", parentElement: { querySelector: () => null }, ...extra });

test("card exposes a visual editor", async () => {
  assert.ok(registry["zapny-alarm-card-editor"]);
  const el = await Card.getConfigElement();
  assert.ok(el instanceof registry["zapny-alarm-card-editor"]);
});

test("editor lists alarm and siren entities and only supported modes", () => {
  const html = editor({ entity: "alarm_control_panel.home" }).shadowRoot.innerHTML;
  assert.match(html, /alarm_control_panel\.other/);
  assert.match(html, /House siren \(siren\.house\)/);
  assert.match(html, /switch\.konnected_siren/);
  assert.doesNotMatch(html, /light\.kitchen/);
  assert.match(html, /data-mode="arm_away"/);
  assert.doesNotMatch(html, /data-mode="arm_night"/);
  for (const k of ["preset", "theme", "key_size", "key_width", "key_gap", "digit_size", "key_radius", "layout", "width", "max_width", "align", "fill", "logo", "language", "show_name", "panic", "panic_action", "siren_entity", "panic_hold_ms", "code"])
    assert.ok(html.includes('data-k="' + k + '"'), "editor has " + k);
  assert.match(html, /Fixed code \(not recommended\)/);
});

test("editor emits minimal config-changed events", () => {
  const ed = editor({ entity: "alarm_control_panel.home" });
  const last = () => ed.events[ed.events.length - 1].detail.config;
  ed._onField(field("layout", "str", "horizontal"));
  assert.equal(last().layout, "horizontal");
  ed._onField(field("layout", "str", "vertical"));
  assert.equal("layout" in last(), false, "default values are removed");
  ed._onField(field("language", "str", "sk"));
  assert.equal(last().language, "sk");
  ed._onField(field("language", "str", "auto"));
  assert.equal("language" in last(), false);
  ed._onField(field("siren_entity", "str", "siren.house"));
  assert.equal(last().siren_entity, "siren.house");
  ed._onField(field("key_size", "num", "72", { tagName: "INPUT", type: "range" }));
  assert.equal(last().key_size, 72);
  ed._onField(field("width", "num", "0", { tagName: "INPUT", type: "range" }));
  assert.equal("width" in last(), false, "width 0 means auto");
  ed._onField(field("preset", "str", "jablotron"));
  assert.equal(last().preset, "jablotron");
  assert.equal("key_size" in last(), false, "look overrides reset with the preset");
  ed._onField(field("show_name", "boolfalse", "", { tagName: "INPUT", type: "checkbox", checked: false }));
  assert.equal(last().show_name, false);
  assert.equal(last().entity, "alarm_control_panel.home");
});

test("editor keeps focus when the config comes back unchanged", () => {
  const ed = editor({ entity: "alarm_control_panel.home" });
  ed._onField(field("fill", "booltrue", "", { tagName: "INPUT", type: "checkbox", checked: true }));
  const html = ed.shadowRoot.innerHTML;
  ed.setConfig(ed.events[ed.events.length - 1].detail.config);
  assert.equal(ed.shadowRoot.innerHTML, html);
});
