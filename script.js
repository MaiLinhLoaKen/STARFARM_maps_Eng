/* ============================================================
   A DELTA UNDER PRESSURE: story page script

   CONTENTS
    1. Pictures, map addresses and settings   (edit these)
    2. GeoServer maps                         (optional, edit these)
    3. Helpers and picture loading
    4. Chart drawing (line chart, stacked area chart)
    5. Total Crop Surface: data, tabs, previous / next
    6. Cropping Intensity: steps that scroll with the map
    7. Methane: charts and swipe compare
    8. Navigation bar: highlight and sizing
    9. Keep the crop panel the same height
   10. Enlarge a chart (lightbox)
   11. Illustration frames
   12. GeoServer map layers
   13. Click-to-interact cover for maps
   14. Expand / retract buttons for maps
   15. Share button
   16. Changes in Cultivation Practices: view buttons
   17. Add Back button
   ============================================================ */

/* ============================================================
   1. PICTURES, MAP ADDRESSES AND SETTINGS (edit these)
   Replace any path with your own picture or map: a file in the assets folder
   (or a full web address). Keep the quotes and the commas. Save the file and
   refresh the page.
   ============================================================ */
const IMG = {
  /* Page backgrounds and small pictures */
  cover: "/STARFARM_maps_Eng/StoryMap_Photo/bigpainting.png",
  nextBg: "/STARFARM_maps_Eng/StoryMap_Photo/sen_flower_pattern.jpg",
  quoteBg: "/STARFARM_maps_Eng/assets/quote-bg.jpg", // picture behind the farmer quote
  favicon: "/STARFARM_maps_Eng/StoryMap_Photo/ACROSS_Logo.png", // logo shown on the browser tab
  qr: "/STARFARM_maps_Eng/StoryMap_Photo/starfarm_maps_qr.png", // QR code in the share box

  /* Illustrations */
  farmer: "/STARFARM_maps_Eng/StoryMap_Photo/TrongLua6.png", // farmer planting rice
  cropFarmer: "/STARFARM_maps_Eng/StoryMap_Photo/TrongLua5.png", // picture beside the Total Crop Surface text: change the file name
  farmerHoe: "/STARFARM_maps_Eng/StoryMap_Photo/TrongLua7.png", // farmer hoeing
  tractor: "/STARFARM_maps_Eng/StoryMap_Photo/xekeo.png",
  boatLotus: "/STARFARM_maps_Eng/StoryMap_Photo/LotusHarvest.png", // lotus harvest
  boatFishing: "/STARFARM_maps_Eng/StoryMap_Photo/Fishing.png",

  /* Logos */
  logos: "/STARFARM_maps_Eng/StoryMap_Photo/logos_row (1).png", // partner logos under the first illustration
  footerLogos: "/STARFARM_maps_Eng/StoryMap_Photo/logos_row (1).png", // logos in the About us column

  /* Maps (web pages shown in iframes) */
  overview: "/STARFARM_maps_Eng/WebGIS_Provinces/index_province.html", // Vietnam Mekong Delta
  salinity: "/STARFARM_maps_Eng/WebGIS_SWI/index_swi.html", // Saltwater Intrusion
  methaneCf: "/STARFARM_maps_Eng/WebGIS_Methane/WebGIS_Methane_Scen1/index_me1.html", // 100% continuous flooding (left)
  methaneAwd: "/STARFARM_maps_Eng/WebGIS_Methane/WebGIS_Methane_Scen11/index_me11.html", // 100% AWD (right)

  /* Changes in Cultivation Practices maps */
  pctchg: "/STARFARM_maps_Eng/WebGIS_Change/WebGIS_Change_PctChg_v2/index_pctchg_v2.html",
  plantareachg: "/STARFARM_maps_Eng/WebGIS_Change/WebGIS_Change_PlantAreaChg_v2/index_pac_v2.html",

  /* Total Crop Surface maps, one per province */
  province: {
    all: "/STARFARM_maps_Eng/StoryMap_Photo/Lua_pattern copy.jpg", // "All provinces" slide (first slide): paste the map link between the quotes
    angiang: "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_AnGiang/index_tcs_ag.html",
    camau: "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_CaMau/index_tcs_cm.html",
    cantho: "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_CanTho/index_tcs_ct.html",
    dongthap: "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_DongThap/index_tcs_dt.html",
    tayninh: "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_TayNinh/index_tcs_tn.html",
    vinhlong: "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_VinhLong/index_tcs_vl.html",
  },

  /* Cropping Intensity maps, one per year */
  intensity: {
    2018: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2018/index_ci2018.html",
    2019: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2019/index_ci2019.html",
    2020: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2020/index_ci2020.html",
    2021: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2021/index_ci2021.html",
    2022: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2022/index_ci2022.html",
    2023: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2023/index_ci2023.html",
    2024: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2024/index_ci2024.html",
  },
};

/* Your website address for the share box, e.g. "https://my-site.com/story/".
   Leave "" to use the address of the page being viewed. */
const SHARE_URL = "";

/* ============================================================
   2. GEOSERVER MAPS (optional)
   Type a layer name to show a live GeoServer map in place of that picture;
   leave "" to keep the picture.
   Layer names look like "workspace:layername" (several layers: "ws:a,ws:b").
   Needs internet, and the two Leaflet lines in index.html must be un-commented.
   If this page is on https, your GeoServer address must be https too.
   ============================================================ */
const GEO = {
  url: "http://localhost:8080/geoserver/wms", // your GeoServer WMS address
  basemap: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", // background map; "" for none
  center: [10.1, 105.6], // starting view: [latitude, longitude]
  zoom: 8, // starting zoom

  overview: "", // Vietnam Mekong Delta map
  salinity: "", // Saltwater Intrusion map
  methaneCf: "", // methane maps (they pan and zoom together)
  methaneAwd: "",
  province: { all: "", angiang: "", dongthap: "", tayninh: "", vinhlong: "", cantho: "", camau: "" }, // Total Crop Surface
  intensity: { 2018: "", 2019: "", 2020: "", 2021: "", 2022: "", 2023: "", 2024: "" }, // Cropping Intensity
};

