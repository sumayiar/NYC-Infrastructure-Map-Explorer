# NYC Infrastructure Map Explorer

A standalone Leaflet GIS demo for exploring NYC infrastructure zones, assets, and service corridors.

## What it includes

- Infrastructure polygons styled by condition score
- Asset points for substations, pump stations, freight hubs, and sensors
- Priority service corridors across Manhattan and Brooklyn
- Interactive filters for borough, infrastructure system, and minimum condition
- Layer toggles, basemap switcher, hover details, and summary metrics

## Run it

Open [`index.html`](/Users/sumayiarashid/Desktop/Projects/2019/gis-map-visualization/index.html) directly in a browser, or serve the folder locally:

```bash
cd /Users/sumayiarashid/Desktop/Projects/2019/gis-map-visualization
python3 -m http.server 4173
```

Then visit `http://127.0.0.1:4173`.

## Customize it

- Replace the embedded GeoJSON-style objects in [`script.js`](/Users/sumayiarashid/Desktop/Projects/2019/gis-map-visualization/script.js) with real NYC infrastructure data.
- Swap the basemap provider or migrate to Mapbox if you want vector tiles, custom studio styles, or token-based layers.
- Add more boroughs, agencies, and infrastructure systems to expand the explorer into a fuller civic GIS project.
