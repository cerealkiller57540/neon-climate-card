<div align="center">

<img src="https://raw.githubusercontent.com/cerealkiller57540/neon-climate-card/main/images/logo.png" alt="Neon Climate Card" width="480">

**A black glass air conditioner for your Home Assistant dashboard, with a real fluid simulation for the airflow.**

[![HACS Custom][hacs-badge]][hacs-url]
[![Release][release-badge]][release-url]
[![Validate][validate-badge]][validate-url]
[![License: MIT][license-badge]][license-url]

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=cerealkiller57540&repository=neon-climate-card&category=plugin)

<img src="https://raw.githubusercontent.com/cerealkiller57540/neon-climate-card/main/images/heat.webp" alt="Neon Climate Card heating three rooms, one tab per unit, airflow animated by a WebGL fluid solver" width="500">

</div>

The card draws your air conditioner: the setpoint is on the glass, the louver opens and tilts with the real one, and the air that comes out is not a looping animation but a small fluid solver running on the GPU. Its colour follows the HVAC mode, its strength the fan speed, its direction the louver.

<p>
  <img src="https://raw.githubusercontent.com/cerealkiller57540/neon-climate-card/main/images/cool.webp" alt="Neon Climate Card cooling a single room, under another theme" width="400">
  <img src="https://raw.githubusercontent.com/cerealkiller57540/neon-climate-card/main/images/off.png" alt="Neon Climate Card switched off, louver closed" width="400">
</p>