/* ============================================================
   3. HELPERS AND PICTURE LOADING
   ============================================================ */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* A picture that fails to load is hidden instead of showing a broken-image icon */
document.addEventListener(
  "error",
  (e) => {
    if (e.target.tagName === "IMG") e.target.style.visibility = "hidden";
  },
  true,
);

/* Live (GeoServer) maps, filled in by section 12 */
const liveMaps = {};

/* Pass the picture paths to the stylesheet and the browser tab */
const rootStyle = document.documentElement.style;
rootStyle.setProperty("--cover-bg", "url('" + IMG.cover + "')");
rootStyle.setProperty("--next-bg", "url('" + IMG.nextBg + "')");
rootStyle.setProperty("--quote-bg", "url('" + IMG.quoteBg + "')");
$("#favicon").href = IMG.favicon;

/* Pictures: <img data-img="name"> gets its address from IMG.name, and loads lazily */
$$("img[data-img]").forEach((img) => {
  img.loading = "lazy";
  img.decoding = "async";
  img.src = IMG[img.dataset.img];
});

/* Map pages (<iframe data-img="name">) load only when they are near the screen, and are
   emptied again when far away, so the page never holds every map in memory at once */
const frameObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      clearTimeout(target._frameTimer);
      if (isIntersecting) {
        // load only if the map is still near after half a second (not while flying past it)
        target._frameTimer = setTimeout(() => {
          const currentSrc = target.getAttribute("src");
          if (!currentSrc || currentSrc === "about:blank") target.src = target.dataset.src;
        }, 500);
      } else {
        // empty it only after it has been far away for 4 seconds
        target._frameTimer = setTimeout(() => {
          if (target.getAttribute("src")) target.src = "about:blank";
        }, 4000);
      }
    });
  },
  { rootMargin: "400px 0px" },
);

$$("iframe[data-img]").forEach((frame) => {
  frame.dataset.src = IMG[frame.dataset.img];
  frameObserver.observe(frame);
});

/* Smooth scrolling without slowing the page:
   handlers run at most once per frame / after resizing stops */
const oncePerFrame = (fn) => {
  let waiting = false;
  return () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      fn();
    });
  };
};

const debounce = (fn, ms = 150) => {
  let timer;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(fn, ms);
  };
};

/* Placeholder labels of illustrations show the real picture path */
$$(".ill").forEach((frame) => {
  const img = frame.querySelector("[data-img]");
  if (img) frame.dataset.label = frame.dataset.label.replace(/\(.*\)/, "(" + IMG[img.dataset.img] + ")");
});

/* ============================================================
   4. CHART DRAWING
   Both functions draw into an <svg> element that has a viewBox.
   ============================================================ */

/* Line chart.
   labels: text under each point;  values: one number per label.
   options:
     min, max, ticks   vertical range and number of grid lines
     formatTick(v)     text on the vertical axis
     formatValue(v)    text above each point
     color             line colour
     unit              vertical axis title
     bottomPad         room under the chart for the labels (default 40)
     rotateLabels      tilt the labels by 45° (for long labels)
     labelEvery        show only every n-th label
     valueLabelEvery   show only every n-th value (the last one is always shown) */
function drawLineChart(svg, labels, values, options) {
  const width = +svg.viewBox.baseVal.width;
  const height = +svg.viewBox.baseVal.height;
  const padLeft = 58;
  const padRight = 18;
  const padTop = 26;
  const padBottom = options.bottomPad || 40;
  const count = values.length;

  const xAt = (i) => padLeft + (i * (width - padLeft - padRight)) / (count - 1);
  const yAt = (v) =>
    height - padBottom - ((v - options.min) / (options.max - options.min)) * (height - padTop - padBottom);

  let markup = "";

  // horizontal grid lines with their values
  for (let k = 0; k <= options.ticks; k++) {
    const v = options.min + (k * (options.max - options.min)) / options.ticks;
    markup += `<line x1="${padLeft}" x2="${width - padRight}" y1="${yAt(v)}" y2="${yAt(v)}" stroke="#8aa0a8" stroke-opacity=".35"/><text x="${padLeft - 8}" y="${yAt(v) + 4}" text-anchor="end" font-size="12">${options.formatTick(v)}</text>`;
  }

  // labels under the chart
  labels.forEach((label, i) => {
    if (!options.labelEvery || i % options.labelEvery === 0) {
      markup += options.rotateLabels
        ? `<text transform="translate(${xAt(i) + 4},${height - padBottom + 14}) rotate(-45)" text-anchor="end">${label}</text>`
        : `<text x="${xAt(i)}" y="${height - padBottom + 20}" text-anchor="middle" font-size="12">${label}</text>`;
    }
  });

  // vertical axis title
  if (options.unit) {
    markup += `<text transform="translate(11,${(padTop + height - padBottom) / 2}) rotate(-90)" text-anchor="middle" style="font-weight:700;fill:var(--blue)">${options.unit}</text>`;
  }

  // the line, then a dot and a value above each point
  markup += `<polyline fill="none" stroke="${options.color}" stroke-width="3" points="${values.map((v, i) => xAt(i) + "," + yAt(v)).join(" ")}"/>`;
  values.forEach((v, i) => {
    markup += `<circle cx="${xAt(i)}" cy="${yAt(v)}" r="5" fill="${options.color}"/>`;
    if (!options.valueLabelEvery || i % options.valueLabelEvery === 0 || i === count - 1) {
      markup += `<text x="${xAt(i)}" y="${yAt(v) - 10}" text-anchor="middle" font-size="12">${options.formatValue(v)}</text>`;
    }
  });

  svg.innerHTML = markup;
}

/* 100% stacked area chart.
   series: [{ name, color, v: [one number per label] }]; the first series is drawn at the bottom.
   options: unit (vertical axis title), bottomPad (room for the labels and legend) */
