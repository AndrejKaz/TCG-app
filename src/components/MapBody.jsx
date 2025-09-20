import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../styles/MapBody.css";
import { tcgShops } from "./Shops";

// Default user location function
function getCurrentLocation(callback) {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        callback([pos.coords.latitude, pos.coords.longitude]);
      },
      () => callback([40.7128, -74.0060]) // fallback NYC
    );
  } else {
    callback([40.7128, -74.0060]);
  }
}

// Helper: recenter the map when `position` changes
function RecenterMap({ position, zoom = 12 }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, zoom, { animate: true });
    }
  }, [position, zoom, map]);
  return null;
}

function MapBody() {
  const [currentPos, setCurrentPos] = useState(null);
  const [selectedShop, setSelectedShop] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getCurrentLocation(setCurrentPos);
  }, []);

  if (!currentPos) return <div>Getting your location...</div>;

  // Custom Leaflet icon (green style)
  const customIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/252/252025.png",
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });

  // Search city with Nominatim and pan the map there.
  // NOTE: this only pans; it DOES NOT create a new marker.
  const searchCity = async () => {
    const query = searchTerm.trim();
    if (!query) return;
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}`
      );
      const data = await res.json();
      if (data && data.length > 0) {
        const { lat, lon } = data[0];
        setCurrentPos([parseFloat(lat), parseFloat(lon)]);
        // keep searchTerm so popup for shops still shows shop names when clicked
      } else {
        alert("City not found!");
      }
    } catch (err) {
      console.error(err);
      alert("Error searching city");
    }
  };

  return (
    <div id="mapBodyCont">
      <h1 id="mapBodyTxt">Find local stores near you</h1>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <input
          type="text"
          id="mapSearch"
          placeholder="Search for a city (press Enter or click Search)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") searchCity();
          }}
        />
        <button onClick={searchCity} id="bt">
          Search
        </button>
      </div>

      <div id="mapCont" style={{ height: "70vh" }}>
        <MapContainer
          center={currentPos}
          zoom={12}
          style={{ width: "100%", height: "100%" }}
          scrollWheelZoom={true}
        >
          {/* Styled dark map tiles (Carto Dark) */}
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            subdomains={["a", "b", "c", "d"]}
          />

          {/* Ensure map recenters when currentPos changes */}
          <RecenterMap position={currentPos} />

          {/* Show ALL shop markers (no marker created for the search) */}
          {tcgShops.map((shop) => (
            <Marker
              key={shop.id}
              position={[shop.lat, shop.lng]}
              icon={customIcon}
              eventHandlers={{
                click: () => setSelectedShop(shop),
              }}
            />
          ))}

          {/* Popup for selected shop (existing markers) */}
          {selectedShop && (
            <Popup
              position={[selectedShop.lat, selectedShop.lng]}
              onClose={() => setSelectedShop(null)}
            >
              <div>
                <h3>{selectedShop.Name}</h3>
                <h4>Events: {selectedShop.Events}</h4>
              </div>
            </Popup>
          )}
        </MapContainer>
      </div>
    </div>
  );
}

export default MapBody;
