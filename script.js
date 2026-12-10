/* ===== EDIT YOUR PICTURES HERE =====
   Replace any path below with your own picture: a file in the assets folder (or a full web address).
   Keep the quotes and the commas. Save the file and refresh the page. */
/* ============================================================
   1. PICTURES AND MAP ADDRESSES (edit these)
   ============================================================ */
const IMG = {
  cover: "/STARFARM_maps_Eng/StoryMap_Photo/bigpainting.png",
  nextBg: "/STARFARM_maps_Eng/StoryMap_Photo/sen_flower_pattern.jpg",
  qr: "/STARFARM_maps_Eng/StoryMap_Photo/starfarm_maps_qr.png",   // QR code in the share box
  farmer: "/STARFARM_maps_Eng/StoryMap_Photo/TrongLua6.png", // Farmer picture
  logos: "/STARFARM_maps_Eng/StoryMap_Photo/logos_row (1).png", // Logos picture
  overview: "/STARFARM_maps_Eng/WebGIS_Provinces/index_province.html", // Vietnam Mekong Delta map
  province: {
    all: "/STARFARM_maps_Eng/StoryMap_Photo/Lua_pattern copy.jpg", // "All provinces" slide (first slide): paste the map link between the quotes
    angiang:
      "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_AnGiang/index_tcs_ag.html",
    camau: "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_CaMau/index_tcs_cm.html",
    cantho: "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_CanTho/index_tcs_ct.html",
    dongthap:
      "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_DongThap/index_tcs_dt.html",
    tayninh:
      "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_TayNinh/index_tcs_tn.html",
    vinhlong:
      "/STARFARM_maps_Eng/WebGIS_TotalCropSurface/WebGIS_TotalCropSurface_VinhLong/index_tcs_vl.html",
    // Total Crop Surface maps
  },
  intensity: {
    2018: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2018/index_ci2018.html",
    2019: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2019/index_ci2019.html",
    2020: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2020/index_ci2020.html",
    2021: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2021/index_ci2021.html",
    2022: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2022/index_ci2022.html",
    2023: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2023/index_ci2023.html",
    2024: "/STARFARM_maps_Eng/WebGIS_CroppingIntensity/WebGIS_CroppingIntensity2024/index_ci2024.html",
  }, // Cropping Intensity maps
  salinity: "/STARFARM_maps_Eng/WebGIS_SWI/index_swi.html", // Salt Water Intrusion map
  pctchg: "/STARFARM_maps_Eng/WebGIS_Change/WebGIS_Change_PctChg/index_pctchg.html", // Changes in Cultivation Practices map
  plantareachg: "/STARFARM_maps_Eng/WebGIS_Change/WebGIS_Change_PlantAreaChg/index_pac.html", // Changes in Cultivation Practices map
  farmerHoe: "/STARFARM_maps_Eng/StoryMap_Photo/TrongLua7.png", // Farmer hoeing picture
  tractor: "/STARFARM_maps_Eng/StoryMap_Photo/xekeo.png", // Tractor picture
  methaneCf: "/STARFARM_maps_Eng/WebGIS_Methane/WebGIS_Methane_Scen1/index_me1.html", // Methane map, 100% continuous flooding (left)
  methaneAwd: "/STARFARM_maps_Eng/WebGIS_Methane/WebGIS_Methane_Scen11/index_me11.html", // Methane map, 100% AWD (right)
  boatLotus: "/STARFARM_maps_Eng/StoryMap_Photo/LotusHarvest.png", // Lotus harvest picture, bottom right
  boatFishing: "/STARFARM_maps_Eng/StoryMap_Photo/Fishing.png", // Fishing picture, bottom right
  favicon: "/STARFARM_maps_Eng/StoryMap_Photo/ACROSS_Logo.png", // logo shown on the browser tab
  quoteBg: "/STARFARM_maps_Eng/assets/quote-bg.jpg", // picture behind the farmer quote
  footerLogos: "/STARFARM_maps_Eng/StoryMap_Photo/logos_row (1).png", // logos at the bottom of the About us column
};
/* ===== GEOSERVER MAPS (optional) =====
   Type a layer name to show a live GeoServer map in place of that picture; leave "" to keep the picture.
   Layer names look like "workspace:layername" (several layers: "ws:a,ws:b").
   Needs internet. If this page is on https, your GeoServer address must be https too. */
