/* =========================================================
   Winter Emergency Hub — i18n.js
   Complete English (en) & Simplified Chinese (zh) localization
   Zero dependencies, attaches window.WEH_I18N
   ========================================================= */
(function (global) {
  "use strict";

  var DICT = {
    en: {
      pageTitle: "Winter Emergency Hub — Alerts, Storm Prep & Cold-Weather Safety",
      skipLink: "Skip to main content",
      brandTitle: "Winter Emergency Hub",
      brandSub: "Hackstead · Winterfest",
      navWeather: "Weather",
      navPrep: "Prep",
      navKit: "Kit",
      navFirstAid: "First aid",
      navContacts: "Contacts",
      sosAria: "Emergency call 911",
      sizeDownAria: "One fewer person",
      sizeUpAria: "One more person",
      eyebrow: "Winter Emergency Services",
      liveStatus: "Live Forecast · Open-Meteo",
      heroTitleHtml: "Know the storm.<br><span>Be ready before it hits.</span>",
      heroSub: "Live winter conditions and hazard thresholds for your city, a persistent storm-prep checklist, a household kit calculator, and cold-weather first aid — built for clarity under pressure.",
      searchPlaceholder: "Search a city, e.g. Minneapolis",
      locateBtn: "My location",
      locateTitle: "Use my current location",
      searchBtn: "Check conditions",
      searchingBtn: "Searching…",
      quickLabel: "Quick check:",
      quickMinneapolis: "Minneapolis",
      quickChicago: "Chicago",
      quickDenver: "Denver",
      quickBoston: "Boston",
      quickAnchorage: "Anchorage",

      alertLoading: "Loading conditions and checking for winter hazards…",
      nowHeading: "Current conditions",
      refreshTitle: "Refresh weather",
      loadingText: "Loading…",
      mFeels: "Feels like",
      mWind: "Wind",
      mGust: "Gusts",
      mSnow: "Snowfall (1 h)",
      mPrecip: "Precipitation",
      mHumidity: "Humidity",
      mSun: "Daylight",
      mUV: "UV index (max)",
      next24h: "Next 24 hours",
      dataCreditHtml: 'Weather data: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> (free, no API key). Times shown in the city\'s local timezone.',

      checklistHeading: "Storm prep checklist",
      checklistSub: "Work top to bottom. Your progress is saved locally on this device so you can close the tab and resume offline.",
      filterAll: "All",
      filterTodo: "Remaining",
      filterDone: "Done",
      resetBtn: "Reset",

      kitHeading: "Emergency kit builder",
      kitSub: "Tell us who's in the house. We'll size a FEMA 3-day supply list and add tailored provisions for vulnerable household members.",
      householdLabel: "People in your household",
      householdHint: "Include everyone who lives there, infants to grandparents.",
      togglesLegend: "Anyone in the household who…",
      optElderlyTitle: "is 65 or older",
      optElderlyDesc: "Needs a 7-day medication buffer and a check-in plan",
      optChildrenTitle: "is a child under 12",
      optChildrenDesc: "Diapers, formula, kid-sized layers, comfort items",
      optPetsTitle: "has a pet",
      optPetsDesc: "Food, water, carrier, leash, records",
      optMedicalTitle: "has a medical or mobility need",
      optMedicalDesc: "Power-dependent equipment, insulin, spare glasses",
      buildKitBtn: "Build my kit",
      kitEmptyTitle: "Your list will appear here.",
      kitEmptyDescHtml: "Set your household size and options, then press <em>Build my kit</em>. You can copy it to your phone notes or print it for the fridge.",
      kitResultTitle: "3-day emergency kit",
      copyBtn: "Copy",
      printBtn: "Print",
      kitFootnote: "Quantities follow FEMA's 3-day baseline: 1 gallon (3.8 L) of water per person per day, plus food and warmth for the same window. Re-check batteries and medication expiry each November.",

      firstAidHeading: "Cold-weather first aid",
      firstAidSub: "Cold injuries escalate quickly. Recognize the stage, act on the spot, and call for help early. This guidance does not replace professional medical care.",
      aidCalloutHtml: "<strong>Call 911 immediately if:</strong> the person is confused, unresponsive, shivering has stopped, skin is hard or turning grey-black, or breathing is slow or irregular. Warm slowly, never rub, and keep them still until help arrives.",
      hypoTitle: "Hypothermia",
      hypoSub: "Whole-body core temperature drops below 35 °C (95 °F).",
      frostTitle: "Frostbite",
      frostSub: "Skin and tissue freeze, most often fingers, toes, ears, nose, cheeks.",
      labelRecognize: "Recognize it",
      labelDoNow: "Do this now",
      labelNever: "Never",

      hypoRec1: '<strong>Early:</strong> shivering, cold pale skin, numb hands, "cold and clumsy," poor judgment.',
      hypoRec2: "<strong>Moderate:</strong> violent shivering, confusion, slurred speech, stumbling, fumbling zippers.",
      hypoRec3: "<strong>Severe:</strong> shivering <em>stops</em>, drowsiness, stiff muscles, slow pulse, unconsciousness. This is a life-threatening emergency.",
      hypoDo1: "<strong>Call 911.</strong> Any confusion, no shivering, or loss of consciousness — call immediately.",
      hypoDo2: "Move the person indoors or out of the wind. Handle them <strong>gently</strong> — rough movement can trigger a dangerous heart rhythm.",
      hypoDo3: "Remove wet clothing by cutting it off if needed. Dry the skin, then wrap in dry blankets, sleeping bags, or coats — include the head and neck.",
      hypoDo4: "Warm the <strong>core first</strong>: chest, neck, armpits, groin. Use your own body heat, warm blankets, or warm (not hot) packs wrapped in cloth.",
      hypoDo5: "Give warm, sweet, non-alcoholic drinks <strong>only if fully alert and able to swallow</strong>. No caffeine, no alcohol.",
      hypoDo6: "Keep them horizontal and still until help arrives. Monitor breathing — start CPR if they stop breathing.",
      hypoNever1: "Rub the skin or limbs — it pushes cold blood toward the heart.",
      hypoNever2: "Put them in a hot bath, hot shower, or in front of a fire.",
      hypoNever3: "Give alcohol, or let them walk or smoke.",
      hypoNever4: 'Assume they\'re "just cold" if they\'ve stopped shivering — that\'s worse, not better.',

      frostRec1: "<strong>Frostnip (reversible):</strong> numb, pale, waxy skin that still feels soft; stings or aches.",
      frostRec2: "<strong>Superficial:</strong> white-yellow skin, firm to the touch, no feeling in the area; may blister later.",
      frostRec3: "<strong>Deep:</strong> hard, wooden, grey-blue or black skin, complete numbness, joint stiffness. Permanent damage is possible — get to an ER.",
      frostDo1: "Get out of the cold and wind. Call 911 for deep frostbite, or if the person also has hypothermia.",
      frostDo2: "Remove wet gloves, socks, rings, watches, and tight boots — before swelling starts.",
      frostDo3: "Warm the area in <strong>water at 37–39 °C (98–102 °F)</strong> — comfortably warm bath temperature — for 20–30 minutes until the skin is pink and soft again.",
      frostDo4: "If there's no warm water, use body heat: put frostbitten fingers in your armpits, or a bare hand over a frostbitten cheek.",
      frostDo5: "After rewarming, apply a sterile dressing, separate fingers and toes with gauze, and keep the area warm and still.",
      frostDo6: "Give ibuprofen for pain if they can take it. Seek medical care — even mild frostbite deserves a check.",
      frostNever1: "Rub with snow or massage the tissue.",
      frostNever2: "Use direct heat — fires, stoves, heating pads, hot water bottles.",
      frostNever3: "Pop blisters, or walk on frostbitten feet.",
      frostNever4: "Rewarm if there's any chance of refreezing — freeze-thaw-freeze causes far more damage. Get to shelter first.",

      contactsHeading: "Emergency contacts",
      contactsSub: "Save the numbers you'll actually need when the power is out and your phone is at 8%.",
      c911Kicker: "Life-threatening emergency",
      c911Desc: "Fire, medical, police. Tap to call. Text-to-911 is available in many areas — try a text if you can't speak safely.",
      cPoisonKicker: "Poison Control · 24/7",
      cPoisonDesc: "Carbon monoxide, contaminated water, medication mistakes, chemical exposure.",
      c211Kicker: "Local help & warming centers",
      c211DescHtml: 'Community services line: shelters, warming centers, utility assistance, food. Also at <span class="linkish">211.org</span>.',
      cEmKicker: "Your local emergency management",
      cEmNameLabel: "Office name",
      cEmNamePh: "e.g. Hennepin County EM",
      cEmPhoneLabel: "Phone number",
      cEmPhonePh: "e.g. (612) 555-0199",
      cUtilKicker: "Utility outage line",
      cUtilNameLabel: "Power or gas company",
      cUtilNamePh: "e.g. Xcel Energy",
      cUtilPhoneLabel: "Outage phone number",
      cUtilPhonePh: "e.g. 1-800-895-1999",
      saveDeviceBtn: "Save to this device",
      emNoteDefault: "Find yours at your county website or ready.gov.",
      utilNoteDefault: "Report outages and downed lines — never touch a downed wire.",
      savedOnDevice: "Saved on this device.",

      warmingTitle: "Nearby warming places & shelters",
      warmingBadge: "Live map data · Verify hours",
      warmingNoteHtml: "Real public shelters, community centers, and libraries near your selected city via OpenStreetMap. <strong>Always confirm winter warming hours with local authorities before traveling.</strong>",
      warmingLoading: "Searching nearby shelters, community centers, and libraries…",
      warmingRefreshBtn: "Refresh nearby",
      warmingOpenMapBtn: "Directions",
      warmingSearchMapsBtn: "Search on Maps",
      warmingEmpty: "No mapped shelters or libraries found nearby. Use the map search button or call local community services.",
      warmingError: "Live map lookup is temporarily unavailable. Use the map search button below or call local emergency services.",
      warmingTypes: {
        shelter: "Shelter",
        social_facility: "Community aid",
        community_centre: "Community center",
        library: "Library"
      },
      warmingDisclaimer: "Public facility locations from OpenStreetMap. Facility hours and overnight eligibility change during storms — verify locally before traveling.",
      regionDetectedPrefix: "Region:",
      regionAutoTag: "Auto-detected",
      regionManualTag: "Selected",
      regionSelectAria: "Select country or region for local emergency numbers",
      deviceMobile: "Mobile",
      deviceTablet: "Tablet",
      deviceDesktop: "Desktop",
      toastRegionChanged: function (name, sos) { return "Region set to " + name + " (Emergency: " + sos + ")."; },
      motionOffBtn: "Reduce motion",
      motionOnLabel: "Animations off",
      motionOffLabel: "Animations on",
      stripTemp: "Temp",
      stripFeels: "Feels",
      stripPrecip: "Snow/Precip",
      stripWind: "Wind",
      strip24h: "24h trend",
      riskLevels: {
        normal: "Normal",
        caution: "Caution",
        alert: "Alert",
        emergency: "Emergency"
      },

      footerDesc: "Built for Hackstead: Winterfest — Winter Emergency Services. Weather by Open-Meteo. No accounts, no tracking, no API keys.",
      footerReady: "Ready.gov winter weather",
      footerNws: "NWS cold safety",
      footerLegal: "Guidance is educational. In an emergency, call 911. Verify all local contacts and warming center details with your city or county.",

      // Dynamic strings
      updatedPrefix: "Updated ",
      localSuffix: " local",
      todayRange: function (hi, lo, sn) { return "Today " + hi + " / " + lo + " · " + sn + " snow expected"; },
      windChillSub: "wind chill",
      feelsLikeSub: "feels like",
      of11: "of 11",
      nowLabel: "Now",
      compassDirs: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
      summaryParts: function (minT, minTime, maxG, gUnit, snowH, maxPop) {
        var parts = ["Low " + minT + " around " + minTime, "peak gusts " + maxG + " " + gUnit];
        if (snowH > 0) parts.push("snow in " + snowH + " of 24 h");
        else if (maxPop >= 30) parts.push("precip chance up to " + maxPop + "%");
        return parts.join(" · ");
      },
      weatherUnavailable: "Weather unavailable",
      weatherErrorTitle: "Could not load live weather",
      weatherErrorTail: ". Check your internet connection, then press the refresh button. The rest of the hub — checklist, kit builder and first aid — still works offline.",
      noMatchFor: function (q) { return 'No match for "' + q + '". Try a larger nearby city.'; },
      toastTypeTwo: "Type at least two letters of a city name.",
      toastNoCity: function (q) { return 'No city found for "' + q + '". Try a nearby larger city.'; },
      toastSearchFailed: "City search failed. Check your connection and try again.",
      toastNoGeo: "This browser does not support location access.",
      toastGeoDenied: "Location permission denied. Search for your city instead.",
      currentLocationName: "Current location",
      toastRefreshing: "Refreshing conditions…",
      toastNothingReset: "Nothing to reset — the list is already clear.",
      confirmReset: "Clear all checklist ticks on this device?",
      toastResetDone: "Checklist reset.",
      toastKitBuilt: function (n) { return "Kit built for " + n + (n === 1 ? " person." : " people."); },
      toastCopied: "Kit copied to clipboard.",
      toastCopyFail: "Copy failed — select the list and copy manually.",
      toastBuildFirst: "Build your kit first.",
      toastContactsSaved: "Contacts saved to this device.",
      dismissToastTitle: "Dismiss notification",
      chartAria: function (startT, minT) { return "Temperature trend for the next 24 hours, from " + startT + " down to a low of " + minT + "."; },
      callNowBtn: "Call now",
      customItemPh: "Add a custom prep item (e.g. Salt front steps)",
      addItemBtn: "Add item",
      customGroupTitle: "My custom items",
      removeItemAria: "Remove item",
      toastCustomAdded: "Custom checklist item added.",
      toastCustomRemoved: "Custom item removed.",

      wcTitle: "Wind chill & frostbite estimator",
      wcSub: "Works offline. Estimate how fast exposed skin can freeze under any temperature and wind speed.",
      wcSyncBtn: "Use current city",
      wcTempLabel: "Air temperature",
      wcWindLabel: "Wind speed",
      wcResultLabel: "Wind chill",
      wcFrostLabel: "Frostbite risk",
      wcSafe: "Low risk",
      wcSafeTime: "No rapid frostbite risk",
      wcCaution: "Caution",
      wcCautionTime: "Uncomfortable — wear hat & gloves",
      wcWarn: "Danger",
      wcWarnTime: "Frostbite possible in 20–30 min",
      wcSevere: "Extreme",
      wcSevereTime: "Frostbite possible in under 10 min",
      wcCritical: "Life-threatening",
      wcCriticalTime: "Frostbite possible in under 5 min",
      wcFormulaNote: "NWS wind chill formula applies at or below 10 °C (50 °F) with wind ≥ 4.8 km/h (3 mph).",
      toastSyncedWeather: "Synced with current city conditions.",

      progressCount: function (done, total) { return done + " of " + total + " complete"; },
      progressNotes: [
        "Start with heat and water — those are the two things that fail first.",
        "Good start. Heat and water first, then power and medication.",
        "Past a quarter. Don't skip prescriptions and the car kit — those catch people out.",
        "More than halfway. Finish with contacts and your family check-in plan.",
        "Almost ready. A few items left — you're in better shape than most.",
        "Fully prepped. Re-check batteries, water and medication expiry each November."
      ],
      emptyDone: "No items completed yet. Check off tasks as you prepare.",
      emptyTodo: "Every item on the checklist is complete — great work!",

      alertTags: { severe: "Severe", warning: "Warning", advisory: "Advisory", clear: "All clear" },
      alertAllClearTitle: "No severe winter hazards detected",
      alertAllClearDetail: function (place, cond, t, windV, windU) {
        return "Nothing in the next 6 hours crosses our extreme cold, blizzard, high wind or ice thresholds for " +
          place + ". Conditions: " + cond + ", " + t + ", wind " + windV + " " + windU +
          ". This is a computed check on forecast data, not an official alert — always follow local authorities.";
      },
      alertsText: {
        extremeColdTitle: "Extreme cold warning",
        extremeColdDetail: function (fl) { return "Wind chill is " + fl + " right now. Frostbite can occur on exposed skin in under 10 minutes. Stay indoors, cover all skin if you must go out, and check on anyone living alone."; },
        dangerColdTitle: "Dangerous cold",
        dangerColdDetail: function (fl) { return "Wind chill is " + fl + ". Frostbite on exposed skin is possible within 20–30 minutes. Limit time outdoors, layer up, and bring pets inside."; },
        coldAdvTitle: "Cold weather advisory",
        coldAdvDetail: function (fl) { return "Wind chill is " + fl + ". Uncovered skin can get uncomfortable fast. Wear a hat and gloves, and keep a blanket in the car."; },
        blizzardTitle: "Blizzard conditions possible",
        blizzardDetail: function (sn, gv, gu) { return "About " + sn + " of snow is forecast in the next 6 hours with gusts to " + gv + " " + gu + ". Whiteout visibility and drifting are likely. Do not travel. If you must, carry a blanket, shovel and charged phone."; },
        blowingSnowTitle: "Blowing snow — travel hazard",
        blowingSnowDetail: function (sn, gv, gu) { return "Around " + sn + " of snow in the next 6 hours combined with gusts to " + gv + " " + gu + ". Expect slick roads and reduced visibility. Delay trips if you can."; },
        heavySnowTitle: "Heavy snow expected",
        heavySnowDetail: function (sn) { return sn + " of snow is forecast over the next 6 hours. Allow extra time, keep your tank above half, and clear snow from vents and exhausts."; },
        highWindSevTitle: "High wind warning",
        highWindSevDetail: function (gv, gu) { return "Gusts are reaching " + gv + " " + gu + ". Downed trees and power lines are likely. Stay away from windows and never approach a downed line."; },
        highWindWarnTitle: "High wind warning",
        highWindWarnDetail: function (gv, gu) { return "Gusts to " + gv + " " + gu + ". Secure loose outdoor items, expect power outages, and charge your devices now."; },
        windAdvTitle: "Wind advisory",
        windAdvDetail: function (gv, gu) { return "Gusts to " + gv + " " + gu + ". Wind chill will feel worse than the air temperature. Tie down anything that can blow away."; },
        iceTitle: "Ice accumulation risk",
        iceDetail: function (h) { return "Freezing rain or drizzle is in the forecast for about " + h + " of the next 6 hours. Ice makes sidewalks and roads treacherous and can snap power lines. Avoid travel and keep a flashlight handy."; },
        blackIceTitle: "Black ice possible",
        blackIceDetail: function (t) { return "Liquid precipitation with an air temperature of " + t + " means untreated surfaces may be icy. Walk with short steps and take extra care on bridges and ramps."; }
      },
      wmo: {
        0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
        45: "Fog", 48: "Freezing fog",
        51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle",
        56: "Freezing drizzle", 57: "Heavy freezing drizzle",
        61: "Light rain", 63: "Rain", 65: "Heavy rain",
        66: "Freezing rain", 67: "Heavy freezing rain",
        71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains",
        80: "Light rain showers", 81: "Rain showers", 82: "Violent rain showers",
        85: "Snow showers", 86: "Heavy snow showers",
        95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Severe thunderstorm with hail",
        fallback: "Unsettled"
      },
      kitMeta: function (people, opts) {
        var bits = [people + (people === 1 ? " person" : " people")];
        if (opts.elderly) bits.push("older adult");
        if (opts.children) bits.push("children");
        if (opts.pets) bits.push("pets");
        if (opts.medical) bits.push("medical needs");
        return "3-day baseline · " + bits.join(" · ");
      },
      kitCopyHeader: "WINTER EMERGENCY KIT — ",
      kitCopyFooter: "Checklist built with Winter Emergency Hub. FEMA 3-day baseline.",
      checklist: null, // uses default in app.js
      buildKitGroups: null // uses default in app.js
    },

    zh: {
      pageTitle: "冬季应急中心 — 寒潮预警、防灾清单与严寒急救",
      skipLink: "跳转到主要内容",
      brandTitle: "冬季应急中心",
      brandSub: "Hackstead · 寒潮安全站",
      navWeather: "实时天气",
      navPrep: "防灾清单",
      navKit: "应急物资",
      navFirstAid: "严寒急救",
      navContacts: "紧急联络",
      sosAria: "拨打紧急救援电话 911",
      sizeDownAria: "减少 1 人",
      sizeUpAria: "增加 1 人",
      eyebrow: "冬季应急安全服务",
      liveStatus: "实时气象 · Open-Meteo",
      heroTitleHtml: "洞察风暴动向。<br><span>在寒潮来袭前做好准备。</span>",
      heroSub: "实时城市天气与寒潮灾害阈值监测、本地持久化防灾清单、家庭应急物资计算器及严寒急救指南 — 专为紧急时刻的清晰决策而设计。",
      searchPlaceholder: "搜索城市，例如：北京、哈尔滨、Minneapolis",
      locateBtn: "当前定位",
      locateTitle: "使用我当前的位置",
      searchBtn: "查询天气",
      searchingBtn: "搜索中…",
      quickLabel: "快速查看：",
      quickMinneapolis: "明尼阿波利斯",
      quickChicago: "芝加哥",
      quickDenver: "丹佛",
      quickBoston: "波士顿",
      quickAnchorage: "安克雷奇",

      alertLoading: "正在加载实时天气并检测寒潮灾害风险…",
      nowHeading: "当前气象实况",
      refreshTitle: "刷新天气数据",
      loadingText: "加载中…",
      mFeels: "体感温度",
      mWind: "风速风向",
      mGust: "最大阵风",
      mSnow: "1小时降雪",
      mPrecip: "当前降水",
      mHumidity: "相对湿度",
      mSun: "日出 / 日落",
      mUV: "紫外线峰值",
      next24h: "未来 24 小时预报",
      dataCreditHtml: '气象数据由 <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> 免费提供（无需 API 密钥）。时间均以目标城市当地时间显示。',

      checklistHeading: "暴风雪防灾准备清单",
      checklistSub: "建议从上至下逐项核对。勾选进度自动保存在本机浏览器中，离线关闭页面也不会丢失。",
      filterAll: "全部",
      filterTodo: "未完成",
      filterDone: "已完成",
      resetBtn: "重置清单",

      kitHeading: "应急物资包生成器",
      kitSub: "选择家庭人数与特殊照护需求，我们将按 FEMA 3 天基准为您量身计算饮水、食物、保暖与急救物资清单。",
      householdLabel: "家庭常住人数",
      householdHint: "请包含家中所有成员（从婴幼儿到长辈）。",
      togglesLegend: "家中是否有以下成员…",
      optElderlyTitle: "65 岁及以上长者",
      optElderlyDesc: "需额外准备 7–14 天处方药储备与每日联络机制",
      optChildrenTitle: "12 岁以下儿童",
      optChildrenDesc: "纸尿裤、奶粉、儿童防寒衣物与安抚用品",
      optPetsTitle: "饲养宠物",
      optPetsDesc: "宠粮、饮水、航空箱、牵引绳与免疫记录",
      optMedicalTitle: "特殊医疗或行动不便需求",
      optMedicalDesc: "依赖电力的医疗设备、胰岛素冷藏与备用眼镜",
      buildKitBtn: "生成我的物资清单",
      kitEmptyTitle: "您的专属清单将显示在这里。",
      kitEmptyDescHtml: "设置家庭人数与选项后，点击<em>生成我的物资清单</em>。支持一键复制到手机备忘录或打印贴在冰箱上。",
      kitResultTitle: "3 天应急物资清单",
      copyBtn: "复制清单",
      printBtn: "打印清单",
      kitFootnote: "数量遵循 FEMA 3 天应急基准：每人每天至少 1 加仑（约 3.8 升）饮用水及对应食物保暖配置。建议每年 11 月复查电池与药品有效期。",

      firstAidHeading: "严寒天气急救指南",
      firstAidSub: "寒冷伤害恶化极快。迅速识别分期、现场正确处置并尽早呼救。本指南仅作应急参考，不能替代专业医疗救治。",
      aidCalloutHtml: "<strong>出现以下情况请立即拨打急救电话（911 / 120）：</strong>患者意识模糊、无反应、寒颤突然停止、皮肤僵硬发灰黑、或呼吸缓慢不规律。务必缓慢复温、切勿揉搓，并保持平卧静止等待救援。",
      hypoTitle: "失温症（低体温）",
      hypoSub: "人体核心体温降至 35 °C（95 °F）以下。",
      frostTitle: "冻伤",
      frostSub: "皮肤及深层组织冻结，常见于手指、脚趾、耳廓、鼻尖与脸颊。",
      labelRecognize: "症状识别",
      labelDoNow: "立即执行",
      labelNever: "严禁操作",

      hypoRec1: "<strong>轻度：</strong>持续寒颤、皮肤苍白冰冷、手脚麻木、动作笨拙、判断力下降。",
      hypoRec2: "<strong>中度：</strong>剧烈寒颤、意识混乱、言语含糊、步态蹒跚、无法拉合拉链。",
      hypoRec3: "<strong>重度：</strong>寒颤<em>完全停止</em>、嗜睡、肌肉僵直、脉搏微弱缓慢、昏迷。属于危及生命的紧急情况。",
      hypoDo1: "<strong>立即呼救（911 / 120）。</strong>一旦出现意识模糊、停止寒颤或昏迷，立刻拨打急救电话。",
      hypoDo2: "将患者转移至室内或避风处。搬运必须<strong>极其轻柔</strong>——剧烈晃动可能诱发致命性心律失常。",
      hypoDo3: "必要时直接剪开并脱去潮湿衣物。擦干皮肤后用干燥毛毯、睡袋或厚外套包裹全身（包括头部和颈部）。",
      hypoDo4: "<strong>优先温暖躯干核心：</strong>胸部、颈部、腋窝与腹股沟。可用体温贴合、温热毛毯或裹布暖袋（切忌滚烫）。",
      hypoDo5: "<strong>仅在患者完全清醒且能自主吞咽时</strong>，给予温热含糖无酒精饮品。严禁咖啡因与酒精。",
      hypoDo6: "保持患者水平静卧直至救援抵达。持续监测呼吸——如呼吸停止立即开始心肺复苏（CPR）。",
      hypoNever1: "用力揉搓皮肤或四肢——会将体表冰冷血液推向心脏导致危险。",
      hypoNever2: "将患者直接放入热水浴缸、热水淋浴或紧贴明火烘烤。",
      hypoNever3: "喂食酒精饮品，或让患者走动、吸烟。",
      hypoNever4: "误以为“不再发抖就是好转了”——停止寒颤意味着失温进入重度危险期。",

      frostRec1: "<strong>轻度冻伤（可逆）：</strong>皮肤麻木苍白、呈蜡状但触感仍柔软，伴有刺痛或酸痛。",
      frostRec2: "<strong>浅表冻伤：</strong>皮肤呈白黄色、触感发硬、局部失去知觉，复温后可能起水泡。",
      frostRec3: "<strong>深度冻伤：</strong>组织硬如木块、呈灰蓝或焦黑色、完全麻木、关节僵硬。可能造成永久损伤——需立刻送医。",
      frostDo1: "迅速脱离寒冷与大风环境。深度冻伤或合并失温时立即拨打急救电话。",
      frostDo2: "在肿胀发生前，尽快摘除潮湿的手套、袜子、戒指、手表与过紧的靴子。",
      frostDo3: "将患处浸泡在 <strong>37–39 °C（98–102 °F）温水</strong>（手感舒适的温热洗澡水）中 20–30 分钟，直至皮肤恢复红润柔软。",
      frostDo4: "若无温水，可用体温复温：将冻伤手指夹在腋下，或用温暖的掌心轻敷冻伤脸颊。",
      frostDo5: "复温后覆盖无菌敷料，用纱布将手指或脚趾逐一隔开，保持患处温暖并避免活动。",
      frostDo6: "若无禁忌可服用布洛芬缓解复温剧痛。即使轻度冻伤也建议尽快接受医生检查。",
      frostNever1: "用冰雪搓揉或大力按摩冻伤组织。",
      frostNever2: "使用直接热源——明火、火炉、电热毯或滚烫热水袋。",
      frostNever3: "挑破水泡，或用冻伤的双脚继续行走。",
      frostNever4: "在仍有再次受冻风险时强行复温——“冻结-解冻-再冻结”会造成远更严重的组织坏死，请先抵达安全避寒处。",

      contactsHeading: "紧急联络与避寒信息",
      contactsSub: "提前保存关键号码，确保停电且手机仅剩 8% 电量时也能一键拨出。",
      c911Kicker: "危及生命的紧急救援",
      c911Desc: "火警、急救、报警（中国大陆请拨 110 / 120 / 119）。点击可直接拨号；部分地区支持短信报警。",
      cPoisonKicker: "中毒控制热线 · 24/7",
      cPoisonDesc: "一氧化碳中毒、水源污染、误服药物及化学品暴露咨询。",
      c211Kicker: "本地社区援助与避寒中心",
      c211DescHtml: '社区服务热线：避寒庇护所、供暖补助与应急食物援助。亦可访问 <span class="linkish">211.org</span>。',
      cEmKicker: "本地应急管理部门",
      cEmNameLabel: "机构名称",
      cEmNamePh: "例如：市应急管理局 / 社区居委会",
      cEmPhoneLabel: "联系电话",
      cEmPhonePh: "例如：010-12345 或本地值班电话",
      cUtilKicker: "水电燃气抢修热线",
      cUtilNameLabel: "供电 / 供气 / 供暖公司",
      cUtilNamePh: "例如：国家电网 95598 / 燃气公司",
      cUtilPhoneLabel: "报修电话",
      cUtilPhonePh: "例如：95598",
      saveDeviceBtn: "保存到本机",
      emNoteDefault: "可在当地政府官网或应急管理部门查询并预先填入。",
      utilNoteDefault: "用于报告停电停暖或电线坠落——切勿靠近任何掉落电线。",
      savedOnDevice: "已保存至本机设备。",

      warmingTitle: "附近避寒场所与公共庇护点",
      warmingBadge: "实时地图数据 · 出行前请核实",
      warmingNoteHtml: "基于 OpenStreetMap 实时检索当前城市周边的应急避难所、社区服务中心与公共图书馆。<strong>寒潮期间开放时间可能临时调整，出行前请务必致电当地应急管理部门确认。</strong>",
      warmingLoading: "正在检索附近避难所、社区中心与公共图书馆…",
      warmingRefreshBtn: "重新检索",
      warmingOpenMapBtn: "地图导航",
      warmingSearchMapsBtn: "在地图中搜索附近避寒点",
      warmingEmpty: "附近暂未检索到已标注的避难所或图书馆，请点击上方地图搜索按钮或致电当地社区热线。",
      warmingError: "实时地图检索暂时不可用，请点击上方地图搜索按钮直达地图，或致电当地应急部门。",
      warmingTypes: {
        shelter: "应急避难所",
        social_facility: "社区援助站",
        community_centre: "社区中心",
        library: "公共图书馆"
      },
      warmingDisclaimer: "以上地点来自 OpenStreetMap 公开地图数据（按距离由近到远排序）。实际取暖开放与过夜政策请以当地官方通知为准；紧急危情请立即呼救。",
      regionDetectedPrefix: "当前地区：",
      regionAutoTag: "已自动识别",
      regionManualTag: "手动切换",
      regionSelectAria: "选择所在国家或地区以切换当地急救号码",
      deviceMobile: "手机端",
      deviceTablet: "平板端",
      deviceDesktop: "桌面端",
      toastRegionChanged: function (name, sos) { return "已切换地区：" + name + "（急救电话：" + sos + "）。"; },
      motionOffBtn: "关闭动画",
      motionOnLabel: "已关闭动画",
      motionOffLabel: "已开启动画",
      stripTemp: "当前温度",
      stripFeels: "体感",
      stripPrecip: "降雪/降水",
      stripWind: "风速风向",
      strip24h: "24h 曲线",
      riskLevels: {
        normal: "正常",
        caution: "注意",
        alert: "警戒",
        emergency: "紧急"
      },

      footerDesc: "为 Hackstead: Winterfest 构建的冬季应急安全工具。气象数据来自 Open-Meteo。无需账号、无追踪、免 API 密钥。",
      footerReady: "Ready.gov 冬季防灾指南",
      footerNws: "NWS 严寒安全手册",
      footerLegal: "本页内容仅作科普与防灾参考。遇紧急危情请立即拨打当地急救电话，并核实本地联络与避寒点信息。",

      // Dynamic strings
      updatedPrefix: "更新于当地 ",
      localSuffix: "",
      todayRange: function (hi, lo, sn) { return "今日 " + hi + " / " + lo + " · 预计降雪 " + sn; },
      windChillSub: "风寒体感",
      feelsLikeSub: "体感温度",
      of11: "/ 11",
      nowLabel: "现在",
      compassDirs: ["北", "东北", "东", "东南", "南", "西南", "西", "西北"],
      summaryParts: function (minT, minTime, maxG, gUnit, snowH, maxPop) {
        var parts = ["最低 " + minT + "（约 " + minTime + "）", "峰值阵风 " + maxG + " " + gUnit];
        if (snowH > 0) parts.push("未来 24 小时内有 " + snowH + " 小时降雪");
        else if (maxPop >= 30) parts.push("最高降水概率 " + maxPop + "%");
        return parts.join(" · ");
      },
      weatherUnavailable: "天气暂不可用",
      weatherErrorTitle: "无法加载实时天气数据",
      weatherErrorTail: "。请检查网络连接后点击刷新按钮。页面其余功能（防灾清单、物资计算器与严寒急救）仍可完全离线使用。",
      noMatchFor: function (q) { return '未找到“' + q + '”的匹配结果，请尝试附近的较大城市。'; },
      toastTypeTwo: "请至少输入两个字符的城市名称。",
      toastNoCity: function (q) { return '未找到城市“' + q + '”，请尝试附近的较大城市。'; },
      toastSearchFailed: "城市搜索失败，请检查网络连接后重试。",
      toastNoGeo: "当前浏览器不支持获取地理位置。",
      toastGeoDenied: "定位权限被拒绝，请直接搜索城市名称。",
      currentLocationName: "当前位置",
      toastRefreshing: "正在刷新天气实况…",
      toastNothingReset: "清单本来就是空的，无需重置。",
      confirmReset: "确定清空本机保存的所有清单勾选记录吗？",
      toastResetDone: "防灾清单已重置。",
      toastKitBuilt: function (n) { return "已为 " + n + " 人家庭生成 3 天应急物资清单。"; },
      toastCopied: "物资清单已复制到剪贴板。",
      toastCopyFail: "复制失败，请手动选中清单文本进行复制。",
      toastBuildFirst: "请先生成您的应急物资清单。",
      toastContactsSaved: "紧急联系人已保存至本机。",
      dismissToastTitle: "点击关闭提示",
      chartAria: function (startT, minT) { return "未来 24 小时温度趋势，从 " + startT + " 最低降至 " + minT + "。"; },
      callNowBtn: "一键拨号",
      customItemPh: "添加自定义防灾项（例如：给门前台阶撒融雪盐）",
      addItemBtn: "添加条目",
      customGroupTitle: "我的自定义清单",
      removeItemAria: "删除此项",
      toastCustomAdded: "已添加到自定义防灾清单。",
      toastCustomRemoved: "已删除该自定义条目。",

      wcTitle: "风寒体感与冻伤时间估算器",
      wcSub: "支持完全离线使用。滑动调节任意室外气温与风速，实时测算风寒体感与裸露皮肤冻伤风险。",
      wcSyncBtn: "同步当前城市",
      wcTempLabel: "室外气温",
      wcWindLabel: "风速",
      wcResultLabel: "风寒体感",
      wcFrostLabel: "冻伤风险评估",
      wcSafe: "低风险",
      wcSafeTime: "暂无快速冻伤风险",
      wcCaution: "注意保暖",
      wcCautionTime: "体感寒冷，外出请戴帽与手套",
      wcWarn: "严寒危险",
      wcWarnTime: "裸露皮肤 20–30 分钟可能冻伤",
      wcSevere: "极寒预警",
      wcSevereTime: "裸露皮肤 10 分钟内可能冻伤",
      wcCritical: "致命极寒",
      wcCriticalTime: "裸露皮肤 5 分钟内即可冻伤",
      wcFormulaNote: "遵循 NWS 风寒公式：适用于气温 ≤ 10 °C（50 °F）且风速 ≥ 4.8 km/h（3 mph）。",
      toastSyncedWeather: "已同步当前城市实时气温与风速。",

      progressCount: function (done, total) { return "已完成 " + done + " / " + total + " 项"; },
      progressNotes: [
        "建议优先搞定供暖与饮水——这两项在寒潮中最容易最先中断。",
        "开局不错！先确保供暖和饮水，再核对备用电源与常备药品。",
        "已完成超过四分之一。别漏掉处方药和车载应急包，关键时刻最容易忽略。",
        "进度过半！接下来完善紧急联系人与家庭平安联络方案。",
        "即将全部完成，只剩最后几项——您的准备已超过绝大多数人。",
        "全部准备就绪！建议每年 11 月复查电池电量、饮用水和药品有效期。"
      ],
      emptyDone: "暂未勾选任何已完成项，请从准备清单开始核对。",
      emptyTodo: "所有防灾准备项目均已完成——做得太棒了！",

      alertTags: { severe: "严重预警", warning: "橙色警报", advisory: "注意提示", clear: "暂无险情" },
      alertAllClearTitle: "暂未检测到严重冬季灾害",
      alertAllClearDetail: function (place, cond, t, windV, windU) {
        return place + " 未来 6 小时内未触及极寒、暴风雪、强阵风或冻雨结冰预警阈值。当前实况：" +
          cond + "，" + t + "，风速 " + windV + " " + windU +
          "。本结果基于预报数据自动计算，非官方气象台预警——请始终以当地官方通知为准。";
      },
      alertsText: {
        extremeColdTitle: "极寒风寒红色预警",
        extremeColdDetail: function (fl) { return "当前风寒体感低至 " + fl + "，裸露皮肤 10 分钟内即可冻伤。请留在室内，必须外出时严密遮盖全部皮肤，并致电关心独居亲友。"; },
        dangerColdTitle: "严寒低温警报",
        dangerColdDetail: function (fl) { return "当前风寒体感为 " + fl + "，裸露皮肤 20–30 分钟可能出现冻伤。请减少户外停留，多层保暖，并将宠物带回室内。"; },
        coldAdvTitle: "寒潮低温提示",
        coldAdvDetail: function (fl) { return "当前风寒体感为 " + fl + "，未遮盖皮肤会迅速失温不适。外出请戴帽与手套，车内常备保暖毛毯。"; },
        blizzardTitle: "可能出现暴风雪",
        blizzardDetail: function (sn, gv, gu) { return "未来 6 小时预计降雪约 " + sn + "，伴随最高 " + gv + " " + gu + " 阵风，极易出现白茫茫低能见度与风吹雪。请停止出行；如万不得已，车内务必携带毛毯、雪铲和满电手机。"; },
        blowingSnowTitle: "风吹雪 — 出行高风险",
        blowingSnowDetail: function (sn, gv, gu) { return "未来 6 小时预计降雪 " + sn + " 且阵风达 " + gv + " " + gu + "，道路结冰湿滑且能见度骤降，建议推迟非必要出行。"; },
        heavySnowTitle: "预计有强降雪",
        heavySnowDetail: function (sn) { return "未来 6 小时预计降雪 " + sn + "。请预留充足通行时间，保持车辆油箱在半箱以上，并及时清理排气管与通风口积雪。"; },
        highWindSevTitle: "强风严重预警",
        highWindSevDetail: function (gv, gu) { return "当前阵风已达 " + gv + " " + gu + "，极易导致树木倒伏与电线断裂。请远离窗户，切勿靠近掉落电线。"; },
        highWindWarnTitle: "大风警报",
        highWindWarnDetail: function (gv, gu) { return "阵风可达 " + gv + " " + gu + "。请加固室外松散物品，做好停电准备并立即为通讯设备充满电。"; },
        windAdvTitle: "大风提示",
        windAdvDetail: function (gv, gu) { return "阵风约 " + gv + " " + gu + "，风寒效应会令体感明显低于实际气温。请收好阳台或户外易吹落物品。"; },
        iceTitle: "冻雨与结冰风险",
        iceDetail: function (h) { return "未来 6 小时内预计约有 " + h + " 小时冻雨或冻毛毛雨。路面与人行道极度湿滑且易压断电线，请避免出行并备好手电筒。"; },
        blackIceTitle: "路面暗冰风险",
        blackIceDetail: function (t) { return "当前气温 " + t + " 伴随液态降水，未撒盐路面可能形成透明暗冰。步行请小步慢行，驾车经过桥梁与匝道务必减速。"; }
      },
      wmo: {
        0: "晴朗", 1: "大部晴朗", 2: "局部多云", 3: "阴天",
        45: "有雾", 48: "冻雾",
        51: "毛毛雨", 53: "小雨", 55: "浓毛毛雨",
        56: "轻度冻毛毛雨", 57: "强冻毛毛雨",
        61: "小雨", 63: "中雨", 65: "大雨",
        66: "冻雨", 67: "强冻雨",
        71: "小雪", 73: "中雪", 75: "大雪", 77: "米雪",
        80: "小阵雨", 81: "阵雨", 82: "强阵雨",
        85: "阵雪", 86: "强阵雪",
        95: "雷暴", 96: "雷暴伴冰雹", 99: "强雷暴伴冰雹",
        fallback: "天气多变"
      },
      kitMeta: function (people, opts) {
        var bits = [people + " 人家庭"];
        if (opts.elderly) bits.push("含长者");
        if (opts.children) bits.push("含儿童");
        if (opts.pets) bits.push("含宠物");
        if (opts.medical) bits.push("含医疗需求");
        return "3 天标准基准 · " + bits.join(" · ");
      },
      kitCopyHeader: "冬季应急物资清单 — ",
      kitCopyFooter: "由冬季应急中心生成 · 遵循 FEMA 3 天应急基准。",

      checklist: [
        {
          id: "heat", title: "供暖与房屋防护", icon: "i-home",
          items: [
            { id: "heat-furnace", t: "检修家中供暖设备", n: "寒潮到来前提前预约检修，暴雪当天维修排期往往爆满。" },
            { id: "heat-drafts", t: "封堵门窗缝隙防漏风", n: "使用密封条或卷起毛巾挡住门底冷风，守住室内热量。" },
            { id: "heat-shutoff", t: "确认室内水表与总水阀位置", n: "一旦水管冻裂，需要第一时间迅速关水止损。" },
            { id: "heat-drip", t: "极寒夜提前让水龙头细流滴水", n: "保持铅笔芯粗细水流释放水压，并敞开水槽下方橱柜门。" },
            { id: "heat-roof", t: "清理屋檐排水槽防范冰坝", n: "冰坝会导致融雪水倒灌渗入墙体与天花板。" },
            { id: "heat-branches", t: "修剪屋顶与电线上方树枝", n: "覆冰折断的树枝是引发大面积停电和屋损的首要原因。" }
          ]
        },
        {
          id: "power", title: "电力与照明", icon: "i-sun",
          items: [
            { id: "power-charge", t: "充满手机、电脑与充电宝", n: "暴雪前一天将所有数码设备与移动电源充至 100%。" },
            { id: "power-flashlights", t: "测试手电筒与头灯", n: "头灯可解放双手；尽量避免使用蜡烛以防火灾隐患。" },
            { id: "power-batteries", t: "备足对应型号的备用电池", n: "核对手电筒、收音机等设备实际使用的电池规格。" },
            { id: "power-radio", t: "备好电池或手摇式收音机", n: "断网停电时可收听气象广播与本地应急通知。" },
            { id: "power-gas", t: "提前加满汽车油箱", n: "加油站油泵依赖电力，至少保持半箱以上油量。" },
            { id: "power-heatplan", t: "敲定安全的备用取暖方案", n: "严禁在室内使用炭炉、燃气灶或发电机——警惕一氧化碳中毒！" }
          ]
        },
        {
          id: "water", title: "饮水与食物储备", icon: "i-drop",
          items: [
            { id: "water-store", t: "储备每人每天 3.8 升（1 加仑）饮水，备足 3 天", n: "涵盖饮用、简易烹饪及基本洗漱需求。" },
            { id: "water-tub", t: "必要时用浴缸或大桶蓄水冲厕", n: "若供水可能中断可提前蓄水，并做好标识防止误饮。" },
            { id: "water-food", t: "备足 3 天免煮即食食品", n: "罐头、花生酱、燕麦棒、饼干、常温奶与坚果。" },
            { id: "water-fridge", t: "提前调低冰箱与冷冻室温度", n: "满载冷冻室断电后可保冷约 48 小时，停电期间尽量少开门。" },
            { id: "water-opener", t: "备好手动开罐器与一次性餐具", n: "停电时电动开罐器无法工作，一次性纸盘可节省宝贵水源。" }
          ]
        },
        {
          id: "health", title: "健康与常备药物", icon: "i-heart",
          items: [
            { id: "health-rx", t: "续配常服处方药（至少 7 天用量）", n: "暴风雪期间药房可能停业且物流配送中断。" },
            { id: "health-kit", t: "检查家庭急救箱", n: "绷带、消毒液、退烧止痛药与体温计是否齐备有效。" },
            { id: "health-neighbors", t: "致电关心独居老人或邻里", n: "风暴前的一通问候往往能避免最严重的寒潮意外。" },
            { id: "health-info", t: "手写家庭成员病史与过敏清单", n: "每人一张卡片，随身放钱包或贴在橱柜内侧。" }
          ]
        },
        {
          id: "travel", title: "车辆与出行安全", icon: "i-wind",
          items: [
            { id: "travel-kit", t: "配齐车载冬季应急包", n: "毛毯、折叠雪铲、除冰刮板、防滑沙/猫砂、干粮与饮水。" },
            { id: "travel-charger", t: "车内常备车载充电器与保暖衣物", n: "若遇积雪被困，车内保暖与通讯电量至关重要。" },
            { id: "travel-check", t: "检查轮胎花纹、防冻液与玻璃水", n: "更换冬季抗冻玻璃水，确认轮胎抓地力可靠。" },
            { id: "travel-plan", t: "恶劣窗口期果断取消出行", n: "如必须外出，务必提前告知亲友行驶路线与预计抵达时间。" }
          ]
        },
        {
          id: "comms", title: "通讯与重要证件", icon: "i-phone",
          items: [
            { id: "comms-numbers", t: "保存本地应急与水电抢修电话", n: "可在下方“紧急联络”中保存至本机设备。" },
            { id: "comms-docs", t: "用防水袋收纳身份证件与保单", n: "连同处方复印件、房产证或租房合同妥善存放。" },
            { id: "comms-plan", t: "约定家庭失联后的联络人", n: "指定一位外地亲友作为中转联系人——本地基站最易拥堵。" },
            { id: "comms-alerts", t: "开启手机官方应急预警推送", n: "关注本地气象台预警并保持手机紧急广播开启。" }
          ]
        }
      ],

      buildKitGroups: function (people, opts) {
        var gal = people * 3;
        var liters = Math.round(gal * 3.785);
        var groups = [];

        groups.push({
          title: "饮水与食物", icon: "i-drop",
          items: [
            { name: "饮用水", detail: "<b>" + liters + " 升（" + gal + " 加仑）</b> — 每人每天 3.8 升 × 3 天" },
            { name: "免煮常温食品", detail: "<b>" + (people * 3) + " 人·天份量</b> — 罐头、花生酱、燕麦棒、苏打饼干" },
            { name: "手动开罐器", detail: "1 把 — 停电时电动开罐器完全失效" },
            { name: "冲泡热饮", detail: "速溶汤包、热可可、茶包与口服补液盐/电解质粉" },
            { name: "一次性餐具", detail: "纸盘与餐具，避免浪费宝贵的饮用水洗碗" }
          ]
        });

        groups.push({
          title: "保暖与避寒", icon: "i-home",
          items: [
            { name: "保暖毛毯", detail: "<b>" + (people * 2) + " 条羊毛或抓绒毯</b> — 每人 2 条" },
            { name: "睡袋", detail: "<b>" + people + " 个</b> — 优先选择零下温标款" },
            { name: "保暖内衣（贴身层）", detail: "<b>" + (people * 2) + " 套</b> — 保持干爽的分层穿搭远胜单件厚衣" },
            { name: "帽子、手套与羊毛袜", detail: "<b>" + (people * 2) + " 双羊毛袜</b>，每人配齐 1 套防风帽与手套" },
            { name: "铝箔应急保温毯", detail: "<b>" + (people * 2) + " 张</b> — 折叠后仅口袋大小，锁温效果极佳" },
            { name: "暖室密封材料", detail: "塑料薄膜与强力布基胶带，必要时集中全员于一间房保暖" },
            { name: "暖宝宝贴", detail: "1 整盒（约 40 对）" }
          ]
        });

        groups.push({
          title: "电力与照明", icon: "i-sun",
          items: [
            { name: "手电筒或头灯", detail: "<b>" + (people + 1) + " 支</b> — 每人 1 支外加 1 支备用" },
            { name: "备用电池", detail: "每台电池设备至少配足 2 套备用电池" },
            { name: "大容量充电宝", detail: "<b>" + people + " 个</b>，风暴前全部充至 100%" },
            { name: "电池/手摇应急收音机", detail: "1 台 — 支持气象波段或本地应急广播" },
            { name: "一氧化碳报警器", detail: "每层至少 1 个并测试电池 — 使用任何备用取暖设备时绝不可缺" },
            { name: "户外重型延长线", detail: "2 根 — 仅用于放置在室外的发电机（严禁室内运行）" }
          ]
        });

        groups.push({
          title: "健康与安全", icon: "i-heart",
          items: [
            { name: "家庭急救箱", detail: "1 套 — 含创可贴、绷带、消毒液、纱布、胶带与剪刀" },
            { name: "常服处方药", detail: "每人至少 <b>7 天用量</b>，附手写剂量与用药清单" },
            { name: "非处方常备药", detail: "解热镇痛药、抗过敏药与止泻药" },
            { name: "电子体温计", detail: "1 支，配备用纽扣电池" },
            { name: "N95 或防尘口罩", detail: "<b>" + (people * 2) + " 只</b> — 供清雪或防寒风沙使用" },
            { name: "融雪剂或防滑粗砂", detail: "1 袋 — 用于家门台阶、通道及车辆脱困" },
            { name: "家用灭火器", detail: "每层 1 具，确认压力表在一年内检定有效" }
          ]
        });

        if (opts.elderly) {
          groups.push({
            title: "长者专属增配", icon: "i-heart",
            items: [
              { name: "处方药加倍储备", detail: "每种常服药物备足 <b>7–14 天用量</b>，定期轮换防过期" },
              { name: "备用眼镜与助听器", detail: "连同一整板备用助听器电池" },
              { name: "助行器具", detail: "拐杖、助行器或轮椅放于室内顺手处，备一双防滑鞋" },
              { name: "依赖电力医疗设备预案", detail: "制氧机、雾化器备用电源；提前向供电公司登记医疗重点保障" },
              { name: "大字版应急联络卡", detail: "用 18pt 以上粗大字体打印紧急号码与病史" },
              { name: "每日平安联络人", detail: "指定一位亲友在寒潮期间每日两次致电确认平安" }
            ]
          });
        }

        if (opts.children) {
          groups.push({
            title: "儿童专属增配", icon: "i-heart",
            items: [
              { name: "纸尿裤与湿巾", detail: "备足 <b>3 天用量</b> — 尺码临界时选大一码" },
              { name: "奶粉或辅食", detail: "备足 <b>3 天份</b>，配齐奶瓶与冲泡专用纯净水" },
              { name: "儿童防寒装备", detail: "保暖防滑雪地靴、防风滑雪裤、连指手套与护耳帽" },
              { name: "情绪安抚物品", detail: "心爱玩具、小毯子、绘本或纸牌——停电容易令孩子不安" },
              { name: "儿童安全照明", detail: "充电式小夜灯或儿童专用手电" },
              { name: "儿童应急信息卡", detail: "学校/托育电话、过敏史及监护人联络方式" }
            ]
          });
        }

        if (opts.pets) {
          groups.push({
            title: "宠物专属增配", icon: "i-heart",
            items: [
              { name: "宠粮与饮水", detail: "备足 <b>3 天份</b>，配食碗及湿粮专用手动开罐器" },
              { name: "牵引绳、胸背与航空箱", detail: "每只宠物 1 套 — 暴雪期间航空箱放门边随时可用" },
              { name: "宠物药品与免疫证明", detail: "若需前往避寒中心，疫苗记录尤为重要" },
              { name: "猫砂或拾便袋", detail: "3 天用量；深雪天气宠物可能拒绝出门排泄" },
              { name: "近期清晰照片", detail: "手机留存近期正面照，以防走失寻宠" }
            ]
          });
        }

        if (opts.medical) {
          groups.push({
            title: "特殊医疗需求增配", icon: "i-heart",
            items: [
              { name: "保温药盒", detail: "用于胰岛素或温敏药物的冰袋与便携保温盒" },
              { name: "医疗设备备用电源", detail: "呼吸机（CPAP）满电备用电池，明确断电后的手动替代方案" },
              { name: "医疗摘要表", detail: "诊断记录、用药剂量、过敏史、主治医生及药房电话" },
              { name: "供电公司生命支持备案", detail: "向当地供电局申请将住所标记为医疗优先复电地址" },
              { name: "医用耗材储备", detail: "导尿管、造口袋、血糖试纸等至少备足 7 天" }
            ]
          });
        }

        groups.push({
          title: "通讯与证件", icon: "i-phone",
          items: [
            { name: "防水证件袋", detail: "身份证、医保卡、保单、处方及房产/租约复印件" },
            { name: "紧急联络卡", detail: "<b>" + people + " 张</b> — 每人随身 1 张，车内另放 1 张" },
            { name: "备用现金", detail: "少量小面额纸币 — 停电断网时移动支付与 POS 机将无法使用" },
            { name: "纸质家庭应急方案", detail: "集合地点、外地联络人与水电抢修电话" },
            { name: "本地纸质地图", detail: "1 份 — 手机耗尽电量时用于辨识避寒点与主干道" }
          ]
        });

        groups.push({
          title: "车载应急包", icon: "i-wind",
          items: [
            { name: "冬季随车工具", detail: "毛毯、折叠雪铲、除冰铲、搭电线、防滑沙或猫砂" },
            { name: "抗冻干粮与饮水", detail: "3 天份耐冻高热量零食（硬糖、坚果、肉干）" },
            { name: "车载充电装备", detail: "12V 点烟器充电线外加手套箱常备满电充电宝" },
            { name: "反光背心与强光手电", detail: "夜间在路肩处理车辆时提升醒目度保障安全" }
          ]
        });

        return groups;
      }
    }
  };

  global.WEH_I18N = DICT;

  global.WEH_REGIONS = {
    CN: {
      code: "CN", flag: "CN", mapProvider: "amap",
      nameEn: "China (Mainland)", nameZh: "中国大陆",
      sos: "120", sosTel: "120",
      cards: [
        { num: "120", tel: "120", emergency: true,
          kEn: "Medical emergency", kZh: "医疗急救中心",
          dEn: "24/7 ambulance & hypothermia/frostbite emergency. Police: 110 · Fire: 119.",
          dZh: "24小时医疗急救（失温、冻伤危重立即拨打）。报警 110 · 火警 119。" },
        { num: "110 / 119", tel: "110", emergency: false,
          kEn: "Police & Fire rescue", kZh: "报警与消防救援",
          dEn: "110 for police assistance, 119 for fire & trapped vehicle/snow rescue.",
          dZh: "110 公安报警求助，119 消防应急与暴雪被困救援。" },
        { num: "12345", tel: "12345", emergency: false,
          kEn: "Citizen & warming hotline", kZh: "政务服务与避寒救助热线",
          dEn: "Local government 24/7 hotline for warming shelters, heating outages, and utility help.",
          dZh: "24小时政务便民热线：查询当地开放避寒点、供暖故障投诉与紧急救助。" }
      ]
    },
    US: {
      code: "US", flag: "US", mapProvider: "google",
      nameEn: "United States", nameZh: "美国",
      sos: "911", sosTel: "911",
      cards: [
        { num: "911", tel: "911", emergency: true,
          kEn: "Life-threatening emergency", kZh: "危及生命的紧急救援",
          dEn: "Fire, medical, police. Tap to call. Text-to-911 is available in many areas.",
          dZh: "火警、医疗急救与警察。点击直接拨号，多地支持短信发送至 911。" },
        { num: "1-800-222-1222", tel: "18002221222", emergency: false,
          kEn: "Poison Control · 24/7", kZh: "中毒控制热线 · 24/7",
          dEn: "Carbon monoxide, contaminated water, medication mistakes, chemical exposure.",
          dZh: "一氧化碳中毒、水源污染、误服药物及化学品暴露 24 小时咨询。" },
        { num: "211", tel: "211", emergency: false,
          kEn: "Local help & warming centers", kZh: "本地社区援助与避寒中心",
          dEn: "Community services line: shelters, warming centers, utility assistance, food (211.org).",
          dZh: "社区服务热线：查询避寒庇护所、供暖补助与应急食物援助（211.org）。" }
      ]
    },
    CA: {
      code: "CA", flag: "CA", mapProvider: "google",
      nameEn: "Canada", nameZh: "加拿大",
      sos: "911", sosTel: "911",
      cards: [
        { num: "911", tel: "911", emergency: true,
          kEn: "Life-threatening emergency", kZh: "紧急救援（火警/急救/警察）",
          dEn: "Fire, medical, police across Canada. Tap to call immediately.",
          dZh: "加拿大全境火警、医疗急救与警察热线，点击直接拨号。" },
        { num: "1-844-764-7669", tel: "18447647669", emergency: false,
          kEn: "Poison Control · 24/7", kZh: "中毒控制中心 · 24/7",
          dEn: "National toll-free poison & carbon monoxide guidance.",
          dZh: "加拿大全国免费中毒与一氧化碳暴露应急咨询。" },
        { num: "211", tel: "211", emergency: false,
          kEn: "Warming centers & social help", kZh: "避寒中心与社区援助",
          dEn: "24/7 community helpline for shelters, warming centers, and winter relief (211.ca).",
          dZh: "24小时社区服务热线：查询庇护所、避寒中心与冬季援助（211.ca）。" }
      ]
    },
    GB: {
      code: "GB", flag: "UK", mapProvider: "google",
      nameEn: "United Kingdom", nameZh: "英国",
      sos: "999", sosTel: "999",
      cards: [
        { num: "999", tel: "999", emergency: true,
          kEn: "Life-threatening emergency", kZh: "紧急救援（急救/消防/警察）",
          dEn: "Ambulance, fire, police, coastguard (112 also works). Tap to call.",
          dZh: "救护车、消防、警察与海岸警卫队（拨打 112 同样有效）。" },
        { num: "111", tel: "111", emergency: false,
          kEn: "NHS 111 · Urgent medical", kZh: "NHS 111 · 非危重医疗指导",
          dEn: "24/7 medical advice for mild cold injuries and urgent non-life-threatening care.",
          dZh: "24小时医疗咨询，适用于轻度冻伤或非危及生命的紧急健康评估。" },
        { num: "105", tel: "105", emergency: false,
          kEn: "Power cut helpline", kZh: "全国停电报修专线",
          dEn: "Free national number to report power outages and damaged power lines.",
          dZh: "英国免费全国停电及线路受损报修热线。" }
      ]
    },
    EU: {
      code: "EU", flag: "EU", mapProvider: "google",
      nameEn: "Europe (EU)", nameZh: "欧洲（欧盟通用）",
      sos: "112", sosTel: "112",
      cards: [
        { num: "112", tel: "112", emergency: true,
          kEn: "European emergency number", kZh: "欧洲统一紧急救援",
          dEn: "Free 24/7 ambulance, fire, and police across all EU member states.",
          dZh: "欧盟全境免费 24 小时救护车、消防与警察统一热线。" },
        { num: "116 117", tel: "116117", emergency: false,
          kEn: "On-call medical service", kZh: "非急救值班医疗热线",
          dEn: "Non-life-threatening medical assistance available in many EU countries.",
          dZh: "多国通用的非危重夜间及节假日医疗咨询服务。" },
        { num: "112", tel: "112", emergency: false,
          kEn: "Local municipal shelters", kZh: "市政避寒点与灾害救援",
          dEn: "Contact local municipal civil protection or check official city alerts.",
          dZh: "查询当地市政民防部门通知或拨打 112 获取紧急避难协助。" }
      ]
    },
    JP: {
      code: "JP", flag: "JP", mapProvider: "google",
      nameEn: "Japan", nameZh: "日本",
      sos: "119", sosTel: "119",
      cards: [
        { num: "119", tel: "119", emergency: true,
          kEn: "Ambulance & Fire rescue", kZh: "急救车与消防救援",
          dEn: "24/7 medical emergency, hypothermia/frostbite ambulance, and fire.",
          dZh: "24小时医疗急救、失温冻伤救护车与消防救援。" },
        { num: "110", tel: "110", emergency: false,
          kEn: "Police emergency", kZh: "警察报警热线",
          dEn: "Traffic accidents, stranded motorists, and public safety emergencies.",
          dZh: "暴雪交通事故、道路受困与公共安全报警。" },
        { num: "171", tel: "171", emergency: false,
          kEn: "Disaster Emergency Message", kZh: "灾害用应急留言板",
          dEn: "NTT disaster voice message board when phone lines are congested.",
          dZh: "极端灾害通讯拥堵时的官方语音平安留言服务。" }
      ]
    },
    KR: {
      code: "KR", flag: "KR", mapProvider: "google",
      nameEn: "South Korea", nameZh: "韩国",
      sos: "119", sosTel: "119",
      cards: [
        { num: "119", tel: "119", emergency: true,
          kEn: "Ambulance & Fire rescue", kZh: "急救与消防救援",
          dEn: "24/7 emergency medical, rescue, and fire services.",
          dZh: "24小时医疗急救、灾害救助与消防热线。" },
        { num: "112", tel: "112", emergency: false,
          kEn: "Police emergency", kZh: "警察报警热线",
          dEn: "Police assistance and emergency road safety.",
          dZh: "公安报警与恶劣天气道路安全救助。" },
        { num: "120", tel: "120", emergency: false,
          kEn: "Dasan Call Center", kZh: "市政便民与避寒中心查询",
          dEn: "Local municipal info for cold-wave shelters and utility outages.",
          dZh: "查询当地开放寒潮避难所与市政供暖/停电信息。" }
      ]
    },
    HK: {
      code: "HK", flag: "HK", mapProvider: "google",
      nameEn: "Hong Kong", nameZh: "中国香港",
      sos: "999", sosTel: "999",
      cards: [
        { num: "999", tel: "999", emergency: true,
          kEn: "Emergency services", kZh: "紧急救援（报警/急救/消防）",
          dEn: "Police, fire, and ambulance. Tap to call immediately.",
          dZh: "警察、消防及救护车 24 小时紧急热线，点击直接拨号。" },
        { num: "2572 8427", tel: "25728427", emergency: false,
          kEn: "HAD Cold Shelter Hotline", kZh: "民政事务总署避寒中心热线",
          dEn: "Home Affairs Department hotline for temporary cold shelters.",
          dZh: "查询全港临时避寒中心实时开放位置与时间。" },
        { num: "1823", tel: "1823", emergency: false,
          kEn: "1823 Government Hotline", kZh: "1823 政府一站通热线",
          dEn: "24/7 general government inquiries and public facility assistance.",
          dZh: "24小时政府综合查询及公共设施故障报告热线。" }
      ]
    },
    TW: {
      code: "TW", flag: "TW", mapProvider: "google",
      nameEn: "Taiwan", nameZh: "中国台湾",
      sos: "119", sosTel: "119",
      cards: [
        { num: "119", tel: "119", emergency: true,
          kEn: "Ambulance & Fire rescue", kZh: "紧急救护与消防",
          dEn: "24/7 medical emergency and fire rescue.",
          dZh: "24小时紧急医疗救护与消防救援热线。" },
        { num: "110", tel: "110", emergency: false,
          kEn: "Police emergency", kZh: "报警专线",
          dEn: "Police assistance and emergency road rescue.",
          dZh: "警方紧急协助与寒流道路受困通报。" },
        { num: "1999", tel: "1999", emergency: false,
          kEn: "Citizen Hotline", kZh: "市民服务与避寒收容热线",
          dEn: "County/city 24/7 hotline for cold-wave shelters and utility issues.",
          dZh: "各县市 24 小时便民热线，查询低温避寒收容处所与民生抢修。" }
      ]
    },
    AU: {
      code: "AU", flag: "AU", mapProvider: "google",
      nameEn: "Australia", nameZh: "澳大利亚",
      sos: "000", sosTel: "000",
      cards: [
        { num: "000", tel: "000", emergency: true,
          kEn: "Life-threatening emergency", kZh: "紧急救援（急救/消防/警察）",
          dEn: "Triple Zero: police, fire, ambulance across Australia.",
          dZh: "澳大利亚全国警察、消防与救护车紧急电话。" },
        { num: "132 500", tel: "132500", emergency: false,
          kEn: "SES Storm & Flood Rescue", kZh: "SES 暴风雪与灾害应急救援",
          dEn: "State Emergency Service for severe storm, snow, and tree damage.",
          dZh: "国家应急服务局（SES）恶劣风暴、树木倒伏与受困协助。" },
        { num: "13 11 26", tel: "131126", emergency: false,
          kEn: "Poisons Information Centre", kZh: "中毒信息咨询中心 · 24/7",
          dEn: "24/7 advice for carbon monoxide and poisoning emergencies.",
          dZh: "24小时一氧化碳及各类中毒应急医疗咨询。" }
      ]
    }
  };
})(window);