function drawStackedAreaChart(svg, labels, series, options) {
  const width = +svg.viewBox.baseVal.width;
  const height = +svg.viewBox.baseVal.height;
  const padLeft = 58;
  const padRight = 18;
  const padTop = 20;
  const padBottom = options.bottomPad || 40;
  const count = labels.length;

  const xAt = (i) => padLeft + (i * (width - padLeft - padRight)) / (count - 1);
  const yAt = (percent) => height - padBottom - (percent / 100) * (height - padTop - padBottom);

  // total of all series at each label, so every column adds up to 100%
  const totals = labels.map((_, i) => series.reduce((sum, s) => sum + s.v[i], 0));

  let markup = "";

  // horizontal grid lines: 0%, 20% ... 100%
  for (let k = 0; k <= 5; k++) {
    const percent = k * 20;
    markup += `<line x1="${padLeft}" x2="${width - padRight}" y1="${yAt(percent)}" y2="${yAt(percent)}" stroke="#8aa0a8" stroke-opacity=".35"/><text x="${padLeft - 8}" y="${yAt(percent) + 4}" text-anchor="end" font-size="12">${percent}%</text>`;
  }

  // labels under the chart and the vertical axis title
  labels.forEach((label, i) => {
    markup += `<text x="${xAt(i)}" y="${height - padBottom + 18}" text-anchor="middle" font-size="12">${label}</text>`;
  });
  markup += `<text transform="translate(11,${(padTop + height - padBottom) / 2}) rotate(-90)" text-anchor="middle" style="font-weight:700;fill:var(--blue)">${options.unit}</text>`;

  // one band per series, stacked on top of the previous one
  const runningTop = labels.map(() => 0);
  series.forEach((s) => {
    const bottomEdge = runningTop.slice();
    const topEdge = runningTop.map((base, i) => base + (s.v[i] / totals[i]) * 100);
    const points = topEdge
      .map((p, i) => xAt(i) + "," + yAt(p))
      .concat(bottomEdge.map((p, i) => xAt(i) + "," + yAt(p)).reverse());
    markup += `<polygon points="${points.join(" ")}" fill="${s.color}" stroke="var(--card)" stroke-width="1" stroke-linejoin="round"><title>${s.name}</title></polygon>`;
    topEdge.forEach((p, i) => (runningTop[i] = p));
  });

  // legend: 3 columns under the chart
  const columnWidth = (width - padLeft - padRight) / 3;
  series.forEach((s, k) => {
    const legendX = padLeft + (k % 3) * columnWidth;
    const legendY = height - 30 + Math.floor(k / 3) * 18;
    markup += `<rect x="${legendX}" y="${legendY - 9}" width="11" height="11" rx="2" fill="${s.color}" stroke="#8aa0a8" stroke-opacity=".5" stroke-width=".7"/><text x="${legendX + 16}" y="${legendY + 1}" font-size="11.5">${s.name}</text>`;
  });

  svg.innerHTML = markup;
}

/* ============================================================
   5. TOTAL CROP SURFACE: DATA, TABS, PREVIOUS / NEXT
   ============================================================ */

/* --- 5a. Loading maps smoothly --- */

/* Loads a map page in a hidden frame, then fades it in over the old one */
function crossfadeMap(box, url) {
  box.classList.add("fade-box");

  // no map address yet: leave the box blank
  if (!url) {
    box.querySelectorAll("iframe").forEach((frame) => {
      frame.dataset.url = "";
      frame.classList.remove("show");
      if (frame.getAttribute("src")) frame.src = "about:blank";
    });
    return;
  }

  const current = box.querySelector("iframe.show");
  if (current && current.dataset.url === url) return; // already showing

  // first map: just load it
  if (!current) {
    const first = box.querySelector("iframe");
    first.dataset.url = url;
    first.src = url;
    first.classList.add("show");
    return;
  }

  // otherwise load the new map in the spare frame (made if needed) and fade between the two
  let next = [...box.querySelectorAll("iframe")].find((frame) => frame !== current);
  if (!next) {
    next = document.createElement("iframe");
    next.title = current.title;
    box.append(next);
  }
  next.dataset.url = url;
  next.onload = () => {
    if (next.dataset.url !== url) return; // reader already moved on
    next.classList.add("show");
    current.classList.remove("show");
    current.classList.add("leaving");
    setTimeout(() => {
      current.classList.remove("leaving");
      current.dataset.url = "";
      current.src = "about:blank"; // free the memory of the old map
    }, 700);
  };
  next.src = url;
}

/* Remember when the page last scrolled, so maps load only once scrolling slows down */
let lastScrollTime = 0;
addEventListener(
  "scroll",
  () => {
    lastScrollTime = performance.now();
  },
  { passive: true },
);

/* Map boxes that are currently near the screen */
const nearbyMapBoxes = new Set();

/* Watches the map boxes: remembers which are near, and empties the ones that stay far away */
const mapBoxObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      clearTimeout(target._unloadTimer);
      if (isIntersecting) {
        nearbyMapBoxes.add(target);
        if (target._wantedUrl) showMap(target, target._wantedUrl, 500);
      } else {
        nearbyMapBoxes.delete(target);
        clearTimeout(target._loadTimer); // cancel a load that has not started
        target._unloadTimer = setTimeout(() => {
          // empty only after 4 seconds away
          target.querySelectorAll("iframe").forEach((frame) => {
            frame.dataset.url = "";
            frame.classList.remove("show");
            if (frame.getAttribute("src")) frame.src = "about:blank";
          });
        }, 4000);
      }
    });
  },
  { rootMargin: "400px 0px" },
);

/* Shows a map page in a box. Waits a moment (so fast clicking/scrolling does not start
   many loads) and only loads while the box is near the screen. */
function showMap(box, url, waitMs) {
  box._wantedUrl = url;
  clearTimeout(box._loadTimer);
  const tryLoad = () => {
    // still scrolling: wait a little more
    if (performance.now() - lastScrollTime < 250) {
      box._loadTimer = setTimeout(tryLoad, 250);
      return;
    }
    if (nearbyMapBoxes.has(box)) crossfadeMap(box, url);
  };
  box._loadTimer = setTimeout(tryLoad, waitMs);
}

const provinceMapBox = $("#pmap").parentElement;
const intensityMapBox = $("#imap");
mapBoxObserver.observe(provinceMapBox);
mapBoxObserver.observe(intensityMapBox);

/* --- 5b. Data --- */

const YEARS = [2018, 2019, 2020, 2021, 2022, 2023, 2024];

