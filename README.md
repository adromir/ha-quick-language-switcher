# Home Assistant: Quick Language Switcher

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5.svg)](https://www.home-assistant.io/)

A lightweight Lovelace card for Home Assistant that lets you switch the **UI language across all ~70 Home Assistant supported languages** live from any dashboard — without navigating into your user profile.

![Quick Language Switcher Preview](assets/preview.png)

## Why Use This Card?

- **Instant Live Switching**: Calls `frontend/set_user_data` (`key: "language"`) while preserving your existing number, time, and first-weekday settings.
- **Global Floating Button**: Automatically adds a sleek floating `🌐` pill in the bottom-right corner across all Home Assistant views (disable anytime via `window.QUICK_LANGUAGE_FLOATING = false`).
- **Configurable Quick Toggles**: Pin your most-used languages (e.g. `DE`, `EN`, `ID`) as one-click buttons.
- **Full Language Search**: Dynamically reads `hass.translationMetadata.translations` so every Home Assistant language is searchable and selectable.
- **Visual Card Editor**: Configure title, quick-toggle codes, search visibility, and compact mode directly in the Lovelace UI.

## Installation (HACS)

1. Open **HACS → Frontend → ⋮ → Custom repositories**.
2. Add `https://github.com/adromir/ha-quick-language-switcher` with category **Dashboard / Lovelace**.
3. Install **Quick Language Switcher** and reload your browser.

## Example Configuration

```yaml
type: custom:quick-language-switcher-card
title: Language
quick_languages:
  - de
  - en
  - id
show_search: true
compact: false
```

## Disclaimer

Uses Home Assistant's frontend user-data WebSocket API (`frontend/get_user_data` / `frontend/set_user_data`), which updates the active user profile's language preference.

## License

MIT License — Author: **Adromir** (<https://github.com/adromir>)
