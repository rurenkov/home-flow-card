# Home Flow Card

Animated energy-flow card for Home Assistant, built for hybrid-inverter homes: grid with a CT, PV, inverter load,
battery bank, home load, two EV chargers, a heating system (data only), a water boiler and an extra load
(e.g. a dishwasher). No build step, no dependencies — a single JS file with a visual editor.

![preview](images/preview.png)

## Features

- **Animated flows** — dot speed follows power, direction follows the sign; idle lines stop.
- **Split grid node** — the left half shows the house mains (blackout sensor), the right half shows whether the
  inverter is connected to the grid. When the inverter is off-grid but the mains still feed an EV charger, you can see it.
- **CT node** between the grid and the inverter / EV charger split: shows the grid current, which turns orange at
  90 % of the allowed current and red above it (handy for load-shedding setups).
- **Solar** — grey at 0 W, yellow while producing, glows above 90 % of the peak power. A side panel shows % of peak,
  energy today and this month; string powers are shown below the node.
- **Inverter shaped node** with load in % of rated power and a load bar (green / orange / red), AC / DC temperatures
  in its top corners and the load in kW next to it.
- **Battery** — a battery-shaped node with SOC fill and voltage. Colour: charging from the grid — blue, from solar —
  orange; discharging — green ≥ 50 %, yellow 30–50 %, red < 30 %. A side panel with a charge / discharge arrow shows
  power, current and remaining energy; the estimated runtime / "full in" time is shown below.
- **Two EV chargers**, heating node (flow/return temperature, energy this month), a boiler switch and an extra load.
- **Fits the space** — with `grid_options.rows` the layout stretches to the card's size; on narrow cards (phones)
  the side panels go compact and the battery is moved so that nothing overlaps.
- **Every entity, name and icon is configurable** in the visual editor; optional nodes can be hidden.
- Understands `W` and `kW` sensors. English and Ukrainian UI (follows the Home Assistant language or the `language` option).
- Click on any node to open its more-info dialog.
- `layout: wide` + `fit_screen: true` for a full-screen landscape view on a TV.

![grid split](images/grid-split.png)

*Night: the inverter is disconnected from the grid while the mains still feed the EV charger; the battery is discharging.*

## Installation

### Marketplace (Home Assistant 2026.11 and newer)

HACS is built into Home Assistant as the **Marketplace** (Settings → Marketplace). This card is not in the
Marketplace catalog yet, so add it as a custom repository from this link:

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=rurenkov&repository=home-flow-card&category=plugin)

1. Click the badge, confirm your Home Assistant URL, and accept adding the repository (custom repositories need
   the Marketplace to be connected to GitHub).
2. Install **Home Flow Card** (category **Dashboard**) and reload the browser.

On Home Assistant older than 2026.11 with HACS installed: HACS → ⋮ → **Custom repositories** → add
`https://github.com/rurenkov/home-flow-card`, category **Dashboard**.

### Manual

1. Copy `home-flow-card.js` to `/config/www/`.
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/home-flow-card.js` as *JavaScript module*.

## Configuration

Add the card from the card picker (**Home Flow Card**) and use the visual editor, or YAML:

```yaml
type: custom:home-flow-card
language: auto                               # auto | en | uk
grid_options:
  rows: 6                                    # optional: fixed height, layout fills it
