import { useState, useEffect, useMemo, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import type { Clinic } from "@shared/schema";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useTranslation } from "react-i18next";
import { MapPin, ChevronDown, Search, Building2, Phone, Navigation } from "lucide-react";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const STATE_CENTERS: Record<string, { lat: number; lng: number; zoom: number }> = {
  AL: { lat: 32.806671, lng: -86.79113, zoom: 7 },
  AK: { lat: 61.370716, lng: -152.404419, zoom: 4 },
  AZ: { lat: 33.729759, lng: -111.431221, zoom: 7 },
  AR: { lat: 34.969704, lng: -92.373123, zoom: 7 },
  CA: { lat: 36.116203, lng: -119.681564, zoom: 6 },
  CO: { lat: 39.059811, lng: -105.311104, zoom: 7 },
  CT: { lat: 41.597782, lng: -72.755371, zoom: 9 },
  DE: { lat: 39.318523, lng: -75.507141, zoom: 9 },
  FL: { lat: 27.766279, lng: -81.686783, zoom: 7 },
  GA: { lat: 33.040619, lng: -83.643074, zoom: 7 },
  HI: { lat: 21.094318, lng: -157.498337, zoom: 7 },
  ID: { lat: 44.240459, lng: -114.478828, zoom: 6 },
  IL: { lat: 40.349457, lng: -88.986137, zoom: 7 },
  IN: { lat: 39.849426, lng: -86.258278, zoom: 7 },
  IA: { lat: 42.011539, lng: -93.210526, zoom: 7 },
  KS: { lat: 38.5266, lng: -96.726486, zoom: 7 },
  KY: { lat: 37.66814, lng: -84.670067, zoom: 7 },
  LA: { lat: 31.169546, lng: -91.867805, zoom: 7 },
  ME: { lat: 44.693947, lng: -69.381927, zoom: 7 },
  MD: { lat: 39.063946, lng: -76.802101, zoom: 8 },
  MA: { lat: 42.230171, lng: -71.530106, zoom: 8 },
  MI: { lat: 44.314844, lng: -85.602364, zoom: 7 },
  MN: { lat: 46.729553, lng: -94.6859, zoom: 6 },
  MS: { lat: 32.354668, lng: -89.398528, zoom: 7 },
  MO: { lat: 37.964253, lng: -91.831833, zoom: 7 },
  MT: { lat: 46.879682, lng: -110.362566, zoom: 6 },
  NE: { lat: 41.492537, lng: -99.901813, zoom: 7 },
  NV: { lat: 38.80261, lng: -116.419389, zoom: 6 },
  NH: { lat: 43.193852, lng: -71.572395, zoom: 8 },
  NJ: { lat: 40.058324, lng: -74.405661, zoom: 8 },
  NM: { lat: 34.51994, lng: -105.87009, zoom: 7 },
  NY: { lat: 42.165726, lng: -74.948051, zoom: 7 },
  NC: { lat: 35.759573, lng: -79.0193, zoom: 7 },
  ND: { lat: 47.551493, lng: -100.0659, zoom: 7 },
  OH: { lat: 40.417287, lng: -82.907123, zoom: 7 },
  OK: { lat: 35.007752, lng: -97.092877, zoom: 7 },
  OR: { lat: 43.804133, lng: -120.554201, zoom: 7 },
  PA: { lat: 41.203322, lng: -77.194525, zoom: 7 },
  RI: { lat: 41.580095, lng: -71.477429, zoom: 10 },
  SC: { lat: 33.836081, lng: -81.163725, zoom: 7 },
  SD: { lat: 43.969515, lng: -99.901813, zoom: 7 },
  TN: { lat: 35.517491, lng: -86.580447, zoom: 7 },
  TX: { lat: 31.968599, lng: -99.901813, zoom: 6 },
  UT: { lat: 39.32098, lng: -111.093731, zoom: 7 },
  VT: { lat: 44.558803, lng: -72.577841, zoom: 8 },
  VA: { lat: 37.431573, lng: -78.656894, zoom: 7 },
  WA: { lat: 47.751074, lng: -120.740139, zoom: 7 },
  WV: { lat: 38.597626, lng: -80.454903, zoom: 7 },
  WI: { lat: 43.78444, lng: -88.787868, zoom: 7 },
  WY: { lat: 43.075968, lng: -107.290284, zoom: 7 },
};

const STATE_NAMES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas",
  CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware",
  FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho",
  IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas",
  KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi",
  MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada",
  NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
  NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma",
  OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
  SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah",
  VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia",
  WI: "Wisconsin", WY: "Wyoming",
};

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.2 });
  }, [center, zoom, map]);
  return null;
}

interface ClinicMapProps {
  clinics: Clinic[];
  selectedState?: string;
  onStateChange?: (state: string) => void;
}

