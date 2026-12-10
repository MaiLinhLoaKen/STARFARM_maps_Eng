'use strict';
/* Shows any error on the page itself (helps when the map is blank) */
(function () {
  const show = m => {
    let b = document.getElementById('err');
    if (!b) { b = document.createElement('pre'); b.id = 'err'; b.style.cssText = 'position:fixed;z-index:9999;left:0;right:0;bottom:0;margin:0;padding:10px 14px;background:#fde8e8;color:#8a1c1c;font:13px/1.4 monospace;white-space:pre-wrap;max-height:40%;overflow:auto'; document.body.append(b); }
    b.textContent += m + '\n';
  };
  window.addEventListener('error', e => show('Error: ' + e.message + (e.filename ? ' (' + e.filename.split('/').pop() + ':' + e.lineno + ')' : '')));
  window.addEventListener('unhandledrejection', e => show('Error: ' + (e.reason && e.reason.message || e.reason)));
  window.addEventListener('load', () => {
    if (typeof L === 'undefined') show('Leaflet did not load. The browser is blocking or cannot reach cdnjs.cloudflare.com. Check your internet/firewall/ad blocker.');
    else if (typeof parseGeoraster === 'undefined') show('GeoTIFF library did not load (cdn.jsdelivr.net blocked?). Vector layers will work; the raster will not.');
  });
})();
/* =====================================================================
   1. EDIT THIS PART ONLY: your map settings and layers
   ---------------------------------------------------------------------
   - Put your files in a folder called "data" next to index.html.
   - Layers are listed TOP FIRST, same order as your QGIS Layers panel.
   - Vector files: GeoJSON in EPSG:4326 (QGIS: Export > Save Features As > GeoJSON).
   - Raster files: GeoTIFF (.tif).
   ===================================================================== */