/* ============================================================
   2. GEOSERVER MAPS (optional)
   ============================================================ */
const GEO = {
  url: "http://localhost:8080/geoserver/wms", // your GeoServer WMS address
  basemap: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", // background map; "" for none
  center: [10.1, 105.6],
  zoom: 8, // starting view [latitude, longitude] and zoom
  overview: "", // Vietnam Mekong Delta map
  salinity: "", // Salt Water Intrusion map
  methaneCf: "",
  methaneAwd: "", // methane maps (they pan and zoom together)
  province: { all: "", angiang: "", dongthap: "", tayninh: "", vinhlong: "", cantho: "", camau: "" }, // Total Crop Surface
  intensity: { 2018: "", 2019: "", 2020: "", 2021: "", 2022: "", 2023: "", 2024: "" }, // Cropping Intensity
};

/* ============================================================
   3. HELPERS AND PICTURE LOADING
   ============================================================ */
const $ = (s) => document.querySelector(s),
  NS = "http://www.w3.org/2000/svg";
document.addEventListener(
  "error",
  (e) => {
    if (e.target.tagName === "IMG") e.target.style.visibility = "hidden";
  },
  true,
);
var LM = {};
const RS = document.documentElement.style;
RS.setProperty("--cover-bg", "url('" + IMG.cover + "')");
RS.setProperty("--next-bg", "url('" + IMG.nextBg + "')");
RS.setProperty("--quote-bg", "url('" + IMG.quoteBg + "')");
$("#favicon").href = IMG.favicon;
/* Pictures load lazily */
document.querySelectorAll("img[data-img]").forEach((i) => {
  i.loading = "lazy";
  i.decoding = "async";
  i.src = IMG[i.dataset.img];
});
/* Map pages (iframes) load only when they are near the screen, and are emptied
   again when far away, so the page never holds every map in memory at once */
const frameObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      clearTimeout(target._t);
      if (isIntersecting) {
        // load only if the map is still near after half a second (not while flying past it)
        target._t = setTimeout(() => {
          const s = target.getAttribute("src");
          if (!s || s === "about:blank") target.src = target.dataset.src;
        }, 500);
      } else {
        // empty it only after it has been far away for 4 seconds
        target._t = setTimeout(() => {
          if (target.getAttribute("src")) target.src = "about:blank";
        }, 4000);
      }
    });
  },
  { rootMargin: "400px 0px" },
);

document.querySelectorAll("iframe[data-img]").forEach((f) => {
  f.dataset.src = IMG[f.dataset.img];
  frameObserver.observe(f);
});
/* Smooth scrolling without slowing the page: handlers run at most once per frame / after resizing stops */
const onFrame = (fn) => {
  let busy = false;
  return () => {
    if (busy) return;
    busy = true;
    requestAnimationFrame(() => {
      busy = false;
      fn();
    });
  };
};
const debounce = (fn, ms = 150) => {
  let t;
  return () => {
    clearTimeout(t);
    t = setTimeout(fn, ms);
  };
};
document.querySelectorAll(".ill").forEach((w) => {
  const i = w.querySelector("[data-img]");
  if (i) w.dataset.label = w.dataset.label.replace(/\(.*\)/, "(" + IMG[i.dataset.img] + ")");
});
/* ============================================================
   4. LINE CHART DRAWING
   ============================================================ */