export default function ClinicMap({ clinics, selectedState: parentState, onStateChange }: ClinicMapProps) {
  const { t } = useTranslation();
  const [internalState, setInternalState] = useState<string | null>(null);
  const selectedState = (parentState && parentState !== "all") ? parentState : internalState;
  const [showStatePicker, setShowStatePicker] = useState(false);
  const [stateSearch, setStateSearch] = useState("");
  const pickerRef = useRef<HTMLDivElement>(null);

  const availableStates = useMemo(() => {
    const states = new Set(clinics.map((c) => c.state).filter(Boolean));
    return Array.from(states).sort();
  }, [clinics]);

  const clinicCountByState = useMemo(() => {
    const counts: Record<string, number> = {};
    clinics.forEach((c) => {
      if (c.state) counts[c.state] = (counts[c.state] || 0) + 1;
    });
    return counts;
  }, [clinics]);

  const visibleClinics = useMemo(() => {
    if (!selectedState) return [];
    return clinics.filter(
      (c) => c.state === selectedState && c.location.lat !== 0 && c.location.lng !== 0
    );
  }, [clinics, selectedState]);

  const mapCenter: [number, number] = selectedState && STATE_CENTERS[selectedState]
    ? [STATE_CENTERS[selectedState].lat, STATE_CENTERS[selectedState].lng]
    : [39.8283, -98.5795];

  const mapZoom = selectedState && STATE_CENTERS[selectedState]
    ? STATE_CENTERS[selectedState].zoom
    : 4;

  const filteredStates = useMemo(() => {
    if (!stateSearch) return availableStates;
    const search = stateSearch.toLowerCase();
    return availableStates.filter(
      (s) =>
        s.toLowerCase().includes(search) ||
        (STATE_NAMES[s] || "").toLowerCase().includes(search)
    );
  }, [availableStates, stateSearch]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setShowStatePicker(false);
      }
    }
    if (showStatePicker) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showStatePicker]);

  return (
    <div className="relative rounded-lg border overflow-hidden" style={{ height: "600px" }}>
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        style={{ height: "100%", width: "100%" }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController center={mapCenter} zoom={mapZoom} />
        {visibleClinics.map((clinic) => (
          <Marker
            key={clinic.id}
            position={[clinic.location.lat, clinic.location.lng]}
          >
            <Popup maxWidth={300}>
              <div className="space-y-2">
                <h3 className="font-bold text-sm leading-tight">{clinic.name}</h3>
                <div className="flex items-start gap-1.5 text-xs text-gray-600">
                  <Navigation className="h-3 w-3 mt-0.5 shrink-0" />
                  <span>{clinic.location.address}</span>
                </div>
                {clinic.contact && (
                  <div className="flex items-center gap-1.5 text-xs text-gray-600">
                    <Phone className="h-3 w-3 shrink-0" />
                    <span>{clinic.contact}</span>
                  </div>
                )}
                {clinic.type && (
                  <div className="flex items-center gap-1.5 text-xs text-gray-600">
                    <Building2 className="h-3 w-3 shrink-0" />
                    <span>{clinic.type}</span>
                  </div>
                )}
                {clinic.location.address && (
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinic.location.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-blue-600 hover:underline mt-1"
                  >
                    {t("Get Directions")} →
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000]" ref={pickerRef}>
        <button
          onClick={() => setShowStatePicker(!showStatePicker)}
          className="flex items-center gap-2 px-5 py-2.5 bg-white/90 backdrop-blur-md rounded-full shadow-lg border border-gray-200 hover:bg-white transition-all text-sm font-medium"
        >
          <MapPin className="h-4 w-4 text-primary" />
          <span>
            {selectedState
              ? `${STATE_NAMES[selectedState]} (${visibleClinics.length})`
              : t("Select a State")}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-gray-400" />
        </button>

        {showStatePicker && (
          <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="p-3 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder={t("Search states...")}
                  value={stateSearch}
                  onChange={(e) => setStateSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  autoFocus
                />
              </div>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {filteredStates.map((state) => (
                <button
                  key={state}
                  onClick={() => {
                    setInternalState(state);
                    if (onStateChange) onStateChange(state);
                    setShowStatePicker(false);
                    setStateSearch("");
                  }}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-primary/5 transition-colors ${
                    selectedState === state ? "bg-primary/10 text-primary font-medium" : "text-gray-700"
                  }`}
                >
                  <span>{STATE_NAMES[state] || state}</span>
                  <span className="text-xs text-gray-400">
                    {clinicCountByState[state] || 0} {t("clinics")}
                  </span>
                </button>
              ))}
              {filteredStates.length === 0 && (
                <div className="px-4 py-6 text-center text-sm text-gray-400">
                  {t("No states found")}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {!selectedState && (
        <div className="absolute inset-0 z-[999] flex items-center justify-center bg-black/10 backdrop-blur-[1px] pointer-events-none">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl px-8 py-6 text-center max-w-sm pointer-events-auto">
            <MapPin className="h-10 w-10 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-1">{t("Select a State")}</h3>
            <p className="text-sm text-gray-500">
              {t("Choose a state from the dropdown above to view clinics on the map")}
            </p>
          </div>
        </div>
      )}

      {selectedState && visibleClinics.length > 0 && (
        <div className="absolute bottom-4 left-4 z-[1000] bg-white/90 backdrop-blur-md rounded-lg shadow-md px-4 py-2 text-sm">
          <span className="font-medium">{visibleClinics.length}</span>{" "}
          <span className="text-gray-600">{t("clinics")} in {STATE_NAMES[selectedState]}</span>
        </div>
      )}
    </div>
  );
}