const CONFIG = {
  title: '',   // shown in the browser tab and top-left of the map
  basemap: 'none',            // 'light' | 'dark' | 'osm' | 'sat' | 'topo' | 'none'
  view: { center: [10.1, 105.3], zoom: { phone: 7, tablet: 8, desktop: 8 } },
  layerControl: false,     // checkbox list so viewers can toggle layers
  legend: true,
  zoomControl: true,
  minZoom: 5,                                    
  globe: {
  position: 'bottomleft', size: 150, sizesmall: 90, sizemedium: 120,
  vector: {
    style: 'https://www.arcgis.com/sharing/rest/content/items/273bf8d5c8ac400183fc24e109d20bcf/resources/styles/root.json',
    tiles: 'https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer/tile/{z}/{y}/{x}.pbf'
  }
  },   // small globe showing where you are; set to false to remove  

  scalebar: true,                               
  textLabels: [                                  // your own map text. at: [lat, lng]. minZoom: hide when zoomed out further than this
    { text: 'Gulf of Thailand', at: [9.6, 102.2],  minZoom: 6, size: 11, spacing: 0.1 },
    { text: 'Gulf of Tonkin',   at: [20.0, 107.6], minZoom: 6, size: 11, spacing: 0.1 },
    { text: 'East Sea',         at: [13.5, 113.5], minZoom: 5, size: 15, spacing: 0.25 },                
    { text: 'Hoàng Sa',         at: [16.5, 112.0], minZoom: 5, size: 11, italic: false, color: '#444' },   
    { text: 'Trường Sa',        at: [9.8, 114.2],  minZoom: 5, size: 11, italic: false, color: '#444' }   
  ],

  countryLabels: { minZoom: 4, maxZoom: 9, exclude: ['Vietnam'], size: 11, rename: {} },   // names of other countries. rename: { Cambodia: 'Campuchia', Laos: 'Lào' }

  layers: [
    {
      name: 'Country names',                     // other countries: names only, shown everywhere
      vector: {
        style: 'https://www.arcgis.com/sharing/rest/content/items/273bf8d5c8ac400183fc24e109d20bcf/resources/styles/root.json',
        tiles: 'https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer/tile/{z}/{y}/{x}.pbf'
      },
      only: 'labels',
      labels: ['country'],                        // regex on the style's label layer ids (see Console list)
      style: { opacity: 1 }
    },
    /*{
      name: 'Place names',
      vector: { style: 'https://tiles.openfreemap.org/styles/liberty' },
      attribution: '&copy; OpenStreetMap contributors, OpenFreeMap',
      only: 'labels',
      clip: 'vietnam',
      labels: false,              // false = hide the style's own labels (use the Labels layer instead)
      labelsHide: ['country', 'transportation|road|highway|shield|poi|housenumber|aerodrome|aeroway', 'ocean|sea|marine|bay'],
      style: { opacity: 1 }
    },*/
    {
      name: 'Place names',                       // detailed labels (cities, provinces, rivers, lakes, parks), shown only inside Vietnam
      vector: {
        style: 'https://www.arcgis.com/sharing/rest/content/items/273bf8d5c8ac400183fc24e109d20bcf/resources/styles/root.json',
        tiles: 'https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer/tile/{z}/{y}/{x}.pbf'
      },
      only: 'labels',
      clip: 'vietnam',                            // everything outside Vietnam is hidden (or a GeoJSON polygon file path)
      labels: false,             // false = hide the style's own labels (use the Labels layer instead)
      labelsHide: ['country', 'ocean|sea|marine|gulf|bay', 'road|highway|shield|poi|business|retail|hotel|restaurant'],
      style: { opacity: 0.6 }
    },
    /*{
      name: 'Labels',
      tiles: 'https://server.arcgisonline.com/arcgis/rest/services/Reference/World_Reference_Overlay/MapServer/tile/{z}/{y}/{x}',
      visible: false,
      style: { opacity: 1 }
    },*/
    {
      name: 'Country boundaries',
      url: "/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/VietNam_BienGioiQG_Simplified.json",
      group: 'Legend',                         // same group = one legend box
      legend: false,
      legendScale: 1,                             // legend symbol size (1 = same as map, 0.8 = smaller)
      style: [                                    // I-beam + dot, pattern repeats every 18 px. Size stays the same at every zoom level.
        { stroke: '#f78fa0', weight: 3, strokeOp: 0.8 },                                // pink halo
        /*{ stroke: '#000000', weight: 1.2, dash: '10 8', cap: 'butt' },                  // line of the I-beam
        { stroke: '#000000', weight: 5, dash: '1 17', cap: 'butt' },                    // left end bar
        { stroke: '#000000', weight: 5, dash: '1 17', offset: -9, cap: 'butt' },        // right end bar
        { stroke: '#000000', weight: 2.5, dash: '0 18', offset: -14, cap: 'round' }*/     // dot
      ]
    },
    {
      name: 'Province boundaries',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/VietNam_TinhThanhLine_Bound_Simplified.json',
      group: 'Legend',
      legend: false,
      minZoom: 7,                                 // hide when zoomed out further than this
      style: [
        { stroke: '#3d3d3d5c', weight: 1, dash: '14 12', cap: 'butt' },              // long dash
        { stroke: '#3d3d3d5c', weight: 1, dash: '4 22', offset: -18, cap: 'butt' }   // small dash in the gap
      ]
    },
    {
      name: 'Roads',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/DuongBo.geojson',
      group: 'Legend',
      legend: false,
      minZoom: 10,                                 // hide when zoomed out further than this
      style: { stroke: '#e31a1d33', weight: 1 }
    },
    {
      name: '2016 Observed Isoline',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/ObservedIsoline.geojson',
      group: 'Legend',
      minZoom: 10,                                 // hide when zoomed out further than this
      style: { stroke: '#ff7f00', weight: 1.75 }
    },
    {
      name: '2040 Predicted Worst case Isoline',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/WorstcaseIsoline.geojson',
      group: 'Legend',
      minZoom: 10,                                 // hide when zoomed out further than this
      style: { stroke: '#e31a1c', weight: 1.75 }
    },
    {
      name: '10 - 20',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_10_20.geojson',
      group: 'Percent Change (%)',                        
      style: { fill: '#369121e8', fillOp: 0.9, stroke: '#7979791a', weight: 1 },                             // true = layer is not shown on the map but still in the legend
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: '0 - 10',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_0_10.geojson',
      group: 'Percent Change (%)',                        
      style: { fill: '#36912185', fillOp: 0.9, stroke: '#7979791a', weight: 1 },                             // true = layer is not shown on the map but still in the legend
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: 'No rice communes',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_NoRice.geojson',
      group: 'Percent Change (%)',                        
      style: { fill: '#92929211', fillOp: 0.9, stroke: '#7979791a', weight: 1 },                             // true = layer is not shown on the map but still in the legend
      label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },    
    {
      name: '0 - -10',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_n10_0.geojson',
      group: 'Percent Change (%)',                        
      style: { fill: '#fef0d9', fillOp: 0.9, stroke: '#7979791a', weight: 1 },
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: '-10 - -20',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_n20_n10.geojson',
      group: 'Percent Change (%)',                         
      style: { fill: '#fee8c7', fillOp: 0.9, stroke: '#7979791a', weight: 1 },
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: '-20 - -30',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_n30_n20.geojson',
      group: 'Percent Change (%)',                         
      style: { fill: '#fedeb2', fillOp: 0.9, stroke: '#7979791a', weight: 1 },
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: '-30 - -40',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_n40_n30.geojson',
      group: 'Percent Change (%)',                         
      style: { fill: '#fdcc8a', fillOp: 0.9, stroke: '#7979791a', weight: 1 },
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: '-40 - -50',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_n50_n40.geojson',
      group: 'Percent Change (%)',                       
      style: { fill: '#fdad72', fillOp: 0.9, stroke: '#7979791a', weight: 1 },
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: '-50 - -60',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_n60_n50.geojson',
      group: 'Percent Change (%)',                       
      style: { fill: '#fc8d59', fillOp: 0.9, stroke: '#7979791a', weight: 1 },
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: '-60 - -70',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_n70_n60.geojson',
      group: 'Percent Change (%)',                       
      style: { fill: '#f17048', fillOp: 0.9, stroke: '#7979791a', weight: 1 },
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: '-70 - -80',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_n80_n70.geojson',
      group: 'Percent Change (%)',                       
      style: { fill: '#e34a33', fillOp: 0.9, stroke: '#7979791a', weight: 1 },
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: '-80 - -90',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_n90_n80.geojson',
      group: 'Percent Change (%)',                       
      style: { fill: '#e34a33', fillOp: 0.9, stroke: '#7979791a', weight: 1 },
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (%)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },
    {
      name: '-90 - -100',
      url: '/STARFARM_maps_Eng/WebGIS_Change_Data/WebGIS_Change_Data_PctChg/PctChg_n100_n90.geojson',
      group: 'Percent Change (%)',                       
      style: { fill: '#d63626', fillOp: 0.9, stroke: '#7979791a', weight: 1 },
      // label: 'NAME_2',
      popup: {                                                    // <<< EDIT: property name in your file : label shown to viewers
        tenXa: 'Commune',
        tenTinh: 'Province',
        _pctchgmean: 'Percent change (2018-2024)',
      },
      highlight: { fill: '#fe85fec3', fillOp: 0.45, stroke: '#fe85fec3', weight: 2 }   // colour of the selected commune   
    },

    /*{
      name: '',
      tiles: '/STARFARM_maps_Eng/WebGIS_Provinces_Data/RiceDistribution/{z}/{x}/{y}.png',
      maxNativeZoom: 14,            // the Maximum zoom you chose in QGIS; closer zoom enlarges the tiles
      legend: [{ color: '#369121', label: 'Rice distribution in 2018-2024' }],
      style: { opacity: 0.9 }
    },*/
    {
      name: 'ESRI Community Basemap',
      vector: {
        style: 'https://www.arcgis.com/sharing/rest/content/items/273bf8d5c8ac400183fc24e109d20bcf/resources/styles/root.json',
        tiles: 'https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer/tile/{z}/{y}/{x}.pbf'
      },
      labels: false,              // false = hide the style's own labels (use the Labels layer instead)
      style: { opacity: 0.5}
    },
    {
      name: 'ESRI Terrain',
      tiles: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}',
      maxZoom: 9,                        // above this zoom Esri has no Terrain data, so the layer simply disappears (lower it to 12 if "Map data not yet available" still shows)                  // Esri has no Terrain tiles beyond this level; tiles are enlarged instead of showing "Map data not yet available"
      style: { opacity: 1 }
    }
    /* Categorized example (colour polygons by a field):
    { name: 'Provinces', url: '/starfarmwebmap/WebGIS_Provinces_Data/provinces.geojson',
      style: { field: 'NAME_1', colors: { 'An Giang': '#fde68a', 'Can Tho': '#bfdbfe' }, fillOp: 0.6 },
      popup: true }
    */
  ]
};