function line(svg, labels, vals, o) {
  const W = +svg.viewBox.baseVal.width,
    H = +svg.viewBox.baseVal.height,
    L = 58,
    R = 18,
    T = 26,
    B = o.B || 40,
    n = vals.length;
  const x = (i) => L + (i * (W - L - R)) / (n - 1),
    y = (v) => H - B - ((v - o.min) / (o.max - o.min)) * (H - T - B);
  let s = "";
  for (let k = 0; k <= o.ticks; k++) {
    const v = o.min + (k * (o.max - o.min)) / o.ticks;
    s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#8aa0a8" stroke-opacity=".35"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="12">${o.tick(v)}</text>`;
  }
  labels.forEach((l, i) => {
    if (!o.every || i % o.every === 0)
      s += o.rot
        ? `<text transform="translate(${x(i) + 4},${H - B + 14}) rotate(-45)" text-anchor="end">${l}</text>`
        : `<text x="${x(i)}" y="${H - B + 20}" text-anchor="middle" font-size="12">${l}</text>`;
  });
  if (o.unit)
    s += `<text transform="translate(11,${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" style="font-weight:700;fill:var(--blue)">${o.unit}</text>`;
  s += `<polyline fill="none" stroke="${o.color}" stroke-width="3" points="${vals.map((v, i) => x(i) + "," + y(v)).join(" ")}"/>`;
  vals.forEach((v, i) => {
    s += `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="${o.color}"/>`;
    if (!o.sparse || i % o.sparse === 0 || i === n - 1)
      s += `<text x="${x(i)}" y="${y(v) - 10}" text-anchor="middle" font-size="12">${o.fmt(v)}</text>`;
  });
  svg.innerHTML = s;
}
/* 100% stacked area chart: series = [{name, color, v:[...]}], first series is drawn at the bottom */
function stack100(svg, labels, series, o) {
  const W = +svg.viewBox.baseVal.width,
    H = +svg.viewBox.baseVal.height,
    L = 58,
    R = 18,
    T = 20,
    B = o.B || 40,
    n = labels.length;
  const x = (i) => L + (i * (W - L - R)) / (n - 1),
    y = (p) => H - B - (p / 100) * (H - T - B);
  const tot = labels.map((_, i) => series.reduce((a, r) => a + r.v[i], 0));
  let s = "";
  for (let k = 0; k <= 5; k++) {
    const p = k * 20;
    s += `<line x1="${L}" x2="${W - R}" y1="${y(p)}" y2="${y(p)}" stroke="#8aa0a8" stroke-opacity=".35"/><text x="${L - 8}" y="${y(p) + 4}" text-anchor="end" font-size="12">${p}%</text>`;
  }
  labels.forEach((l, i) => {
    s += `<text x="${x(i)}" y="${H - B + 18}" text-anchor="middle" font-size="12">${l}</text>`;
  });
  s += `<text transform="translate(11,${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" style="font-weight:700;fill:var(--blue)">${o.unit}</text>`;
  const base = labels.map(() => 0);
  series.forEach((r) => {
    const lo = base.slice(),
      hi = base.map((b, i) => b + (r.v[i] / tot[i]) * 100);
    const pts = hi.map((p, i) => x(i) + "," + y(p)).concat(lo.map((p, i) => x(i) + "," + y(p)).reverse());
    s += `<polygon points="${pts.join(" ")}" fill="${r.color}" stroke="var(--card)" stroke-width="1" stroke-linejoin="round"><title>${r.name}</title></polygon>`;
    hi.forEach((p, i) => (base[i] = p));
  });
  /* legend: 3 columns under the chart */
  const colW = (W - L - R) / 3;
  series.forEach((r, k) => {
    const lx = L + (k % 3) * colW,
      ly = H - 30 + Math.floor(k / 3) * 18;
    s += `<rect x="${lx}" y="${ly - 9}" width="11" height="11" rx="2" fill="${r.color}" stroke="#8aa0a8" stroke-opacity=".5" stroke-width=".7"/><text x="${lx + 16}" y="${ly + 1}" font-size="11.5">${r.name}</text>`;
  });
  svg.innerHTML = s;
}
/* ============================================================
   5. TOTAL CROP SURFACE: DATA, TABS, PREVIOUS / NEXT
   ============================================================ */
