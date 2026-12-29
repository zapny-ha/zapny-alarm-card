# ZAPNY Alarm Card

Lovelace card for `alarm_control_panel` entities (Alarmo, Konnected, manual alarm, …), based on the
Home Assistant [alarm panel card](https://www.home-assistant.io/dashboards/alarm-panel/) but with
switchable keypad looks. Part of the ZAPNY family of integrations and cards.

**Live demo:** open `demo/index.html` (simulated alarm, no real entity needed).

## Features
- Keypad presets: `default` (HA), `jablotron`, `inim`, `ring`, `lcd` (DSC/Paradox style), `retro_dial` (rotary phone dial)
- Wide / landscape layouts: `layout: horizontal|auto`, `key_width`, `fill` (all also in the ⚙ settings)
- Card width / max width / alignment (e.g. for dashboard panel mode)
- Customisable key size, key spacing, digit size, key roundness
- Dark / light / auto theme and individual colours
- Optional logo: `zapny`, `alarmo`, `konnected`, `homeassistant`, `custom` (+ `logo_url`) or any image path
- Choose which arm modes are shown (`modes`), limited to what the alarm entity supports
- In-card settings (⚙) available **only while disarmed**; stored per browser, "Copy YAML" exports them
- Hold-to-trigger **PANIC** button (disarmed state by default) that sounds the siren immediately
- Shows arming, armed_*, pending (entry delay), triggered states; en / sk / cs texts

## Installation
Copy `dist/zapny-alarm-card.js` to `/config/www/` and add it as a dashboard resource
(`/local/zapny-alarm-card.js`, type *JavaScript module*), or add this repository to HACS as a custom
*Dashboard* repository.

## Configuration
```yaml
type: custom:zapny-alarm-card
entity: alarm_control_panel.home_alarm
name: Home alarm            # optional
show_name: true             # false hides the card title (logo stays)
preset: jablotron           # default | jablotron | inim | ring | lcd | retro_dial
theme: auto                 # auto | dark | light
key_size: 62                # px
key_gap: 8                  # px
digit_size: 24              # px
key_radius: 14              # 0-50 (% of key size)
key_width: 62               # px, stretch keys horizontally (default = key_size)
layout: auto                # vertical | horizontal (display + modes left, keypad right) | auto (horizontal when card is wide)
horizontal_min_width: 520   # px, switch point for layout: auto
width: 600                  # card width: px number or CSS length (e.g. '80%'); unset = full width (useful in panel mode)
max_width: 700              # optional upper limit
align: center               # left | center | right (when the card is narrower than its cell)
fill: false                 # true = keypad stretches to the full card width
logo: zapny                 # none | zapny | alarmo | konnected | homeassistant | custom | /local/img.svg
logo_url: /local/logo.svg   # when logo: custom
colors:                     # optional overrides
  background: '#17181a'
  key: '#2d2f33'
  key_text: '#ffffff'
  accent: '#e3000f'
  display: '#0c0d0e'
modes: [arm_away, arm_home]  # which arm buttons to show (default: all the entity supports)
                            # options: arm_away, arm_home, arm_night, arm_vacation, arm_custom_bypass
panic: disarmed             # disarmed | always | never
panic_hold_ms: 1200
siren_entity: siren.house   # optional; otherwise alarm_control_panel.alarm_trigger is called
settings: true              # allow in-card settings when disarmed
code: '1234'                # optional fixed code (not recommended)
```

Arm modes are limited to what the alarm entity reports in `supported_features`; `modes` (alias `states`) picks a subset and order, and the in-card settings (⚙) let you toggle them too.

The bundled logos are the real ones for ZAPNY, Alarmo, Konnected and Home Assistant (trademarks of their owners; sources and licences in `dist/logos/README.md`). Use `logo: custom` + `logo_url` for others.

## Development
No build step. `python3 demo/build.py` inlines the card into `demo/index.html`.
