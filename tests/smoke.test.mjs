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
globalThis.HTMLElement = class { attachShadow() { this.shadowRoot = new Root(); return this.shadowRoot; } };
const registry = {};
globalThis.customElements = { define: (n, c) => { registry[n] = c; } };
globalThis.window = globalThis;
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };

const here = dirname(fileURLToPath(import.meta.url));
// eslint-disable-next-line no-eval
(0, eval)(readFileSync(join(here, "..", "dist", "zapny-alarm-card.js"), "utf8"));
const Card = registry["zapny-alarm-card"];

const make = (config, state = "disarmed", attrs = {}) => {
  const el = new Card();
  el.setConfig({ entity: "alarm_control_panel.home", ...config });
  el.hass = {
    language: "en", themes: { darkMode: true }, callService() {},
    states: { "alarm_control_panel.home": { state, attributes: { friendly_name: "Home", supported_features: 1 | 2 | 4 | 8 | 32, code_format: "number", ...attrs } } },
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
