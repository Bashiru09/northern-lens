import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import { MapPin, LocateFixed } from "lucide-react";
import { mapLocations } from "../data/videos";

export default function MapView({ onSelectLocation, compact = false }) {
  const mapNode = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!mapNode.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapNode.current,
      center: [-1.05, 9.85],
      zoom: compact ? 6.1 : 6.6,
      minZoom: 5,
      maxZoom: 16,
      attributionControl: false,
      style: {
        version: 8,
        sources: {
          osm: {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "© OpenStreetMap contributors"
          }
        },
        layers: [{ id: "osm", type: "raster", source: "osm", paint: { "raster-saturation": -0.78, "raster-contrast": 0.12, "raster-brightness-max": 0.82 } }]
      }
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
    map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-left");

    map.on("load", () => {
      mapLocations.forEach((location) => {
        const el = document.createElement("button");
        el.className = "map-marker";
        el.type = "button";
        el.innerHTML = `<span class="map-marker-pulse"></span><span class="map-marker-count">${location.count}</span>`;
        el.setAttribute("aria-label", `${location.name}: ${location.count} sample reports`);
        el.addEventListener("click", () => {
          onSelectLocation?.(location);
          map.flyTo({ center: location.coordinates, zoom: 9, duration: 900 });
        });
        new maplibregl.Marker({ element: el, anchor: "center" })
          .setLngLat(location.coordinates)
          .setPopup(new maplibregl.Popup({ offset: 18, closeButton: false }).setHTML(
            `<div class="map-popup"><strong>${location.name}</strong><span>${location.count} sample reports</span></div>`
          ))
          .addTo(map);
      });
    });

    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
  }, [compact, onSelectLocation]);

  const locate = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => mapRef.current?.flyTo({ center: [coords.longitude, coords.latitude], zoom: 13, duration: 1200 }),
      () => window.alert("Location permission was not granted. You can still explore the sample map.")
    );
  };

  return (
    <div className={`map-shell ${compact ? "map-shell-compact" : ""}`}>
      <div ref={mapNode} className="map-canvas" />
      <button className="map-locate" onClick={locate} aria-label="Find my location"><LocateFixed size={18} /></button>
      <div className="map-legend"><span className="legend-dot" /> Community reports <span className="legend-divider" /> <MapPin size={13} /> Select a marker</div>
    </div>
  );
}