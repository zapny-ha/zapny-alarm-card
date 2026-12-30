<p align="center">
  <img src="docs/logo.png" width="128" alt="Zapny Alarm Card">
</p>

<h1 align="center">Zapny Alarm Card</h1>

<p align="center">
  English · <a href="README.sk.md">Slovensky</a> · <a href="https://zapny.eu">zapny.eu</a>
</p>

<p align="center">
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img src="https://img.shields.io/badge/Marketplace-Custom-orange.svg" alt="Marketplace: custom repository"></a>
  <a href="https://github.com/zapny-ha/zapny-alarm-card/releases"><img src="https://img.shields.io/github/v/release/zapny-ha/zapny-alarm-card" alt="Release"></a>
</p>

**Zapny Alarm Card** is a Home Assistant dashboard card for `alarm_control_panel` entities. It has a keypad you can restyle (Zapny, Jablotron, Inim, Ring, LCD, retro rotary dial), shows arming and alarm states in text and icons, and offers a hold-to-trigger panic button while the alarm is disarmed. Part of the [Zapny](https://zapny.eu) family: small, dependable add-ons for Home Assistant.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/card-light.png">
  <img src="docs/screenshots/card-dark.png" width="404" alt="Zapny Alarm Card, disarmed">
</picture>

> [!WARNING]
> Early version. The card only sends commands to your alarm entity; it does not replace a certified alarm system. Check the panic button and the arm modes with your own alarm before you rely on them. The keypad code is typed on the dashboard, so show the card only to people you trust.

## Installation

Requires Home Assistant 2025.7 or newer.

1. Go to **Settings → Marketplace**, select **Add from link** and enter `https://github.com/zapny-ha/zapny-alarm-card`.
2. Install **Zapny Alarm Card** and reload the browser.
3. Edit a dashboard, choose **Add card** and use `type: custom:zapny-alarm-card`.

On Home Assistant 2026.10 or older, add the same link in HACS under **Custom repositories**, type **Dashboard**.

To install by hand, copy `dist/zapny-alarm-card.js` to `/config/www/` and add `/local/zapny-alarm-card.js` as a JavaScript module resource.

## Options

All options are in the visual editor (**Edit card**), no YAML needed. Look options can also be changed in the card itself with the gear icon, but only while the alarm is disarmed; those changes are saved in the browser and **Copy YAML** exports them.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/editor-light.png">
  <img src="docs/screenshots/editor-dark.png" width="700" alt="The visual editor next to the card">
</picture>

| Option | Default | Description |
|---|---|---|
| `entity` | required | An `alarm_control_panel` entity (Alarmo, Konnected, manual alarm, ...). |
| `name` | entity name | Card title. |
| `show_name` | `true` | `false` hides the title text (the logo stays). |
| `preset` | `zapny` | Keypad look: `zapny`, `default`, `jablotron`, `inim`, `ring`, `lcd`, `retro_dial`. |
| `theme` | `auto` | `auto` follows the Home Assistant theme, or force `dark` / `light`. |
| `modes` | all supported | Arm buttons to show, in order: `arm_away`, `arm_home`, `arm_night`, `arm_vacation`, `arm_custom_bypass`. Only modes the entity supports are shown. `states` is an alias. |
| `logo` | `none` | `zapny`, `alarmo`, `konnected`, `homeassistant`, `custom`, or an image path. |
| `logo_url` | | Image for `logo: custom`. |
| `layout` | `vertical` | `vertical`, `horizontal` (display left, keypad right) or `auto` (horizontal when the card is wide). |
| `horizontal_min_width` | `520` | Width in px at which `layout: auto` switches. |
| `width` / `max_width` | full width | Card width: a number (px) or a CSS length such as `80%`. Useful in panel mode. |
| `align` | `center` | `left`, `center` or `right`, when the card is narrower than its cell. |
| `fill` | `false` | `true` stretches the keypad to the full card width. |
| `key_size` | per preset | Key size in px (min 44 recommended for touch). |
| `key_width` | `key_size` | Key width in px, to stretch keys horizontally. |
| `key_gap` | per preset | Space between keys in px. |
| `digit_size` | per preset | Digit size in px. |
| `key_radius` | per preset | Key roundness, 0 to 50. |
| `colors` | | `background`, `key`, `key_text`, `accent`, `display` (any CSS colour). |
| `panic` | `disarmed` | When to show the panic button: `disarmed`, `always` or `never`. |
| `panic_hold_ms` | `1200` | How long to hold the panic button. |
| `siren_entity` | | A `siren.*` or `switch.*` entity the panic button turns on (see [Panic button](#panic-button-and-siren)). |
| `panic_action` | `auto` | `auto`, `trigger` (alarm_trigger), `siren` or `both`. |
| `settings` | `true` | Allow the in-card settings (gear icon) while the alarm is disarmed. |
| `language` | `auto` | Card language: `auto` (follows Home Assistant), `en`, `sk`, `cs`, `de`, `pl`. Missing texts fall back to English. |
| `code` | | Fixed code sent with each command. Not recommended, it is visible in the dashboard config. |

Example:

```yaml
type: custom:zapny-alarm-card
entity: alarm_control_panel.home_alarm
preset: zapny
modes: [arm_away, arm_home]
logo: zapny
layout: auto
width: 600
```

Arm buttons follow what the alarm entity reports in `supported_features`, so an alarm without a night mode never shows one.

## Panic button and siren

The panic button must be held for `panic_hold_ms` (1.2 s by default) and is shown while the alarm is disarmed (`panic: always` shows it in every state). What it does:

- **Without `siren_entity`** it calls `alarm_control_panel.alarm_trigger` on the alarm entity. The button is shown only when the entity reports the `TRIGGER` feature; otherwise there is nothing to call.
- **With `siren_entity`** (a `siren.*` or `switch.*` entity) it turns the siren on with `homeassistant.turn_on`, and also calls `alarm_trigger` when the alarm entity supports it. Use `panic_action` to choose: `siren` (siren only), `trigger` (alarm only) or `both`.
- While the siren entity is on and the alarm is disarmed, a **Siren off** button appears. The card cannot know when to stop a siren it switched on directly, so give the siren a duration or an automation that turns it off.
- If every call fails (for example the entity does not support `alarm_trigger`), the button says "Panic failed" and the error is in the browser console.

**Alarmo** (checked in the Alarmo source): area entities support `alarm_trigger`; it triggers immediately, skips the entry delay, ignores the code and works while disarmed too (the trigger time is the longest one of the enabled modes, or until you disarm when it is 0). Alarmo itself does not own a siren: the siren sounds only if you set an action for the trigger event in Alarmo, or you set `siren_entity` here. The Alarmo master entity reports no features, so `alarm_trigger` is not available on it; point the card at an area entity.

**Home Assistant manual alarm**: `alarm_trigger` needs the code unless `code_trigger_required: false` is set (from the Home Assistant docs, not tested here). Either set that, or use a `siren_entity`, or set `code` on the card (not recommended).

**Konnected**: unverified. As far as I know Konnected itself does not provide the `alarm_control_panel` entity (Alarmo or the manual alarm does) and its siren output is a `switch.*` entity, which `siren_entity` accepts. Please check with your setup.

## Languages

`language: auto` follows the Home Assistant language. Set `language: sk` (or `en`, `cs`, `de`, `pl`) to force one; the gear icon in the card and the visual editor offer the same choice. The visual editor itself always follows the Home Assistant language. Czech, German and Polish are first drafts and may need a native check.

To add a language, copy the `EN` block in `tools/i18n_source.py`, translate the values, add it to `LANGS` and run `python3 tools/build_i18n.py`; `npm test` checks that every language has all keys. A browser-side shortcut also works: `window.ZAPNY_ALARM_I18N.xx = {_name: "...", ...}` before the card loads (missing keys fall back to English).

## Look

The default `zapny` preset uses your Home Assistant theme colours and adds the Zapny amber as the accent (`zapny-theme-accent` in a theme changes it). State is always shown as an icon and a text, not by colour alone, and continuous animation stops when the system asks for reduced motion. Other presets are inspired by well-known keypads and are not copies.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/mobile-light.png">
  <img src="docs/screenshots/mobile-dark.png" width="300" alt="Zapny Alarm Card on a phone">
</picture>

An interactive demo with all presets and a simulated alarm is in `demo/index.html`.

## Logos

The optional logo can be `zapny`, `alarmo`, `konnected` or `homeassistant`. They are trademarks of their owners, included only to identify the platform; sources are listed in `dist/logos/README.md`. The Zapny logo files are in `brand/`.

## Support

- Bugs and ideas: [Issues](https://github.com/zapny-ha/zapny-alarm-card/issues)
- Please include your Home Assistant version, the card version and a browser console log.
- Docs and news: [zapny.eu](https://zapny.eu)

## License

MIT, see [LICENSE](LICENSE).

---
<sub>Zapny is an independent project and is not affiliated with Home Assistant, Nabu Casa, Alarmo, Konnected, Jablotron, Inim or Ring.</sub>