/* Exact crop surface (km²) per province, 2018–2024, used by the 100% stacked area chart.
   Colours are the province colours from the WebGIS legend. */
const PROVINCE_SERIES = [
  { name: "An Giang", color: "#f5eb1a", v: [12631.6, 12674.1, 12324.1, 12515.8, 11798.2, 11380.2, 12398.6] },
  { name: "Cà Mau", color: "#a9deea", v: [2221.5, 2216.2, 2195.5, 2211.8, 2072.9, 1835, 2099] },
  { name: "Cần Thơ", color: "#f2e08f", v: [6717, 6658.9, 6543.5, 6604.2, 6100.1, 5481.2, 5919.4] },
  { name: "Đồng Tháp", color: "#ffc412", v: [6367.1, 6172.7, 5629.5, 5686.6, 5261.4, 4731.5, 5036.1] },
  { name: "Tây Ninh", color: "#ebaacc", v: [4891.9, 4756.2, 4789.1, 4841.5, 4487.3, 4118.8, 4640.4] },
  { name: "Vĩnh Long", color: "#bfda6e", v: [3260.8, 3283.6, 2940.5, 2907.1, 2357.3, 2097.8, 2215.3] },
];

/* One entry per slide, in the order of the tabs.
     v      crop surface in thousand km² for 2018–2024 (the line chart)
     stack  true = draw the stacked area chart instead (the "All provinces" slide)
     h      headline;  t: text under it
     m      key of the map in IMG.province / GEO.province */
const PROVINCES = {
  "All provinces": {
    stack: true,
    h: "Together, the six provinces lost about 18% of their crop surface by 2023.",
    t: "Combined crop surface fell from about 36,100 km² in 2018 to 29,600 km² in 2023, then recovered to 32,300 km² in 2024, still about 10% below the starting point. The chart shows each province’s share of that total: An Giang grew from 35% to 38% of the total, while Vĩnh Long (9% to 7%) and Đồng Tháp (18% to 16%) saw their share shrink.",
    m: "all",
  },
  "An Giang": {
    v: [12.6, 12.7, 12.3, 12.5, 11.8, 11.4, 12.4],
    h: "The largest province dipped slightly in 2023 but rebounded almost fully in 2024.",
    t: "The largest province by crop area, consistently above 12,000 km². It followed the same overall pattern as other provinces, dipping to 11,400 km² in 2023 but achieving a strong rebound, reaching 12,400 km² in 2024, nearly matching pre-decline levels.",
    m: "angiang",
  },
  "Đồng Tháp": {
    v: [6.4, 6.2, 5.6, 5.7, 5.3, 4.7, 5.0],
    h: "Declined gradually year over year, ending 2024 still below its 2018 level.",
    t: "This province experienced a gradual, sustained decline from 6,400 km² in 2018 to 4,700 km² in 2023. Recovery in 2024 brought crop surface to 5,000 km², remaining well below its starting point.",
    m: "dongthap",
  },
  "Tây Ninh": {
    v: [4.9, 4.8, 4.8, 4.8, 4.5, 4.1, 4.6],
    h: "Held flat for years before sliding in 2023, then partially recovering.",
    t: "Crop surface remained flat at approximately 4,800–4,900 km² for four consecutive years before declining steadily to 4,100 km² in 2023, followed by a recovery to 4,600 km² in 2024.",
    m: "tayninh",
  },
  "Vĩnh Long": {
    v: [3.3, 3.3, 2.9, 2.9, 2.4, 2.1, 2.2],
    h: "Suffered the steepest drop of any province, losing over a third of its cropland by 2023.",
    t: "This province recorded the steepest decline of all six, falling from 3,300 km² in 2018 to 2,100 km² in 2023, a loss exceeding one-third of its cropland. The 2024 recovery was minimal, reaching only 2,200 km².",
    m: "vinhlong",
  },
  "Cần Thơ": {
    v: [6.7, 6.7, 6.5, 6.6, 6.1, 5.5, 5.9],
    h: "Stable until 2021, then declined and only partly rebounded by 2024.",
    t: "Crop surface remained relatively stable at 6,500–6,700 km² through 2021, followed by two consecutive years of decline to 5,500 km² in 2023, with a partial recovery to 5,900 km² in 2024.",
    m: "cantho",
  },
  "Cà Mau": {
    v: [2.2, 2.2, 2.2, 2.2, 2.1, 1.8, 2.1],
    h: "The smallest province by crop area dipped to 1,800 km² in 2023 and hasn’t fully recovered.",
    t: "The smallest province by crop area. Cropland remained steady near 2,200 km² through 2021, declined to a low of 1,800 km² in 2023, and recovered only partially to 2,100 km² in 2024 yet still below its 2018 baseline.",
    m: "camau",
  },
};

/* --- 5c. Showing one slide --- */

const provinceTabs = $("#tabs");
const provinceNames = Object.keys(PROVINCES);
let currentProvinceIndex = 0;

function showProvince(name) {
  const province = PROVINCES[name];
  currentProvinceIndex = provinceNames.indexOf(name);

  // text and counter
  $("#cnt").textContent = currentProvinceIndex + 1 + " / " + provinceNames.length;
  $("#head").textContent = province.h;
  $("#ct").textContent = province.stack ? "Share of total crop surface" : name;
  $("#txt").textContent = province.t;

  // map (or the placeholder text while no map link is set)
  provinceMapBox.dataset.label = IMG.province[province.m]
    ? "Map: selected province highlighted"
    : "Map: all provinces (add the link in IMG.province.all, script.js)";
  showMap(provinceMapBox, IMG.province[province.m], 200);
  $(".crop").classList.toggle("is-all", !!province.stack);
  updateLiveProvinceLayer(province.m);

  // chart
  $("#svg").setAttribute(
    "aria-label",
    province.stack ? "Share of total crop surface by province, 2018 to 2024" : "Crop surface 2018 to 2024",
  );
  if (province.stack) {
    drawStackedAreaChart($("#svg"), YEARS, PROVINCE_SERIES, { bottomPad: 62, unit: "share of total" });
  } else {
    drawLineChart($("#svg"), YEARS, province.v, {
      min: 0,
      max: 14,
      ticks: 7,
      unit: "km²",
      color: "var(--line)",
      formatTick: (v) => (v ? v + "K" : "0"),
      formatValue: (v) => v + "K",
    });
  }

  // highlight the matching tab
  provinceTabs
    .querySelectorAll("button")
    .forEach((button) => button.setAttribute("aria-pressed", button.textContent === name));
}