/* Loads a map page in a hidden frame, then fades it in over the old one */
function fadeTo(box, url) {
  box.classList.add("fade-box");
  if (!url) {                                                // no map address yet: leave the box blank
    box.querySelectorAll("iframe").forEach((f) => {
      f.dataset.url = "";
      f.classList.remove("show");
      if (f.getAttribute("src")) f.src = "about:blank";
    });
    return;
  }
  const current = box.querySelector("iframe.show");
  if (current && current.dataset.url === url) return;       // already showing
  if (!current) {                                            // first map: just load it
    const first = box.querySelector("iframe");
    first.dataset.url = url;
    first.src = url;
    first.classList.add("show");
    return;
  }
  let next = [...box.querySelectorAll("iframe")].find((f) => f !== current);
  if (!next) {
    next = document.createElement("iframe");
    next.title = current.title;
    box.append(next);
  }
  next.dataset.url = url;
  next.onload = () => {
    if (next.dataset.url !== url) return;                    // reader already moved on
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

/* Shows a map page in a box: waits a moment (so fast clicking/scrolling does not start
   many loads) and only loads while the box is near the screen */
/* Remember when the page last scrolled, so maps load only once scrolling slows down */
let lastScroll = 0;
addEventListener("scroll", () => { lastScroll = performance.now(); }, { passive: true });

const nearBoxes = new Set();
const boxObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      clearTimeout(target._t);
      if (isIntersecting) {
        nearBoxes.add(target);
        if (target._want) showMap(target, target._want, 500);
      } else {
        nearBoxes.delete(target);
        clearTimeout(target._timer);               // cancel a load that has not started
        target._t = setTimeout(() => {             // empty only after 4 seconds away
          target.querySelectorAll("iframe").forEach((f) => {
            f.dataset.url = "";
            f.classList.remove("show");
            if (f.getAttribute("src")) f.src = "about:blank";
          });
        }, 4000);
      }
    });
  },
  { rootMargin: "400px 0px" },
);
function showMap(box, url, wait) {
  box._want = url;
  clearTimeout(box._timer);
  const tryLoad = () => {
    if (performance.now() - lastScroll < 250) {    // still scrolling: wait a little more
      box._timer = setTimeout(tryLoad, 250);
      return;
    }
    if (nearBoxes.has(box)) fadeTo(box, url);
  };
  box._timer = setTimeout(tryLoad, wait);
}
boxObserver.observe(document.querySelector("#pmap").parentElement);
boxObserver.observe(document.querySelector("#imap"));

const yrs = [2018, 2019, 2020, 2021, 2022, 2023, 2024];
/* Exact crop surface (km²) per province, 2018–2024, used by the 100% stacked area chart.
   Colours are the province colours from the WebGIS legend. */
const STACK = [
  { name: "An Giang", color: "#f5eb1a", v: [12631.6, 12674.1, 12324.1, 12515.8, 11798.2, 11380.2, 12398.6] },
  { name: "Cà Mau", color: "#a9deea", v: [2221.5, 2216.2, 2195.5, 2211.8, 2072.9, 1835, 2099] },
  { name: "Cần Thơ", color: "#f2e08f", v: [6717, 6658.9, 6543.5, 6604.2, 6100.1, 5481.2, 5919.4] },
  { name: "Đồng Tháp", color: "#ffc412", v: [6367.1, 6172.7, 5629.5, 5686.6, 5261.4, 4731.5, 5036.1] },
  { name: "Tây Ninh", color: "#ebaacc", v: [4891.9, 4756.2, 4789.1, 4841.5, 4487.3, 4118.8, 4640.4] },
  { name: "Vĩnh Long", color: "#bfda6e", v: [3260.8, 3283.6, 2940.5, 2907.1, 2357.3, 2097.8, 2215.3] },
];
const P = {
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
const tabs = $("#tabs");
const ks = Object.keys(P);
let ci = 0;
function show(name) {
  const p = P[name];
  ci = ks.indexOf(name);
  $("#cnt").textContent = ci + 1 + " / " + ks.length;
  $("#head").textContent = p.h;
  $("#ct").textContent = p.stack ? "Share of total crop surface" : name;
  $("#txt").textContent = p.t;
  $("#pmap").parentElement.dataset.label = IMG.province[p.m]
    ? "Map: selected province highlighted"
    : "Map: all provinces (add the link in IMG.province.all, script.js)";
  showMap($("#pmap").parentElement, IMG.province[p.m], 200);
  document.querySelector(".crop").classList.toggle("is-all", !!p.stack);
  onProv(p.m);
  $("#svg").setAttribute("aria-label", p.stack ? "Share of total crop surface by province, 2018 to 2024" : "Crop surface 2018 to 2024");
  if (p.stack)
    stack100($("#svg"), yrs, STACK, { B: 62, unit: "share of total" });
  else
  line($("#svg"), yrs, p.v, {
    min: 0,
    max: 14,
    ticks: 7,
    unit: "km²",
    color: "var(--line)",
    tick: (v) => (v ? v + "K" : "0"),
    fmt: (v) => v + "K",
  });
  tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === name));
}
Object.keys(P).forEach((k) => {
  const b = document.createElement("button");
  b.textContent = k;
  b.onclick = () => show(k);
  tabs.append(b);
});
document.querySelectorAll(".nav-prev").forEach((b) => (b.onclick = () => show(ks[(ci - 1 + ks.length) % ks.length])));
document.querySelectorAll(".nav-next").forEach((b) => (b.onclick = () => show(ks[(ci + 1) % ks.length])));
show(ks[0]);
/* ============================================================
   6. CROPPING INTENSITY: STEPS THAT SCROLL WITH THE MAP
   ============================================================ */