/* =====================================================================
   2. Map engine (no need to edit)
   ===================================================================== */
const BASE = {
  osm: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  light: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
  dark: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
  sat: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  topo: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
};
const RAMPS = {
  Grayscale: ['#000000', '#ffffff'], Greens: ['#f7fcf5', '#a1d99b', '#238b45', '#00441b'],
  'Olive (rice)': ['#f3f7e3', '#c5d97a', '#7a9a2e', '#3a4d12'],
  Viridis: ['#440154', '#3b528b', '#21908d', '#5dc863', '#fde725'],
  Terrain: ['#2b83ba', '#abdda4', '#ffffbf', '#fdae61', '#d7191c'], Blues: ['#f7fbff', '#6baed6', '#08306b']
};
const PAL = ['#1b9e77', '#d95f02', '#7570b3', '#e7298a', '#66a61e', '#e6ab02', '#a6761d', '#666666', '#1f78b4', '#b2df8a', '#fb9a99', '#cab2d6'];
const esc = x => String(x).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));

function rampColor(name, t, rev) {
  const s = RAMPS[name] || RAMPS.Grayscale; t = Math.min(1, Math.max(0, rev ? 1 - t : t));
  const x = t * (s.length - 1), i = Math.min(Math.floor(x), s.length - 2), f = x - i, a = hex2rgb(s[i]), b = hex2rgb(s[i + 1]);
  return 'rgb(' + a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',') + ')';
}

let ZS = 1;                                        // dash scale: 1 at zoom 9 and closer, smaller when zoomed out (line looks almost continuous)
const zscale = z => Math.min(1, Math.max(0.3, (z - 3) / 6));
const scaleDash = (d, k) => d.split(/\s+/).map(v => +(v * k).toFixed(2)).join(' ');
function featStyle(s, f) {
  const line = /Line/.test(f.geometry.type), cat = !!s.field;
  const c = cat ? (s.colors[f.properties[s.field]] || '#999999') : s.fill;
  return { color: line && cat ? c : s.stroke, weight: s.weight, opacity: s.strokeOp, dashArray: s.dash ? scaleDash(s.dash, s.zoomDash === false ? 1 : ZS) : null, dashOffset: s.offset != null ? String(s.offset * (s.zoomDash === false ? 1 : ZS)) : null, lineCap: s.cap || 'round', fillColor: c, fillOpacity: s.fillOp };
}

