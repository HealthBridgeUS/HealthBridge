import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import type { Clinic } from '@shared/schema';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface ClinicMapProps {
  clinics: Clinic[];
}

export default function ClinicMap({ clinics }: ClinicMapProps) {
  const center: [number, number] = [40.7128, -74.0060]; // NYC coordinates

  return (
    <MapContainer
      center={center}
      zoom={12}
      style={{ height: "500px", width: "100%" }}
      className="rounded-lg border"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {clinics.map((clinic) => (
        <Marker
          key={clinic.id}
          position={[clinic.location.lat, clinic.location.lng]}
        >
          <Popup>
            <div className="p-2">
              <h3 className="font-bold">{clinic.name}</h3>
              <p className="text-sm">{clinic.location.address}</p>
              <p className="text-sm mt-1">{clinic.contact}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
