import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Corrigir ícones do Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Tipos para os veículos
interface Vehicle {
  id: number;
  name: string;
  driver: string;
  status: 'in_progress' | 'completed' | 'delayed';
  statusLabel: string;
  color: string;
  lat: number;
  lng: number;
}

interface TrafficMapProps {
  vehicles: Vehicle[];
  className?: string;
}

// Componente para criar ícones personalizados baseados no status
const createCustomIcon = (color: string) => {
  const iconHtml = `
    <div style="
      background-color: ${color === 'green' ? '#10b981' : color === 'blue' ? '#3b82f6' : '#eab308'};
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
      animation: pulse 2s infinite;
    "></div>
    <style>
      @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
      }
    </style>
  `;
  
  return L.divIcon({
    html: iconHtml,
    className: 'custom-marker',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -10]
  });
};

// Componente para ajustar a visualização do mapa
function MapController({ vehicles }: { vehicles: Vehicle[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (vehicles.length > 0) {
      const bounds = L.latLngBounds(vehicles.map(v => [v.lat, v.lng]));
      map.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [map, vehicles]);
  
  return null;
}

export default function TrafficMap({ vehicles, className = '' }: TrafficMapProps) {
  const [mapReady, setMapReady] = useState(false);
  
  // Coordenadas padrão para Luanda, Angola
  const defaultCenter: [number, number] = [-8.8390, 13.2894];
  const defaultZoom = 12;
  
  useEffect(() => {
    setMapReady(true);
  }, []);
  
  if (!mapReady) {
    return (
      <div className={`flex items-center justify-center bg-muted/20 ${className}`}>
        <div className="text-muted-foreground">Carregando mapa...</div>
      </div>
    );
  }
  
  return (
    <div className={className}>
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        className="rounded-lg"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {vehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            position={[vehicle.lat, vehicle.lng]}
            icon={createCustomIcon(vehicle.color)}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold text-sm">{vehicle.name}</h3>
                <p className="text-xs text-muted-foreground">Condutor: {vehicle.driver}</p>
                <p className="text-xs">
                  Status: <span className={`font-medium text-${vehicle.color}-600`}>
                    {vehicle.statusLabel}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Lat: {vehicle.lat.toFixed(4)}, Lng: {vehicle.lng.toFixed(4)}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
        
        <MapController vehicles={vehicles} />
      </MapContainer>
    </div>
  );
}