let MAP, ACTIVE = null;
function popupBody(l, p) {
  let h = '';
  if (l.info) h += '<table class="pp">' + Object.entries(l.info).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('') + '</table>';
  if (l.popup && l.popup !== true || (l.popup === true && !l.info)) h += popupHTML(l.popup, p);
  return h;
}
function highlight(gj, st, l, layer) {
  clearHL(); ACTIVE = { gj, st, layer };
  const h = Object.assign({}, st, { fillOp: 0.8, stroke: '#ffffff', weight: 3 }, l.highlight);
  layer.setStyle(featStyle(h, layer.feature));
  layer.bringToFront();
}
function clearHL() {
  if (ACTIVE) {
    const { st, layer } = ACTIVE;
    layer.setStyle(featStyle(st, layer.feature));
    ACTIVE = null;
  }
}function valueAt(gr, ll) {                         // raster value under a clicked point
  let x = ll.lng, y = ll.lat;
  if (gr.projection && gr.projection !== 4326) { try { [x, y] = proj4('EPSG:4326', 'EPSG:' + gr.projection, [x, y]); } catch (e) { return null; } }
  const c = Math.floor((x - gr.xmin) / gr.pixelWidth), r = Math.floor((gr.ymax - y) / gr.pixelHeight);
  return (c < 0 || r < 0 || c >= gr.width || r >= gr.height) ? null : gr.values[0][r][c];
}
function rasterAt(ll) {                            // popup text for raster layers that have popup: true / info
  return CONFIG.layers.filter(r => r.gr && (r.popup || r.info) && r.visible !== false).map(r => {
    const v = valueAt(r.gr, ll), cl = r.style.classes && r.style.classes[v];
    if (v == null || (r.style.classes && !cl)) return '';
    const info = r.info ? '<table class="pp">' + Object.entries(r.info).map(([k, x]) => `<tr><th>${esc(k)}</th><td>${esc(x)}</td></tr>`).join('') + '</table>' : '';
    return `<div class="rp"><b>${esc(cl ? cl.label : (r.name || 'Raster'))}</b>${info}</div>`;
  }).join('');
}
function addTextLabels(map, list) {                // own map text with zoom limits
  map.createPane('ptext').style.zIndex = 640; map.getPane('ptext').style.pointerEvents = 'none';
  const items = list.map(t => ({ t, m: L.marker(t.at, { pane: 'ptext', interactive: false, keyboard: false, icon: L.divIcon({
    className: 'wlabel' + (t.italic === false ? '' : ' it'), iconSize: [0, 0],
    html: `<span style="font-size:${t.size || 14}px;letter-spacing:${t.spacing || 0}em;color:${t.color || '#2a6f97'}">${esc(t.text)}</span>` }) }) }));
  const upd = () => { const z = map.getZoom(); items.forEach(({ t, m }) => { const on = z >= (t.minZoom ?? 0) && z <= (t.maxZoom ?? 22); if (on && !map.hasLayer(m)) m.addTo(map); if (!on && map.hasLayer(m)) map.removeLayer(m); }); };
  map.on('zoomend', upd); upd();
}

function popupHTML(def, p) {
  const keys = def === true ? Object.keys(p) : Array.isArray(def) ? def : Object.keys(def);
  const label = k => (def === true || Array.isArray(def)) ? k : def[k];
  return '<table class="pp">' + keys.filter(k => p[k] != null).map(k => `<tr><th>${esc(label(k))}</th><td>${esc(p[k])}</td></tr>`).join('') + '</table>';
}

async function load(l) {
  const r = await fetch(l.url);
  if (!r.ok) throw new Error(l.url + ' not found (' + r.status + ')');
  return /\.tiff?$/i.test(l.url) ? parseGeoraster(await r.arrayBuffer()) : r.json();
}

async function vstyle(v) {                       // Esri vector style: load it, make URLs absolute, point it at the tile service
  const st = await (await fetch(v.style)).json();
  const abs = u => (typeof u === 'string' && !/^(https?:|data:)/.test(u)) ? new URL(u, v.style).href : u;
  st.sprite = abs(st.sprite); st.glyphs = abs(st.glyphs);
  for (const k in st.sources) if (v.tiles && st.sources[k].type === 'vector') st.sources[k] = { type: 'vector', tiles: [v.tiles], minzoom: 0, maxzoom: v.maxzoom || 14 };
  return st;
}

const GLLayer = L.Layer.extend({                  // MapLibre vector-tile layer kept in step with Leaflet (replaces the connector plugin)
  initialize(o) { L.setOptions(this, o); },
  onAdd(map) {
    const c = this._c = L.DomUtil.create('div', 'leaflet-gl-layer', map.getPane(this.options.pane)), sz = map.getSize(), ctr = map.getCenter();
    c.style.cssText += ';position:absolute;left:0;top:0;pointer-events:none;width:' + sz.x + 'px;height:' + sz.y + 'px';
    this._m = new maplibregl.Map({ container: c, style: this.options.style, center: [ctr.lng, ctr.lat], zoom: map.getZoom() - 1,
      interactive: false, attributionControl: false, renderWorldCopies: false, fadeDuration: 0 });
    if (this.options.clip) {                       // hide everything outside a polygon (e.g. Vietnam)
      const id = 'clip' + L.stamp(this);
      document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute"><clipPath id="${id}"><path clip-rule="evenodd"/></clipPath></svg>`);
      this._cp = document.querySelector('#' + id + ' path'); this._svg = this._cp.ownerSVGElement; c.style.clipPath = `url(#${id})`;
    }
    map.on('move zoom viewreset resize', this._sync, this); this._sync();
  },
  onRemove(map) { map.off('move zoom viewreset resize', this._sync, this); this._m.remove(); L.DomUtil.remove(this._c); if (this._svg) this._svg.remove(); },
  _clipD() {
    const g = this.options.clip, polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates, map = this._map;
    return polys.map(rings => rings.map(r => 'M' + r.map(([x, y]) => { const p = map.latLngToContainerPoint([y, x]); return Math.round(p.x) + ' ' + Math.round(p.y); }).join('L') + 'Z').join('')).join('');
  },
  getContainer() { return this._c; },
  getMaplibreMap() { return this._m; },
  _sync() {
    const map = this._map, sz = map.getSize(), c = map.getCenter();
    L.DomUtil.setPosition(this._c, map.containerPointToLayerPoint([0, 0]));          // cancel the pane's drag offset
    if (this._c.offsetWidth !== sz.x || this._c.offsetHeight !== sz.y) { this._c.style.width = sz.x + 'px'; this._c.style.height = sz.y + 'px'; this._m.resize(); }
    this._m.jumpTo({ center: [c.lng, c.lat], zoom: map.getZoom() - 1 });            // MapLibre zoom = Leaflet zoom - 1
    if (this._cp) this._cp.setAttribute('d', this._clipD());
  }
});