/* One tab per slide */
provinceNames.forEach((name) => {
  const button = document.createElement("button");
  button.textContent = name;
  button.onclick = () => showProvince(name);
  provinceTabs.append(button);
});

/* Previous / next buttons (there are several sets: desktop arrows and small-screen arrows) */
$$(".nav-prev").forEach((button) => {
  button.onclick = () =>
    showProvince(provinceNames[(currentProvinceIndex - 1 + provinceNames.length) % provinceNames.length]);
});
$$(".nav-next").forEach((button) => {
  button.onclick = () => showProvince(provinceNames[(currentProvinceIndex + 1) % provinceNames.length]);
});

showProvince(provinceNames[0]);

/* ============================================================
   6. CROPPING INTENSITY: STEPS THAT SCROLL WITH THE MAP
   ============================================================ */

/* One step per year: [year, headline, text] */
const INTENSITY_STEPS = [
  [
    2018,
    "Major farming provinces show intense, near-uniform dark-green cropping.",
    "This baseline year shows core farming provinces: An Giang, Đồng Tháp, Cần Thơ, and Vĩnh Long in dark green, indicating land cultivated 2–3 times per year. Cà Mau, in the south, appears pale, reflecting its predominantly coast-based landscape rather than cropland.",
  ],
  [
    2019,
    "Nearly unchanged from 2018.",
    "Conditions are nearly identical to 2018, with no significant change observed.",
  ],
  [
    2020,
    "Light-green patches begin appearing, mainly in southern Cần Thơ.",
    "The first signs of change emerge, with small light-green patches appearing, particularly in southern Cần Thơ. While minor, the map is no longer uniform.",
  ],
  [
    2021,
    "Still mostly intense, but 2020’s patchiness persists.",
    "The delta remains predominantly dark green, though the patches identified in 2020 persist. Farming intensity remains high overall, but distribution is less even than in prior years.",
  ],
  [
    2022,
    "Pale patches spread further through Cần Thơ and Cà Mau.",
    "A more pronounced shift is evident. Pale patches spread through southern Cần Thơ and around Cà Mau. An Giang and Đồng Tháp retain their dark-green intensity, but the overall map now appears speckled.",
  ],
  [
    2023,
    "Patchiness deepens and spreads toward Vĩnh Long and the coast.",
    "Patchiness intensifies further, with more communes lightening in color, particularly near Vĩnh Long and along the coast. Pockets of high-intensity farming remain, indicating an uneven pattern of decline.",
  ],
  [
    2024,
    "The delta looks visibly less intensively farmed than in 2018, despite pockets of strong farming remaining.",
    "High- and low-intensity farming now coexist across the delta. An Giang and Đồng Tháp continue to farm intensively, but pale patches are common elsewhere. Compared to 2018, the delta is visibly less green overall.",
  ],
];

/* Build the text steps */
const stepsContainer = $("#steps");
INTENSITY_STEPS.forEach(([year, headline, text]) => {
  const step = document.createElement("div");
  step.className = "step";
  step.dataset.y = year;
  step.innerHTML = `<h3>${year}</h3><h4>${headline}</h4><p>${text}</p>`;
  stepsContainer.append(step);
});

const stepElements = [...$$(".step")];
const yearButtons = $("#years");
let currentStep = -1;
let scrollLockUntil = 0; // while a year button is scrolling the page, scroll events are ignored

/* Build the year buttons */
INTENSITY_STEPS.forEach(([year], i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = year;
  button.onclick = () => goToStep(i);
  yearButtons.append(button);
});

/* The line on the screen that decides which year is "current" */
function readingLine() {
  const sticky = $(".side .sticky").getBoundingClientRect();
  // phones and tablets: a bit below the map
  if (innerWidth < 1000) return sticky.bottom + (innerHeight - sticky.bottom) * 0.3;
  // desktop: the middle of the area under the nav bar
  const navHeight = $("header").getBoundingClientRect().height;
  return navHeight + (innerHeight - navHeight) / 2;
}

/* Show step number i: text highlight, button, map */
function applyStep(i) {
  if (i === currentStep) return;
  currentStep = i;
  stepElements.forEach((step, n) => step.classList.toggle("on", n === i));
  yearButtons.querySelectorAll("button").forEach((button, n) => button.setAttribute("aria-pressed", n === i));
  const year = stepElements[i].dataset.y;
  showMap(intensityMapBox, IMG.intensity[year], 300); // smooth fade, loads only when near the screen
  updateLiveYearLayer(year);
  intensityMapBox.dataset.label = "Intensity map, " + year;
}

/* Scrolling picks the year: the last step whose top is above the reading line */
function syncStepWithScroll() {
  if (performance.now() < scrollLockUntil) return; // a button click is moving the page
  const line = readingLine();
  let index = 0;
  stepElements.forEach((step, i) => {
    if (step.getBoundingClientRect().top <= line) index = i;
  });
  applyStep(index);
}

/* Clicking a button picks the year AND scrolls the text to it */
function goToStep(i) {
  applyStep(i);
  scrollLockUntil = performance.now() + 1200; // ignore scroll events while the page glides
  const rect = stepElements[i].getBoundingClientRect();
  const distance =
    innerWidth < 1000
      ? rect.top - readingLine() + 2 // phones: text starts under the map
      : rect.top + rect.height / 2 - readingLine(); // desktop: text centred
  scrollBy({ top: distance, behavior: "smooth" });
}

addEventListener("scrollend", () => {
  scrollLockUntil = 0;
});
addEventListener("scroll", oncePerFrame(syncStepWithScroll), { passive: true });
addEventListener(
  "resize",
  debounce(() => {
    currentStep = -1;
    syncStepWithScroll();
  }),
);
syncStepWithScroll();

/* ============================================================
   7. METHANE: CHARTS AND SWIPE COMPARE
   ============================================================ */