const S = [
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
const st = $("#steps");
S.forEach(([y, h, t]) => {
  const d = document.createElement("div");
  d.className = "step";
  d.dataset.y = y;
  d.innerHTML = `<h3>${y}</h3><h4>${h}</h4><p>${t}</p>`;
  st.append(d);
});
const stepEls = [...document.querySelectorAll(".step")];
const yearBox = $("#years");
let curStep = -1;
let lockUntil = 0;                 // while a year button is scrolling the page

/* Year buttons */
S.forEach(([y], i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = y;
  b.onclick = () => goToStep(i);
  yearBox.append(b);
});

/* The line on the screen that decides which year is "current" */
function readingLine() {
  const st = $(".side .sticky").getBoundingClientRect();
  if (innerWidth < 1000) return st.bottom + (innerHeight - st.bottom) * 0.3;   // phones and tablets: unchanged
  const nav = $("header").getBoundingClientRect().height;
  return nav + (innerHeight - nav) / 2;      // desktop: the middle of the area under the nav bar
}

/* Show year number k: text highlight, button, map */
function applyStep(k) {
  if (k === curStep) return;
  curStep = k;
  stepEls.forEach((s, i) => s.classList.toggle("on", i === k));
  yearBox.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", i === k));
  const y = stepEls[k].dataset.y;
  showMap($("#imap"), IMG.intensity[y], 300);   // smooth fade, loads only when near the screen
  onYear(y);
  $("#imap").dataset.label = "Intensity map, " + y;
}

/* Scrolling picks the year */
function syncStep() {
  if (performance.now() < lockUntil) return;   // a button click is moving the page
  const ref = readingLine();
  let k = 0;
  stepEls.forEach((s, i) => { if (s.getBoundingClientRect().top <= ref) k = i; });
  applyStep(k);
}

/* Clicking a button picks the year AND scrolls the text to it */
function goToStep(i) {
  applyStep(i);
  lockUntil = performance.now() + 1200;        // ignore scroll events while the page glides
  const r = stepEls[i].getBoundingClientRect();
  const move = innerWidth < 1000
    ? r.top - readingLine() + 2                // phones: text starts under the map
    : r.top + r.height / 2 - readingLine();    // desktop: text centred
  scrollBy({ top: move, behavior: "smooth" });
}

addEventListener("scrollend", () => { lockUntil = 0; });
addEventListener("scroll", onFrame(syncStep), { passive: true });
addEventListener(
  "resize",
  debounce(() => {
    curStep = -1;
    syncStep();
  }),
);
syncStep();
/* ============================================================
   7. METHANE: CHARTS AND SWIPE COMPARE
   ============================================================ */
const lab = Array.from({ length: 11 }, (_, i) => i * 10 + "% AWD");
line($("#m1"), lab, [1596, 1516, 1436, 1357, 1277, 1197, 1117, 1037, 957.9, 878, 798.2], {
  min: 600,
  max: 1800,
  ticks: 6,
  B: 70,
  rot: 1,
  unit: "ton",
  color: "var(--line)",
  tick: (v) => (v < 1000 ? v + "K" : (v / 1000).toFixed(1).replace(".0", "") + "M"),
  fmt: (v) => (v >= 1000 ? Math.round(v / 100) / 10 + "M" : v + "K"),
});
line($("#m2"), lab, [376.8, 357.9, 339.1, 320.3, 301.4, 282.6, 263.7, 244.9, 226.1, 207.2, 188.4], {
  min: 150,
  max: 400,
  ticks: 5,
  B: 70,
  rot: 1,
  unit: "kg/ha",
  color: "#c93b4b",
  tick: (v) => v,
  fmt: (v) => v,
});
const sw = $("#sw"),
  swh = $("#swh");
function setP(p) {
  p = Math.max(0, Math.min(100, p));
  sw.style.setProperty("--p", p + "%");
  swh.setAttribute("aria-valuenow", Math.round(p));
}
function drag(e) {
  const r = sw.getBoundingClientRect();
  setP(((e.clientX - r.left) / r.width) * 100);
}
sw.addEventListener("pointerdown", (e) => {
  if (sw.querySelector(".lm") && !e.target.closest(".bar")) return;
  if (e.target.closest(".map-shield") && !e.target.closest(".bar")) return;   // first click only unlocks the map
  sw.setPointerCapture(e.pointerId);
  drag(e);
  sw.onpointermove = drag;
});
sw.addEventListener("pointerup", () => {
  sw.onpointermove = null;
});
sw.addEventListener("pointercancel", () => {
  sw.onpointermove = null;
});
swh.addEventListener("keydown", (e) => {
  const v = +swh.getAttribute("aria-valuenow");
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    setP(v - 5);
  }
  if (e.key === "ArrowRight") {
    e.preventDefault();
    setP(v + 5);
  }
});
/* The two Methane maps talk to each other through this page */
addEventListener("message", (e) => {
  const m = e.data;
  if (!m || typeof m.type !== "string" || !m.type.startsWith("methane-")) return;
  document.querySelectorAll("#sw iframe").forEach((f) => {
    if (f.contentWindow && f.contentWindow !== e.source) f.contentWindow.postMessage(m, "*");
  });
});
/* ============================================================
   8. NAVIGATION BAR HIGHLIGHT AND SIZING
   ============================================================ */
