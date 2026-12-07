/* =========================================================
   Winter Emergency Hub — app.js
   Vanilla JS. No build step, no dependencies.
   APIs: Open-Meteo forecast + geocoding (free, keyless)
   ========================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     0. Constants & tiny helpers
     --------------------------------------------------------- */
  var FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
  var GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search";
  var OVERPASS_URLS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter"
  ];
  var DEFAULT_PLACE = {
    name: "Minneapolis", admin1: "Minnesota", country: "United States",
    latitude: 44.97997, longitude: -93.26384
  };

  var LS = {
    unit: "weh.unit",
    lang: "weh.lang",
    region: "weh.region",
    reduceMotion: "weh.reduceMotion",
    place: "weh.place",
    checklist: "weh.checklist",
    customChecklist: "weh.customChecklist",
    kit: "weh.kit",
    contacts: "weh.contacts"
  };

  var EU_CODES = [
    "DE","FR","IT","ES","NL","BE","SE","NO","FI","DK","PL","AT","CH","CZ","IE","PT","GR","HU","RO","BG","SK","SI","HR","EE","LV","LT","LU","IS"
  ];

  function normalizeRegionCode(code) {
    var c = String(code || "").toUpperCase().trim();
    if (!c) return null;
    if (c === "UK") c = "GB";
    if (window.WEH_REGIONS && window.WEH_REGIONS[c]) return c;
    if (EU_CODES.indexOf(c) !== -1) return "EU";
    return null;
  }

  function inferRegionFromTimezone() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (/^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Beijing)/i.test(tz)) return "CN";
      if (/^Asia\/Hong_Kong/i.test(tz)) return "HK";
      if (/^Asia\/Taipei/i.test(tz)) return "TW";
      if (/^Asia\/Tokyo/i.test(tz)) return "JP";
      if (/^Asia\/Seoul/i.test(tz)) return "KR";
      if (/^Europe\/London/i.test(tz)) return "GB";
      if (/^Europe\//i.test(tz)) return "EU";
      if (/^Australia\//i.test(tz)) return "AU";
      if (/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Montreal|St_Johns)/i.test(tz)) return "CA";
      if (/^America\//i.test(tz)) return "US";
    } catch (e) {}
    return state.lang === "zh" ? "CN" : "US";
  }

  function currentRegion() {
    var regs = window.WEH_REGIONS || {};
    return regs[state.region] || regs.US;
  }

  function regionDisplayName(reg) {
    if (!reg) return "";
    return state.lang === "zh" ? reg.nameZh : reg.nameEn;
  }

  function populateRegionSelect() {
    if (!els.regionSelect || !window.WEH_REGIONS) return;
    var regs = window.WEH_REGIONS;
    var order = ["CN", "US", "CA", "GB", "EU", "JP", "KR", "HK", "TW", "AU"];
    els.regionSelect.innerHTML = order.map(function (code) {
      var r = regs[code];
      if (!r) return "";
      var label = state.lang === "zh" ? (r.nameZh + " (" + r.flag + ")") : (r.nameEn + " (" + r.flag + ")");
      return '<option value="' + code + '">' + escapeHtml(label) + "</option>";
    }).join("");
    els.regionSelect.value = state.region;
  }

  function renderRegionalContacts() {
    if (!els.regionalContacts) return;
    var reg = currentRegion();
    if (!reg) return;
    els.regionalContacts.innerHTML = reg.cards.map(function (c) {
      var kicker = state.lang === "zh" ? c.kZh : c.kEn;
      var desc = state.lang === "zh" ? c.dZh : c.dEn;
      return '<a class="contact-card' + (c.emergency ? " contact-emergency" : "") + '" href="tel:' + escapeHtml(c.tel) + '">' +
        '<span class="contact-kicker">' + escapeHtml(kicker) + "</span>" +
        '<span class="contact-number">' + escapeHtml(c.num) + "</span>" +
        '<span class="contact-desc">' + escapeHtml(desc) + "</span>" +
      "</a>";
    }).join("");
  }

  function applyRegion(rerenderAll) {
    var reg = currentRegion();
    if (!reg) return;
    populateRegionSelect();
    if (els.regionSourceTag) {
      els.regionSourceTag.textContent = state.regionAuto ? tr().regionAutoTag : tr().regionManualTag;
    }
    if (els.headerSosBtn && els.headerSosNum) {
      els.headerSosBtn.href = "tel:" + reg.sosTel;
      els.headerSosNum.textContent = reg.sos;
      els.headerSosBtn.setAttribute("aria-label",
        (state.lang === "zh" ? "拨打紧急救援电话 " : "Emergency call ") + reg.sos);
    }
    if (els.placeRegionPill) {
      els.placeRegionPill.textContent = regionDisplayName(reg) + " · " + reg.flag;
      els.placeRegionPill.hidden = false;
    }
    renderRegionalContacts();
    if (rerenderAll) {
      renderWarmingCenters();
    }
  }

  function setRegion(code, isAuto, announce) {
    var norm = normalizeRegionCode(code) || "US";
    state.region = norm;
    state.regionAuto = !!isAuto;
    if (!isAuto) store(LS.region, norm);
    applyRegion(true);
    if (announce) {
      var reg = currentRegion();
      showToast(tr().toastRegionChanged(regionDisplayName(reg), reg.sos));
    }
  }

  function detectRegionByIP() {
    fetch("https://get.geojs.io/v1/ip/geo.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (geo) {
        if (!geo || !geo.country_code) return;
        var norm = normalizeRegionCode(geo.country_code);
        if (!norm) return;
        if (!store(LS.region) && state.regionAuto && !state.userPickedPlace) {
          setRegion(norm, true, false);
        }
        if (!store(LS.place) && !state.userPickedPlace && geo.latitude && geo.longitude && geo.city) {
          state.place = {
            name: geo.city,
            admin1: geo.region || "",
            country: geo.country || "",
            countryCode: geo.country_code,
            latitude: parseFloat(geo.latitude),
            longitude: parseFloat(geo.longitude)
          };
          loadWeather();
          loadWarmingCenters();
        }
      })
      .catch(function () { /* silent fallback to timezone region */ });
  }

  function tr() {
    var dict = window.WEH_I18N || {};
    return dict[state.lang] || dict.en || {};
  }

  function applyStaticI18n() {
    var d = tr();
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    if (d.pageTitle) document.title = d.pageTitle;
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (d[k] != null) el.textContent = d[k];
    });
    $$("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (d[k] != null) el.innerHTML = d[k];
    });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      if (d[k] != null) el.setAttribute("placeholder", d[k]);
    });
    $$("[data-i18n-title]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-title");
      if (d[k] != null) {
        el.setAttribute("title", d[k]);
        el.setAttribute("aria-label", d[k]);
      }
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (d[k] != null) el.setAttribute("aria-label", d[k]);
    });
    if (els.stripRiskBadge && els.stripRiskLabel && d.riskLevels) {
      var rk = els.stripRiskBadge.getAttribute("data-risk") || "normal";
      if (d.riskLevels[rk]) els.stripRiskLabel.textContent = d.riskLevels[rk];
    }
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function store(key, value) {
    try {
      if (value === undefined) {
        var raw = window.localStorage.getItem(key);
        return raw === null ? null : JSON.parse(raw);
      }
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* Private mode / file:// restrictions — app still works, just no persistence. */
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }

  /* ---------------------------------------------------------
     1. Units
     --------------------------------------------------------- */
  var state = {
    unit: "C",
    lang: "en",
    region: "US",
    regionAuto: true,
    userPickedPlace: false,
    place: null,
    data: null,
    alerts: [],
    lastKit: null,
    warmingPlaces: null,
    warmingStatus: "idle"
  };

  function cToF(c) { return c * 9 / 5 + 32; }
  function kmhToMph(v) { return v * 0.621371; }
  function mmToIn(v) { return v / 25.4; }
  function cmToIn(v) { return v / 2.54; }

  // Temperature in the active unit, rounded
  function temp(c) {
    if (c === null || c === undefined || isNaN(c)) return "—";
    var v = state.unit === "F" ? cToF(c) : c;
    return String(Math.round(v));
  }
  function tempWithUnit(c) { return temp(c) + "°" + state.unit; }

  function speed(kmh) {
    if (kmh === null || kmh === undefined || isNaN(kmh)) return { value: "—", unit: "km/h" };
    return state.unit === "F"
      ? { value: String(Math.round(kmhToMph(kmh))), unit: "mph" }
      : { value: String(Math.round(kmh)), unit: "km/h" };
  }

  function precip(mm) {
    if (mm === null || mm === undefined || isNaN(mm)) return "—";
    return state.unit === "F"
      ? (mmToIn(mm).toFixed(2) + " in")
      : (mm.toFixed(1) + " mm");
  }

  function snow(cm) {
    if (cm === null || cm === undefined || isNaN(cm)) return "—";
    if (cm <= 0) return state.unit === "F" ? "0 in" : "0 cm";
    return state.unit === "F"
      ? (cmToIn(cm).toFixed(1) + " in")
      : (cm.toFixed(1) + " cm");
  }

  /* ---------------------------------------------------------
     2. Weather codes → icon + label
     --------------------------------------------------------- */
  function weatherInfo(code) {
    var icons = {
      0: "i-sun", 1: "i-sun", 2: "i-cloud-sun", 3: "i-cloud",
      45: "i-fog", 48: "i-fog",
      51: "i-rain", 53: "i-rain", 55: "i-rain",
      56: "i-ice", 57: "i-ice",
      61: "i-rain", 63: "i-rain", 65: "i-rain",
      66: "i-ice", 67: "i-ice",
      71: "i-snowfall", 73: "i-snowfall", 75: "i-snowfall", 77: "i-snowfall",
      80: "i-rain", 81: "i-rain", 82: "i-rain",
      85: "i-snowfall", 86: "i-snowfall",
      95: "i-thunder", 96: "i-thunder", 99: "i-thunder"
    };
    var wmo = tr().wmo || {};
    return {
      icon: icons[code] || "i-cloud",
      label: wmo[code] || wmo.fallback || "Unsettled"
    };
  }

  function iconSvg(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }

  function isSnowCode(code) {
    return [71, 73, 75, 77, 85, 86].indexOf(code) !== -1;
  }
  function isIceCode(code) {
    return [56, 57, 66, 67].indexOf(code) !== -1;
  }

  /* ---------------------------------------------------------
     3. Wind chill (NWS formula, °C in / km/h in)
     --------------------------------------------------------- */
  function windChillC(tC, vKmh) {
    if (tC > 10 || vKmh < 4.8) return null;
    var v = Math.pow(vKmh, 0.16);
    return 13.12 + 0.6215 * tC - 11.37 * v + 0.3965 * tC * v;
  }

  function feelsLike(c) {
    var wc = windChillC(c.temperature_2m, c.wind_speed_10m);
    return wc === null ? c.apparent_temperature : wc;
  }

  /* ---------------------------------------------------------
     4. City search (geocoding)
     --------------------------------------------------------- */
  var els = {};
  var suggestState = { items: [], active: -1, timer: null, ctrl: null };

  function placeLabel(p) {
    var bits = [p.name];
    if (p.admin1 && p.admin1 !== p.name) bits.push(p.admin1);
    if (p.country) bits.push(p.country);
    return bits.join(", ");
  }

  function shortPlace(p) {
    if (!p) return "—";
    var name = p.isCurrentLocation ? (tr().currentLocationName || p.name) : p.name;
    var bits = [name];
    if (p.admin1) bits.push(p.admin1);
    return bits.join(", ");
  }

  function renderSuggestions(list, query) {
    var box = els.suggestions;
    box.innerHTML = "";
    suggestState.items = list;
    suggestState.active = -1;

    if (!list.length) {
      var li = document.createElement("li");
      li.className = "sug-empty";
      li.textContent = tr().noMatchFor(query);
      box.appendChild(li);
      box.hidden = false;
      els.cityInput.setAttribute("aria-expanded", "true");
      return;
    }

    list.forEach(function (p, i) {
      var li = document.createElement("li");
      li.setAttribute("role", "option");
      li.setAttribute("id", "sug-" + i);
      li.dataset.index = String(i);
      li.innerHTML =
        '<span class="sug-pin">' + iconSvg("i-pin") + "</span>" +
        "<span><strong>" + escapeHtml(p.name) + "</strong>" +
        (p.admin1 ? ' <small>' + escapeHtml(p.admin1) + "</small>" : "") +
        (p.country ? ' <small>· ' + escapeHtml(p.country) + "</small>" : "") +
        "</span>";
      li.addEventListener("mousedown", function (ev) {
        ev.preventDefault();
        pickPlace(p);
      });
      box.appendChild(li);
    });

    box.hidden = false;
    els.cityInput.setAttribute("aria-expanded", "true");
  }

  function closeSuggestions() {
    els.suggestions.hidden = true;
    els.suggestions.innerHTML = "";
    els.cityInput.setAttribute("aria-expanded", "false");
    suggestState.items = [];
    suggestState.active = -1;
  }

  function moveActive(delta) {
    if (!suggestState.items.length) return;
    var items = $$("li", els.suggestions);
    suggestState.active = clamp(suggestState.active + delta, 0, items.length - 1);
    items.forEach(function (li, i) {
      li.classList.toggle("active", i === suggestState.active);
      if (i === suggestState.active) {
        li.scrollIntoView({ block: "nearest" });
        els.cityInput.setAttribute("aria-activedescendant", "sug-" + i);
      }
    });
  }

  function geocode(query, signal) {
    var langParam = state.lang === "zh" ? "zh" : "en";
    var url = GEOCODE_URL + "?name=" + encodeURIComponent(query) +
      "&count=6&language=" + langParam + "&format=json";
    return fetch(url, signal ? { signal: signal } : undefined).then(function (r) {
      if (!r.ok) throw new Error("Geocoding failed (" + r.status + ")");
      return r.json();
    }).then(function (json) {
      return (json.results || []).map(function (r) {
        return {
          name: r.name,
          admin1: r.admin1 || "",
          country: r.country || "",
          countryCode: r.country_code || "",
          latitude: r.latitude,
          longitude: r.longitude,
          timezone: r.timezone || ""
        };
      });
    });
  }

  function pickPlace(p) {
    closeSuggestions();
    els.cityInput.value = "";
    els.cityInput.blur();
    state.userPickedPlace = true;
    state.place = p;
    store(LS.place, p);
    if (p.countryCode) {
      var detected = normalizeRegionCode(p.countryCode);
      if (detected) setRegion(detected, true, false);
    }
    loadWeather();
    loadWarmingCenters();
  }

  function handleSearch() {
    var q = els.cityInput.value.trim();
    if (q.length < 2) {
      els.cityInput.focus();
      showToast(tr().toastTypeTwo);
      return;
    }
    if (suggestState.items.length && suggestState.active >= 0) {
      pickPlace(suggestState.items[suggestState.active]);
      return;
    }
    if (suggestState.items.length) {
      pickPlace(suggestState.items[0]);
      return;
    }
    setBusy(true);
    geocode(q).then(function (list) {
      setBusy(false);
      if (!list.length) {
        showToast(tr().toastNoCity(q));
        return;
      }
      pickPlace(list[0]);
    }).catch(function (err) {
      setBusy(false);
      showToast(tr().toastSearchFailed);
      console.error(err);
    });
  }

  function setBusy(busy) {
    els.searchBtn.disabled = busy;
    els.searchBtn.textContent = busy ? tr().searchingBtn : tr().searchBtn;
  }

  /* ---------------------------------------------------------
     5. Weather fetch + render
     --------------------------------------------------------- */
  var weatherCtrl = null;
  var weatherSeq = 0;

  function buildForecastUrl(p) {
    var params = [
      "latitude=" + p.latitude,
      "longitude=" + p.longitude,
      "current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,snowfall,weather_code,cloud_cover,wind_speed_10m,wind_gusts_10m,wind_direction_10m",
      "hourly=temperature_2m,apparent_temperature,precipitation_probability,snowfall,weather_code,wind_speed_10m,wind_gusts_10m",
      "daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,snowfall_sum,wind_gusts_10m_max,uv_index_max",
      "timezone=auto",
      "forecast_days=3"
    ];
    return FORECAST_URL + "?" + params.join("&");
  }

  function loadWeather() {
    if (!state.place) state.place = DEFAULT_PLACE;

    if (weatherCtrl) weatherCtrl.abort();
    weatherCtrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
    var seq = ++weatherSeq;

    els.refreshBtn.classList.add("spinning");
    els.nowCondition.textContent = tr().loadingText;
    if (!state.data) {
      els.alertRegion.innerHTML =
        '<div class="alert-loading"><span class="spinner" aria-hidden="true"></span>' +
        " " + escapeHtml(tr().alertLoading) + "</div>";
    }

    fetch(buildForecastUrl(state.place), weatherCtrl ? { signal: weatherCtrl.signal } : undefined)
      .then(function (r) {
        if (!r.ok) throw new Error("Weather service returned " + r.status);
        return r.json();
      })
      .then(function (json) {
        if (seq !== weatherSeq) return;
        if (json.error) throw new Error(json.reason || "Weather service error");
        state.data = json;
        renderWeather(json);
        renderAlerts(computeAlerts(json));
        els.refreshBtn.classList.remove("spinning");
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") return;
        if (seq !== weatherSeq) return;
        els.refreshBtn.classList.remove("spinning");
        console.error(err);
        els.alertRegion.innerHTML =
          '<div class="alert alert--warning"><div class="alert-icon">' + iconSvg("i-alert") + "</div>" +
          '<div class="alert-body"><div class="alert-title">' + escapeHtml(tr().weatherErrorTitle) + "</div>" +
          '<p class="alert-detail">' + escapeHtml(err.message || "Network error") +
          escapeHtml(tr().weatherErrorTail) + "</p></div></div>";
        els.nowCondition.textContent = tr().weatherUnavailable;
        els.nowTemp.textContent = "—";
        state.data = null;
        resetLiveStrip();
      });
  }

  function resetLiveStrip() {
    if (!els.stripTemp) return;
    var labels = tr().riskLevels || { normal: "Normal" };
    els.stripRiskBadge.setAttribute("data-risk", "normal");
    els.stripRiskLabel.textContent = labels.normal || "Normal";
    els.stripTemp.textContent = "—";
    els.stripFeels.textContent = "—";
    els.stripPrecip.textContent = "—";
    els.stripWind.textContent = "—";
    if (els.stripSparkline) els.stripSparkline.innerHTML = "";
  }

  function currentHourIndex(d) {
    var key = d.current && d.current.time ? d.current.time.slice(0, 13) : "";
    var times = d.hourly.time;
    for (var i = 0; i < times.length; i++) {
      if (times[i].slice(0, 13) === key) return i;
    }
    // Fallback: first hour that is not in the past relative to the string clock
    var nowHour = key || times[0].slice(0, 13);
    for (var j = 0; j < times.length; j++) {
      if (times[j].slice(0, 13) >= nowHour) return j;
    }
    return 0;
  }

  function renderWeather(d) {
    var c = d.current;
    var start = currentHourIndex(d);
    var hours = [];
    for (var i = start; i < Math.min(start + 24, d.hourly.time.length); i++) {
      hours.push({
        time: d.hourly.time[i],
        temp: d.hourly.temperature_2m[i],
        code: d.hourly.weather_code[i],
        pop: d.hourly.precipitation_probability ? d.hourly.precipitation_probability[i] : null,
        snow: d.hourly.snowfall[i],
        wind: d.hourly.wind_speed_10m[i],
        gust: d.hourly.wind_gusts_10m[i]
      });
    }

    /* --- Header / place --- */
    els.nowPlace.textContent = shortPlace(state.place);
    els.nowUpdated.textContent = tr().updatedPrefix + c.time.slice(11, 16) + tr().localSuffix;
    syncQuickCities();

    /* --- Big current card --- */
    var info = weatherInfo(c.weather_code);
    els.nowIcon.innerHTML = iconSvg(info.icon);
    els.nowTemp.textContent = temp(c.temperature_2m);
    els.nowUnit.textContent = "°" + state.unit;
    els.nowCondition.textContent = info.label;
    var d0 = d.daily;
    els.nowRange.textContent = tr().todayRange(
      tempWithUnit(d0.temperature_2m_max[0]),
      tempWithUnit(d0.temperature_2m_min[0]),
      snow(d0.snowfall_sum[0])
    );

    /* --- Metrics --- */
    var fl = feelsLike(c);
    els.mFeels.innerHTML = tempWithUnit(fl) +
      (windChillC(c.temperature_2m, c.wind_speed_10m) !== null
        ? ' <small>' + escapeHtml(tr().windChillSub) + "</small>"
        : ' <small>' + escapeHtml(tr().feelsLikeSub) + "</small>");

    var w = speed(c.wind_speed_10m);
    els.mWind.innerHTML = w.value + " <small>" + w.unit + " " + compass(c.wind_direction_10m) + "</small>";

    var g = speed(c.wind_gusts_10m);
    els.mGust.innerHTML = g.value + " <small>" + g.unit + "</small>";

    els.mSnow.innerHTML = snow(c.snowfall);
    els.mPrecip.innerHTML = precip(c.precipitation);
    els.mHumidity.innerHTML = Math.round(c.relative_humidity_2m) + " <small>%</small>";
    els.mSun.innerHTML = d0.sunrise[0].slice(11, 16) + " <small>/ " + d0.sunset[0].slice(11, 16) + "</small>";
    els.mUV.innerHTML = d0.uv_index_max && d0.uv_index_max[0] != null
      ? String(Math.round(d0.uv_index_max[0])) + " <small>" + escapeHtml(tr().of11) + "</small>"
      : "—";

    /* --- Hourly strip --- */
    var track = els.hourlyTrack;
    track.innerHTML = "";
    hours.forEach(function (h, idx) {
      var hi = weatherInfo(h.code);
      var card = document.createElement("div");
      card.className = "hour" +
        (idx === 0 ? " is-now" : "") +
        (isSnowCode(h.code) ? " is-snow" : "");
      card.innerHTML =
        '<span class="hour-time">' + (idx === 0 ? escapeHtml(tr().nowLabel) : hourLabel(h.time)) + "</span>" +
        '<span class="hour-icon">' + iconSvg(hi.icon) + "</span>" +
        '<span class="hour-temp">' + tempWithUnit(h.temp) + "</span>" +
        '<span class="hour-pop' + (h.pop >= 20 ? "" : " empty") + '">' +
          iconSvg("i-drop") + (h.pop >= 20 ? h.pop + "%" : "0%") +
        "</span>" +
        '<span class="visually-hidden">' + escapeHtml(hi.label) + "</span>";
      card.title = hourLabel(h.time) + " · " + hi.label + " · " + tempWithUnit(h.temp);
      track.appendChild(card);
    });

    renderChart(hours);
    els.hourlySummary.textContent = summarize(hours);
    renderLiveStrip(d, hours, computeAlerts(d));
  }

  function renderLiveStrip(d, hours, alerts) {
    if (!els.stripTemp || !d || !d.current) return;
    var c = d.current;
    var fl = feelsLike(c);
    var w = speed(c.wind_speed_10m);

    var risk = "normal";
    for (var i = 0; i < (alerts || []).length; i++) {
      if (alerts[i].level === "severe") { risk = "emergency"; break; }
      if (alerts[i].level === "warning") risk = "alert";
      else if (alerts[i].level === "advisory" && risk === "normal") risk = "caution";
    }

    var labels = tr().riskLevels || { normal: "Normal", caution: "Caution", alert: "Alert", emergency: "Emergency" };
    els.stripRiskBadge.setAttribute("data-risk", risk);
    els.stripRiskLabel.textContent = labels[risk] || risk;

    els.stripTemp.textContent = tempWithUnit(c.temperature_2m);
    els.stripFeels.textContent = tempWithUnit(fl);
    els.stripPrecip.textContent = (c.snowfall && c.snowfall > 0) ? snow(c.snowfall) : precip(c.precipitation);
    els.stripWind.textContent = w.value + " " + w.unit + " " + compass(c.wind_direction_10m);

    if (els.stripSparkline && hours && hours.length) {
      var vals = hours.map(function (h) { return state.unit === "F" ? cToF(h.temp) : h.temp; });
      var min = Math.min.apply(null, vals);
      var max = Math.max.apply(null, vals);
      var span = max - min || 1;
      var W = 120, H = 30, pad = 4;
      var xStep = W / Math.max(vals.length - 1, 1);
      var line = vals.map(function (v, idx) {
        var x = idx * xStep;
        var y = pad + (H - pad * 2) * (1 - (v - min) / span);
        return (idx === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
      }).join(" ");
      var strokeMap = { normal: "#16A34A", caution: "#EAB308", alert: "#F97316", emergency: "#DC2626" };
      var stroke = strokeMap[risk] || "var(--color-accent)";
      els.stripSparkline.innerHTML =
        '<path d="' + line + '" fill="none" stroke="' + stroke + '" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>';
    }
  }

  function setMotionOff(off, announce) {
    var isOff = !!off;
    document.documentElement.setAttribute("data-motion", isOff ? "off" : "on");
    store(LS.reduceMotion, isOff);
    if (els.motionToggleBtn) {
      els.motionToggleBtn.setAttribute("aria-pressed", isOff ? "true" : "false");
    }
    if (announce) {
      showToast(isOff ? tr().motionOnLabel : tr().motionOffLabel);
    }
  }

  function compass(deg) {
    if (deg == null) return "";
    var dirs = tr().compassDirs || ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return dirs[Math.round(deg / 45) % 8];
  }

  function hourLabel(iso) {
    var h = parseInt(iso.slice(11, 13), 10);
    if (state.lang === "zh") return h + "时";
    var suffix = h < 12 ? "AM" : "PM";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + " " + suffix;
  }

  function summarize(hours) {
    if (!hours.length) return "";
    var min = Infinity, minAt = 0, maxGust = 0, snowHours = 0, maxPop = 0;
    hours.forEach(function (h, i) {
      if (h.temp < min) { min = h.temp; minAt = i; }
      if (h.gust > maxGust) maxGust = h.gust;
      if (h.snow > 0) snowHours++;
      if (h.pop != null && h.pop > maxPop) maxPop = h.pop;
    });
    return tr().summaryParts(
      tempWithUnit(min),
      hourLabel(hours[minAt].time),
      speed(maxGust).value,
      speed(maxGust).unit,
      snowHours,
      maxPop
    );
  }

  function renderChart(hours) {
    var svg = els.hourlyChart;
    if (!hours.length) { svg.innerHTML = ""; return; }

    var vals = hours.map(function (h) { return state.unit === "F" ? cToF(h.temp) : h.temp; });
    var minC = Math.min.apply(null, hours.map(function (h) { return h.temp; }));
    var min = Math.min.apply(null, vals);
    var max = Math.max.apply(null, vals);
    var span = max - min || 1;
    var W = 480, H = 86, padT = 18, padB = 12;
    var xStep = W / Math.max(hours.length - 1, 1);

    var pts = vals.map(function (v, i) {
      var x = i * xStep;
      var y = padT + (H - padT - padB) * (1 - (v - min) / span);
      return [x, y];
    });

    var line = pts.map(function (p, i) {
      return (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1);
    }).join(" ");

    var area = line + " L" + W.toFixed(1) + " " + H + " L0 " + H + " Z";

    svg.innerHTML =
      '<defs><linearGradient id="gTemp" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="var(--color-accent)" stop-opacity="0.28"/>' +
        '<stop offset="100%" stop-color="var(--color-accent)" stop-opacity="0.02"/>' +
      "</linearGradient></defs>" +
      '<path d="' + area + '" fill="url(#gTemp)"/>' +
      '<path d="' + line + '" fill="none" stroke="var(--color-accent)" stroke-width="2.2" ' +
        'stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' +
      pts.map(function (p, i) {
        if (i % 6 !== 0 && i !== pts.length - 1) return "";
        return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) +
          '" r="2.8" fill="var(--color-card)" stroke="var(--color-accent)" stroke-width="1.8" vector-effect="non-scaling-stroke"/>';
      }).join("");

    svg.setAttribute("aria-label",
      tr().chartAria(tempWithUnit(hours[0].temp), tempWithUnit(minC)));
  }

  /* ---------------------------------------------------------
     5b. Offline Wind Chill & Frostbite Estimator
     --------------------------------------------------------- */
  function renderWindChill() {
    if (!els.wcTempRange || !els.wcWindRange) return;
    var tC = parseFloat(els.wcTempRange.value);
    var vKmh = parseFloat(els.wcWindRange.value);
    var wc = windChillC(tC, vKmh);
    var eff = wc === null ? tC : wc;
    var sp = speed(vKmh);
    var d = tr();

    els.wcTempVal.textContent = tempWithUnit(tC);
    els.wcWindVal.textContent = sp.value + " " + sp.unit;
    els.wcFeelsVal.textContent = tempWithUnit(eff);

    var risk = "safe", badge = d.wcSafe, timeText = d.wcSafeTime;
    if (eff <= -40) {
      risk = "severe"; badge = d.wcCritical; timeText = d.wcCriticalTime;
    } else if (eff <= -28) {
      risk = "severe"; badge = d.wcSevere; timeText = d.wcSevereTime;
    } else if (eff <= -18) {
      risk = "warn"; badge = d.wcWarn; timeText = d.wcWarnTime;
    } else if (eff <= -10) {
      risk = "caution"; badge = d.wcCaution; timeText = d.wcCautionTime;
    }

    els.wcResultCard.setAttribute("data-risk", risk);
    els.wcRiskBadge.textContent = badge;
    els.wcFrostTime.textContent = timeText;
  }

  function syncWindChillFromWeather() {
    if (!state.data || !state.data.current || !els.wcTempRange) return;
    var c = state.data.current;
    els.wcTempRange.value = String(clamp(Math.round(c.temperature_2m), -40, 10));
    els.wcWindRange.value = String(clamp(Math.round(c.wind_speed_10m || 0), 0, 100));
    renderWindChill();
    showToast(tr().toastSyncedWeather);
  }

  /* ---------------------------------------------------------
     6. Severe weather alerts
     --------------------------------------------------------- */
  function computeAlerts(d) {
    var c = d.current;
    var start = currentHourIndex(d);
    var n6 = d.hourly.time.slice(start, start + 6);
    var snow6 = 0, gust6 = 0, iceHours = 0, wind6 = 0;

    for (var i = start; i < Math.min(start + 6, d.hourly.time.length); i++) {
      snow6 += d.hourly.snowfall[i] || 0;
      gust6 = Math.max(gust6, d.hourly.wind_gusts_10m[i] || 0);
      wind6 = Math.max(wind6, d.hourly.wind_speed_10m[i] || 0);
      if (isIceCode(d.hourly.weather_code[i])) iceHours++;
    }

    var wc = windChillC(c.temperature_2m, c.wind_speed_10m);
    var fl = wc === null ? c.apparent_temperature : wc;
    var gust = c.wind_gusts_10m || 0;
    var alerts = [];

    var at = tr().alertsText;

    /* Extreme cold — NWS wind chill thresholds */
    if (fl <= -28) {
      alerts.push({ level: "severe", title: at.extremeColdTitle, detail: at.extremeColdDetail(tempWithUnit(fl)) });
    } else if (fl <= -18) {
      alerts.push({ level: "warning", title: at.dangerColdTitle, detail: at.dangerColdDetail(tempWithUnit(fl)) });
    } else if (fl <= -10) {
      alerts.push({ level: "advisory", title: at.coldAdvTitle, detail: at.coldAdvDetail(tempWithUnit(fl)) });
    }

    /* Blizzard / heavy snow */
    if (snow6 >= 8 && gust6 >= 45) {
      alerts.push({ level: "severe", title: at.blizzardTitle, detail: at.blizzardDetail(snow(snow6), speed(gust6).value, speed(gust6).unit) });
    } else if (snow6 >= 4 && gust6 >= 35) {
      alerts.push({ level: "warning", title: at.blowingSnowTitle, detail: at.blowingSnowDetail(snow(snow6), speed(gust6).value, speed(gust6).unit) });
    } else if (snow6 >= 5) {
      alerts.push({ level: "advisory", title: at.heavySnowTitle, detail: at.heavySnowDetail(snow(snow6)) });
    }

    /* High wind */
    if (gust >= 90) {
      alerts.push({ level: "severe", title: at.highWindSevTitle, detail: at.highWindSevDetail(speed(gust).value, speed(gust).unit) });
    } else if (gust >= 70) {
      alerts.push({ level: "warning", title: at.highWindWarnTitle, detail: at.highWindWarnDetail(speed(gust).value, speed(gust).unit) });
    } else if (gust >= 55) {
      alerts.push({ level: "advisory", title: at.windAdvTitle, detail: at.windAdvDetail(speed(gust).value, speed(gust).unit) });
    }

    /* Ice */
    if (iceHours >= 2) {
      alerts.push({ level: "warning", title: at.iceTitle, detail: at.iceDetail(iceHours) });
    }

    /* Freezing temperatures + rain = black ice */
    if (!iceHours && c.rain > 0 && c.temperature_2m <= 1) {
      alerts.push({ level: "advisory", title: at.blackIceTitle, detail: at.blackIceDetail(tempWithUnit(c.temperature_2m)) });
    }

    return alerts;
  }

  function renderAlerts(alerts) {
    state.alerts = alerts;
    var region = els.alertRegion;
    var d = tr();
    var tags = d.alertTags;

    if (!alerts.length) {
      var c = state.data.current;
      var condLabel = weatherInfo(c.weather_code).label;
      if (state.lang === "en") condLabel = condLabel.toLowerCase();
      region.innerHTML =
        '<div class="alert-stack"><div class="alert alert--clear">' +
          '<div class="alert-icon">' + iconSvg("i-shield") + "</div>" +
          '<div class="alert-body">' +
            '<div class="alert-title">' + escapeHtml(d.alertAllClearTitle) + ' <span class="alert-tag">' + escapeHtml(tags.clear) + "</span></div>" +
            '<p class="alert-detail">' + escapeHtml(d.alertAllClearDetail(
              shortPlace(state.place), condLabel, tempWithUnit(c.temperature_2m),
              speed(c.wind_speed_10m).value, speed(c.wind_speed_10m).unit
            )) + "</p>" +
          "</div>" +
        "</div></div>";
      return;
    }

    var order = { severe: 0, warning: 1, advisory: 2 };
    alerts.sort(function (a, b) { return order[a.level] - order[b.level]; });

    region.innerHTML = '<div class="alert-stack">' + alerts.map(function (a) {
      var tag = tags[a.level] || a.level;
      var icon = a.level === "severe" ? "i-alert" : a.level === "warning" ? "i-alert" : "i-wind";
      return '<div class="alert alert--' + a.level + '">' +
        '<div class="alert-icon">' + iconSvg(icon) + "</div>" +
        '<div class="alert-body">' +
          '<div class="alert-title">' + escapeHtml(a.title) + ' <span class="alert-tag">' + escapeHtml(tag) + "</span></div>" +
          '<p class="alert-detail">' + escapeHtml(a.detail) + "</p>" +
        "</div>" +
      "</div>";
    }).join("") + "</div>";
  }

  /* ---------------------------------------------------------
     7. Storm prep checklist
     --------------------------------------------------------- */
  var CHECKLIST = [
    {
      id: "heat", title: "Heat & home", icon: "i-home",
      items: [
        { id: "heat-furnace", t: "Service the heating system", n: "Book a technician before the storm — waitlists spike the day it hits." },
        { id: "heat-drafts", t: "Seal drafts on windows and doors", n: "Weatherstripping and rolled towels keep a warm room actually warm." },
        { id: "heat-shutoff", t: "Learn where your water shut-off valve is", n: "You need it fast if a pipe bursts." },
        { id: "heat-drip", t: "Plan to drip faucets in a hard freeze", n: "A pencil-thin stream relieves pressure. Open cabinet doors under sinks." },
        { id: "heat-roof", t: "Clear gutters and check for ice dams", n: "Ice dams force meltwater into walls and ceilings." },
        { id: "heat-branches", t: "Trim branches over the roof and power lines", n: "Ice-loaded limbs are the top cause of outage-caused damage." }
      ]
    },
    {
      id: "power", title: "Power & light", icon: "i-sun",
      items: [
        { id: "power-charge", t: "Charge phones, laptops and power banks", n: "Top everything to 100% the day before." },
        { id: "power-flashlights", t: "Test flashlights and headlamps", n: "Headlamps keep your hands free. Skip candles — fire risk." },
        { id: "power-batteries", t: "Stock spare batteries", n: "Match the sizes your flashlights and radio actually use." },
        { id: "power-radio", t: "Set up a battery or hand-crank radio", n: "NOAA Weather Radio or a local AM station for official updates." },
        { id: "power-gas", t: "Fill the car's gas tank", n: "Gas pumps need electricity. Half a tank minimum." },
        { id: "power-heatplan", t: "Agree on a safe backup heat plan", n: "Never run a grill, camp stove or generator indoors — carbon monoxide kills." }
      ]
    },
    {
      id: "water", title: "Water & food", icon: "i-drop",
      items: [
        { id: "water-store", t: "Fill water: 1 gallon per person per day, 3 days", n: "That's drinking, cooking and basic hygiene." },
        { id: "water-tub", t: "Fill the bathtub for flushing water", n: "Only if your water supply is at risk. Label it clearly." },
        { id: "water-food", t: "Stock 3 days of no-cook food", n: "Canned meals, peanut butter, granola, crackers, shelf-stable milk." },
        { id: "water-fridge", t: "Turn the fridge and freezer colder now", n: "A full freezer holds temperature about 48 hours. Keep doors shut." },
        { id: "water-opener", t: "Find the manual can opener", n: "And paper plates, so you don't waste water washing up." }
      ]
    },
    {
      id: "health", title: "Health & medication", icon: "i-heart",
      items: [
        { id: "health-rx", t: "Refill prescriptions — 7 days on hand", n: "Pharmacies close and deliveries stop in a blizzard." },
        { id: "health-kit", t: "Check the first aid kit", n: "Bandages, antiseptic, pain relievers, thermometer." },
        { id: "health-neighbors", t: "Check on neighbors who live alone", n: "One call before the storm prevents most cold-weather tragedies." },
        { id: "health-info", t: "Write down conditions and allergies", n: "One card per person, in a wallet or taped inside a cabinet." }
      ]
    },
    {
      id: "travel", title: "Vehicle & travel", icon: "i-wind",
      items: [
        { id: "travel-kit", t: "Pack the car kit", n: "Blanket, shovel, scraper, sand or cat litter, snacks, water." },
        { id: "travel-charger", t: "Put a phone charger and warm layers in the car", n: "If you're stranded, the engine may be your only heat." },
        { id: "travel-check", t: "Check tires, antifreeze and wiper fluid", n: "Winter-rated fluid, and tread you trust." },
        { id: "travel-plan", t: "Decide now to skip travel in the worst window", n: "If you must go, tell someone your route and arrival time." }
      ]
    },
    {
      id: "comms", title: "Communication & documents", icon: "i-phone",
      items: [
        { id: "comms-numbers", t: "Save emergency and outage numbers", n: "Add them to Contacts below — they stay on this device." },
        { id: "comms-docs", t: "Waterproof bag for IDs and insurance", n: "Plus prescriptions and a copy of your lease or deed." },
        { id: "comms-plan", t: "Set a family check-in plan", n: "Pick an out-of-area contact — local lines jam first." },
        { id: "comms-alerts", t: "Sign up for local emergency alerts", n: "County alert system plus Wireless Emergency Alerts on your phone." }
      ]
    }
  ];

  var checklistState = {};
  var customItems = [];
  var checklistFilter = "all";

  function activeChecklist() {
    var base = tr().checklist || CHECKLIST;
    if (!customItems.length) return base;
    return [{
      id: "custom",
      title: tr().customGroupTitle,
      icon: "i-plus",
      isCustom: true,
      items: customItems.map(function (it) { return { id: it.id, t: it.t, n: "" }; })
    }].concat(base);
  }

  function applyChecklistFilter() {
    var visibleCount = 0;
    $$(".check-group", els.checklistList).forEach(function (group) {
      var groupVisible = 0;
      $$(".check-item", group).forEach(function (item) {
        var cb = $('input[data-item]', item);
        var checked = cb && cb.checked;
        var show = checklistFilter === "all" ||
          (checklistFilter === "todo" && !checked) ||
          (checklistFilter === "done" && checked);
        item.classList.toggle("is-hidden", !show);
        if (show) { groupVisible++; visibleCount++; }
      });
      group.classList.toggle("is-empty", groupVisible === 0);
    });

    var emptyEl = $(".checklist-empty-msg", els.checklistList);
    if (visibleCount === 0) {
      if (!emptyEl) {
        emptyEl = document.createElement("p");
        emptyEl.className = "checklist-empty-msg";
        els.checklistList.appendChild(emptyEl);
      }
      emptyEl.textContent = checklistFilter === "done" ? tr().emptyDone : tr().emptyTodo;
    } else if (emptyEl) {
      emptyEl.remove();
    }
  }

  function checklistTotal() {
    return activeChecklist().reduce(function (n, g) { return n + g.items.length; }, 0);
  }

  function renderChecklist() {
    var host = els.checklistList;
    host.innerHTML = activeChecklist().map(function (g) {
      var done = g.items.filter(function (it) { return checklistState[it.id]; }).length;
      return '<div class="check-group" data-group="' + g.id + '">' +
        "<h3>" + iconSvg(g.icon) + escapeHtml(g.title) +
          ' <span class="count" data-count="' + g.id + '">' + done + "/" + g.items.length + "</span></h3>" +
        '<div class="check-items">' +
        g.items.map(function (it) {
          var checked = !!checklistState[it.id];
          return '<label class="check-item">' +
            '<input type="checkbox" data-item="' + it.id + '"' + (checked ? " checked" : "") + " />" +
            '<span class="check-box" aria-hidden="true">' + iconSvg("i-check") + "</span>" +
            '<span class="check-text"><strong>' + escapeHtml(it.t) + "</strong>" +
              (it.n ? "<small>" + escapeHtml(it.n) + "</small>" : "") + "</span>" +
            (g.isCustom ? '<button type="button" class="check-remove" data-remove-custom="' + it.id +
              '" aria-label="' + escapeHtml(tr().removeItemAria) + '">×</button>' : "") +
          "</label>";
        }).join("") +
        "</div></div>";
    }).join("");

    updateProgress();
    applyChecklistFilter();
  }

  function updateProgress() {
    var list = activeChecklist();
    var total = checklistTotal();
    var done = 0;
    list.forEach(function (g) {
      var gd = 0;
      g.items.forEach(function (it) { if (checklistState[it.id]) { done++; gd++; } });
      var badge = $('[data-count="' + g.id + '"]', els.checklistList);
      if (badge) badge.textContent = gd + "/" + g.items.length;
    });

    var pct = total ? Math.round((done / total) * 100) : 0;
    els.progressFill.style.width = pct + "%";
    els.progressFill.classList.toggle("done", pct === 100);
    els.progressText.textContent = tr().progressCount(done, total);
    els.progressPct.textContent = pct + "%";
    els.progressBar.setAttribute("aria-valuenow", String(pct));

    var notes = tr().progressNotes;
    var noteIdx = pct === 0 ? 0 : pct < 30 ? 1 : pct < 60 ? 2 : pct < 90 ? 3 : pct < 100 ? 4 : 5;
    els.progressNote.textContent = notes[noteIdx];
  }

  function onChecklistChange(e) {
    var input = e.target;
    if (!input || input.type !== "checkbox" || !input.dataset.item) return;
    checklistState[input.dataset.item] = input.checked;
    if (!input.checked) delete checklistState[input.dataset.item];
    store(LS.checklist, checklistState);
    updateProgress();
    applyChecklistFilter();
  }

  function resetChecklist() {
    var any = Object.keys(checklistState).length > 0;
    if (!any) { showToast(tr().toastNothingReset); return; }
    if (!window.confirm(tr().confirmReset)) return;
    checklistState = {};
    store(LS.checklist, {});
    $$('input[data-item]', els.checklistList).forEach(function (i) { i.checked = false; });
    updateProgress();
    applyChecklistFilter();
    showToast(tr().toastResetDone);
  }

  /* ---------------------------------------------------------
     8. Emergency kit builder
     --------------------------------------------------------- */
  function buildKit(people, opts) {
    if (tr().buildKitGroups) return tr().buildKitGroups(people, opts);
    var gal = people * 3;
    var liters = Math.round(gal * 3.785);
    var groups = [];

    groups.push({
      title: "Water & food", icon: "i-drop",
      items: [
        { name: "Drinking water", detail: "<b>" + gal + " gallons (" + liters + " L)</b> — 1 gal per person per day × 3 days" },
        { name: "Shelf-stable food", detail: "<b>" + (people * 3) + " person-days</b> — canned meals, peanut butter, granola, crackers" },
        { name: "Manual can opener", detail: "1 — the electric one is useless in an outage" },
        { name: "Warm drinks", detail: "Instant soup, cocoa, tea, electrolyte packets" },
        { name: "Disposable plates & utensils", detail: "Saves washing water when supply is low" }
      ]
    });

    groups.push({
      title: "Warmth & shelter", icon: "i-home",
      items: [
        { name: "Blankets", detail: "<b>" + (people * 2) + " wool or fleece blankets</b> — 2 per person" },
        { name: "Sleeping bags", detail: "<b>" + people + "</b> — rated for below freezing if you have them" },
        { name: "Thermal base layers", detail: "<b>" + (people * 2) + " sets</b> — dry layers beat thick ones" },
        { name: "Hats, gloves, wool socks", detail: "<b>" + (people * 2) + " pairs of socks</b>, one hat and glove set per person" },
        { name: "Emergency blankets", detail: "<b>" + (people * 2) + " mylar blankets</b> — they fold to pocket size" },
        { name: "Warm-room supplies", detail: "Plastic sheeting and duct tape to seal off one room" },
        { name: "Hand warmers", detail: "1 box (about 40 pairs)" }
      ]
    });

    groups.push({
      title: "Power & light", icon: "i-sun",
      items: [
        { name: "Flashlights or headlamps", detail: "<b>" + (people + 1) + "</b> — one per person plus one spare" },
        { name: "Batteries", detail: "2 spare sets for every battery-powered device" },
        { name: "Power banks", detail: "<b>" + people + "</b>, charged to 100% before the storm" },
        { name: "Battery or hand-crank radio", detail: "1 — NOAA weather band if possible" },
        { name: "Carbon monoxide detector", detail: "1 per level, battery tested — non-negotiable with any backup heat" },
        { name: "Extension cords", detail: "2 heavy-duty cords for generators kept outdoors only" }
      ]
    });

    groups.push({
      title: "Health & safety", icon: "i-heart",
      items: [
        { name: "First aid kit", detail: "1 stocked kit — bandages, antiseptic, gauze, tape, scissors" },
        { name: "Prescription medication", detail: "<b>7-day supply</b> per person, plus a written list of dosages" },
        { name: "Over-the-counter medicine", detail: "Pain and fever relievers, antihistamine, anti-diarrheal" },
        { name: "Thermometer", detail: "1 — digital, with spare batteries" },
        { name: "N95 or dust masks", detail: "<b>" + (people * 2) + "</b> — for clearing snow or ash" },
        { name: "Ice melt or sand", detail: "1 bag for steps, walkways and the car" },
        { name: "Fire extinguisher", detail: "1 per floor, checked within the last year" }
      ]
    });

    if (opts.elderly) {
      groups.push({
        title: "Extra for older adults", icon: "i-heart",
        items: [
          { name: "Medication buffer", detail: "<b>7–14 day supply</b> of every prescription, rotated before expiry" },
          { name: "Spare glasses & hearing aids", detail: "Plus a full pack of hearing aid batteries" },
          { name: "Mobility equipment", detail: "Cane, walker or wheelchair kept inside — plus a spare pair of shoes" },
          { name: "Power-dependent equipment plan", detail: "Backup for oxygen, nebulizer or lift chairs; register with the utility's medical list" },
          { name: "Large-print contact card", detail: "Emergency numbers and medical info in 18pt type" },
          { name: "Check-in buddy", detail: "One named person who calls twice daily during the storm" }
        ]
      });
    }

    if (opts.children) {
      groups.push({
        title: "Extra for children", icon: "i-heart",
        items: [
          { name: "Diapers & wipes", detail: "<b>3-day supply</b> — size up if they're between sizes" },
          { name: "Formula or baby food", detail: "<b>3 days</b>, plus bottles, and water for mixing" },
          { name: "Child-sized cold gear", detail: "Insulated boots, snow pants, mittens, warm hat" },
          { name: "Comfort items", detail: "Favorite toy, blanket, books, cards — outages are scary for kids" },
          { name: "Child-safe light", detail: "A plug-in rechargeable night light or kid flashlight" },
          { name: "Emergency card", detail: "School and daycare numbers, allergies, guardian contacts" }
        ]
      });
    }

    if (opts.pets) {
      groups.push({
        title: "Extra for pets", icon: "i-heart",
        items: [
          { name: "Pet food & water", detail: "<b>3-day supply</b>, plus bowls and a manual can opener for wet food" },
          { name: "Leash, harness & carrier", detail: "One per pet — carriers stay by the door in a storm" },
          { name: "Pet medication & records", detail: "Vaccination records matter if you need a shelter" },
          { name: "Litter or waste bags", detail: "3-day supply; pets may refuse to go outside in deep snow" },
          { name: "Current photo", detail: "A recent photo on your phone, for lost-pet posters" }
        ]
      });
    }

    if (opts.medical) {
      groups.push({
        title: "Extra for medical needs", icon: "i-heart",
        items: [
          { name: "Insulated medication case", detail: "Cool pack and case for insulin or temperature-sensitive drugs" },
          { name: "Backup power for devices", detail: "Spare CPAP battery, charged; know the manual alternative" },
          { name: "Medical summary sheet", detail: "Diagnoses, medications, dosages, allergies, doctor and pharmacy numbers" },
          { name: "Utility medical registry", detail: "Ask your power company to flag the address as life-support dependent" },
          { name: "Spare supplies", detail: "Catheters, ostomy supplies, test strips — 7 days minimum" }
        ]
      });
    }

    groups.push({
      title: "Communication & documents", icon: "i-phone",
      items: [
        { name: "Waterproof document bag", detail: "IDs, insurance, prescriptions, deed or lease" },
        { name: "Emergency contact card", detail: "<b>" + people + "</b> — one per person, plus one in the car" },
        { name: "Cash", detail: "$100–200 in small bills — card readers die with the power" },
        { name: "Written family plan", detail: "Meeting place, out-of-area contact, utility outage number" },
        { name: "Paper map", detail: "1 local map — phones die before roads reopen" }
      ]
    });

    groups.push({
      title: "Vehicle kit", icon: "i-wind",
      items: [
        { name: "Winter car kit", detail: "Blanket, shovel, scraper, jumper cables, sand or cat litter" },
        { name: "Car snacks & water", detail: "3-day supply that survives freezing — hard candy, nuts, jerky" },
        { name: "Phone charger", detail: "12V cable plus a charged power bank in the glovebox" },
        { name: "Reflective vest & flashlight", detail: "Visible if you're outside the car on a dark shoulder" }
      ]
    });

    return groups;
  }

  function kitMetaText(people, opts) {
    return tr().kitMeta(people, opts);
  }

  function renderKit(groups, people, opts, scrollTo) {
    state.lastKit = { groups: groups, people: people, opts: opts };

    els.kitTitle.textContent = tr().kitResultTitle;
    els.kitMeta.textContent = kitMetaText(people, opts);

    els.kitList.innerHTML = groups.map(function (g) {
      return '<div class="kit-group">' +
        "<h4>" + iconSvg(g.icon) + escapeHtml(g.title) + "</h4>" +
        "<ul>" + g.items.map(function (it) {
          return "<li><span><b>" + escapeHtml(it.name) + "</b> — " + it.detail + "</span></li>";
        }).join("") + "</ul>" +
      "</div>";
    }).join("");

    els.kitEmpty.hidden = true;
    els.kitResult.hidden = false;

    if (scrollTo !== false && window.matchMedia && window.matchMedia("(max-width: 1000px)").matches) {
      els.kitResult.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function kitToText() {
    if (!state.lastKit) return "";
    var lines = [tr().kitCopyHeader + kitMetaText(state.lastKit.people, state.lastKit.opts), ""];
    state.lastKit.groups.forEach(function (g) {
      lines.push(g.title.toUpperCase());
      g.items.forEach(function (it) {
        var detail = it.detail.replace(/<[^>]+>/g, "");
        lines.push("  [ ] " + it.name + " — " + detail);
      });
      lines.push("");
    });
    lines.push(tr().kitCopyFooter);
    return lines.join("\n");
  }

  function copyKit() {
    var text = kitToText();
    if (!text) return;

    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      showToast(ok ? tr().toastCopied : tr().toastCopyFail);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(tr().toastCopied);
      }).catch(fallback);
    } else {
      fallback();
    }
  }

  function printKit() {
    if (!state.lastKit) { showToast(tr().toastBuildFirst); return; }
    document.body.classList.add("print-kit");
    var cleanup = function () { document.body.classList.remove("print-kit"); };
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1500);
  }

  function addCustomItem(text) {
    var clean = text.trim();
    if (!clean) return;
    customItems.unshift({ id: "custom-" + Date.now(), t: clean });
    store(LS.customChecklist, customItems);
    renderChecklist();
    showToast(tr().toastCustomAdded);
  }

  function removeCustomItem(id) {
    customItems = customItems.filter(function (it) { return it.id !== id; });
    delete checklistState[id];
    store(LS.customChecklist, customItems);
    store(LS.checklist, checklistState);
    renderChecklist();
    showToast(tr().toastCustomRemoved);
  }

  function onKitSubmit(e) {
    e.preventDefault();
    var people = clamp(parseInt(els.householdSize.value, 10) || 1, 1, 12);
    els.householdSize.value = String(people);
    var opts = {
      elderly: els.optElderly.checked,
      children: els.optChildren.checked,
      pets: els.optPets.checked,
      medical: els.optMedical.checked
    };
    store(LS.kit, { people: people, opts: opts });
    renderKit(buildKit(people, opts), people, opts);
    showToast(tr().toastKitBuilt(people));
  }

  function stepSize(delta) {
    var v = clamp((parseInt(els.householdSize.value, 10) || 1) + delta, 1, 12);
    els.householdSize.value = String(v);
    syncStepper();
  }

  function syncStepper() {
    var v = parseInt(els.householdSize.value, 10) || 1;
    els.sizeDown.disabled = v <= 1;
    els.sizeUp.disabled = v >= 12;
  }

  /* ---------------------------------------------------------
     9. Contacts (local, saved)
     --------------------------------------------------------- */
  function sanitizeTel(phone) {
    return String(phone || "").replace(/[^0-9+*#]/g, "");
  }

  function syncContactCallButtons() {
    var emTel = sanitizeTel(els.emPhone.value);
    if (emTel.length >= 3) {
      els.emCallBtn.href = "tel:" + emTel;
      els.emCallBtn.hidden = false;
    } else {
      els.emCallBtn.hidden = true;
    }
    var utilTel = sanitizeTel(els.utilPhone.value);
    if (utilTel.length >= 3) {
      els.utilCallBtn.href = "tel:" + utilTel;
      els.utilCallBtn.hidden = false;
    } else {
      els.utilCallBtn.hidden = true;
    }
  }

  function loadContacts() {
    var saved = store(LS.contacts) || {};
    if (saved.emName) els.emName.value = saved.emName;
    if (saved.emPhone) els.emPhone.value = saved.emPhone;
    if (saved.utilName) els.utilName.value = saved.utilName;
    if (saved.utilPhone) els.utilPhone.value = saved.utilPhone;
    syncContactCallButtons();
  }

  var contactTimers = { em: null, util: null };
  function saveContacts(which) {
    var payload = {
      emName: els.emName.value.trim(),
      emPhone: els.emPhone.value.trim(),
      utilName: els.utilName.value.trim(),
      utilPhone: els.utilPhone.value.trim()
    };
    store(LS.contacts, payload);
    syncContactCallButtons();
    var key = which === "util" ? "util" : "em";
    var noteEl = key === "util" ? els.utilNote : els.emNote;
    noteEl.textContent = tr().savedOnDevice;
    noteEl.classList.add("ok");
    showToast(tr().toastContactsSaved);
    if (contactTimers[key]) clearTimeout(contactTimers[key]);
    contactTimers[key] = setTimeout(function () {
      noteEl.classList.remove("ok");
      noteEl.textContent = key === "util" ? tr().utilNoteDefault : tr().emNoteDefault;
    }, 4000);
  }

  /* ---------------------------------------------------------
     9b. Live Nearby Warming Places & Shelters (OpenStreetMap Overpass)
     --------------------------------------------------------- */
  var warmingCtrl = null;
  var warmingSeq = 0;

  function haversineKm(lat1, lon1, lat2, lon2) {
    var R = 6371;
    var toRad = Math.PI / 180;
    var dLat = (lat2 - lat1) * toRad;
    var dLon = (lon2 - lon1) * toRad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * toRad) * Math.cos(lat2 * toRad) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDist(km) {
    if (state.unit === "F") {
      var mi = km * 0.621371;
      return (mi < 10 ? mi.toFixed(1) : Math.round(mi)) + " mi";
    }
    return (km < 10 ? km.toFixed(1) : Math.round(km)) + " km";
  }

  function updateWarmingMapLink() {
    if (!els.warmingMapSearchLink || !state.place) return;
    var reg = currentRegion();
    var lat = state.place.latitude.toFixed(4);
    var lon = state.place.longitude.toFixed(4);
    if (reg && reg.mapProvider === "amap") {
      els.warmingMapSearchLink.href =
        "https://ditu.amap.com/search?query=" + encodeURIComponent("避难所 社区服务中心 图书馆") +
        "&city=" + encodeURIComponent(state.place.name || "");
    } else {
      var q = state.lang === "zh" ? "避寒中心+应急避难所+图书馆" : "warming+center+shelter";
      els.warmingMapSearchLink.href =
        "https://www.google.com/maps/search/" + q + "/@" + lat + "," + lon + ",13z";
    }
  }

  function fetchWithTimeout(url, options, timeoutMs, outerSignal) {
    var ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
    var timer = null;
    if (ctrl) {
      timer = setTimeout(function () { ctrl.abort(); }, timeoutMs);
      if (outerSignal) {
        if (outerSignal.aborted) ctrl.abort();
        else outerSignal.addEventListener("abort", function () { ctrl.abort(); }, { once: true });
      }
    }
    var opts = Object.assign({}, options || {}, ctrl ? { signal: ctrl.signal } : {});
    return fetch(url, opts).finally(function () {
      if (timer) clearTimeout(timer);
    });
  }

  function fetchOverpass(query, signal, idx) {
    var url = OVERPASS_URLS[idx];
    return fetchWithTimeout(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: "data=" + encodeURIComponent(query)
    }, 6000, signal).then(function (r) {
      if (!r.ok) throw new Error("Overpass " + r.status);
      return r.json();
    }).then(function (json) {
      if (!json || !json.elements || !json.elements.length) {
        throw new Error("Overpass empty");
      }
      return json;
    }).catch(function (err) {
      if (signal && signal.aborted) throw err;
      if (idx + 1 < OVERPASS_URLS.length) return fetchOverpass(query, signal, idx + 1);
      throw err;
    });
  }

  function fetchNominatimNearby(lat, lon, signal) {
    var dLat = 0.06, dLon = 0.08;
    var viewbox = [
      (lon - dLon).toFixed(4), (lat + dLat).toFixed(4),
      (lon + dLon).toFixed(4), (lat - dLat).toFixed(4)
    ].join(",");
    var lang = state.lang === "zh" ? "zh-CN,zh,en" : "en";
    var queries = [
      { q: "library", kind: "library" },
      { q: "community center", kind: "community_centre" }
    ];
    return Promise.all(queries.map(function (item) {
      var url = "https://nominatim.openstreetmap.org/search?format=jsonv2&bounded=1&limit=6" +
        "&viewbox=" + encodeURIComponent(viewbox) +
        "&q=" + encodeURIComponent(item.q) +
        "&accept-language=" + encodeURIComponent(lang);
      return fetchWithTimeout(url, {}, 6500, signal)
        .then(function (r) { return r.ok ? r.json() : []; })
        .then(function (arr) {
          return (arr || []).map(function (p) {
            var parts = (p.display_name || "").split(",").map(function (s) { return s.trim(); });
            return {
              name: p.name || parts[0] || "",
              kind: item.kind,
              lat: parseFloat(p.lat),
              lon: parseFloat(p.lon),
              distKm: haversineKm(lat, lon, parseFloat(p.lat), parseFloat(p.lon)),
              address: parts.slice(1, 3).join(", "),
              hours: "",
              phone: ""
            };
          });
        })
        .catch(function () { return []; });
    })).then(function (groups) {
      var seen = {};
      var merged = [];
      groups.forEach(function (arr) {
        arr.forEach(function (it) {
          if (!it.name || isNaN(it.lat) || isNaN(it.lon)) return;
          var k = it.name.toLowerCase();
          if (seen[k]) return;
          seen[k] = true;
          merged.push(it);
        });
      });
      merged.sort(function (a, b) { return a.distKm - b.distKm; });
      return merged.slice(0, 6);
    });
  }

  function renderWarmingCenters() {
    if (!els.warmingList) return;
    updateWarmingMapLink();
    var d = tr();
    if (state.warmingStatus === "loading") {
      els.warmingList.innerHTML =
        '<li class="warming-state"><span class="spinner" aria-hidden="true"></span> ' +
        escapeHtml(d.warmingLoading) + "</li>";
      return;
    }
    if (state.warmingStatus === "error") {
      els.warmingList.innerHTML =
        '<li class="warming-state">' + escapeHtml(d.warmingError) + "</li>";
      return;
    }
    var list = state.warmingPlaces || [];
    if (!list.length) {
      els.warmingList.innerHTML =
        '<li class="warming-state">' + escapeHtml(d.warmingEmpty) + "</li>";
      return;
    }
    var types = d.warmingTypes || {};
    els.warmingList.innerHTML = list.map(function (item) {
      var typeLabel = types[item.kind] || item.kind;
      var metaBits = [];
      if (item.address) metaBits.push(item.address);
      if (item.hours) metaBits.push(item.hours);
      if (item.phone) metaBits.push(item.phone);
      var reg = currentRegion();
      var navUrl = (reg && reg.mapProvider === "amap")
        ? ("https://uri.amap.com/marker?position=" + item.lon.toFixed(5) + "," + item.lat.toFixed(5) +
            "&name=" + encodeURIComponent(item.name))
        : ("https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(item.lat.toFixed(5) + "," + item.lon.toFixed(5)));
      return "<li>" +
        '<div class="warm-top">' +
          '<div class="warm-name">' +
            "<span>" + escapeHtml(item.name) + "</span>" +
            '<span class="warm-badges">' +
              '<span class="warm-tag">' + escapeHtml(typeLabel) + "</span>" +
              '<span class="warm-dist">' + escapeHtml(formatDist(item.distKm)) + "</span>" +
            "</span>" +
          "</div>" +
          (metaBits.length ? '<div class="warm-meta">' + escapeHtml(metaBits.join(" · ")) + "</div>" : "") +
        "</div>" +
        '<div class="warm-foot">' +
          '<a class="warm-nav-link" href="' + navUrl + '" target="_blank" rel="noopener">' +
            iconSvg("i-pin") + " " + escapeHtml(d.warmingOpenMapBtn) +
          "</a>" +
        "</div>" +
      "</li>";
    }).join("");
  }

  function loadWarmingCenters() {
    if (!els.warmingList) return;
    if (!state.place) state.place = DEFAULT_PLACE;
    if (warmingCtrl) warmingCtrl.abort();
    warmingCtrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
    var seq = ++warmingSeq;

    state.warmingStatus = "loading";
    renderWarmingCenters();

    var lat = state.place.latitude;
    var lon = state.place.longitude;
    var q = '[out:json][timeout:10];(' +
      'nw["amenity"="library"]["name"](around:4500,' + lat + ',' + lon + ');' +
      'nw["amenity"="community_centre"]["name"](around:4500,' + lat + ',' + lon + ');' +
      'nw["amenity"="social_facility"]["name"](around:4500,' + lat + ',' + lon + ');' +
      'nw["emergency"="shelter"]["name"](around:4500,' + lat + ',' + lon + ');' +
      ');out center 24;';

    fetchOverpass(q, warmingCtrl ? warmingCtrl.signal : undefined, 0)
      .then(function (json) {
        if (seq !== warmingSeq) return;
        var seen = {};
        var items = [];
        (json.elements || []).forEach(function (el) {
          var tags = el.tags || {};
          var name = (state.lang === "zh" && tags["name:zh"]) ? tags["name:zh"] : (tags.name || "");
          if (!name) return;
          var key = name.toLowerCase();
          if (seen[key]) return;
          seen[key] = true;
          var elat = el.lat != null ? el.lat : (el.center && el.center.lat);
          var elon = el.lon != null ? el.lon : (el.center && el.center.lon);
          if (elat == null || elon == null) return;
          var kind = tags.emergency === "shelter" ? "shelter" : (tags.amenity || "community_centre");
          var addrParts = [];
          if (tags["addr:housenumber"] && tags["addr:street"]) {
            addrParts.push(tags["addr:housenumber"] + " " + tags["addr:street"]);
          } else if (tags["addr:street"]) {
            addrParts.push(tags["addr:street"]);
          }
          if (tags["addr:city"]) addrParts.push(tags["addr:city"]);
          items.push({
            name: name,
            kind: kind,
            lat: elat,
            lon: elon,
            distKm: haversineKm(lat, lon, elat, elon),
            address: addrParts.join(", "),
            hours: tags.opening_hours || "",
            phone: tags.phone || tags["contact:phone"] || ""
          });
        });
        items.sort(function (a, b) { return a.distKm - b.distKm; });
        state.warmingPlaces = items.slice(0, 6);
        state.warmingStatus = "ready";
        renderWarmingCenters();
      })
      .catch(function (err) {
        if (warmingCtrl && warmingCtrl.signal.aborted) return;
        if (seq !== warmingSeq) return;
        return fetchNominatimNearby(lat, lon, warmingCtrl ? warmingCtrl.signal : undefined)
          .then(function (fallbackItems) {
            if (seq !== warmingSeq) return;
            state.warmingPlaces = fallbackItems;
            state.warmingStatus = fallbackItems.length ? "ready" : "error";
            renderWarmingCenters();
          })
          .catch(function () {
            if (seq !== warmingSeq) return;
            state.warmingPlaces = [];
            state.warmingStatus = "error";
            renderWarmingCenters();
          });
      });
  }

  /* ---------------------------------------------------------
     10. Toast
     --------------------------------------------------------- */
  var toastTimer = null;
  function hideToast() {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    els.toast.classList.remove("show");
  }
  function showToast(msg) {
    var t = els.toast;
    t.innerHTML = iconSvg("i-check") + "<span>" + escapeHtml(msg) + "</span>";
    t.title = tr().dismissToastTitle;
    t.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 4500);
  }

  /* ---------------------------------------------------------
     11. Units & Language toggle
     --------------------------------------------------------- */
  function setUnit(u, rerender) {
    state.unit = u;
    store(LS.unit, u);
    $$(".unit-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.unit === u ? "true" : "false");
    });
    if (rerender && state.data) {
      renderWeather(state.data);
      renderAlerts(computeAlerts(state.data));
    }
    renderWindChill();
    renderWarmingCenters();
  }

  function setLang(lang, rerender) {
    state.lang = lang === "zh" ? "zh" : "en";
    store(LS.lang, state.lang);
    $$(".lang-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === state.lang ? "true" : "false");
    });
    applyStaticI18n();
    applyRegion(false);
    renderWindChill();
    renderWarmingCenters();
    if (rerender) {
      renderChecklist();
      if (state.lastKit) {
        renderKit(
          buildKit(state.lastKit.people, state.lastKit.opts),
          state.lastKit.people,
          state.lastKit.opts,
          false
        );
      }
      if (state.data) {
        renderWeather(state.data);
        renderAlerts(computeAlerts(state.data));
      }
    }
  }

  /* ---------------------------------------------------------
     12. Wire up
     --------------------------------------------------------- */
  function cacheEls() {
    els.searchForm = $("#searchForm");
    els.cityInput = $("#cityInput");
    els.searchBtn = $("#searchBtn");
    els.suggestions = $("#suggestions");
    els.geoBtn = $("#geoBtn");
    els.quickCities = $("#quickCities");
    els.alertRegion = $("#alertRegion");
    els.nowPlace = $("#nowPlace");
    els.nowUpdated = $("#nowUpdated");
    els.nowIcon = $("#nowIcon");
    els.nowTemp = $("#nowTemp");
    els.nowUnit = $("#nowUnit");
    els.nowCondition = $("#nowCondition");
    els.nowRange = $("#nowRange");
    els.mFeels = $("#mFeels");
    els.mWind = $("#mWind");
    els.mGust = $("#mGust");
    els.mSnow = $("#mSnow");
    els.mPrecip = $("#mPrecip");
    els.mHumidity = $("#mHumidity");
    els.mSun = $("#mSun");
    els.mUV = $("#mUV");
    els.hourlyTrack = $("#hourlyTrack");
    els.hourlyChart = $("#hourlyChart");
    els.hourlySummary = $("#hourlySummary");
    els.refreshBtn = $("#refreshBtn");
    els.checklistList = $("#checklistList");
    els.checklistFilter = $("#checklistFilter");
    els.customCheckForm = $("#customCheckForm");
    els.customItemInput = $("#customItemInput");
    els.wcTempRange = $("#wcTempRange");
    els.wcWindRange = $("#wcWindRange");
    els.wcTempVal = $("#wcTempVal");
    els.wcWindVal = $("#wcWindVal");
    els.wcResultCard = $("#wcResultCard");
    els.wcRiskBadge = $("#wcRiskBadge");
    els.wcFeelsVal = $("#wcFeelsVal");
    els.wcFrostTime = $("#wcFrostTime");
    els.wcSyncBtn = $("#wcSyncBtn");
    els.progressFill = $("#progressFill");
    els.progressText = $("#progressText");
    els.progressPct = $("#progressPct");
    els.progressBar = $("#progressBar");
    els.progressNote = $("#progressNote");
    els.resetChecklist = $("#resetChecklist");
    els.kitForm = $("#kitForm");
    els.householdSize = $("#householdSize");
    els.sizeDown = $("#sizeDown");
    els.sizeUp = $("#sizeUp");
    els.optElderly = $("#optElderly");
    els.optChildren = $("#optChildren");
    els.optPets = $("#optPets");
    els.optMedical = $("#optMedical");
    els.kitEmpty = $("#kitEmpty");
    els.kitResult = $("#kitResult");
    els.kitList = $("#kitList");
    els.kitTitle = $("#kitTitle");
    els.kitMeta = $("#kitMeta");
    els.copyKit = $("#copyKit");
    els.printKit = $("#printKit");
    els.emName = $("#emName");
    els.emPhone = $("#emPhone");
    els.emSave = $("#emSave");
    els.emCallBtn = $("#emCallBtn");
    els.utilName = $("#utilName");
    els.utilPhone = $("#utilPhone");
    els.utilSave = $("#utilSave");
    els.utilCallBtn = $("#utilCallBtn");
    els.emNote = $("#emNote");
    els.utilNote = $("#utilNote");
    els.warmingList = $("#warmingList");
    els.warmingRefreshBtn = $("#warmingRefreshBtn");
    els.warmingMapSearchLink = $("#warmingMapSearchLink");
    els.regionSelect = $("#regionSelect");
    els.regionSourceTag = $("#regionSourceTag");
    els.placeRegionPill = $("#placeRegionPill");
    els.headerSosBtn = $("#headerSosBtn");
    els.headerSosNum = $("#headerSosNum");
    els.motionToggleBtn = $("#motionToggleBtn");
    els.stripRiskBadge = $("#stripRiskBadge");
    els.stripRiskLabel = $("#stripRiskLabel");
    els.stripTemp = $("#stripTemp");
    els.stripFeels = $("#stripFeels");
    els.stripPrecip = $("#stripPrecip");
    els.stripWind = $("#stripWind");
    els.stripSparkline = $("#stripSparkline");
    els.regionalContacts = $("#regionalContacts");
    els.toast = $("#toast");
  }

  function bindEvents() {
    /* --- Search --- */
    els.searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      handleSearch();
    });

    els.cityInput.addEventListener("input", function () {
      var q = els.cityInput.value.trim();
      if (suggestState.timer) clearTimeout(suggestState.timer);

      if (q.length < 2) { closeSuggestions(); return; }

      suggestState.timer = setTimeout(function () {
        if (suggestState.ctrl) suggestState.ctrl.abort();
        suggestState.ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
        geocode(q, suggestState.ctrl ? suggestState.ctrl.signal : undefined)
          .then(function (list) {
            if (els.cityInput.value.trim() !== q) return;
            renderSuggestions(list, q);
          })
          .catch(function (err) {
            if (err && err.name === "AbortError") return;
            closeSuggestions();
          });
      }, 320);
    });

    els.cityInput.addEventListener("keydown", function (e) {
      if (els.suggestions.hidden) return;
      if (e.key === "ArrowDown") { e.preventDefault(); moveActive(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); moveActive(-1); }
      else if (e.key === "Enter" && suggestState.active >= 0) {
        e.preventDefault();
        pickPlace(suggestState.items[suggestState.active]);
      } else if (e.key === "Escape") {
        closeSuggestions();
      }
    });

    document.addEventListener("click", function (e) {
      if (!els.suggestions.hidden && !els.searchForm.contains(e.target)) closeSuggestions();
    });

    els.quickCities.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-city]");
      if (!btn) return;
      var city = btn.dataset.city;
      setBusy(true);
      geocode(city).then(function (list) {
        setBusy(false);
        if (list.length) pickPlace(list[0]);
        else showToast(tr().toastNoCity(city));
      }).catch(function () {
        setBusy(false);
        showToast(tr().toastSearchFailed);
      });
    });

    els.geoBtn.addEventListener("click", function () {
      if (!navigator.geolocation) {
        showToast(tr().toastNoGeo);
        return;
      }
      els.geoBtn.disabled = true;
      navigator.geolocation.getCurrentPosition(function (pos) {
        els.geoBtn.disabled = false;
        var lat = pos.coords.latitude, lon = pos.coords.longitude;
        pickPlace({
          name: tr().currentLocationName,
          isCurrentLocation: true,
          admin1: Math.abs(lat).toFixed(2) + "°" + (lat >= 0 ? "N" : "S") + " " +
                  Math.abs(lon).toFixed(2) + "°" + (lon >= 0 ? "E" : "W"),
          country: "",
          latitude: lat,
          longitude: lon
        });
      }, function () {
        els.geoBtn.disabled = false;
        showToast(tr().toastGeoDenied);
      }, { timeout: 10000, maximumAge: 300000 });
    });

    els.refreshBtn.addEventListener("click", function () {
      loadWeather();
      showToast(tr().toastRefreshing);
    });

    /* --- Units & Language --- */
    $$(".unit-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.dataset.unit === state.unit) return;
        setUnit(btn.dataset.unit, true);
      });
    });

    $$(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.dataset.lang === state.lang) return;
        setLang(btn.dataset.lang, true);
      });
    });

    if (els.motionToggleBtn) {
      els.motionToggleBtn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-motion") === "off";
        setMotionOff(!cur, true);
      });
    }

    if (els.regionSelect) {
      els.regionSelect.addEventListener("change", function () {
        setRegion(els.regionSelect.value, false, true);
      });
    }

    /* --- Checklist --- */
    els.checklistList.addEventListener("change", onChecklistChange);
    els.checklistList.addEventListener("click", function (e) {
      var rm = e.target.closest("button[data-remove-custom]");
      if (!rm) return;
      e.preventDefault();
      e.stopPropagation();
      removeCustomItem(rm.getAttribute("data-remove-custom"));
    });
    if (els.customCheckForm) {
      els.customCheckForm.addEventListener("submit", function (e) {
        e.preventDefault();
        addCustomItem(els.customItemInput.value);
        els.customItemInput.value = "";
      });
    }
    els.resetChecklist.addEventListener("click", resetChecklist);

    /* --- Wind Chill Estimator --- */
    if (els.wcTempRange && els.wcWindRange) {
      els.wcTempRange.addEventListener("input", renderWindChill);
      els.wcWindRange.addEventListener("input", renderWindChill);
    }
    if (els.wcSyncBtn) {
      els.wcSyncBtn.addEventListener("click", syncWindChillFromWeather);
    }
    if (els.checklistFilter) {
      els.checklistFilter.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-filter]");
        if (!btn) return;
        checklistFilter = btn.dataset.filter;
        $$(".filter-pill", els.checklistFilter).forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        applyChecklistFilter();
      });
    }

    /* --- Kit --- */
    els.kitForm.addEventListener("submit", onKitSubmit);
    els.sizeDown.addEventListener("click", function () { stepSize(-1); });
    els.sizeUp.addEventListener("click", function () { stepSize(1); });
    els.householdSize.addEventListener("input", syncStepper);
    els.householdSize.addEventListener("blur", function () {
      var v = clamp(parseInt(els.householdSize.value, 10) || 1, 1, 12);
      els.householdSize.value = String(v);
      syncStepper();
    });
    els.copyKit.addEventListener("click", copyKit);
    els.printKit.addEventListener("click", printKit);

    /* --- Contacts --- */
    els.emSave.addEventListener("click", function () { saveContacts("em"); });
    els.utilSave.addEventListener("click", function () { saveContacts("util"); });
    if (els.warmingRefreshBtn) {
      els.warmingRefreshBtn.addEventListener("click", function () {
        loadWarmingCenters();
        showToast(tr().warmingLoading);
      });
    }

    /* --- Toast dismiss --- */
    els.toast.addEventListener("click", hideToast);
  }

  function syncQuickCities() {
    if (!els.quickCities || !state.place) return;
    var activeName = (state.place.name || "").toLowerCase();
    $$("button[data-city]", els.quickCities).forEach(function (btn) {
      var match = btn.dataset.city.toLowerCase() === activeName ||
        (btn.textContent || "").trim().toLowerCase() === activeName;
      btn.classList.toggle("is-selected", match);
    });
  }

  function initScrollSpy() {
    var links = $$(".nav a[data-section]");
    if (!links.length || typeof IntersectionObserver === "undefined") return;
    var byId = {};
    links.forEach(function (a) { byId[a.dataset.section] = a; });
    var setActive = function (id) {
      links.forEach(function (a) { a.classList.toggle("is-active", a.dataset.section === id); });
    };
    setActive("weather");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && byId[entry.target.id]) {
          setActive(entry.target.id);
        }
      });
    }, { rootMargin: "-25% 0px -65% 0px", threshold: 0 });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  function init() {
    cacheEls();

    var savedLang = store(LS.lang);
    var browserIsZh = (navigator.language || "").toLowerCase().indexOf("zh") === 0;
    setLang(savedLang === "zh" || savedLang === "en" ? savedLang : (browserIsZh ? "zh" : "en"), false);

    var savedMotion = store(LS.reduceMotion);
    setMotionOff(savedMotion === true, false);

    var savedRegion = store(LS.region);
    var initReg = normalizeRegionCode(savedRegion) || inferRegionFromTimezone();
    state.region = initReg;
    state.regionAuto = !savedRegion;
    applyRegion(false);

    var savedUnit = store(LS.unit);
    setUnit(savedUnit === "F" ? "F" : "C", false);

    var savedPlace = store(LS.place);
    state.place = (savedPlace && savedPlace.latitude != null) ? savedPlace : DEFAULT_PLACE;
    if (!savedRegion && state.place.countryCode) {
      var pReg = normalizeRegionCode(state.place.countryCode);
      if (pReg) { state.region = pReg; applyRegion(false); }
    }

    var savedChecks = store(LS.checklist);
    checklistState = (savedChecks && typeof savedChecks === "object") ? savedChecks : {};

    var savedCustom = store(LS.customChecklist);
    customItems = Array.isArray(savedCustom) ? savedCustom : [];

    renderChecklist();
    renderWindChill();
    loadContacts();
    syncStepper();
    syncQuickCities();
    bindEvents();
    initScrollSpy();
    loadWeather();
    loadWarmingCenters();
    detectRegionByIP();

    // Restore saved kit settings or pre-build a default 2-person kit.
    var savedKit = store(LS.kit);
    var kitPeople = (savedKit && savedKit.people) ? clamp(parseInt(savedKit.people, 10) || 2, 1, 12) : 2;
    var kitOpts = (savedKit && savedKit.opts) ? savedKit.opts : { elderly: false, children: false, pets: false, medical: false };
    els.householdSize.value = String(kitPeople);
    els.optElderly.checked = !!kitOpts.elderly;
    els.optChildren.checked = !!kitOpts.children;
    els.optPets.checked = !!kitOpts.pets;
    els.optMedical.checked = !!kitOpts.medical;
    renderKit(buildKit(kitPeople, kitOpts), kitPeople, kitOpts, false);
    syncStepper();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