/* Charts: 11 scenarios from 0% to 100% Alternate Wetting and Drying */
const awdLabels = Array.from({ length: 11 }, (_, i) => i * 10 + "% AWD");

drawLineChart($("#m1"), awdLabels, [1596, 1516, 1436, 1357, 1277, 1197, 1117, 1037, 957.9, 878, 798.2], {
  min: 600,
  max: 1800,
  ticks: 6,
  bottomPad: 70,
  rotateLabels: true,
  unit: "ton",
  color: "var(--line)",
  formatTick: (v) => (v < 1000 ? v + "K" : (v / 1000).toFixed(1).replace(".0", "") + "M"),
  formatValue: (v) => (v >= 1000 ? Math.round(v / 100) / 10 + "M" : v + "K"),
});

drawLineChart(
  $("#m2"),
  awdLabels,
  [376.8, 357.9, 339.1, 320.3, 301.4, 282.6, 263.7, 244.9, 226.1, 207.2, 188.4],
  {
    min: 150,
    max: 400,
    ticks: 5,
    bottomPad: 70,
    rotateLabels: true,
    unit: "kg/ha",
    color: "#c93b4b",
    formatTick: (v) => v,
    formatValue: (v) => v,
  },
);

/* Swipe compare: the draggable bar splits the two methane maps.
   The page sets the CSS variable --p (0%–100%) on the swipe box; the stylesheet does the rest. */
const swipe = $("#sw");
const swipeHandle = $("#swh");

function setSwipePosition(percent) {
  percent = Math.max(0, Math.min(100, percent));
  swipe.style.setProperty("--p", percent + "%");
  swipeHandle.setAttribute("aria-valuenow", Math.round(percent));
}

function dragSwipe(e) {
  const rect = swipe.getBoundingClientRect();
  setSwipePosition(((e.clientX - rect.left) / rect.width) * 100);
}

swipe.addEventListener("pointerdown", (e) => {
  if (swipe.querySelector(".lm") && !e.target.closest(".bar")) return; // live map: only the bar drags
  if (e.target.closest(".map-shield") && !e.target.closest(".bar")) return; // first click only unlocks the map
  swipe.setPointerCapture(e.pointerId);
  dragSwipe(e);
  swipe.onpointermove = dragSwipe;
});
swipe.addEventListener("pointerup", () => {
  swipe.onpointermove = null;
});
swipe.addEventListener("pointercancel", () => {
  swipe.onpointermove = null;
});

/* Keyboard: left / right arrows move the bar */
swipeHandle.addEventListener("keydown", (e) => {
  const current = +swipeHandle.getAttribute("aria-valuenow");
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    setSwipePosition(current - 5);
  }
  if (e.key === "ArrowRight") {
    e.preventDefault();
    setSwipePosition(current + 5);
  }
});

/* The two methane maps (iframes) keep each other in sync: each one sends its view to this
   page, and this page passes it on to the other one */
addEventListener("message", (e) => {
  const message = e.data;
  if (!message || typeof message.type !== "string" || !message.type.startsWith("methane-")) return;
  $$("#sw iframe").forEach((frame) => {
    if (frame.contentWindow && frame.contentWindow !== e.source)
      frame.contentWindow.postMessage(message, "*");
  });
});

/* ============================================================
   8. NAVIGATION BAR: HIGHLIGHT AND SIZING
   ============================================================ */
const header = $("header");
const navLinks = [...$$("header a")];
const navTargets = navLinks.map((link) => $(link.getAttribute("href"))); // the section each link points to
let lastActiveNavIndex = -1;

/* Highlight the link of the section being read, and scroll the bar so that link stays visible */
function highlightNav() {
  let active = 0;
  navTargets.forEach((section, i) => {
    if (section.getBoundingClientRect().top < innerHeight * 0.4) active = i;
  });
  navLinks.forEach((link, i) => link.classList.toggle("on", i === active));

  if (active !== lastActiveNavIndex) {
    lastActiveNavIndex = active;
    // only when the bar is wider than the screen (it scrolls sideways)
    if (header.scrollWidth > header.clientWidth + 1) {
      const linkRect = navLinks[active].getBoundingClientRect();
      const barRect = header.getBoundingClientRect();
      header.scrollTo({
        left: header.scrollLeft + (linkRect.left + linkRect.width / 2) - (barRect.left + barRect.width / 2),
        behavior: "smooth",
      });
    }
  }
}
addEventListener("scroll", oncePerFrame(highlightNav), { passive: true });
highlightNav();

/* Desktop: shrink the nav text (down to 9px) until every link fits on one line */
function fitNavText() {
  const navEl = $("header nav");
  if (innerWidth < 1000) {
    navEl.style.fontSize = navEl.style.gap = ""; // small screens: the stylesheet decides
    return;
  }
  const availableWidth = header.clientWidth - 48;
  let fontSize = 15;
  const applySize = () => {
    navEl.style.fontSize = fontSize + "px";
    navEl.style.gap = fontSize * 2.3 + "px";
  };
  applySize();
  while (navEl.offsetWidth > availableWidth && fontSize > 9) {
    fontSize -= 0.5;
    applySize();
  }
}
addEventListener("resize", debounce(fitNavText));
if (document.fonts) document.fonts.ready.then(fitNavText);
fitNavText();

/* ============================================================
   9. KEEP THE CROP PANEL THE SAME HEIGHT
   The panel is sized to fit the longest headline and the longest text,
   so it does not jump when the slides change.
   ============================================================ */
function lockCropPanelHeight() {
  const headEl = $("#head");
  const textEl = $("#txt");
  headEl.style.minHeight = textEl.style.minHeight = "";

  let tallestHead = 0;
  let tallestText = 0;
  provinceNames.forEach((name) => {
    headEl.textContent = PROVINCES[name].h;
    textEl.textContent = PROVINCES[name].t;
    tallestHead = Math.max(tallestHead, headEl.offsetHeight);
    tallestText = Math.max(tallestText, textEl.offsetHeight);
  });
  headEl.style.minHeight = tallestHead + "px";
  textEl.style.minHeight = tallestText + "px";

  // put back the text of the slide being shown
  headEl.textContent = PROVINCES[provinceNames[currentProvinceIndex]].h;
  textEl.textContent = PROVINCES[provinceNames[currentProvinceIndex]].t;
}
lockCropPanelHeight();
addEventListener("resize", debounce(lockCropPanelHeight));
if (document.fonts) document.fonts.ready.then(lockCropPanelHeight);