const nav = [...document.querySelectorAll("header a")],
  tg = nav.map((a) => $(a.getAttribute("href")));
let lastK = -1;
function act() {
  let k = 0;
  tg.forEach((t, i) => {
    if (t.getBoundingClientRect().top < innerHeight * 0.4) k = i;
  });
  nav.forEach((a, i) => a.classList.toggle("on", i === k));
  if (k !== lastK) {
    lastK = k;
    const h = $("header");
    if (h.scrollWidth > h.clientWidth + 1) {
      const r = nav[k].getBoundingClientRect(),
        q = h.getBoundingClientRect();
      h.scrollTo({
        left: h.scrollLeft + (r.left + r.width / 2) - (q.left + q.width / 2),
        behavior: "smooth",
      });
    }
  }
}
addEventListener("scroll", onFrame(act), { passive: true });
act();
function fit() {
  const n = $("header nav");
  if (innerWidth < 1000) {
    n.style.fontSize = n.style.gap = "";
    return;
  }
  const w = $("header").clientWidth - 48;
  let f = 15;
  const set = () => {
    n.style.fontSize = f + "px";
    n.style.gap = f * 2.3 + "px";
  };
  set();
  while (n.offsetWidth > w && f > 9) {
    f -= 0.5;
    set();
  }
}
addEventListener("resize", debounce(fit));
if (document.fonts) document.fonts.ready.then(fit);
fit();
/* ============================================================
   9. KEEP THE CROP PANEL THE SAME HEIGHT
   ============================================================ */
function lock() {
  const h = $("#head"),
    t = $("#txt");
  h.style.minHeight = t.style.minHeight = "";
  let a = 0,
    b = 0;
  ks.forEach((k) => {
    h.textContent = P[k].h;
    t.textContent = P[k].t;
    a = Math.max(a, h.offsetHeight);
    b = Math.max(b, t.offsetHeight);
  });
  h.style.minHeight = a + "px";
  t.style.minHeight = b + "px";
  h.textContent = P[ks[ci]].h;
  t.textContent = P[ks[ci]].t;
}
lock();
addEventListener("resize", debounce(lock));
if (document.fonts) document.fonts.ready.then(lock);
/* ============================================================
   10. ENLARGE A CHART
   ============================================================ */