> [!IMPORTANT]
> **Coming from 1.x?** The card type changed. See [Upgrading from 1.x](#-upgrading-from-1x).

## ✨ Features

- **One or several units in the same card.** Each unit gets a tab with its icon and its room temperature or name, and the card remembers the last one you opened.
- **Only the controls your entity declares**: modes (heat, cool, heat/cool, auto, dry, fan only), fan speeds, louver positions and swing.
- **Setpoint on the glass**: drag it, tap `−` / `+`, or use the arrow keys. The scale follows `min_temp`, `max_temp` and `target_temp_step`. Entities with a low and a high target are supported: both move together.
- **Louver and side positions** from `swing_modes` and `swing_horizontal_modes`, or from the `select` entities of the same device, which are found on their own.
- **The airflow shows when the unit really blows**: it follows `hvac_action`, or a power sensor if you give one.
- **Full visual editor**, no YAML needed, with a demo mode to preview each HVAC mode without touching the unit.
- **Built for phones and tablets**: a lighter simulation on mobile, nothing computed while the card is off-screen, and a single WebGL context that is released when the card is removed.
- Follows `prefers-reduced-motion` (still image) and works with the keyboard.

<p align="center">
  <img src="https://raw.githubusercontent.com/cerealkiller57540/neon-climate-card/main/images/rail.png" alt="Neon Climate Card in dry mode, with the units listed by name in a rail" width="500">
</p>

## 📦 Installation

### HACS (recommended)

1. Click the **Open in HACS** button above, or add this repository as a custom repository in HACS (category **Dashboard**): `https://github.com/cerealkiller57540/neon-climate-card`.
2. Download **Neon Climate Card**.
3. Reload your browser.

HACS registers one resource, `neon-climate-card.js`. The card type is `custom:neon-climate-card-v2`.

### Manual

1. Copy [`dist/neon-climate-card.js`](dist/neon-climate-card.js) to `config/www/neon-climate-card/`.
2. Add a dashboard resource: URL `/local/neon-climate-card/neon-climate-card.js`, type **JavaScript module**.

## 🚀 Usage

Add a card from the dashboard editor and search for **Neon Climate**, or use YAML:

```yaml
type: custom:neon-climate-card-v2
entity: climate.living_room
header:
  title: Climate
  icon: mdi:heat-pump
```

Several units, with your own sensors:

```yaml
type: custom:neon-climate-card-v2
entity: climate.living_room
name: Living Room
temperature_entity: sensor.living_room_temperature
humidity_entity: sensor.living_room_humidity
tab_style: rail
tab_content: name
extra_climates:
  - entity: climate.bedroom
    name: Bedroom
  - entity: climate.office
    name: Office
    power_entity: sensor.office_ac_power
```

## ⚙️ Options

### Units

These keys describe the main unit. Each entry of `extra_climates` accepts the same ones.

| Option | Type | Default | Description |
|---|---|---|---|
| `entity` | string | **required** | A `climate.*` entity |
| `name` | string | `friendly_name` | Name of the unit. An empty string hides it |
| `icon` | string | guessed from the name | Tab icon (bedroom, office, living room…) |
| `temperature_entity` | string | — | Room temperature sensor. Otherwise `current_temperature`, often skewed by the unit's own airflow |
| `humidity_entity` | string | — | Humidity sensor. Otherwise `current_humidity` |
| `power_entity` | string | — | Power sensor (W or kW): the airflow only shows from `power_threshold` upwards |
| `power_threshold` | number | `10` | Watts |
| `vertical_entity` | string | found on the device | `select` entity that sets the louver position |
| `horizontal_entity` | string | found on the device | `select` entity that sets the side position |

### Card

| Option | Type | Default | Description |
|---|---|---|---|
| `extra_climates` | list | — | More units in the same card, one tab each |
| `tab_style` | string | `tabs` | `tabs` or `rail` |
| `tab_content` | string | `temperature` | What the other tabs show: `temperature` or `name` |
| `show_wind` | bool | `true` | Show the airflow |
| `flow_quality` | string | `auto` | `auto` (light on phones and tablets), `full`, `light`, `off` |
| `demo` | string | — | Preview a mode: `heat`, `cool`, `heat_cool`, `dry`, `fan_only`, `off`. Remove it when you are done |
| `header` | object or `false` | — | See below. The header shows once it has a `title` or an `icon` |

### Colours

Any CSS colour, including theme variables such as `var(--primary-color)`.

| Option | Default | Used for |
|---|---|---|
| `color_heat` | `#ff3d6e` | Heat |
| `color_cool` | `#4aa3ff` | Cool |
| `color_heat_cool` | `#ffe66b` | Heat/cool and auto |
| `color_dry` | `#1fe0c4` | Dry |
| `color_fan` | `#b58cff` | Fan only |
| `color_off` | `#8a90b4` | Off |
| `color_fan_btn` | `#a8ff2e` | Fan speed button |
| `color_swing` | `#ffb52e` | Louver button |
| `color_side` | `#ff5ce1` | Side button |
| `color_sensors` | `#5ff2ff` | Temperature and humidity icons |
| `color_setpoint` | `#ffe66b` | `−` and `+` |

### Header

`enabled`, `title`, `icon`, `title_size`, `color`, `font`, `font_weight`, `letter_spacing`, `uppercase`, `italic`, `title_shadow`, `gradient`, `gradient_from`, `gradient_to`, `glow`, `glow_size`, `glow_color`, `flicker`, `icon_size`, `icon_color`, `icon_glow_size`, `icon_glow_color`. All of them are in the visual editor.

## 🔁 Upgrading from 1.x

Version 2 is a new card, drawn from scratch. After the update, cards still using the old type show an error until you change it:

1. Replace `custom:neon-climate-card-webgl` with `custom:neon-climate-card-v2` in your dashboards.
2. Reload your browser.

- **Kept as is**: `entity`, `name`, `icon`, `temperature_entity`, `humidity_entity`, `power_entity`, `power_threshold`, `extra_climates`, `show_wind`, `flow_quality`, the `color_*` keys listed above and the `header` keys listed above.
- **No longer used, safe to delete**: every other `flow_*` key, `color_pill`, `color_display`, `neon_display_glow`, `header.subtitle`.
- **New default colours**: set the `color_*` keys if you want the old ones back.

To stay on version 1, pick `v1.12.8` in the HACS download dialog. It no longer receives updates.

## ❓ FAQ

**Which languages are supported?** English and French, following your Home Assistant language: French if it is French, English otherwise.

**The airflow does not show.** The unit must be on and actually working: the airflow stops when `hvac_action` is `idle`, or, with a `power_entity`, when the reading is below `power_threshold`. It also needs WebGL; without it, everything else still works.

**A louver button is missing.** The card only shows what your integration exposes, through `swing_modes`, `swing_horizontal_modes` or a `select` entity on the same device. If the `select` entity is on another device, set `vertical_entity` or `horizontal_entity`.

**Some cards go blank on my Android phone.** Android WebViews keep a limited number of WebGL contexts per page and drop the oldest one. This card uses a single one, however many units it holds. If you run many WebGL cards on one view, use `flow_quality: off` on some of them.

**Which theme is in the screenshots?** Several dark themes, to show how the card follows yours. It works with any theme.

## 🌃 More neon cards

This card is part of a family. See the full collection at [**Home-Assistant-Neon-Cards**](https://github.com/cerealkiller57540/Home-Assistant-Neon-Cards).

## 🔤 Fonts and privacy

Orbitron and a reduced Tilt Neon (digits and a few signs) are embedded in `dist/neon-climate-card.js`. The card makes **no request to Google Fonts** or any other third-party server. Both fonts are licensed under the SIL Open Font License 1.1, see [NOTICE.md](NOTICE.md).

## 🧱 How this repository is built

`dist/neon-climate-card.js` is the file HACS installs. It is built from the version running on the author's own Home Assistant: personal defaults are replaced with neutral ones, the version number is stamped, and the build stops if a local IP address or a token is found. That working copy is not published; bugs and suggestions are welcome as issues.

---

## 🐾 Support this project

If you enjoy these cards, please consider donating to **Quatre Pattes**, an animal rescue organization.

[![Sauver des animaux](https://img.shields.io/badge/🐾%20Sauver%20des%20animaux-Faire%20un%20don-ff69b4?style=for-the-badge)](https://www.four-paws.org/)

> 💛 No need to support me — just help the animals. Thank you!

---

## 🤝 Contributing

1. Fork the repo
2. Create your branch: `git checkout -b feature/my-card`
3. Commit and push
4. Open a Pull Request

---

## 📄 License

[MIT License][license-url]

[hacs-badge]: https://img.shields.io/badge/HACS-Custom-orange.svg?style=for-the-badge
[hacs-url]: https://hacs.xyz
[release-badge]: https://img.shields.io/github/v/release/cerealkiller57540/neon-climate-card?style=for-the-badge
[release-url]: https://github.com/cerealkiller57540/neon-climate-card/releases
[validate-badge]: https://img.shields.io/github/actions/workflow/status/cerealkiller57540/neon-climate-card/validate.yml?branch=main&label=HACS&style=for-the-badge
[validate-url]: https://github.com/cerealkiller57540/neon-climate-card/actions/workflows/validate.yml
[license-badge]: https://img.shields.io/github/license/cerealkiller57540/neon-climate-card?style=for-the-badge
[license-url]: LICENSE