grid: sensor.inverter_grid_power             # + = import
grid_connected: binary_sensor.inverter_grid  # on = inverter connected to grid
blackout: binary_sensor.grid_outage          # on = no mains
grid_voltage: sensor.grid_voltage
grid_today: sensor.grid_import_today
show_ct: true
grid_current: sensor.grid_current
grid_limit: sensor.grid_current_limit
pv: sensor.pv_power
pv1: sensor.pv1_power
pv1_name: East
pv2: sensor.pv2_power
pv2_name: West
pv_today: sensor.pv_energy_today
pv_month: sensor.pv_energy_month
pv_max: 6000
inverter_power: sensor.inverter_power
inverter_max: 8000
inverter_temp: sensor.inverter_ac_temperature
inverter_dc_temp: sensor.inverter_dc_temperature
home: sensor.load_power
home_today: sensor.load_energy_today
battery: sensor.battery_power                # negative = charging (set battery_invert if opposite)
battery_soc: sensor.battery_soc
battery_voltage: sensor.battery_voltage
battery_current: sensor.battery_current
battery_remaining: sensor.battery_remaining_kwh
battery_capacity: sensor.battery_capacity_kwh
car: sensor.ev_charger_power
car_today: sensor.ev_charger_energy_today
show_heating: true
heating_flow: sensor.boiler_flow_temperature
show_boiler: true
boiler: switch.water_heater
show_load2: true
load2: sensor.dishwasher_power
name_load2: Dishwasher
icon_load2: mdi:dishwasher
```

### Options

| Key | Description |
|---|---|
| `title` | Optional card title |
| `language` | `auto` (follow Home Assistant), `en` or `uk` |
| `layout` | `compact` (portrait, default) or `wide` (landscape — for wide screens / TV) |
| `grid_options.rows` | In sections views: give the card a fixed number of rows and it scales to fit that height (keeps proportions) |
| `font_scale` | Text and icon size multiplier inside the card (0.8–1.6, default 1) |
| `fit_screen` | `true` — limit the card to the screen height (use in a panel view, e.g. on a TV) |
| `grid` | Inverter grid power, W/kW (+ = import) |
| `grid_mains` | House mains power shown in the grid node (defaults to `grid`) |
| `grid_connected` | Binary sensor: inverter connected to grid (right half of the grid node) |
| `grid_current`, `grid_limit` | Grid current, A (in the CT node, or below the grid node when the CT is hidden) and allowed current, A (sets the warning / error colour) |
| `show_ct`, `ct_power` | CT node between the grid and the inverter / EV charger split, labelled with its name; `ct_power` (flow speed) defaults to inverter grid + EV charger |
| `grid_voltage`, `grid_today` | Voltage, imported energy today |
| `blackout` | Binary sensor, `on` = no mains (left half of the grid node) |
| `pv`, `pv1`, `pv2`, `pv1_name`, `pv2_name`, `pv_today`, `pv_month` | Solar (grey at 0 W, yellow when producing). Side panel on the right: % of `pv_max` (when set), today / month energy; string powers below the node |
| `pv_max` | PV peak power, W — used for the % in the side panel; the solar node glows above 90 % of it |
| `inverter_power`, `inverter_max`, `inverter_temp`, `inverter_dc_temp` | Inverter. Load % = max(\|inverter power\|, \|home load\|) / `inverter_max`. AC / DC temperatures sit in the top corners of the inverter; the load (kW of rated) is shown to the right, under the line to the home |
| `inverter_load` | Optional sensor to use for the inverter load instead |
| `home`, `home_today` | Home load |
| `battery`, `battery_invert`, `battery_soc`, `battery_voltage` | Battery (rectangular node with SOC fill and voltage). Colors: charging from grid — blue, from solar — orange; discharging — green ≥ 50 %, yellow 30–50 %, red < 30 % |
| `battery_current` | Battery current, A |
| `battery_remaining` | Remaining energy, kWh. Power, current and remaining energy are shown in a panel to the right of the battery |
| `battery_capacity`, `battery_runtime` | Usable capacity (kWh) and estimated runtime / time to full under the battery, bottom-aligned with the other bottom-row nodes (default on) |
| `battery_pack1`, `battery_pack2`, `battery_pack_label` | Optional per-pack values (shown in the sensor's unit) |
| `battery_extra`, `battery_extra_label` | Optional extra battery power |
| `car`, `car_today`, `car2`, `car2_today` | EV chargers (`car` — after the CT, on the grid side; `car2` — on the home side) |
| `heating_flow`, `heating_return`, `heating_month` | Heating node, data only (no flow line) |
| `heating_blackout_dim` | Grey out the heating node during a blackout (default `true`) |
| `boiler` | Switch / input_boolean / binary_sensor |
| `load2`, `load2_today` | Extra load fed from home (e.g. a dishwasher); shares the bottom-right slot with the boiler. Shown greyed as n/a until an entity is set |
| `show_<node>` | `ct`, `pv`, `car`, `car2`, `heating`, `boiler`, `load2` — hide or show optional nodes |
| `name_<node>`, `icon_<node>` | Override name / icon of any node (`-` hides the name) (`grid`, `ct`, `pv`, `inverter`, `home`, `battery`, `car`, `car2`, `heating`, `boiler`, `load2`) |

## License

MIT