const lb = $("#lb");
function openLb(c) {
  const s = c.querySelector("svg").cloneNode(true);
  s.removeAttribute("id");
  $("#lbt").textContent = c.querySelector("h3").textContent;
  $("#lbs").replaceChildren(s);
  lb.hidden = false;
  $("#lbx").focus();
}
function closeLb() {
  lb.hidden = true;
}
document.querySelectorAll(".chart").forEach((c) => {
  c.tabIndex = 0;
  c.setAttribute("role", "button");
  c.setAttribute("aria-label", "Open chart larger");
  c.onclick = () => openLb(c);
  c.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLb(c);
    }
  };
});
$("#lbx").onclick = closeLb;
lb.onclick = (e) => {
  if (e.target === lb) closeLb();
};
addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLb();
});
document.addEventListener(
  "load",
  (e) => {
    const w = e.target.tagName === "IMG" && e.target.closest(".ill");
    if (w) w.classList.add("ok");
  },
  true,
);
document.querySelectorAll(".ill img").forEach((i) => {
  if (i.complete && i.naturalWidth) i.parentElement.classList.add("ok");
});
/* ============================================================
   11. GEOSERVER MAP LAYERS
   ============================================================ */
function live(fig, layers) {
  if (typeof L === "undefined" || !fig || !layers) return null;
  const d = document.createElement("div");
  d.className = "lm";
  fig.appendChild(d);
  const m = L.map(d, {
    center: GEO.center,
    zoom: GEO.zoom,
    scrollWheelZoom: false,
    dragging: !L.Browser.mobile,
  });
  if (GEO.basemap)
    L.tileLayer(GEO.basemap, { subdomains: "abcd", attribution: "© OpenStreetMap © CARTO" }).addTo(m);
  const w = L.tileLayer
    .wms(GEO.url, { layers: layers, format: "image/png", transparent: true, version: "1.1.1" })
    .addTo(m);
  m.on("click", () => m.scrollWheelZoom.enable());
  m.on("mouseout", () => m.scrollWheelZoom.disable());
  fig.classList.add("live");
  return { m, w };
}
function setL(o, layers) {
  if (!o) return;
  if (layers) {
    o.w.setParams({ layers: layers });
    if (!o.m.hasLayer(o.w)) o.w.addTo(o.m);
  } else o.m.removeLayer(o.w);
}
function onProv(k) {
  setL(LM.province, GEO.province[k]);
}
function onYear(y) {
  setL(LM.intensity, GEO.intensity[y]);
}
const anyL = (o) => Object.values(o).find(Boolean);
LM.overview = live($("[data-img=overview]").parentElement, GEO.overview);
LM.salinity = live($("[data-img=salinity]").parentElement, GEO.salinity);
LM.province = live($("#pmap").parentElement, anyL(GEO.province));
LM.intensity = live($("#imap"), anyL(GEO.intensity));
const mA = live($("[data-img=methaneAwd]").parentElement, GEO.methaneAwd),
  mC = live($("[data-img=methaneCf]").parentElement, GEO.methaneCf);
if (mA && mC) {
  let busy = 0;
  [
    [mA, mC],
    [mC, mA],
  ].forEach(([s, t]) =>
    s.m.on("move", () => {
      if (busy) return;
      busy = 1;
      t.m.setView(s.m.getCenter(), s.m.getZoom(), { animate: false });
      busy = 0;
    }),
  );
}
onProv(ks[ci]);
onYear(stepEls[Math.max(curStep, 0)].dataset.y);

/* Maps stay locked (page scrolls normally) until the viewer clicks / taps them. */
["[data-img=overview]", "#pmap", "[data-img=salinity]", "[data-img=pctchg]", "#iimg", "#sw"].forEach((sel) => {
  const box = sel === "#sw" ? $(sel) : $(sel).parentElement,
    shield = document.createElement("div");
  shield.className = "map-shield";
  shield.innerHTML = "<span>Click to interact</span>";
  box.append(shield);
  shield.addEventListener("click", () => shield.classList.add("off"));
  box.addEventListener("mouseleave", () => shield.classList.remove("off"));
  document.addEventListener("pointerdown", (e) => {
    if (!box.contains(e.target)) shield.classList.remove("off");
  });
});


