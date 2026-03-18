const zoneData = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "West Side Grid",
        borough: "Manhattan",
        system: "Power",
        condition: 76,
        agencies: "Con Edison, DOT",
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-74.012, 40.761],
            [-74.001, 40.761],
            [-74.001, 40.7695],
            [-74.012, 40.7695],
            [-74.012, 40.761],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        name: "Penn Station Drainage Basin",
        borough: "Manhattan",
        system: "Stormwater",
        condition: 58,
        agencies: "DEP, MTA",
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-74.005, 40.7445],
            [-73.991, 40.7445],
            [-73.991, 40.7545],
            [-74.005, 40.7545],
            [-74.005, 40.7445],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        name: "Lower East Side Water Network",
        borough: "Manhattan",
        system: "Water",
        condition: 64,
        agencies: "DEP",
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-73.994, 40.7135],
            [-73.974, 40.7135],
            [-73.974, 40.7245],
            [-73.994, 40.7245],
            [-73.994, 40.7135],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        name: "Brooklyn Navy Yard Logistics Hub",
        borough: "Brooklyn",
        system: "Transportation",
        condition: 83,
        agencies: "EDC, DOT",
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-73.9815, 40.6945],
            [-73.9585, 40.6945],
            [-73.9585, 40.7065],
            [-73.9815, 40.7065],
            [-73.9815, 40.6945],
          ],
        ],
      },
    },
  ],
};

const assetData = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "Hudson Substation 14",
        category: "Substation",
        zone: "West Side Grid",
        status: "Operational",
      },
      geometry: {
        type: "Point",
        coordinates: [-74.0068, 40.7652],
      },
    },
    {
      type: "Feature",
      properties: {
        name: "Penn Pump Station 3",
        category: "Pump Station",
        zone: "Penn Station Drainage Basin",
        status: "Monitoring",
      },
      geometry: {
        type: "Point",
        coordinates: [-73.997, 40.7498],
      },
    },
    {
      type: "Feature",
      properties: {
        name: "Essex Water Valve Cluster",
        category: "Water Control",
        zone: "Lower East Side Water Network",
        status: "Operational",
      },
      geometry: {
        type: "Point",
        coordinates: [-73.9862, 40.7196],
      },
    },
    {
      type: "Feature",
      properties: {
        name: "Navy Yard Freight Gate 4",
        category: "Freight Hub",
        zone: "Brooklyn Navy Yard Logistics Hub",
        status: "Active",
      },
      geometry: {
        type: "Point",
        coordinates: [-73.9699, 40.7006],
      },
    },
    {
      type: "Feature",
      properties: {
        name: "Corlears Resilience Sensor",
        category: "Sensor",
        zone: "Lower East Side Water Network",
        status: "Operational",
      },
      geometry: {
        type: "Point",
        coordinates: [-73.9808, 40.7219],
      },
    },
  ],
};

const routeData = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "Midtown Utility Corridor",
        mode: "Power + telecom priority route",
      },
      geometry: {
        type: "LineString",
        coordinates: [
          [-74.008, 40.7665],
          [-73.999, 40.7548],
          [-73.988, 40.7395],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        name: "East River Service Corridor",
        mode: "Water + emergency access route",
      },
      geometry: {
        type: "LineString",
        coordinates: [
          [-73.988, 40.7395],
          [-73.984, 40.724],
          [-73.9715, 40.7045],
        ],
      },
    },
  ],
};

const selectionTitle = document.getElementById("selection-title");
const selectionCopy = document.getElementById("selection-copy");
const boroughFilter = document.getElementById("borough-filter");
const systemFilter = document.getElementById("system-filter");
const conditionFilter = document.getElementById("condition-filter");
const conditionFilterValue = document.getElementById("condition-filter-value");
const zoneCount = document.getElementById("zone-count");
const assetCount = document.getElementById("asset-count");
const avgCondition = document.getElementById("avg-condition");
const toggleZones = document.getElementById("toggle-zones");
const toggleAssets = document.getElementById("toggle-assets");
const toggleRoutes = document.getElementById("toggle-routes");

const boroughs = [...new Set(zoneData.features.map((feature) => feature.properties.borough))];
const systems = [...new Set(zoneData.features.map((feature) => feature.properties.system))];

boroughs.forEach((borough) => {
  const option = document.createElement("option");
  option.value = borough;
  option.textContent = borough;
  boroughFilter.appendChild(option);
});

systems.forEach((system) => {
  const option = document.createElement("option");
  option.value = system;
  option.textContent = system;
  systemFilter.appendChild(option);
});

const map = L.map("map", {
  zoomControl: false,
}).setView([40.7366, -73.9875], 12);

L.control.zoom({ position: "topright" }).addTo(map);

const lightBasemap = L.tileLayer(
  "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
  {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
  }
);

const darkBasemap = L.tileLayer(
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
  }
);

lightBasemap.addTo(map);

L.control
  .layers(
    {
      "Light basemap": lightBasemap,
      "Dark basemap": darkBasemap,
    },
    {},
    { position: "topright", collapsed: false }
  )
  .addTo(map);

const zoneGroup = L.layerGroup().addTo(map);
const assetGroup = L.layerGroup().addTo(map);
const routeGroup = L.layerGroup().addTo(map);
let zoneLayer;
let assetLayer;
let routeLayer;

