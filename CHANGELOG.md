# Changelog

## 0.2.0

### Added
- Visual editor for the card (**Edit card**) with every option: entity, name, language, logo, arm modes, keypad style, theme, sizes, colours, layout, card width, panic button and siren.
- `language` option: `auto` (Home Assistant language), `en`, `sk`, `cs`, `de`, `pl`; all card, settings and editor texts are translated, missing keys fall back to English. New languages are added in `tools/i18n_source.py`.
- `panic_action` (`auto`, `trigger`, `siren`, `both`); `siren_entity` now accepts `siren.*` and `switch.*` entities.
- **Siren off** button while the configured siren is on and the alarm is disarmed.
- Panic failure is shown on the button ("Panic failed").
- Panic and siren documentation (Alarmo, manual alarm, Konnected).

### Changed
- The panic button is shown only when the alarm entity supports `alarm_trigger` or a siren entity is set (the Alarmo master entity cannot be triggered).
- With a siren entity the panic button also calls `alarm_trigger` when the alarm supports it (before: siren only). Use `panic_action: siren` for the old behaviour.
- The siren is switched with `homeassistant.turn_on` instead of `siren.turn_on`.
- Demo uses the real visual editor.

### Upgrade notes
Existing YAML keeps working. Reload the browser after updating the resource (cache), and check `siren_entity` setups: the alarm is now triggered together with the siren when supported.

## 0.1.0
First version: keypad presets, Zapny design, optional logos, arm mode selection, layout and width options, in-card settings, panic button, demo, README in EN and SK.