/* Expand / retract buttons for every map */
document.querySelectorAll(".map-view").forEach((box) => {
  const make = (cls, label, text) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.textContent = text;
    b.setAttribute("aria-label", label);
    b.addEventListener("pointerdown", (e) => e.stopPropagation()); // don't move the swipe slider
    box.append(b);
    return b;
  };
  const expand = make("map-expand", "Expand map to full screen", "⤢");
  const retract = make("map-expand map-retract", "Back to normal size", "✕");
  expand.onclick = () => (box.requestFullscreen ? box.requestFullscreen() : box.classList.add("is-full"));
  retract.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : box.classList.remove("is-full"));
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.querySelectorAll(".map-view.is-full").forEach((b) => b.classList.remove("is-full"));
});

/* ============================================================
   SHARE BUTTON: box with QR code, link and "Copy link"
   ============================================================ */
const SHARE_URL = "";   // your website address, e.g. "https://my-site.com/story/"; leave "" to use the address of the page being viewed

(function setupShare() {
  const button = $("#shareBtn");
  const box = $("#shareBox");
  const input = $("#shareLink");
  const copy = $("#copyLink");
  if (!button || !box) return;

  input.value = SHARE_URL || location.href.split("#")[0];

  const setOpen = (open) => {
    box.hidden = !open;
    button.setAttribute("aria-expanded", open);
  };

  button.addEventListener("click", () => setOpen(box.hidden));                 // open or close
  document.addEventListener("click", (e) => {                                   // click outside closes it
    if (!box.hidden && !box.contains(e.target) && !button.contains(e.target)) setOpen(false);
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(input.value);
    } catch {                                                                   // older browsers, or a page that is not https
      input.select();
      document.execCommand("copy");
    }
    copy.textContent = "Copied!";
    setTimeout(() => { copy.textContent = "Copy link"; }, 1600);
  });
})();

/* ============================================================
   CHANGES IN CULTIVATION PRACTICES: Percent Change / Plant Area Change buttons
   ============================================================ */
(function setupChangeTabs() {
  const group = $("#chgTabs"), box = $("#chgmap"), cap = $("#chgcap"), txt = $("#chgtext");
  if (!group || !box) return;

  const TEXT = {
    pctchg: {
      cap: "Percent Change in cultivation practices, 2018–2024",
      html: "<p>In the Percent Change view, rice cultivation declined across much of the mapped region, although the change appears fairly modest in most communes. The most severe losses are clustered in the central-eastern delta, between and around the main river branches, while gains are concentrated in the northwest, with smaller pockets in the north and near the southern coast. Interestingly, many of the sharpest declines lie well inland of the 2016 salinity line, which suggests that salinity alone is unlikely to explain the shift and that factors such as higher returns from fruit orchards, changes in water management and land-use policy may also have played a part.</p>",
    },
    plantareachg: {
      cap: "Plant Area Change in cultivation practices, 2018–2024",
      html: "<p>The Plant Area Change view reveals a broadly similar pattern, with concentrated losses in the central-east and a large block of gains in the northwest, but it also shows stronger increases in a few northern and southeastern communes. These differences indicate that our understanding of an individual commune depends partly on how the change in rice cultivation is measured. From a geographical perspective, the northwest (roughly the Long Xuyen Quadrangle) is notable because rice held steady or expanded even in some areas near the coast, possibly thanks to dikes, sluice gates and canals that supply fresh water and limit salt intrusion. In the central-east, by contrast, conversion to perennial fruit trees is a likely explanation for the losses. Such a change is harder to reverse than a switch between annual crops, since orchards take years to mature and can themselves be sensitive to salt.</p>",
    },
  };

  function view(key) {
    group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === key));
    box.querySelectorAll("iframe").forEach((f) => f.classList.toggle("chg-on", f.dataset.img === key));
    cap.textContent = TEXT[key].cap;
    txt.innerHTML = TEXT[key].html;
  }

  group.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-view]");
    if (b) view(b.dataset.view);
  });
  view("pctchg");   // show the first view on load
})();