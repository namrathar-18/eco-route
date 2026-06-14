import React from "react";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import L from "leaflet";
const icon = new L.Icon({ iconUrl:"https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png", iconSize:[25,41], iconAnchor:[12,41] });

export default function RouteMap({ from, to }) {
  const center = from && to ? [(from.lat+to.lat)/2, (from.lng+to.lng)/2] : [22.5,79];
  return (
    <MapContainer center={center} zoom={5} style={{height:"100%",width:"100%"}}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="© OpenStreetMap"/>
      {from && <Marker position={[from.lat,from.lng]} icon={icon}/>}
      {to && <Marker position={[to.lat,to.lng]} icon={icon}/>}
      {from && to && <Polyline positions={[[from.lat,from.lng],[to.lat,to.lng]]} color="#059669"/>}
    </MapContainer>
  );
}
