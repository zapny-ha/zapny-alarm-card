<p align="center">
  <img src="docs/logo.png" width="128" alt="Zapny Alarm Card">
</p>

<h1 align="center">Zapny Alarm Card</h1>

<p align="center">
  English · <a href="README.sk.md">Slovensky</a> · <a href="https://zapny.eu">zapny.eu</a>
</p>

<p align="center">
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-Custom-orange.svg" alt="HACS Custom"></a>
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

1. In HACS, open the menu, choose **Custom repositories** and add `https://github.com/zapny-ha/zapny-alarm-card` as a **Dashboard**.
2. Install **Zapny Alarm Card** and reload the browser.
3. Edit a dashboard, choose **Add card** and use `type: custom:zapny-alarm-card`.

Without HACS, copy `dist/zapny-alarm-card.js` to `/config/www/` and add `/local/zapny-alarm-card.js` as a JavaScript module resource.

## Options

Every look option can also be changed in the card itself with the gear icon, but only while the alarm is disarmed. Those changes are saved in the browser; **Copy YAML** exports them.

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
| `siren_entity` | | A `siren.*` entity to turn on with the panic button. Otherwise `alarm_control_panel.alarm_trigger` is called. |
| `settings` | `true` | Allow the in-card settings (gear icon) while the alarm is disarmed. |
| `language` | HA language | `en`, `sk` or `cs`. |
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