async function build(l, pane) {
  const s = l.style;
  if (l.tiles) return L.tileLayer(l.tiles, { pane, opacity: s.opacity, maxZoom: l.maxZoom || 19, maxNativeZoom: l.maxNativeZoom });
  if (l.vector) {                                 // vector-tile basemap (e.g. Esri Community Map)
    const ly = new GLLayer({ style: await vstyle(l.vector), pane, clip: l.clip ? await loadArea(l.clip) : null, attribution: l.attribution || '&copy; Esri, OpenStreetMap contributors' });
    let hooked = false, logged = false;
    const apply = m => {                           // decides which layers of the Esri style are visible
      const rules = Array.isArray(l.labels) ? l.labels.map(p => new RegExp(p, 'i')) : null, hide = (l.labelsHide || []).map(p => new RegExp(p, 'i'));
      m.getStyle().layers.forEach(x => {
        let show;
        const key = x.id + ' ' + (x['source-layer'] || '');
        if (x.type === 'symbol') show = (l.labels === undefined || l.labels === true || (rules && rules.some(r => r.test(key)))) && !hide.some(r => r.test(key));
        else show = l.only !== 'labels';
        const want = show ? 'visible' : 'none';
        if (m.getLayoutProperty(x.id, 'visibility') !== want) m.setLayoutProperty(x.id, 'visibility', want);
      });
      if (!logged) { logged = true; console.info('[Esri style] label layer ids (use parts of these in "labels: [...]"):', m.getStyle().layers.filter(x => x.type === 'symbol').map(x => x.id)); }
    };
    ly.on('add', () => {
      ly.getContainer().style.opacity = s.opacity;
      if (!hooked) { hooked = true; const m = ly.getMaplibreMap(); m.on('styledata', () => { try { apply(m); } catch (e) {} }); }
    });
    return ly;
  }
  const d = l.data || await load(l);
  if (d.mins) {                                   // GeoTIFF
    l.gr = d;
    if (s.min === 'auto') s.min = d.mins[0];
    if (s.max === 'auto') s.max = d.maxs[0];
    return new GeoRasterLayer({
      georaster: d, pane, opacity: s.opacity, resolution: s.resolution || 256, resampleMethod: s.resample || 'nearest',
      pixelValuesToColorFn: v => {
        const x = v[0];
        if (x == null || isNaN(x) || x === d.noDataValue) return null;
        if (s.classes) { const c = s.classes[x]; return c ? c.color : null; }   // unique-value colours
        if (s.hideBelow && x < s.min) return null;
        return rampColor(s.ramp, (x - s.min) / ((s.max - s.min) || 1), s.rev);
      }
    });
  }
  const g = d.type === 'Feature' ? { type: 'FeatureCollection', features: [d] } : d;
  g.features = g.features.filter(f => f.geometry);
  l.geom = /Poly/.test(g.features[0]?.geometry.type) ? 'poly' : /Line/.test(g.features[0]?.geometry.type) ? 'line' : 'point';
  if (s.field) {                                  // categorized: fill in any colours not given
    const seen = [...new Set(g.features.map(f => f.properties[s.field]))].filter(v => v != null);
    s.colors = s.colors || {}; seen.forEach((v, i) => { if (!s.colors[v]) s.colors[v] = PAL[i % PAL.length]; });
  }
  const pop = !!(l.popup || l.info);
  const mk = (st, top) => {
    const gj = L.geoJSON(g, {
      pane, smoothFactor: 0.4, interactive: top && pop, bubblingMouseEvents: false, style: f => featStyle(st, f),
      pointToLayer: (f, ll) => L.circleMarker(ll, { pane, radius: st.size, interactive: top && pop, bubblingMouseEvents: false }),
      onEachFeature: (f, ly) => {
        if (!top) return;
        const p = f.properties || {};
        if (l.label && p[l.label] != null) ly.bindTooltip(esc(p[l.label]), { permanent: true, direction: 'center', className: 'lbl' });
      }
    });
    (l.groups = l.groups || []).push({ gj, st });
    if (top && pop) gj.on('click', e => {
      const p = (e.layer.feature && e.layer.feature.properties) || {};
      MAP.openPopup(L.popup({ maxHeight: 260 }).setLatLng(e.latlng).setContent(popupBody(l, p) + rasterAt(e.latlng)));
      highlight(gj, st, l, e.layer);               // only the clicked commune lights up
    });
    return gj;
  };
  return l.styles ? L.featureGroup(l.styles.map((st, i) => mk(st, i === l.styles.length - 1))) : mk(s, true);
}

function legendHTML(l) {
  const s = l.style;
  if (l.legend) return `<div class="lg">${l.name ? '<b>' + esc(l.name) + '</b>' : ''}${l.legend.map(i => `<div><span class="sym"><i class="sw" style="background:${i.color}"></i></span>${esc(i.label)}</div>`).join('')}</div>`;
  if (l.tiles || l.vector) return '';
  if (l.gr && s.classes) return `<div class="lg">${l.name ? '<b>' + esc(l.name) + '</b>' : ''}${Object.entries(s.classes).map(([k, c]) => `<div><span class="sym"><i class="sw" style="background:${c.color}"></i></span>${esc(c.label || k)}</div>`).join('')}</div>`;
  if (l.gr) return `<div class="lg"><b>${esc(l.name)}</b><i class="bar" style="background:linear-gradient(to right,${[0, .25, .5, .75, 1].map(t => rampColor(s.ramp, t, s.rev)).join(',')})"></i><div class="rng"><span>${+s.min.toFixed(2)}</span><span>${+s.max.toFixed(2)}</span></div></div>`;
  if (s.field) return `<div class="lg"><b>${esc(l.name)}</b>${Object.entries(s.colors).slice(0, 15).map(([k, c]) => `<div><i class="sw" style="background:${c}"></i>${esc(k)}</div>`).join('')}</div>`;
  return `<div class="lg">${symHTML(l)}${esc(l.name)}</div>`;
}