function getConditionColor(condition) {
  if (condition >= 75) {
    return "#2a9d8f";
  }
  if (condition >= 60) {
    return "#ee9b00";
  }
  return "#c1121f";
}

function getAssetColor(category) {
  if (category === "Shelter") {
    return "#005f73";
  }
  if (category === "Staging") {
    return "#ca6702";
  }
  return "#0a9396";
}

function matchesZoneFilter(feature) {
  const selectedBorough = boroughFilter.value;
  const selectedSystem = systemFilter.value;
  const minimumCondition = Number(conditionFilter.value);
  const { borough, system, condition } = feature.properties;

  const matchesBorough = selectedBorough === "all" || borough === selectedBorough;
  const matchesSystem = selectedSystem === "all" || system === selectedSystem;

  return matchesBorough && matchesSystem && condition >= minimumCondition;
}

function updateSelection(title, copy) {
  selectionTitle.textContent = title;
  selectionCopy.textContent = copy;
}

function renderZones() {
  zoneGroup.clearLayers();

  zoneLayer = L.geoJSON(zoneData, {
    filter: matchesZoneFilter,
    style: (feature) => ({
      color: "#203047",
      weight: 1.2,
      fillColor: getConditionColor(feature.properties.condition),
      fillOpacity: 0.68,
    }),
    onEachFeature: (feature, layer) => {
      layer.bindTooltip(
        `<strong>${feature.properties.name}</strong><br />Condition: ${feature.properties.condition}`,
        { className: "map-tooltip", sticky: true }
      );

      layer.on({
        mouseover: () => {
          layer.setStyle({
            weight: 2.2,
            fillOpacity: 0.84,
          });
          updateSelection(
            feature.properties.name,
            `${feature.properties.borough} ${feature.properties.system.toLowerCase()} zone with condition score ${feature.properties.condition}. Lead agencies: ${feature.properties.agencies}.`
          );
        },
        mouseout: () => {
          zoneLayer.resetStyle(layer);
          updateSelection(
            "Hover a zone",
            "Move across the map to inspect borough, infrastructure system, condition score, and asset coverage."
          );
        },
        click: () => {
          map.fitBounds(layer.getBounds(), { padding: [32, 32] });
        },
      });
    },
  });

  zoneLayer.addTo(zoneGroup);
}

function renderAssets() {
  assetGroup.clearLayers();

  const visibleZones = new Set(
    zoneData.features
      .filter(matchesZoneFilter)
      .map((feature) => feature.properties.name)
  );

  assetLayer = L.geoJSON(assetData, {
    filter: (feature) => visibleZones.has(feature.properties.zone),
    pointToLayer: (feature, latlng) =>
      L.circleMarker(latlng, {
        radius: 9,
        fillColor: getAssetColor(feature.properties.category),
        color: "#fff8eb",
        weight: 2,
        fillOpacity: 0.95,
      }),
    onEachFeature: (feature, layer) => {
      layer.bindPopup(
        `<strong>${feature.properties.name}</strong><br />Type: ${feature.properties.category}<br />Zone: ${feature.properties.zone}<br />Status: ${feature.properties.status}`
      );
    },
  });

  assetLayer.addTo(assetGroup);
}

function renderRoute() {
  routeGroup.clearLayers();

  routeLayer = L.geoJSON(routeData, {
    style: (feature) => ({
      color: feature.properties.name.includes("Midtown") ? "#ef8354" : "#0a9396",
      weight: 4,
      dashArray: "10 8",
      opacity: 0.9,
    }),
    onEachFeature: (feature, layer) => {
      layer.bindPopup(
        `<strong>${feature.properties.name}</strong><br />${feature.properties.mode}`
      );
    },
  });

  routeLayer.addTo(routeGroup);
}

function updateStats() {
  const visibleZoneFeatures = zoneData.features.filter(matchesZoneFilter);
  const visibleZoneNames = new Set(
    visibleZoneFeatures.map((feature) => feature.properties.name)
  );
  const visibleAssets = assetData.features.filter((feature) =>
    visibleZoneNames.has(feature.properties.zone)
  );

  zoneCount.textContent = String(visibleZoneFeatures.length);
  assetCount.textContent = String(visibleAssets.length);

  const average =
    visibleZoneFeatures.reduce(
      (sum, feature) => sum + feature.properties.condition,
      0
    ) / (visibleZoneFeatures.length || 1);

  avgCondition.textContent = visibleZoneFeatures.length ? average.toFixed(1) : "0";
}

function syncLayerVisibility() {
  if (toggleZones.checked) {
    zoneGroup.addTo(map);
  } else {
    map.removeLayer(zoneGroup);
  }

  if (toggleAssets.checked) {
    assetGroup.addTo(map);
  } else {
    map.removeLayer(assetGroup);
  }

  if (toggleRoutes.checked) {
    routeGroup.addTo(map);
  } else {
    map.removeLayer(routeGroup);
  }
}

function renderMap() {
  conditionFilterValue.textContent = `${conditionFilter.value}+`;
  renderZones();
  renderAssets();
  renderRoute();
  updateStats();
  syncLayerVisibility();
}

boroughFilter.addEventListener("change", renderMap);
systemFilter.addEventListener("change", renderMap);
conditionFilter.addEventListener("input", renderMap);
toggleZones.addEventListener("change", syncLayerVisibility);
toggleAssets.addEventListener("change", syncLayerVisibility);
toggleRoutes.addEventListener("change", syncLayerVisibility);

renderMap();
