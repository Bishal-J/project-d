import { useNavigate, useSearchParams } from "react-router-dom";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { useEffect, useState } from "react";
import { useCities } from "../contexts/CitiesContext";
import type { LatLngExpression, LeafletMouseEvent } from "leaflet";
import useGeoLocation from "../hooks/useGeoLocation";
import GetPositionButton from "./GetPositionButton";

export default function Map() {
  const { cities } = useCities();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    position: geoLocationPosition,
    isLoading: isLoadingPosition,
    getPosition,
  } = useGeoLocation();

  const [mapPosition, setMapPosition] = useState<LatLngExpression>([40, 0]);

  const mapLat = searchParams.get("lat") ?? 0;
  const mapLng = searchParams.get("lng") ?? 0;

  useEffect(() => {
    if (mapLat && mapLng) setMapPosition([Number(mapLat), Number(mapLng)]);
  }, [mapLat, mapLng]);

  useEffect(() => {
    if (geoLocationPosition?.lat && geoLocationPosition?.lng)
      setMapPosition([geoLocationPosition.lat, geoLocationPosition.lng]);
  }, [geoLocationPosition]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-secondary">
      {!(geoLocationPosition?.lat || geoLocationPosition?.lng) && (
        <GetPositionButton
          onClick={getPosition}
          isLoading={isLoadingPosition}
        />
      )}
      <MapContainer
        center={mapPosition}
        zoom={7}
        scrollWheelZoom={true}
        className="z-0 h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {cities.map((city) => (
          <Marker
            position={[city.position.lat, city.position.lng]}
            key={city.id}
          >
            <Popup>
              <span>{city.emoji} </span>
              <span>{city.cityName}</span>
            </Popup>
          </Marker>
        ))}

        <ChangeCenter position={mapPosition} />
        <DetectClick />
      </MapContainer>
    </div>
  );
}

function ChangeCenter({ position }: { position: LatLngExpression }): null {
  const map = useMap();
  map.setView(position);

  return null;
}

function DetectClick(): null {
  const navigate = useNavigate();

  useMapEvents({
    click: (e: LeafletMouseEvent) => {
      navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
    },
  });

  return null;
}