function symHTML(l) {                              // legend symbol drawn with the same strokes as the map
  const sts = l.styles || [l.style], k = l.legendScale || 1;
  if (l.geom === 'line') {
    const W = 38, H = Math.max(...sts.map(x => x.weight * k)) + 4, sc = d => d.split(/\s+/).map(v => +(v * k).toFixed(2)).join(' ');
    return `<span class="sym"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="vertical-align:middle">` + sts.map(x =>
      `<line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" stroke="${x.stroke}" stroke-opacity="${x.strokeOp}" stroke-width="${x.weight * k}" stroke-linecap="${x.cap || 'round'}"${x.dash ? ` stroke-dasharray="${sc(x.dash)}"` : ''}${x.offset != null ? ` stroke-dashoffset="${x.offset * k}"` : ''}/>`).join('') + '</svg></span>';
  }
  const s = l.style;
  return `<span class="sym"><i class="sw" style="background:${s.fill};border-color:${s.stroke}"></i></span>`;
}

function rampLegend(g) {
  const none = g.items.find(l => l.name === 'No rice communes');
  const cls = g.items.filter(l => l !== none);
  const n = cls.length, ROW = 22, H = n * ROW;
  const grad = (dir, arr, flip) => `linear-gradient(${dir},${arr.map((l, i) =>
    `${l.style.fill} ${((flip ? n - i - 0.5 : i + 0.5) / n * 100).toFixed(1)}%`).join(',')})`;
  const gv = grad('to bottom', cls, false);                            // desktop: 10 - 20 at the top
  const gh = grad('to right', cls.slice().reverse(), false);           // mobile: -100 on the left, 20 on the right
  const rows = cls.map(l =>
    `<div style="height:${ROW}px;display:flex;align-items:center">${symHTML(l)}${esc(l.name)}</div>`).join('');
  const MIN = -100, MAX = 20;
  const ticks = [-100, -80, -60, -40, -20, 0, 20].map(v =>
    `<span style="left:${((v - MIN) / (MAX - MIN) * 100).toFixed(1)}%;transform:translateX(${v === MAX ? '-100%' : v === MIN ? '0' : '-50%'})">${v}</span>`).join('');
  return `<div class="lg"><b>${esc(g.title)}</b>
    <div class="rp" style="--h:${H}px">
      <i class="rp-bar" style="--gv:${gv};--gh:${gh}"></i>
      <div class="rp-rows">${rows}</div>
      <div class="rp-ticks">${ticks}</div>
    </div>
    ${none ? `<div style="margin-top:8px">${symHTML(none)}${esc(none.name)}</div>` : ''}</div>`;
}

function legendAll(list) {                         // layers sharing the same "group" go into one legend box
  const out = [], groups = {};
  list.forEach(l => {
    if (l.legend === false) return;
    if (l.group && !l.gr && !l.style.field && !l.tiles && !l.vector) {
      if (!groups[l.group]) out.push(groups[l.group] = { title: l.group, items: [] });
      groups[l.group].items.push(l);
    } else out.push({ one: l });
  });
  return out.map(g => g.one ? legendHTML(g.one)
  : g.title === 'Percent Change (%)' ? rampLegend(g)
  : `<div class="lg"><b>${esc(g.title)}</b>${g.items.map(l => `<div>${symHTML(l)}${esc(l.name)}</div>`).join('')}</div>`).join('');
}

const Ladder = L.Control.extend({                  // step-ladder scale bar: miles on top, km below
  options: { position: 'bottomleft', maxWidth: 150 },
  onAdd(map) { this._d = L.DomUtil.create('div', 'ladder'); map.on('move zoom resize', this._u, this); this._u(); return this._d; },
  onRemove(map) { map.off('move zoom resize', this._u, this); },
  _u() {
    const m = this._map, y = m.getSize().y / 2, mp = this.options.maxWidth;
    const meters = m.distance(m.containerPointToLatLng([0, y]), m.containerPointToLatLng([mp, y]));
    const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), d = v / p; return p * (d >= 5 ? 5 : d >= 2 ? 2 : 1); };
    const metric = meters >= 1000 ? { u: 'km', per: 1000 } : { u: 'm', per: 1 }, imp = meters >= 1609.344 ? { u: 'mi', per: 1609.344 } : { u: 'ft', per: 0.3048 };
    const vk = nice(meters / metric.per), vi = nice(meters / imp.per), pk = vk * metric.per / meters * mp, pi = vi * imp.per / meters * mp;
    const ln = (px, cls) => `<div class="ln ${cls}" style="width:${px}px">${[0, 1, 2, 3].map(() => `<i style="width:${px / 4}px"></i>`).join('')}</div>`;
    const lab = (px, v, u) => `<div class="lab" style="width:${px}px">${[0, 1].map(f => `<span style="left:${px * f}px">${+(v * f).toFixed(2)}${f === 1 ? ' ' + u : ''}</span>`).join('')}</div>`;
    this._d.innerHTML = lab(pi, vi, imp.u) + ln(pi, 'up') + ln(pk, 'dn') + lab(pk, vk, metric.u);
  }
});