/* ============================================================
   10. ENLARGE A CHART (LIGHTBOX)
   Clicking a chart opens a copy of it in a larger window.
   ============================================================ */
const lightbox = $("#lb");

function openLightbox(chartEl) {
  const svgCopy = chartEl.querySelector("svg").cloneNode(true);
  svgCopy.removeAttribute("id");
  $("#lbt").textContent = chartEl.querySelector("h3").textContent;
  $("#lbs").replaceChildren(svgCopy);
  lightbox.hidden = false;
  $("#lbx").focus();
}

function closeLightbox() {
  lightbox.hidden = true;
}

$$(".chart").forEach((chartEl) => {
  chartEl.tabIndex = 0;
  chartEl.setAttribute("role", "button");
  chartEl.setAttribute("aria-label", "Open chart larger");
  chartEl.onclick = () => openLightbox(chartEl);
  chartEl.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(chartEl);
    }
  };
});
$("#lbx").onclick = closeLightbox;
lightbox.onclick = (e) => {
  if (e.target === lightbox) closeLightbox(); // click on the dark background
};
addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

/* ============================================================
   11. ILLUSTRATION FRAMES
   An illustration shows a dashed placeholder box until its picture has loaded.
   ============================================================ */
document.addEventListener(
  "load",
  (e) => {
    const frame = e.target.tagName === "IMG" && e.target.closest(".ill");
    if (frame) frame.classList.add("ok");
  },
  true,
);
// pictures that were already loaded before this script ran
$$(".ill img").forEach((img) => {
  if (img.complete && img.naturalWidth) img.parentElement.classList.add("ok");
});

/* ============================================================
   12. GEOSERVER MAP LAYERS (optional, see GEO at the top)
   Needs the Leaflet library (the two Leaflet lines in index.html).
   Without it, or with empty GEO layers, everything here does nothing.
   ============================================================ */

/* Adds a live Leaflet map to a box. Returns { map, wms } or null when not used. */
function addLiveMap(box, layers) {
  if (typeof L === "undefined" || !box || !layers) return null;

  const mapEl = document.createElement("div");
  mapEl.className = "lm";
  box.appendChild(mapEl);

  const map = L.map(mapEl, {
    center: GEO.center,
    zoom: GEO.zoom,
    scrollWheelZoom: false,
    dragging: !L.Browser.mobile,
  });
  if (GEO.basemap) {
    L.tileLayer(GEO.basemap, { subdomains: "abcd", attribution: "© OpenStreetMap © CARTO" }).addTo(map);
  }
  const wms = L.tileLayer
    .wms(GEO.url, { layers: layers, format: "image/png", transparent: true, version: "1.1.1" })
    .addTo(map);

  // the mouse wheel zooms only after a click, so it does not hijack page scrolling
  map.on("click", () => map.scrollWheelZoom.enable());
  map.on("mouseout", () => map.scrollWheelZoom.disable());

  box.classList.add("live");
  return { map, wms };
}

/* Switches a live map to other layers (or hides it when layers is empty) */
function setLiveLayer(liveMap, layers) {
  if (!liveMap) return;
  if (layers) {
    liveMap.wms.setParams({ layers: layers });
    if (!liveMap.map.hasLayer(liveMap.wms)) liveMap.wms.addTo(liveMap.map);
  } else {
    liveMap.map.removeLayer(liveMap.wms);
  }
}

function updateLiveProvinceLayer(provinceKey) {
  setLiveLayer(liveMaps.province, GEO.province[provinceKey]);
}

function updateLiveYearLayer(year) {
  setLiveLayer(liveMaps.intensity, GEO.intensity[year]);
}

const firstFilledLayer = (layersByKey) => Object.values(layersByKey).find(Boolean);

liveMaps.overview = addLiveMap($("[data-img=overview]").parentElement, GEO.overview);
liveMaps.salinity = addLiveMap($("[data-img=salinity]").parentElement, GEO.salinity);
liveMaps.province = addLiveMap(provinceMapBox, firstFilledLayer(GEO.province));
liveMaps.intensity = addLiveMap(intensityMapBox, firstFilledLayer(GEO.intensity));

const methaneAwdLive = addLiveMap($("[data-img=methaneAwd]").parentElement, GEO.methaneAwd);
const methaneCfLive = addLiveMap($("[data-img=methaneCf]").parentElement, GEO.methaneCf);

/* The two methane maps pan and zoom together */
if (methaneAwdLive && methaneCfLive) {
  let syncing = false;
  [
    [methaneAwdLive, methaneCfLive],
    [methaneCfLive, methaneAwdLive],
  ].forEach(([source, target]) =>
    source.map.on("move", () => {
      if (syncing) return; // avoid the two maps triggering each other forever
      syncing = true;
      target.map.setView(source.map.getCenter(), source.map.getZoom(), { animate: false });
      syncing = false;
    }),
  );
}

/* Show the layers of the slide and year that are on screen */
updateLiveProvinceLayer(provinceNames[currentProvinceIndex]);
updateLiveYearLayer(stepElements[Math.max(currentStep, 0)].dataset.y);

/* ============================================================
   13. CLICK-TO-INTERACT COVER FOR MAPS
   Maps stay locked (so the page scrolls normally) until the viewer clicks or taps them.
   ============================================================ */
["[data-img=overview]", "#pmap", "[data-img=salinity]", "[data-img=pctchg]", "#iimg", "#sw"].forEach(
  (selector) => {
    const box = selector === "#sw" ? $(selector) : $(selector).parentElement;
    const shield = document.createElement("div");
    shield.className = "map-shield";
    shield.innerHTML = "<span>Click to interact</span>";
    box.append(shield);

    shield.addEventListener("click", () => shield.classList.add("off")); // unlock
    box.addEventListener("mouseleave", () => shield.classList.remove("off")); // lock again
    document.addEventListener("pointerdown", (e) => {
      if (!box.contains(e.target)) shield.classList.remove("off");
    });
  },
);

