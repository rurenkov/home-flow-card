# Home Flow Card

Animated energy-flow card for Home Assistant, built for hybrid-inverter homes: grid, PV, inverter load,
battery bank, home load, two EV chargers, a heating system (data only) and a water boiler.
No build step, no dependencies — a single JS file with a visual editor.

![preview](images/preview.png)

## Features

- **Animated flows** — dot speed follows power, direction follows the sign; idle lines stop.
- **Split grid node** — the left half shows the house mains (blackout sensor), the right half shows whether the
  inverter is connected to the grid. When the inverter is off-grid but the mains still feed an EV charger, you can see it.
- **Grid current vs limit** — turns orange at 90 % of the limit and red above it (handy for load-shedding setups).
- **Inverter shaped node** with load in % of rated power and a load bar (green / orange / red).
- **Battery ring** with SOC, charge/discharge power, optional per-pack SOC and an extra battery.
- **Two EV chargers**, heating node (flow/return temperature, energy this month) and a boiler switch.
- **Every entity, name and icon is configurable** in the visual editor; optional nodes can be hidden.
- Understands `W` and `kW` sensors. English and Ukrainian UI (follows the Home Assistant language or the `language` option).
- Click on any node to open its more-info dialog.
- `layout: wide` + `fit_screen: true` for a full-screen landscape view on a TV.

![grid split](images/grid-split.png)

## Installation

### HACS (custom repository)

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/rurenkov/home-flow-card`, category **Dashboard**.
2. Install **Home Flow Card** and reload the browser.

### Manual

1. Copy `home-flow-card.js` to `/config/www/`.
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/home-flow-card.js` as *JavaScript module*.

## Configuration

Add the card from the card picker (**Home Flow Card**) and use the visual editor, or YAML:

```yaml
type: custom:home-flow-card
language: auto                             # auto | en | uk
grid: sensor.inverter_grid_power          # + = import
grid_connected: binary_sensor.inverter_grid  # on = inverter connected to grid
grid_current: sensor.grid_current
grid_limit: sensor.grid_current_limit
grid_today: sensor.grid_import_today
blackout: binary_sensor.grid_outage        # on = no mains
pv: sensor.pv_power
pv1: sensor.pv1_power
pv1_name: East
pv2: sensor.pv2_power
pv2_name: West
inverter_power: sensor.inverter_power
inverter_max: 8000
home: sensor.load_power
battery: sensor.battery_power              # negative = charging (set battery_invert if opposite)
battery_soc: sensor.battery_soc
car: sensor.ev_charger_power
car_today: sensor.ev_charger_energy_today
show_heating: true
heating_flow: sensor.boiler_flow_temperature
show_boiler: true
boiler: switch.water_heater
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
| `grid_mains` | House mains power shown in the grid circle (defaults to `grid`) |
| `grid_connected` | Binary sensor: inverter connected to grid (right half of the circle) |
| `grid_current`, `grid_limit` | Current, A (shown in the CT node when it is enabled) and allowed current, A (sets the warning / error colour) |
| `show_ct`, `ct_power` | CT node between the grid and the inverter / EV charger split; `ct_power` defaults to inverter grid + EV charger |
| `grid_voltage`, `grid_today` | Voltage, imported energy today |
| `blackout` | Binary sensor, `on` = no mains (left half of the circle) |
| `pv`, `pv1`, `pv2`, `pv1_name`, `pv2_name`, `pv_today`, `pv_month` | Solar (grey at 0 W, yellow when producing). Side panel on the right: % of `pv_max` (when set), today / month energy; string powers below the node |
| `pv_max` | PV peak power, W — the solar node glows above 90 % of it |
| `inverter_power`, `inverter_max`, `inverter_temp`, `inverter_dc_temp` | Inverter. Load % = max(\|inverter power\|, \|home load\|) / `inverter_max`. AC / DC temperatures sit in the top corners of the inverter; the load (kW of rated) is shown to the right, under the line to the home |
| `inverter_load` | Optional sensor to use for the inverter load instead |
| `home`, `home_today` | Home load |
| `battery`, `battery_invert`, `battery_soc`, `battery_voltage` | Battery (rectangular node with SOC fill and voltage). Colors: charging from grid — blue, from solar — orange; discharging — green ≥ 50 %, yellow 30–50 %, red < 30 % |
| `battery_current` | Battery current, A |
| `battery_remaining` | Remaining energy (kWh) |
| | Charge/discharge power, current and remaining energy are shown in a panel to the right of the battery |
| `battery_capacity`, `battery_runtime` | Usable capacity (kWh) and estimated runtime / time to full under the battery, bottom-aligned with the other bottom-row nodes (default on) |
| `battery_pack1`, `battery_pack2`, `battery_pack_label` | Optional per-pack values (shown in the sensor's unit) |
| `battery_extra`, `battery_extra_label` | Optional extra battery power |
| `car`, `car_today`, `car2`, `car2_today` | EV chargers (car → grid side, car2 → home side) |
| `heating_flow`, `heating_return`, `heating_month` | Heating node, data only (no flow line) |
| `heating_blackout_dim` | Grey out the heating node during a blackout (default `true`) |
| `boiler` | Switch / input_boolean / binary_sensor |
| `load2`, `load2_today` | Extra load fed from home (e.g. a dishwasher); shares the bottom-right slot with the boiler. Shown greyed as n/a until an entity is set |
| `show_<node>` | `pv`, `car`, `car2`, `heating`, `boiler`, `load2` — hide or show optional nodes |
| `name_<node>`, `icon_<node>` | Override name / icon of any node (`-` hides the name) (`grid`, `pv`, `inverter`, `home`, `battery`, `car`, `car2`, `heating`, `boiler`, `load2`) |

## License

MIT
