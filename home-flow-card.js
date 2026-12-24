/*!
 * Home Flow Card v1.12.2
 * Animated energy flow card for Home Assistant: grid + CT, PV, inverter, battery,
 * home load, two EV chargers, heating (data only), a water boiler and an extra load.
 * https://github.com/rurenkov/home-flow-card  — MIT License
 */
(function () {
  var VERSION = '1.12.2';

  // ---------------- i18n ----------------
  var I18N = {
    en: {
      ct: 'CT', limit: 'limit', grid: 'Grid', pv: 'Solar', inverter: 'Inverter', home: 'Home', battery: 'Battery',
      car: 'EV charger', car2: 'EV charger 2', heating: 'Heating', boiler: 'Boiler', load2: 'Extra load',
      today: 'today', import: 'import', charge: 'charging', discharge: 'discharging', blackout: 'Blackout',
      remaining: 'remaining', to_full: 'full in', u_min: 'min', u_h: 'h', u_d: 'd', u_w: 'wk', na: 'n/a', inv_short: 'inv.', disconnected: 'disconnected', ret: 'return', month: 'month', of: 'of', on: 'ON', off: 'OFF',
      // editor
      e_title: 'Card title', e_language: 'Language', e_layout: 'Layout', e_font_scale: 'Text size', e_fit_screen: 'Fit to screen height (for panel views / TV)', e_name: 'Name', e_icon: 'Icon', e_show: 'Show',
      e_grid: 'Inverter grid power (+ = import)', e_grid_mains: 'House mains power (optional, shown in the circle)', e_grid_connected: 'Inverter grid relay (on = connected)', e_grid_current: 'Grid current', e_grid_limit: 'Grid current limit',
      e_grid_voltage: 'Grid voltage', e_grid_today: 'Imported today', e_blackout: 'Blackout sensor (on = no grid)',
      e_pv: 'PV power (total)', e_pv1: 'String 1 power', e_pv1_name: 'String 1 name', e_pv2: 'String 2 power', e_pv2_name: 'String 2 name', e_pv_today: 'PV energy today', e_pv_month: 'PV energy this month',
      e_inverter_power: 'Inverter AC power', e_inverter_load: 'Inverter load (optional, default: max of AC power and home load)', e_inverter_max: 'Inverter rated power', e_inverter_temp: 'AC temperature', e_inverter_dc_temp: 'DC temperature',
      e_home: 'Home load power', e_home_today: 'Home energy today',
      e_battery: 'Battery power', e_battery_invert: 'Invert sign (default: negative = charging)', e_battery_soc: 'Battery SOC', e_battery_voltage: 'Battery voltage', e_battery_current: 'Battery current (A)',
      e_battery_remaining: 'Remaining energy (kWh)', e_battery_capacity: 'Usable capacity (kWh, for time to full)', e_battery_runtime: 'Show estimated runtime / time to full', e_pv_max: 'PV peak power (glow above 90 %)', e_heating_blackout_dim: 'Grey out during blackout',
      e_battery_pack_label: 'Pack label', e_battery_pack1: 'Pack 1 (any unit)', e_battery_pack2: 'Pack 2 (any unit)',
      e_battery_extra: 'Extra battery power', e_battery_extra_label: 'Extra battery label',
      e_car: 'Charger power', e_car_today: 'Charger energy today',
      e_heating_flow: 'Flow temperature', e_heating_return: 'Return temperature', e_heating_month: 'Energy this month',
      e_boiler: 'Boiler switch', e_load2: 'Power', e_load2_today: 'Energy today',
      g_ct: 'CT (current transformer before the split)', e_ct_power: 'Power through the CT (optional, default: inverter grid + EV charger)',
      g_grid: 'Grid', g_pv: 'Solar', g_inverter: 'Inverter', g_home: 'Home', g_battery: 'Battery',
      g_car: 'EV charger', g_car2: 'EV charger 2', g_heating: 'Heating (data only)', g_boiler: 'Boiler', g_load2: 'Extra load (e.g. dishwasher)'
    },
    uk: {
      ct: 'CT', limit: 'ліміт', grid: 'Мережа', pv: 'Сонце', inverter: 'Інвертор', home: 'Дім', battery: 'АКБ',
      car: 'Зарядка авто', car2: 'Зарядка авто 2', heating: 'Котел', boiler: 'Бойлер', load2: 'Навантаження 2',
      today: 'сьогодні', import: 'імпорт', charge: 'заряд', discharge: 'розряд', blackout: 'Блекаут',
      remaining: 'залишок', to_full: 'full in', u_min: 'хв', u_h: 'год', u_d: 'д', u_w: 'тиж', na: 'н/д', inv_short: 'інв.', disconnected: 'відкл.', ret: 'зворот', month: 'місяць', of: 'з', on: 'ON', off: 'OFF',
      e_title: 'Заголовок картки', e_language: 'Мова', e_layout: 'Розкладка', e_font_scale: 'Розмір тексту', e_fit_screen: 'Вписати у висоту екрана (panel / ТВ)', e_name: 'Назва', e_icon: 'Іконка', e_show: 'Показувати',
      e_grid: 'Потужність мережі на інверторі (+ = імпорт)', e_grid_mains: 'Потужність вводу будинку (необов’язково, в кружку)', e_grid_connected: 'Реле мережі інвертора (on = підключено)', e_grid_current: 'Струм вводу', e_grid_limit: 'Ліміт струму вводу',
      e_grid_voltage: 'Напруга мережі', e_grid_today: 'Імпорт за сьогодні', e_blackout: 'Датчик блекауту (on = немає мережі)',
      e_pv: 'Потужність PV (загальна)', e_pv1: 'Потужність стрінга 1', e_pv1_name: 'Назва стрінга 1', e_pv2: 'Потужність стрінга 2', e_pv2_name: 'Назва стрінга 2', e_pv_today: 'Генерація за сьогодні', e_pv_month: 'Генерація за місяць',
      e_inverter_power: 'Потужність інвертора (AC)', e_inverter_load: 'Навантаження інвертора (необов’язково, стандартно: більше з AC-потужності та навантаження дому)', e_inverter_max: 'Номінальна потужність інвертора', e_inverter_temp: 'Температура AC', e_inverter_dc_temp: 'Температура DC',
      e_home: 'Потужність навантаження', e_home_today: 'Споживання за сьогодні',
      e_battery: 'Потужність АКБ', e_battery_invert: 'Інвертувати знак (стандартно: мінус = заряд)', e_battery_soc: 'SOC АКБ', e_battery_voltage: 'Напруга АКБ', e_battery_current: 'Струм АКБ (A)',
      e_battery_remaining: 'Залишок енергії (kWh)', e_battery_capacity: 'Корисна ємність (kWh, для часу до повного)', e_battery_runtime: 'Показувати розрахунковий час роботи / до повного', e_pv_max: 'Пікова потужність PV (світіння понад 90 %)', e_heating_blackout_dim: 'Сіріти під час блекауту',
      e_battery_pack_label: 'Підпис пакетів', e_battery_pack1: 'Пакет 1 (будь-яка одиниця)', e_battery_pack2: 'Пакет 2 (будь-яка одиниця)',
      e_battery_extra: 'Потужність додаткової АКБ', e_battery_extra_label: 'Підпис додаткової АКБ',
      e_car: 'Потужність зарядки', e_car_today: 'Енергія зарядки за сьогодні',
      e_heating_flow: 'Температура подачі', e_heating_return: 'Температура зворотки', e_heating_month: 'Енергія за місяць',
      e_boiler: 'Перемикач бойлера', e_load2: 'Потужність', e_load2_today: 'Енергія за сьогодні',
      g_ct: 'CT (трансформатор струму перед розгалуженням)', e_ct_power: 'Потужність через CT (необов’язково, стандартно: мережа інвертора + зарядка)',
      g_grid: 'Мережа', g_pv: 'Сонце', g_inverter: 'Інвертор', g_home: 'Дім', g_battery: 'АКБ',
      g_car: 'Зарядка авто', g_car2: 'Зарядка авто 2', g_heating: 'Котел (лише дані)', g_boiler: 'Бойлер', g_load2: 'Додаткове навантаження (напр. посудомийка)'
    }
  };
  function lang(hass, forced) {
    var l = (forced && forced !== 'auto') ? forced : ((hass && (hass.locale && hass.locale.language || hass.language)) || 'en');
    l = String(l).toLowerCase().slice(0, 2);
    return I18N[l] ? l : 'en';
  }

  // ---------------- defaults ----------------
  var DEF = {
    title: '', language: 'auto', layout: 'compact', fit_screen: false, font_scale: 1,
    show_ct: false, ct_power: '', grid: '', grid_mains: '', grid_connected: '', grid_current: '', grid_limit: '', grid_voltage: '', grid_today: '', blackout: '',
    show_pv: true, pv: '', pv1: '', pv1_name: 'PV1', pv2: '', pv2_name: 'PV2', pv_today: '', pv_month: '', pv_max: 0,
    inverter_power: '', inverter_load: '', inverter_max: 8000, inverter_temp: '', inverter_dc_temp: '',
    home: '', home_today: '',
    battery: '', battery_invert: false, battery_soc: '', battery_voltage: '', battery_current: '', battery_remaining: '', battery_capacity: '', battery_runtime: true,
    battery_pack1: '', battery_pack2: '', battery_pack_label: 'Packs', battery_extra: '', battery_extra_label: 'Extra',
    show_car: true, car: '', car_today: '',
    show_car2: false, car2: '', car2_today: '',
    show_heating: false, heating_blackout_dim: true, heating_flow: '', heating_return: '', heating_month: '',
    show_boiler: false, boiler: '',
    show_load2: false, load2: '', load2_today: ''
  };
  var NODES = ['heating', 'pv', 'car2', 'grid', 'ct', 'inverter', 'home', 'car', 'battery', 'boiler', 'load2'];
  var OPTIONAL = ['pv', 'ct', 'car', 'car2', 'heating', 'boiler', 'load2'];
  var ICON = {
    ct: 'mdi:current-ac', pv: 'mdi:solar-power-variant', grid: 'mdi:transmission-tower', inverter: 'mdi:sync', home: 'mdi:home-lightning-bolt',
    battery: 'mdi:battery-high', car: 'mdi:car-electric', car2: 'mdi:car-electric-outline', heating: 'mdi:water-boiler', boiler: 'mdi:water-pump', load2: 'mdi:power-plug'
  };
  var COL = {
    ct: '#4f8fe6', gridct: '#4f8fe6', pv: '#f4b400', grid: '#4f8fe6', inverter: '#9e9e9e', home: '#43a047', battery: '#ec6f8f',
    car: '#26a69a', car2: '#9ccc65', heating: '#ff7043', boiler: '#ffa726', load2: '#ab47bc'
  };

  // ---------------- geometry (viewBox W x 560) ----------------
  var H = 525, T = 44, M = 230, B = 410, R = 38, TXT = 62, IH = 55;
  var RC = 20, TXC = 40;
  function geom(Wv, ct, fs, l2) {
    var tx = Math.round(TXT * (fs || 1)), tc = Math.round(TXC * (fs || 1));
    var W = Wv, X = W === 500 ? [60, 250, 440] : [Math.round(W * 0.13), Math.round(W / 2), W - Math.round(W * 0.13)];
    var a = X[0], m = X[1], c = X[2], cx = Math.round((a + m) / 2);
    var g = {
      W: W,
      POS: {
        heating: [a, T], pv: [m, T], car2: [c, T],
        grid: [a, M], ct: [cx, M], inverter: [m, M], home: [c, M],
        car: [a, B], battery: [m, B], boiler: [c, B]
      },
      FLOWS: {
        pv:      'M' + m + ' ' + (T + R + tx) + ' L' + m + ' ' + (M - IH),
        grid:    'M' + (a + R) + ' ' + M + ' L' + (m - R) + ' ' + M,
        home:    'M' + (m + R) + ' ' + M + ' L' + (c - R) + ' ' + M,
        battery: 'M' + m + ' ' + (M + IH + tx) + ' L' + m + ' ' + (B - R),
        car:     'M' + a + ' ' + (M + R + tx + 14) + ' L' + a + ' ' + (B - R),
        car2:    'M' + c + ' ' + (M - R) + ' L' + c + ' ' + (T + R + tx),
        boiler:  'M' + c + ' ' + (M + R + tx) + ' L' + c + ' ' + (B - R)
      }
    };
    if (l2) {
      // boiler + extra load share the bottom-right slot, split below home
      var d = 46, cc = Math.min(c, W - R - 6 - d), bx = cc - d, lx = cc + d, yj = B - R - 16;
      g.POS.boiler = [bx, B]; g.POS.load2 = [lx, B];
      g.FLOWS.boiler = 'M' + c + ' ' + (M + R + tx) + ' L' + c + ' ' + yj + ' L' + bx + ' ' + yj + ' L' + bx + ' ' + (B - R);
      g.FLOWS.load2 = 'M' + c + ' ' + (M + R + tx) + ' L' + c + ' ' + yj + ' L' + lx + ' ' + yj + ' L' + lx + ' ' + (B - R);
    }
    if (ct) {
      g.FLOWS.gridct = 'M' + (a + R) + ' ' + M + ' L' + (cx - RC) + ' ' + M;
      g.FLOWS.grid = 'M' + (cx + RC) + ' ' + M + ' L' + (m - R) + ' ' + M;
      g.FLOWS.car = 'M' + cx + ' ' + (M + RC + tc) + ' L' + cx + ' ' + B + ' L' + (a + R) + ' ' + B;
    }
    return g;
  }

  var CSS = [
    ':host{display:block;height:100%}',
    'ha-card{padding:12px 8px 8px;overflow:hidden;box-sizing:border-box}',
    'ha-card.fill{height:100%;display:flex;flex-direction:column;justify-content:center}',
    '.wrap.fill{align-self:center;flex:1 1 0;min-height:0;height:auto;width:auto;max-width:100%;max-height:100%}',
    '.title{font-size:16px;font-weight:500;padding:0 8px 6px;color:var(--primary-text-color)}',
    '.wrap{position:relative;width:100%;aspect-ratio:var(--ar);container-type:inline-size;margin:0 auto}',
    '.wrap.fit{max-width:calc((100vh - var(--hfc-offset,110px)) * var(--arn))}',
    'svg{position:absolute;inset:0;width:100%;height:100%}',
    '.track{fill:none;stroke:var(--divider-color,#444);stroke-width:2;opacity:.6}',
    '.flow{fill:none;stroke-width:4;stroke-linecap:round;stroke-dasharray:1 13;animation:hfc-dash linear infinite;opacity:0;transition:opacity .4s}',
    '.flow.on{opacity:1}',
    '.flow.rev{animation-direction:reverse}',
    '@keyframes hfc-dash{to{stroke-dashoffset:-28}}',
    '.node{position:absolute;transform:translateX(-50%);margin-top:calc(-3.8% * var(--k));width:calc(7.6% * var(--k));cursor:pointer;display:flex;flex-direction:column;align-items:center;text-align:center}',
    '.c{width:100%;aspect-ratio:1;border-radius:50%;border:2.5px solid var(--nc);display:flex;flex-direction:column;align-items:center;justify-content:center;box-sizing:border-box;background:var(--card-background-color,#1c1c1c);transition:border-color .4s,box-shadow .4s}',
    '.node.active .c{box-shadow:0 0 14px -2px var(--nc)}',
    '.node.pv.idle{--nc:#6b6b6b !important}',
    '.node.pv.peak .c{background:radial-gradient(circle,rgba(244,180,0,.55) 0%,rgba(244,180,0,.2) 55%,var(--card-background-color,#1c1c1c) 72%);box-shadow:0 0 24px 2px var(--nc)}',
    '.node.dim{opacity:.45}',
    '.c ha-icon{--mdc-icon-size:clamp(16px,calc(5cqw * var(--k) / 2 * var(--fs)),calc(26px * var(--f) * var(--fs)));color:var(--nc)}',
    '.v{font-size:clamp(9px,calc(3cqw * var(--k) / 2 * var(--fs)),calc(14px * var(--f) * var(--fs)));font-weight:600;line-height:1.15;margin-top:2px;white-space:nowrap;color:var(--primary-text-color)}',
    '.n{font-size:clamp(9px,calc(2.8cqw * var(--k) / 2 * var(--fs)),calc(13px * var(--f) * var(--fs)));margin-top:5px;white-space:nowrap;color:var(--primary-text-color)}',
    '.s{font-size:clamp(8px,calc(2.5cqw * var(--k) / 2 * var(--fs)),calc(12px * var(--f) * var(--fs)));line-height:1.3;white-space:nowrap;color:var(--secondary-text-color)}',
    '.s b{color:var(--primary-text-color);font-weight:500}',
    '.warn{color:var(--warning-color,#ffa600)!important}',
    '.err{color:var(--error-color,#db4437)!important}',
    '.node.inverter{width:calc(8.8% * var(--k));margin-top:calc(-5.5% * var(--k))}',
    '.node.ct{width:calc(4.4% * var(--k));margin-top:calc(-2.2% * var(--k))}',
    '.ct .c{border-width:2px}',
    '.ct .c ha-icon{display:none}',
    '.ct .v{margin-top:0;font-size:clamp(7px,calc(2cqw * var(--k) / 2 * var(--fs)),calc(10px * var(--f) * var(--fs)))}',
    '.ct .s{margin-top:3px}',
    '.rt{font-size:clamp(10px,calc(3.4cqw * var(--k) / 2 * var(--fs)),calc(16px * var(--f) * var(--fs)));font-weight:700;line-height:1.25;margin-top:2px}',
    '.node.ct.active .c{box-shadow:0 0 10px -2px var(--nc)}',
    '.inverter .c{aspect-ratio:.8;border-radius:14%;border:2.5px solid var(--lc,#9e9e9e);position:relative;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(0,0,0,.15)),var(--card-background-color,#1c1c1c);justify-content:flex-start;padding-top:12%}',
    '.inverter .c:before{content:"";position:absolute;left:14%;right:14%;bottom:9%;height:6%;border-radius:4px;background:var(--divider-color,#444)}',
    '.inverter .c:after{content:"";position:absolute;left:14%;bottom:9%;height:6%;border-radius:4px;width:calc(var(--load,0) * .72%);background:var(--lc,#43a047);transition:width .6s}',
    '.inverter .c ha-icon{--mdc-icon-size:clamp(12px,calc(3.6cqw * var(--k) / 2 * var(--fs)),calc(20px * var(--f) * var(--fs)));color:var(--lc,#9e9e9e)}',
    '.inverter .v{margin-top:6%;padding:2px 7px;border-radius:4px;background:rgba(0,0,0,.45);font-variant-numeric:tabular-nums;color:#b9f6ca;letter-spacing:.5px}',
    '.grid .c{background:conic-gradient(from 180deg,var(--mc,#4f8fe6) 0 50%,var(--ic,#4f8fe6) 50% 100%) border-box;border-color:transparent;position:relative}',
    '.node.grid .c,.node.home .c{border-radius:20%}',
    '.node.grid{width:calc(10.2% * var(--k))}',
    '.node.grid .c{aspect-ratio:1.35;border-radius:16% / 22%}',
    '.grid .c:before{border-radius:13% / 18% !important}',
    '.grid .c:before{content:"";position:absolute;inset:4px;border-radius:16%;background:var(--card-background-color,#1c1c1c)}',
    '.grid .c:after{content:"";position:absolute;left:50%;top:0;bottom:0;width:1px;background:var(--card-background-color,#1c1c1c)}',
    '.grid .c>*{position:relative;z-index:1}',
    '.node.grid.active .c{box-shadow:none}',
    '.node.battery{width:calc(11% * var(--k))}',
    '.inverter .tc{position:absolute;top:6%;font-size:clamp(8px,calc(2.5cqw * var(--k) / 2 * var(--fs)),calc(12px * var(--f) * var(--fs)));line-height:1;color:var(--secondary-text-color);font-variant-numeric:tabular-nums}',
    '.inverter .tc.l{left:9%}',
    '.inverter .tc.r{right:9%}',
    '.invl{position:absolute;transform:none;text-align:left}',
    '.rtb{position:absolute;transform:translate(-50%,-100%);white-space:nowrap;text-align:center}',
    '.rtb .rt{margin-top:0}',
    '.battery .c{aspect-ratio:1.6;border-radius:12%;position:relative;display:grid;grid-template-columns:auto auto;grid-template-rows:auto auto;align-content:center;justify-content:center;column-gap:7%;background:linear-gradient(90deg,color-mix(in srgb,var(--nc) 30%,transparent) calc(var(--soc,0) * 1%),transparent 0),var(--card-background-color,#1c1c1c)}',
    '.battery .c:after{content:"";position:absolute;right:-5.5%;top:34%;width:4%;height:32%;border-radius:0 3px 3px 0;background:var(--nc)}',
    '.battery .c ha-icon{grid-row:1 / span 2;align-self:center}',
    '.battery .v{margin-top:0;text-align:left}',
    '.v2{font-size:clamp(8px,calc(2.5cqw * var(--k) / 2 * var(--fs)),calc(12px * var(--f) * var(--fs)));line-height:1.15;white-space:nowrap;color:var(--primary-text-color);opacity:.85;text-align:left}',
    '.v2:empty{display:none}',
    '.side .sa{position:relative;width:.8em;flex:none}',
    '.side .sa svg{position:absolute;inset:0;width:100%;height:100%}',
    '.side{display:flex;align-items:stretch;gap:.4em;position:absolute;transform:translateY(-50%);text-align:left;white-space:nowrap;font-size:clamp(8px,calc(2.5cqw * var(--k) / 2 * var(--fs)),calc(12px * var(--f) * var(--fs)));line-height:1.4;color:var(--secondary-text-color)}',
    '.side b{color:var(--primary-text-color);font-weight:600}',
    '.side .big{font-size:1.15em}',
    '.side.compact{font-size:clamp(7px,calc(2.2cqw * var(--k) / 2 * var(--fs)),calc(11px * var(--f) * var(--fs)));line-height:1.3}',
    '.side.compact .big{font-size:1.05em}'
  ].join('');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------------- card ----------------
  class HomeFlowCard extends HTMLElement {
    static getConfigElement() { return document.createElement('home-flow-card-editor'); }
    static getStubConfig(hass) {
      var cfg = {};
      if (!hass) return cfg;
      var ids = Object.keys(hass.states);
      var find = function (re) { for (var i = 0; i < ids.length; i++) if (re.test(ids[i])) return ids[i]; return ''; };
      cfg.grid = find(/^sensor\..*grid.*power$/);
      cfg.pv = find(/^sensor\..*(pv|solar).*power$/);
      cfg.battery = find(/^sensor\..*battery.*power$/);
      cfg.battery_soc = find(/^sensor\..*battery.*(soc|level|state_of_charge)$/);
      cfg.home = find(/^sensor\..*(load|consumption).*power$/);
      Object.keys(cfg).forEach(function (k) { if (!cfg[k]) delete cfg[k]; });
      return cfg;
    }
    setConfig(c) {
      if (!c) throw new Error('Invalid configuration');
      this._c = Object.assign({}, DEF, c);
      this._built = false;
      if (this._h) this._lang = lang(this._h, this._c.language);
      if (this._h) { this._build(); this._update(); }
    }
    getCardSize() { return 8; }
    getGridOptions() { return { columns: 'full', min_columns: 6 }; }
    set hass(h) {
      var l = lang(h, this._c && this._c.language);
      if (l !== this._lang) { this._lang = l; this._built = false; }
      this._h = h;
      if (!this._built) this._build();
      this._update();
    }
    _t(k) { return (I18N[this._lang || 'en'] || I18N.en)[k] || I18N.en[k] || k; }
    _shown(k) { return OPTIONAL.indexOf(k) < 0 || this._c['show_' + k] !== false; }
    _name(k) { return this._c['name_' + k] || this._t(k); }

    _build() {
      var self = this;
      var root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      var fill = !!(this._c.grid_options && typeof this._c.grid_options.rows === 'number');
      var Wv = fill && this._fillW ? this._fillW : (this._c.layout === 'wide' ? 1000 : 500);
      if (this._lastW !== Wv) { this._lastW = Wv; this._pvC = false; this._bswF = 0; this._bswC = 0; }
      var g = geom(Wv, this._shown('ct'), Number(this._c.font_scale) || 1, this._shown('load2')), FLOWS = g.FLOWS, POS = g.POS, W = g.W;
      // battery side panel: if there is not enough room to the right, shift the battery left a bit
      var bshift = 0, compact = false;
      if (this._shown('battery')) {
        // place battery + side panel between the EV charger and the boiler; side widths are measured after render
        var fsb = Number(this._c.font_scale) || 1, bsF = this._bswF || Math.round(150 * fsb), bsC = this._bswC || Math.round(70 * fsb);
        var spL = this._shown('car') ? POS.car[0] + R + 12 : 8, spR = (this._shown('boiler') ? POS.boiler[0] - R : W) - 10;
        var bm = POS.battery[0], BH = 55, BG = 8;
        var place = function (sw) {
          if (bm - BH >= spL && bm + BH + BG + sw <= spR) return bm;
          var blk = 2 * BH + BG + sw;
          return blk > spR - spL ? null : Math.round(Math.min(bm, spR - sw - BG - BH));
        };
        var pb = place(bsF);
        if (pb === null) { compact = true; pb = place(bsC); if (pb === null) pb = spL + BH; }
        bshift = bm - pb;
        // the battery line starts right under the inverter name, centred
        var iy0 = M + IH + (this._name('inverter') === '-' ? 3 : Math.round(27 * fsb));
        if (!bshift) FLOWS.battery = 'M' + bm + ' ' + iy0 + ' L' + bm + ' ' + (B - R);
        if (bshift) {
          var nb = pb, yb2 = B - R - 7;
          POS.battery = [nb, B];
          if (bshift > 0 && this._shown('ct') && FLOWS.car) {
            var cxp = POS.ct[0], yc = B - R - 16;
            FLOWS.car = 'M' + cxp + ' ' + (M + RC + Math.round(TXC * (Number(this._c.font_scale) || 1))) + ' L' + cxp + ' ' + yc + ' L' + POS.car[0] + ' ' + yc + ' L' + POS.car[0] + ' ' + (B - R);
          }
          FLOWS.battery = 'M' + bm + ' ' + iy0 + ' L' + bm + ' ' + yb2 + ' L' + nb + ' ' + yb2 + ' L' + nb + ' ' + (B - R);
        }
      }
      this._compactSide = !!compact;
      var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">';
      Object.keys(FLOWS).forEach(function (k) {
        if (!self._shown(k)) return;
        svg += '<path class="track" d="' + FLOWS[k] + '"/>';
        svg += '<path class="flow" id="f-' + k + '" d="' + FLOWS[k] + '" stroke="' + COL[k] + '"/>';
      });
      svg += '</svg>';
      var nodes = '';
      NODES.forEach(function (k) {
        if (!self._shown(k)) return;
        var x = POS[k][0] / W * 100, y = POS[k][1] / H * 100;
        nodes += '<div class="node ' + k + '" id="n-' + k + '" style="left:' + x + '%;top:' + y + '%;--nc:' + COL[k] + '">' +
          '<div class="c"><ha-icon icon="' + esc(self._c['icon_' + k] || ICON[k]) + '"></ha-icon>' + (k === 'inverter' ? '<div class="tc l" id="tl-inverter" title="AC"></div><div class="tc r" id="tr-inverter" title="DC"></div>' : '') + '<div class="v" id="v-' + k + '">—</div><div class="v2" id="v2-' + k + '"></div></div>' +
          (k === 'ct' || self._name(k) === '-' ? '' : '<div class="n">' + esc(self._name(k)) + '</div>') + '<div class="s" id="s-' + k + '"></div></div>';
      });
      nodes += '<div class="s invl" id="inv-load" style="left:' + ((POS.inverter[0] + 44 + 6) / W * 100) + '%;top:' + ((M + 5) / H * 100) + '%"></div>';
      if (self._shown('pv')) {
        var px0 = POS.pv[0] + R + 10, proom = (self._shown('car2') ? POS.car2[0] - R : W) - px0;
        nodes += '<div class="side' + (this._pvC || proom < 60 ? ' compact' : '') + '" id="side-pv" style="left:' + (px0 / W * 100) + '%;top:' + (POS.pv[1] / H * 100) + '%"></div>';
      }
      if (self._shown('battery')) {
        var bx = (POS.battery[0] + 55 + 8) / W * 100, by = POS.battery[1] / H * 100;
        nodes += '<div class="rtb" id="rt-battery" style="left:' + (POS.battery[0] / W * 100) + '%;top:' + ((B + R + 40) / H * 100) + '%"></div>';
        nodes += '<div class="side' + (compact ? ' compact' : '') + '" id="side-battery" style="left:' + bx + '%;top:' + by + '%"></div>';
      }
      root.innerHTML = '<style>' + CSS + '</style><ha-card' + (fill ? ' class="fill"' : '') + '>' +
        (this._c.title ? '<div class="title">' + esc(this._c.title) + '</div>' : '') +
        '<div class="wrap' + (this._c.fit_screen ? ' fit' : '') + (fill ? ' fill' : '') + '" style="--ar:' + W + '/' + H + ';--arn:' + (W / H).toFixed(4) + ';--k:' + (1000 / W) + ';--f:' + (W / 500).toFixed(2) + ';--fs:' + (Number(this._c.font_scale) || 1) + '">' + svg + nodes + '</div></ha-card>';
      this._r = root;
      this._built = true;
      this._fillMode = fill;
      this._W = W;
      if (!this._ro && window.ResizeObserver) { this._ro = new ResizeObserver(function () { self._fit(); }); this._ro.observe(this); }
      NODES.forEach(function (k) {
        var el = root.getElementById('n-' + k);
        if (el) el.addEventListener('click', function () { self._more(k); });
      });
    }

    _fit() {
      if (!this._fillMode) return;
      var r = this.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var ratio = (r.width - 16) / (r.height - 20);
      var W = Math.max(500, Math.min(1200, Math.round(H * ratio / 10) * 10));
      if (Math.abs(W - (this._fillW || 500)) >= 10) { this._fillW = W; this._build(); this._update(); }
    }

    _more(k) {
      var map = { ct: 'grid_current', pv: 'pv', grid: 'grid', inverter: 'inverter_power', home: 'home', battery: 'battery_soc', car: 'car', car2: 'car2', heating: 'heating_flow', boiler: 'boiler', load2: 'load2' };
      var e = this._c[map[k]];
      if (!e) return;
      var ev = new Event('hass-more-info', { bubbles: true, composed: true });
      ev.detail = { entityId: e };
      this.dispatchEvent(ev);
    }

    _st(id) { var s = this._h && this._c[id] && this._h.states[this._c[id]]; return s ? s.state : undefined; }
    _num(id) {
      var s = this._h && this._c[id] && this._h.states[this._c[id]];
      if (!s) return null;
      var v = parseFloat(s.state);
      if (isNaN(v)) return null;
      var u = (s.attributes.unit_of_measurement || '').toLowerCase();
      if (u === 'kw') v *= 1000;
      return v;
    }
    _fmtP(w) {
      if (w === null || w === undefined) return '—';
      return Math.abs(w) >= 1000 ? (w / 1000).toFixed(2) + ' kW' : Math.round(w) + ' W';
    }
    _fmt(id, d) { var v = this._num(id); return v === null ? '—' : v.toFixed(d === undefined ? 1 : d); }
    _el(id) { return this._r.getElementById(id); }
    // bottom-align the battery runtime with the lowest text of the other bottom-row nodes
    _alignRt() {
      var self = this;
      requestAnimationFrame(function () {
        var el = self._el('rt-battery'), wrap = self._r && self._r.querySelector('.wrap');
        if (!el || !wrap) return;
        var wr = wrap.getBoundingClientRect(); if (!wr.height) return;
        var u = (self._W || 500) / wr.width, again = false;
        // measured side panel widths -> rebuild once with the real numbers
        var sb = self._el('side-battery');
        if (sb) {
          var key = self._compactSide ? '_bswC' : '_bswF', w = Math.round(sb.getBoundingClientRect().width * u);
          if (w && (!self[key] || w > self[key] + 4 || w < self[key] - 25)) { self[key] = w; again = true; }
        }
        var sp = self._el('side-pv'), c2 = self._el('n-car2');
        if (sp && c2 && !self._pvC && sp.getBoundingClientRect().right > c2.querySelector('.c').getBoundingClientRect().left - 4) { self._pvC = true; again = true; }
        if (again && !self._reb) { self._reb = true; self._build(); self._update(); self._reb = false; return; }
        var bot = 0;
        ['car', 'boiler', 'load2'].forEach(function (k) { var n = self._el('n-' + k); if (n) bot = Math.max(bot, n.getBoundingClientRect().bottom); });
        var nb = self._el('n-battery'); if (nb) bot = Math.max(bot, nb.getBoundingClientRect().bottom + el.offsetHeight);
        if (bot) el.style.top = ((bot - wr.top) / wr.height * 100) + '%';
      });
    }
    _set(id, html) { var el = this._el(id); if (el && el.innerHTML !== html) el.innerHTML = html; }
    _cls(id, cls, on) { var el = this._el(id); if (el) el.classList.toggle(cls, !!on); }
    _prop(id, p, v) { var el = this._el(id); if (el) el.style.setProperty(p, v); }
    _flow(k, w, reverse, fixed) {
      var el = this._el('f-' + k);
      if (!el) return;
      var on = fixed || (w !== null && w !== undefined && Math.abs(w) > 15);
      el.classList.toggle('on', !!on);
      el.classList.toggle('rev', !!reverse);
      if (on) {
        var kw = fixed ? 0.4 : Math.abs(w) / 1000;
        el.style.animationDuration = Math.max(0.45, Math.min(4, 3 / (kw + 0.3))).toFixed(2) + 's';
      }
      this._cls('n-' + k, 'active', on);
    }
    _wh(id) {
      var s = this._h && this._c[id] && this._h.states[this._c[id]];
      if (!s) return null;
      var v = parseFloat(s.state); if (isNaN(v)) return null;
      var u = (s.attributes.unit_of_measurement || '').toLowerCase();
      return u === 'wh' ? v : u === 'mwh' ? v * 1e6 : v * 1000;
    }
    _dur(h) {
      var t = this._t.bind(this), m = Math.round(h * 60);
      if (m < 60) return m + ' ' + t('u_min');
      if (h < 24) return Math.floor(m / 60) + ' ' + t('u_h') + (m % 60 ? ' ' + (m % 60) + ' ' + t('u_min') : '');
      var hh = Math.round(h);
      if (hh < 168) return Math.floor(hh / 24) + ' ' + t('u_d') + (hh % 24 ? ' ' + (hh % 24) + ' ' + t('u_h') : '');
      var d = Math.round(h / 24);
      return Math.floor(d / 7) + ' ' + t('u_w') + (d % 7 ? ' ' + (d % 7) + ' ' + t('u_d') : '');
    }
    _runtime(b) {
      if (b === null || Math.abs(b) <= 15) return '';
      var rem = this._wh('battery_remaining');
      if (rem === null) return '';
      if (b > 0) { var hr = rem / b; return '<div class="rt" style="color:' + (hr < 2 ? '#e53935' : hr < 8 ? '#ffa726' : '#43a047') + '">≈ ' + this._dur(hr) + '</div>'; }
      var cap = this._wh('battery_capacity');
      if (cap === null || cap <= rem) return '';
      return '<div class="rt" style="color:#4f8fe6">' + this._t('to_full') + ' ' + this._dur((cap - rem) / -b) + '</div>';
    }
    _valU(id) {
      var s = this._h && this._c[id] && this._h.states[this._c[id]];
      if (!s) return '—';
      var v = parseFloat(s.state); if (isNaN(v)) return '—';
      var u = s.attributes.unit_of_measurement || '';
      var d = u === '%' || u === 'Ah' || u === 'W' ? 0 : 1;
      return v.toFixed(d) + (u === '%' ? '%' : (u ? ' ' + u : ''));
    }
    _today(id) { return this._c[id] ? this._t('today') + ' ' + this._fmt(id) + ' kWh' : ''; }

    _update() {
      if (!this._r) return;
      var c = this._c, t = this._t.bind(this);

      // PV
      if (this._shown('pv')) {
        var pv = this._num('pv');
        var pmax = Number(c.pv_max) || 0;
        this._set('v-pv', this._fmtP(pv));
        var parts = [];
        if (c.pv1) parts.push(esc(c.pv1_name) + ' <b>' + this._fmtP(this._num('pv1')) + '</b>');
        if (c.pv2) parts.push(esc(c.pv2_name) + ' <b>' + this._fmtP(this._num('pv2')) + '</b>');
        var sp = this._el('side-pv');
        if (sp) {
          var cmp = sp.classList.contains('compact');
          var ps = [];
          if (pmax > 0) ps.push('<b class="big">' + (pv === null ? '—' : Math.round(Math.max(0, pv) / pmax * 100) + '%') + '</b>');
          if (c.pv_today) ps.push(cmp ? '<b>' + this._fmt('pv_today') + ' kWh</b>' : t('today') + ' <b>' + this._fmt('pv_today') + ' kWh</b>');
          if (c.pv_month) ps.push(cmp ? '<b>' + this._fmt('pv_month') + ' kWh</b>' : t('month') + ' <b>' + this._fmt('pv_month') + ' kWh</b>');
          this._set('side-pv', '<div>' + ps.join('<br>') + '</div>');
          this._set('s-pv', parts.join(' · '));
        } else {
          var td = this._today('pv_today');
          this._set('s-pv', parts.join(' · ') + (td ? (parts.length ? '<br>' : '') + td : ''));
        }
        this._flow('pv', pv, false);
        this._cls('n-pv', 'idle', !(pv !== null && pv > 5));
        this._cls('n-pv', 'peak', pmax > 0 && pv !== null && pv >= pmax * 0.9);
      }

      // Grid: left half = house mains (blackout sensor), right half = inverter grid relay
      var g = this._num('grid');
      var blackout = this._st('blackout') === 'on';
      var conSt = this._st('grid_connected');
      var invCon = !blackout && (c.grid_connected ? conSt === 'on' : true);
      var cur = this._num('grid_current'), lim = this._num('grid_limit');
      var cls = '';
      if (cur !== null && lim) cls = cur > lim ? 'err' : (cur > lim * 0.9 ? 'warn' : '');
      var grey = '#6b6b6b';
      this._prop('n-grid', '--mc', blackout ? grey : COL.grid);
      this._prop('n-grid', '--ic', invCon ? COL.grid : grey);
      var mains = c.grid_mains ? this._num('grid_mains') : (c.ct_power ? this._num('ct_power') : g);
      this._set('v-grid', blackout ? t('blackout') : this._fmtP(mains));
      var gl = [];
      if ((c.grid_mains || c.grid_connected) && !invCon) gl.push(t('inv_short') + ' <span class="warn">' + t('disconnected') + '</span>');
      var l2 = '';
      if (c.grid_current && !this._shown('ct')) l2 += '<span class="' + cls + '">' + (cur === null ? '—' : cur.toFixed(1)) + (c.grid_limit ? ' / ' + (lim === null ? '—' : lim.toFixed(1)) : '') + ' A</span>';
      if (c.grid_voltage) l2 += (l2 ? ' · ' : '') + this._fmt('grid_voltage', 0) + ' V';
      if (l2 && gl.length && this._shown('ct') && (this._W || 500) >= 600) gl[0] += ' · ' + l2; else if (l2) gl.push(l2);
      if (c.grid_today) gl.push(t('import') + ' ' + this._fmt('grid_today') + ' kWh');
      this._set('s-grid', gl.join('<br>'));
      this._cls('n-grid', 'dim', blackout);
      this._flow('grid', invCon ? g : 0, g !== null && g < 0);

      // CT (between grid and the inverter / EV charger split)
      if (this._shown('ct')) {
        var ctp = c.ct_power ? this._num('ct_power') : ((invCon ? (g || 0) : 0) + (this._num('car') || 0));
        this._set('v-ct', cur === null ? '—' : '<span class="' + cls + '">' + cur.toFixed(1) + ' A</span>');
        this._set('s-ct', this._name('ct') === '-' ? '' : esc(this._name('ct')));
        this._cls('n-ct', 'dim', blackout);
        this._flow('gridct', blackout ? 0 : ctp, ctp !== null && ctp < 0);
      }

      // Inverter
      // load = explicit inverter_load sensor, otherwise the bigger of |inverter AC power| and |home load|
      // (in grid pass-through the converter power is small, but the load still goes through the inverter)
      var ipRaw = this._num('inverter_power'), hl = this._num('home'), imax = Number(c.inverter_max) || 8000;
      var ip = c.inverter_load ? this._num('inverter_load') : (ipRaw === null && hl === null ? null : Math.max(Math.abs(ipRaw || 0), Math.abs(hl || 0)));
      var load = ip === null ? null : Math.min(100, Math.abs(ip) / imax * 100);
      this._prop('n-inverter', '--load', load === null ? 0 : load);
      this._prop('n-inverter', '--lc', load === null ? '#9e9e9e' : (load >= 85 ? '#e53935' : load >= 60 ? '#ffa726' : '#43a047'));
      this._set('v-inverter', load === null ? '—' : Math.round(load) + '%');
      var is = (c.inverter_power || c.inverter_load || c.home) ? '<b>' + this._fmtP(ip === null ? null : Math.abs(ip)) + '</b> ' + t('of') + ' ' + (imax / 1000) + ' kW' : '';
      this._set('tl-inverter', c.inverter_temp ? this._fmt('inverter_temp', 0) + '°' : '');
      this._set('tr-inverter', c.inverter_dc_temp ? this._fmt('inverter_dc_temp', 0) + '°' : '');
      this._set('inv-load', is.replace('</b> ', '</b><br>'));
      this._set('s-inverter', '');

      // Home
      var h = this._num('home');
      this._set('v-home', this._fmtP(h));
      this._set('s-home', this._today('home_today'));
      this._flow('home', h, false);

      // Battery (default convention: negative = charging)
      var b = this._num('battery'), soc = this._num('battery_soc');
      if (b !== null && c.battery_invert) b = -b;
      this._prop('n-battery', '--soc', soc === null ? 0 : soc);
      var pvNow = this._num('pv');
      var bcol = soc === null ? COL.battery : (soc < 30 ? '#e53935' : soc < 50 ? '#fdd835' : '#43a047');
      if (b !== null && b < -15) bcol = (pvNow !== null && pvNow >= -b * 0.5) ? '#ff9800' : '#4f8fe6';
      this._prop('n-battery', '--nc', bcol);
      var fb = this._el('f-battery'); if (fb) fb.setAttribute('stroke', bcol);
      this._set('v2-battery', c.battery_voltage ? this._valU('battery_voltage') : '');
      var arrow = b === null ? '' : (b < -15 ? '▼' : b > 15 ? '▲' : '');
      var state = b === null ? '' : (arrow ? '<span style="color:' + bcol + '">' + arrow + '</span> ' : '') + this._fmtP(Math.abs(b));
      this._set('v-battery', soc === null ? '—' : Math.round(soc) + '%');
      var packs = [];
      var remTxt = c.battery_remaining ? t('remaining') + ' <b>' + this._valU('battery_remaining') + '</b>' : '';
      var rt = c.battery_runtime !== false ? this._runtime(b) : '';
      if (c.battery_pack1 || c.battery_pack2) packs.push(esc(c.battery_pack_label) + ' ' + [c.battery_pack1 ? this._valU('battery_pack1') : '', c.battery_pack2 ? this._valU('battery_pack2') : ''].filter(Boolean).join(' · '));
      if (c.battery_extra) packs.push(esc(c.battery_extra_label) + ' ' + this._fmtP(this._num('battery_extra')));
      // side panel (right of the battery): power, current, remaining, packs
      var side = [];
      if (b !== null) side.push('<b class="big">' + this._fmtP(Math.abs(b)) + '</b>');
      if (c.battery_current) { var bi = this._num('battery_current'); side.push('<b>' + (bi === null ? '—' : Math.abs(bi).toFixed(1)) + ' A</b>'); }
      if (remTxt) side.push('<b>' + this._valU('battery_remaining') + '</b>');
      packs.forEach(function (p) { side.push(p); });
      if (this._el('side-battery')) {
        var svgA = !arrow ? '' : '<div class="sa"><svg viewBox="0 0 12 40" preserveAspectRatio="none" style="color:' + bcol + '">' + (arrow === '▲'
          ? '<line x1="6" y1="40" x2="6" y2="9" stroke="currentColor" stroke-width="2.6"/><polygon points="0,11 6,0 12,11" fill="currentColor"/>'
          : '<line x1="6" y1="0" x2="6" y2="31" stroke="currentColor" stroke-width="2.6"/><polygon points="0,29 6,40 12,29" fill="currentColor"/>') + '</svg></div>';
        this._set('side-battery', svgA + '<div>' + side.join('<br>') + '</div>'); this._set('s-battery', ''); this._set('rt-battery', rt);
        this._alignRt();
      }
      else this._set('s-battery', [state].concat(side.slice(b !== null ? 1 : 0)).filter(Boolean).join(' · ') + rt);
      this._flow('battery', b, b !== null && b > 0);

      // EV chargers
      var self = this;
      ['car', 'car2', 'load2'].forEach(function (k) {
        if (!self._shown(k)) return;
        var p = self._num(k), st = self._st(k);
        var na = !c[k] || st === 'unavailable' || st === undefined;
        self._set('v-' + k, na ? t('na') : self._fmtP(p));
        self._set('s-' + k, self._today(k + '_today'));
        self._cls('n-' + k, 'dim', na);
        self._flow(k, na ? null : p, false);
      });

      // Heating (data only, no flow line)
      if (this._shown('heating')) {
        var wf = this._num('heating_flow'), wr = this._num('heating_return');
        this._cls('n-heating', 'dim', c.heating_blackout_dim !== false && blackout);
        this._set('v-heating', (wf === null ? '—' : wf.toFixed(0)) + '°');
        var hs = [];
        if (c.heating_return) hs.push(t('ret') + ' ' + (wr === null ? '—' : wr.toFixed(0)) + '°');
        if (c.heating_month) hs.push(t('month') + ' ' + this._fmt('heating_month', 0) + ' kWh');
        this._set('s-heating', hs.join('<br>'));
      }

      // Boiler (switch)
      if (this._shown('boiler')) {
        var bo = this._st('boiler');
        this._set('v-boiler', bo === 'on' ? t('on') : bo === 'off' ? t('off') : t('na'));
        this._cls('n-boiler', 'dim', bo !== 'on');
        this._flow('boiler', null, false, bo === 'on');
      }
    }
  }

  // ---------------- visual editor ----------------
  var ENT = function (domain) { return { entity: domain ? { domain: domain } : {} }; };
  var TXT_S = { text: {} };
  var BOOL_S = { boolean: {} };
  var ICON_S = { icon: {} };
  function node(key, extra, optional) {
    var s = [];
    if (optional) s.push({ name: 'show_' + key, selector: BOOL_S });
    s.push({ type: 'grid', name: '', schema: [{ name: 'name_' + key, selector: TXT_S }, { name: 'icon_' + key, selector: ICON_S }] });
    return { type: 'expandable', name: '', flatten: true, title_key: 'g_' + key, icon: ICON[key], schema: s.concat(extra) };
  }
  var SCHEMA = [
    { type: 'grid', name: '', schema: [
      { name: 'title', selector: TXT_S },
      { name: 'language', selector: { select: { mode: 'dropdown', options: [{ value: 'auto', label: 'Auto (HA)' }, { value: 'en', label: 'English' }, { value: 'uk', label: 'Українська' }] } } }
    ] },
    { type: 'grid', name: '', schema: [
      { name: 'layout', selector: { select: { mode: 'dropdown', options: [{ value: 'compact', label: 'Compact (portrait)' }, { value: 'wide', label: 'Wide (landscape, TV)' }] } } },
      { name: 'fit_screen', selector: BOOL_S },
      { name: 'font_scale', selector: { number: { min: 0.8, max: 1.6, step: 0.05, mode: 'slider' } } }
    ] },
    node('grid', [
      { name: 'grid', selector: ENT('sensor') },
      { name: 'grid_mains', selector: ENT('sensor') },
      { name: 'grid_connected', selector: ENT('binary_sensor') },
      { type: 'grid', name: '', schema: [{ name: 'grid_current', selector: ENT('sensor') }, { name: 'grid_limit', selector: ENT('sensor') }] },
      { name: 'grid_voltage', selector: ENT('sensor') },
      { name: 'grid_today', selector: ENT('sensor') },
      { name: 'blackout', selector: ENT('binary_sensor') }
    ]),
    node('ct', [
      { name: 'ct_power', selector: ENT('sensor') }
    ], true),
    node('pv', [
      { name: 'pv', selector: ENT('sensor') },
      { type: 'grid', name: '', schema: [{ name: 'pv1', selector: ENT('sensor') }, { name: 'pv1_name', selector: TXT_S }] },
      { type: 'grid', name: '', schema: [{ name: 'pv2', selector: ENT('sensor') }, { name: 'pv2_name', selector: TXT_S }] },
      { name: 'pv_today', selector: ENT('sensor') },
      { name: 'pv_month', selector: ENT('sensor') },
      { name: 'pv_max', selector: { number: { min: 0, max: 100000, step: 10, mode: 'box', unit_of_measurement: 'W' } } }
    ], true),
    node('inverter', [
      { name: 'inverter_power', selector: ENT('sensor') },
      { name: 'inverter_load', selector: ENT('sensor') },
      { name: 'inverter_max', selector: { number: { min: 500, max: 100000, step: 100, mode: 'box', unit_of_measurement: 'W' } } },
      { type: 'grid', name: '', schema: [{ name: 'inverter_temp', selector: ENT('sensor') }, { name: 'inverter_dc_temp', selector: ENT('sensor') }] }
    ]),
    node('home', [
      { name: 'home', selector: ENT('sensor') },
      { name: 'home_today', selector: ENT('sensor') }
    ]),
    node('battery', [
      { name: 'battery', selector: ENT('sensor') },
      { name: 'battery_invert', selector: BOOL_S },
      { name: 'battery_soc', selector: ENT('sensor') },
      { name: 'battery_voltage', selector: ENT('sensor') },
      { name: 'battery_current', selector: ENT('sensor') },
      { name: 'battery_remaining', selector: ENT('sensor') },
      { name: 'battery_capacity', selector: ENT('sensor') },
      { name: 'battery_runtime', selector: BOOL_S },
      { name: 'battery_pack_label', selector: TXT_S },
      { type: 'grid', name: '', schema: [{ name: 'battery_pack1', selector: ENT('sensor') }, { name: 'battery_pack2', selector: ENT('sensor') }] },
      { type: 'grid', name: '', schema: [{ name: 'battery_extra', selector: ENT('sensor') }, { name: 'battery_extra_label', selector: TXT_S }] }
    ]),
    node('car', [
      { name: 'car', selector: ENT('sensor') },
      { name: 'car_today', selector: ENT('sensor') }
    ], true),
    node('car2', [
      { name: 'car2', selector: ENT('sensor') },
      { name: 'car2_today', selector: ENT('sensor') }
    ], true),
    node('heating', [
      { name: 'heating_blackout_dim', selector: BOOL_S },
      { name: 'heating_flow', selector: ENT('sensor') },
      { name: 'heating_return', selector: ENT('sensor') },
      { name: 'heating_month', selector: ENT('sensor') }
    ], true),
    node('boiler', [
      { name: 'boiler', selector: { entity: { domain: ['switch', 'input_boolean', 'binary_sensor'] } } }
    ], true),
    node('load2', [
      { name: 'load2', selector: ENT('sensor') },
      { name: 'load2_today', selector: ENT('sensor') }
    ], true)
  ];

  function localizeSchema(schema, t) {
    return schema.map(function (s) {
      var o = Object.assign({}, s);
      if (o.title_key) { o.title = t(o.title_key); delete o.title_key; }
      if (o.schema) o.schema = localizeSchema(o.schema, t);
      return o;
    });
  }

  class HomeFlowCardEditor extends HTMLElement {
    setConfig(c) { this._config = Object.assign({}, c || {}); this._render(); }
    set hass(h) { this._hass = h; this._render(); }
    _t(k) { var l = lang(this._hass, this._config && this._config.language); return (I18N[l] || I18N.en)[k] || I18N.en[k] || k; }
    _label(name) {
      if (/^name_/.test(name)) return this._t('e_name');
      if (/^icon_/.test(name)) return this._t('e_icon');
      if (/^show_/.test(name)) return this._t('e_show');
      if (name === 'car2') return this._t('e_car');
      if (name === 'car2_today') return this._t('e_car_today');
      return this._t('e_' + name);
    }
    _render() {
      if (!this._hass || !this._config) return;
      var self = this;
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.computeLabel = function (s) { return self._label(s.name); };
        this._form.addEventListener('value-changed', function (e) {
          var v = e.detail.value || {};
          var out = { type: self._config.type || 'custom:home-flow-card' };
          Object.keys(v).forEach(function (k) {
            if (k === 'type' || v[k] === undefined || v[k] === null || v[k] === '') return;
            if (DEF[k] !== undefined && v[k] === DEF[k]) return;
            out[k] = v[k];
          });
          self._config = out;
          self.dispatchEvent(new CustomEvent('config-changed', { detail: { config: out }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      this._form.hass = this._hass;
      this._form.schema = localizeSchema(SCHEMA, this._t.bind(this));
      this._form.data = Object.assign({}, DEF, this._config);
    }
  }

  if (!customElements.get('home-flow-card')) customElements.define('home-flow-card', HomeFlowCard);
  if (!customElements.get('home-flow-card-editor')) customElements.define('home-flow-card-editor', HomeFlowCardEditor);
  window.customCards = window.customCards || [];
  if (!window.customCards.find(function (c) { return c.type === 'home-flow-card'; }))
    window.customCards.push({
      type: 'home-flow-card', name: 'Home Flow Card', preview: true,
      description: 'Animated energy flow: grid, CT, PV, inverter load, battery, home, EV chargers, heating, boiler, extra load',
      documentationURL: 'https://github.com/rurenkov/home-flow-card'
    });
  console.info('%c HOME-FLOW-CARD %c v' + VERSION + ' ', 'color:#fff;background:#43a047;font-weight:700', 'color:#43a047;background:#222');
})();