async function loadArea(a) {                       // polygon that limits where the detailed labels are shown
  if (a === 'vietnam') {
    const t = await (await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json')).json();
    return topojson.feature(t, t.objects.countries).features.find(x => String(x.id) === '704').geometry;
  }
  const g = await (await fetch(a)).json();
  const polys = (g.features || [g]).map(x => x.geometry || x).filter(x => /Polygon/.test(x.type)).flatMap(x => x.type === 'Polygon' ? [x.coordinates] : x.coordinates);
  return { type: 'MultiPolygon', coordinates: polys };
}

async function addCountryLabels(map, o) {          // names of other countries (Natural Earth data, independent of the Esri style)
  const t = await (await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json')).json();
  map.createPane('pcountry').style.zIndex = 620; map.getPane('pcountry').style.pointerEvents = 'none';
  const skip = (o.exclude || []).map(x => x.toLowerCase()), items = [];
  topojson.feature(t, t.objects.countries).features.forEach(f => {
    const name = f.properties && f.properties.name; if (!name || skip.includes(name.toLowerCase())) return;
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    let best = polys[0], ba = -1; polys.forEach(p => { const a = d3.geoArea({ type: 'Polygon', coordinates: p }); if (a > ba) { ba = a; best = p; } });
    const [lng, lat] = d3.geoCentroid({ type: 'Polygon', coordinates: best });
    items.push(L.marker([lat, lng], { pane: 'pcountry', interactive: false, keyboard: false, icon: L.divIcon({ className: 'cname', iconSize: [0, 0],
      html: `<span style="font-size:${o.size || 11}px">${esc((o.rename && o.rename[name]) || name)}</span>` }) }));
  });
  const grp = L.layerGroup(items);
  const upd = () => { const z = map.getZoom(), on = z >= (o.minZoom ?? 4) && z <= (o.maxZoom ?? 9); if (on && !map.hasLayer(grp)) grp.addTo(map); if (!on && map.hasLayer(grp)) map.removeLayer(grp); };
  map.on('zoomend', upd); upd();
}

async function addGlobe(map, o) {                  // small 3D globe drawn with the same Esri Community style
  const vec = o.vector || (CONFIG.layers.find(l => l.vector) || {}).vector;
  if (!vec) { console.warn('Globe needs a "vector" style'); return; }
  document.head.append(Object.assign(document.createElement('style'), { textContent: '.globe{position:relative;pointer-events:none;filter:drop-shadow(3px 6px 6px rgba(0,0,0,.35))}.globe .gmap{position:absolute!important;inset:0}.globe .gbox{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border:2px solid #fff;background:rgba(31,78,140,.7);box-sizing:border-box}' }));
  const size = innerWidth < 600 ? (o.sizeSmall || 90) : innerWidth < 1000 ? (o.sizeMedium || 120) : (o.size || 150), R = size / 2 - 5, ctl = L.control({ position: o.position || 'bottomleft' });
  ctl.onAdd = () => { const d = L.DomUtil.create('div', 'globe'); d.style.width = d.style.height = size + 'px'; d.innerHTML = '<div class="gmap"></div><i class="gbox"></i>'; return d; };
  ctl.addTo(map);
  const box = ctl.getContainer().querySelector('.gbox'), c0 = map.getCenter();
  const m = new maplibregl.Map({ container: ctl.getContainer().querySelector('.gmap'), style: await vstyle(vec), center: [c0.lng, c0.lat],
    zoom: Math.log2(2 * Math.PI * R / 512), interactive: false, attributionControl: false });
  m.on('style.load', () => m.setProjection({ type: 'globe' }));
  m.on('styledata', () => { try { m.getStyle().layers.forEach(x => { if (x.type === 'symbol' && m.getLayoutProperty(x.id, 'visibility') !== 'none') m.setLayoutProperty(x.id, 'visibility', 'none'); }); } catch (e) {} });
  const sync = () => {
    const c = map.getCenter(), b = map.getBounds(); m.jumpTo({ center: [c.lng, c.lat] });
    const raw = (b.getEast() - b.getWest()) * Math.PI / 180 * R * Math.cos(c.lat * Math.PI / 180), wide = raw > R * 1.6;   // view wider than the globe can show
    box.style.width = box.style.height = Math.min(Math.max(10, raw), R * 1.6) + 'px';
    box.style.background = wide ? 'transparent' : ''; box.style.borderStyle = wide ? 'dashed' : '';
  };
  map.on('move', sync); sync();
}

(async function start() {
  document.head.append(Object.assign(document.createElement('style'), { textContent: '.ladder{color:#6b7378;font:12px/1 "Source Sans 3",system-ui,sans-serif;padding:4px 16px;pointer-events:none}.ladder .lab{position:relative;height:14px}.ladder .lab span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}.ladder .ln{display:flex;height:5px;box-sizing:border-box}.ladder .ln i{display:block;flex:none;height:100%;border-left:1px solid #6b7378;box-sizing:border-box}.ladder .ln i:last-child{border-right:1px solid #6b7378}.ladder .ln.up{border-bottom:1px solid #6b7378;margin-bottom:3px}.ladder .ln.dn{border-top:1px solid #6b7378}.leaflet-gl-layer{pointer-events:none}.cname span{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;color:#5f6b66;text-transform:uppercase;letter-spacing:.12em;font-weight:600;text-shadow:0 0 3px #fff,0 0 3px #fff}canvas.leaflet-tile{image-rendering:pixelated}.sym{display:inline-block;width:42px;text-align:center;vertical-align:middle}.sym .sw{margin:0}.wlabel{white-space:nowrap;font-family:"Times New Roman",Times,serif}.wlabel span{position:absolute;transform:translate(-50%,-50%)}.wlabel.it span{font-style:italic}.rp b{display:block;margin-bottom:2px}.rp+.rp,.pp+.rp{margin-top:6px}' }));   // keep clicks going to the layers underneath
  document.title = CONFIG.title; document.getElementById('ttl').textContent = CONFIG.title;
  const map = L.map('map', { zoomControl: CONFIG.zoomControl !== false, minZoom: CONFIG.minZoom ?? 4, maxZoom: 19, maxBounds: [[85, -180], [-85, 180]], maxBoundsViscosity: 0.8, zoomAnimation: false }), n = CONFIG.layers.length;
  // MapLibre never shows more than one world, so it silently zooms in when the world is smaller than the window. Stop Leaflet at the same limit.
  const fitMin = () => { const z = map.getSize(); map.setMinZoom(Math.max(CONFIG.minZoom ?? 4, Math.ceil(Math.log2(Math.max(z.x, z.y) / 256)))); };
  fitMin(); map.on('resize', fitMin);
  ZS = zscale(map.getZoom());
  map.on('zoomend', () => { ZS = zscale(map.getZoom()); clearHL(); CONFIG.layers.forEach(l => l.groups && l.groups.forEach(({ gj, st }) => gj.setStyle(f => featStyle(st, f)))); });
  MAP = map; map.on('popupclose', clearHL);
  map.on('popupopen',  () => map.getContainer().classList.add('pop-open'));
  map.on('popupclose', () => map.getContainer().classList.remove('pop-open'));
  map.on('click', e => { const h = rasterAt(e.latlng); if (h) map.openPopup(L.popup({ maxHeight: 260 }).setLatLng(e.latlng).setContent(h)); });
  const v = CONFIG.view, w = window.innerWidth,
    z = v ? (typeof v.zoom === 'object' ? (w < 600 ? v.zoom.phone : w < 1000 ? v.zoom.tablet : v.zoom.desktop) : v.zoom) : 6;
  map.setView(v ? v.center : [16, 106], z);
    // Home button: back to the study area, under the + / - buttons
  const home = { center: map.getCenter(), zoom: map.getZoom() };
  const HomeControl = L.Control.extend({
    options: { position: 'topleft' },
    onAdd() {
      const bar = L.DomUtil.create('div', 'leaflet-bar leaflet-control'),
        a = L.DomUtil.create('a', '', bar);
      a.href = '#';
      a.title = 'Back to study area';
      a.setAttribute('role', 'button');
      a.setAttribute('aria-label', 'Back to study area');
      a.style.cssText = 'display:flex;align-items:center;justify-content:center';
      a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5V21h-6v-6H9v6H3z" fill="currentColor"/></svg>';
      L.DomEvent.disableClickPropagation(bar);
      L.DomEvent.on(a, 'click', (e) => {
        L.DomEvent.preventDefault(e);
        map.setView(home.center, home.zoom);
      });
      return bar;
    }
  });
  new HomeControl().addTo(map);
  if (BASE[CONFIG.basemap]) L.tileLayer(BASE[CONFIG.basemap], { maxZoom: 19, attribution: '&copy; OpenStreetMap, CARTO, Esri' }).addTo(map);

  const DEF = { fill: '#8fbf9f', fillOp: 0.5, stroke: '#333333', strokeOp: 1, weight: 1, dash: '', size: 5, opacity: 1, ramp: 'Grayscale', min: 'auto', max: 'auto', hideBelow: false, rev: false };
  const failed = [], done = await Promise.all(CONFIG.layers.map(async (l, i) => {
    if (Array.isArray(l.style)) { l.styles = l.style.map(x => Object.assign({}, DEF, x)); l.style = l.styles[l.styles.length - 1]; }
    else l.style = Object.assign({}, DEF, l.style);
    const pane = 'p' + i; map.createPane(pane).style.zIndex = 450 + n - i;
    try { const ly = await build(l, pane); if (l.visible !== false) ly.addTo(map); return [l, ly]; }
    catch (e) { failed.push(l.name + ': ' + e.message); console.error(e); return null; }
  }));
  const ok = done.filter(Boolean);
  if (CONFIG.layerControl) { const o = {}; ok.forEach(([l, ly]) => o[l.name] = ly); L.control.layers(null, o, { collapsed: window.innerWidth < 600 }).addTo(map); }
  if (CONFIG.scalebar !== false) new Ladder().addTo(map);
  if (CONFIG.textLabels) addTextLabels(map, CONFIG.textLabels);
  if (CONFIG.countryLabels) addCountryLabels(map, CONFIG.countryLabels).catch(e => console.error(e));
  if (CONFIG.globe) addGlobe(map, CONFIG.globe).catch(e => console.error(e));
  if (CONFIG.legend) document.getElementById('legend').innerHTML = legendAll(ok.filter(([l]) => l.visible !== false).map(([l]) => l));
  if (!v) { const first = ok.find(([l, ly]) => ly.getBounds && !l.gr); if (first) map.fitBounds(first[1].getBounds()); }
  if (failed.length) alert('Some layers could not load:\n' + failed.join('\n') + '\n\nIf you opened index.html by double-clicking, run a local server instead (see instructions).');
})();