/* ============================================================
   14. EXPAND / RETRACT BUTTONS FOR EVERY MAP
   ============================================================ */
$$(".map-view").forEach((box) => {
  const makeButton = (className, label, symbol) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = symbol;
    button.setAttribute("aria-label", label);
    button.addEventListener("pointerdown", (e) => e.stopPropagation()); // don't move the swipe slider
    box.append(button);
    return button;
  };
  const expandButton = makeButton("map-expand", "Expand map to full screen", "⤢");
  const retractButton = makeButton("map-expand map-retract", "Back to normal size", "✕");

  // real full screen where the browser supports it, otherwise a full-window fallback (.is-full)
  expandButton.onclick = () =>
    box.requestFullscreen ? box.requestFullscreen() : box.classList.add("is-full");
  retractButton.onclick = () =>
    document.fullscreenElement ? document.exitFullscreen() : box.classList.remove("is-full");
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") $$(".map-view.is-full").forEach((box) => box.classList.remove("is-full"));
});

/* ============================================================
   15. SHARE BUTTON: box with QR code, link and "Copy link"
   ============================================================ */
(function setupShare() {
  const button = $("#shareBtn");
  const box = $("#shareBox");
  const input = $("#shareLink");
  const copyButton = $("#copyLink");
  if (!button || !box) return;

  input.value = SHARE_URL || location.href.split("#")[0];

  const setOpen = (open) => {
    box.hidden = !open;
    button.setAttribute("aria-expanded", open);
  };

  // the share button opens or closes the box
  button.addEventListener("click", () => setOpen(box.hidden));
  // a click outside the box, or Escape, closes it
  document.addEventListener("click", (e) => {
    if (!box.hidden && !box.contains(e.target) && !button.contains(e.target)) setOpen(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(input.value);
    } catch {
      // older browsers, or a page that is not https
      input.select();
      document.execCommand("copy");
    }
    copyButton.textContent = "Copied!";
    setTimeout(() => {
      copyButton.textContent = "Copy link";
    }, 1600);
  });
})();

/* ============================================================
   16. CHANGES IN CULTIVATION PRACTICES: Percent Change / Plant Area Change buttons
   ============================================================ */
(function setupChangeTabs() {
  const buttonGroup = $("#chgTabs");
  const mapBox = $("#chgmap");
  const caption = $("#chgcap");
  const description = $("#chgtext");
  if (!buttonGroup || !mapBox) return;

  /* Caption and description of each view (the keys match data-view on the buttons) */
  const VIEWS = {
    pctchg: {
      caption: "Percent Change in cultivation practices, 2018–2024",
      html: `<p><span class="kick">This map shows how rice farming area rose or fell compared with each commune’s own level in 2018. It helps you see which communes changed most for their size. A small commune can show a strong colour even if the area involved is modest. Most communes saw a fairly modest decline. The heaviest falls are in the central-east, around the main river branches, while gains are mostly in the northwest, with smaller pockets in the north and near the southern coast.</span></p>`,
    },
    plantareachg: {
      caption: "Plant Area Change in cultivation practices, 2018–2024",
      html: `<p><span class="kick">This map looks at how much planted rice area each commune gained or lost. It helps you see where the changes matter most for the total amount of rice land. The broad pattern is similar, with losses concentrated in the central-east and a large block of gains in the northwest. It also shows stronger increases in a few northern and southeastern communes.</span></p>`,
    },
  };

  function showView(key) {
    buttonGroup
      .querySelectorAll("button")
      .forEach((button) => button.setAttribute("aria-pressed", button.dataset.view === key));
    mapBox
      .querySelectorAll("iframe")
      .forEach((frame) => frame.classList.toggle("chg-on", frame.dataset.img === key));
    caption.textContent = VIEWS[key].caption;
    description.innerHTML = VIEWS[key].html;
  }

  buttonGroup.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-view]");
    if (button) showView(button.dataset.view);
  });
  showView("pctchg"); // show the first view on load
})();

/* ============================================================
   17. BACK BUTTON: first press returns to the title card,
       second press goes back to the previous page
   ============================================================ */
(function setupBackToTitleCard() {
  const titleCard = $(".hero");

  // true while the extra history entry (our "marker") exists
  let hasMarker = !!(history.state && history.state.story);
  // true while the page is scrolling back up to the title card after a Back press
  let returning = false;

  // "away" = the title card has mostly scrolled out of view
  const isAwayFromTitleCard = () => titleCard.getBoundingClientRect().bottom < innerHeight * 0.5;

  /* Add ONE extra history entry the first time the reader has left the title card.
     Chrome ignores entries added before the reader has clicked, tapped or pressed a key
     on the page, so we also wait for that. */
  function addMarker() {
    if (returning) {
      if (!isAwayFromTitleCard()) returning = false; // arrived: the next scroll down adds a marker again
      return;
    }
    if (hasMarker || !isAwayFromTitleCard()) return;
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    history.pushState({ story: true }, "");
    hasMarker = true;
  }
  addEventListener("scroll", oncePerFrame(addMarker), { passive: true });
  ["pointerdown", "pointerup", "keydown"].forEach((type) =>
    addEventListener(type, addMarker, { passive: true }),
  );

  /* The Back button was pressed (or Forward) */
  addEventListener("popstate", (e) => {
    hasMarker = !!(e.state && e.state.story);
    if (hasMarker) return; // moved forward onto our marker again: nothing to do
    if (isAwayFromTitleCard()) {
      returning = true; // do not add a new marker while scrolling up
      setTimeout(() => (returning = false), 2500); // safety net
      // first Back: return to the title card. Wait one frame, because Chrome restores the old
      // scroll position right after Back and would otherwise cancel this scroll.
      requestAnimationFrame(() => scrollTo({ top: 0, behavior: "smooth" }));
    } else {
      history.back(); // already on the title card: carry on to the previous page
    }
  });

  /* The navigation bar links scroll the page without adding a history entry
     (a normal #link would add one per click and break the "Back twice" rule).
     Smooth scrolling and the offset under the nav bar come from the CSS (html rule). */
  $$("header nav a").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return; // let "open in new tab" work
      const target = $(link.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView();
    });
  });
})();