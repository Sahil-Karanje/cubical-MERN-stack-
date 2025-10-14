import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";
import "./map.css";

const officeLocation = {
  lat: 19.10648622237719, 
  lng: 72.88903565304773
};

const defaultIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  shadowSize: [41, 41],
});

const createLabelIcon = (labelText) =>
  L.divIcon({
    className: "custom-label",
    html: `<div class="label-box">${labelText}</div>`,
    iconSize: [100, 30],
    iconAnchor: [50, -10],
  });

const Routing = ({ from, to }) => {
  const map = useMap();

  useEffect(() => {
    if (!from || !to) return;

    const routingControl = L.Routing.control({
      waypoints: [L.latLng(from.lat, from.lng), L.latLng(to.lat, to.lng)],
      routeWhileDragging: false,
      show: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
    }).addTo(map);

    return () => map.removeControl(routingControl);
  }, [from, to, map]);

  return null;
};

const MapWithMarkers = () => {
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("Please allow location access.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, []);

  return (
    <div style={{ width: "100%", height: "400px" }}>
      <MapContainer
        center={officeLocation}
        zoom={13}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Office Marker + Label */}
        <Marker position={officeLocation} icon={defaultIcon} />
        <Marker position={officeLocation} icon={createLabelIcon("Gundecha Oclave")} />

        {/* User Marker + Label */}
        {userLocation && (
          <>
            <Marker position={userLocation} icon={defaultIcon} />
            <Marker position={userLocation} icon={createLabelIcon("You")} />
            <Routing from={userLocation} to={officeLocation} />
          </>
        )}
      </MapContainer>
    </div>
  );
};

export default MapWithMarkers;
