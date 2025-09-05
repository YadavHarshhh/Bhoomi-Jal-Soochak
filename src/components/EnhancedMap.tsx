import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { divIcon, Icon } from 'leaflet';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Droplets, MapPin, Activity, AlertTriangle, Layers, Loader2 } from 'lucide-react';
import { dwlrStations, DWLRStation } from '@/data/dwlrData';

// Import Leaflet CSS
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default markers
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = new Icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

// Set default icon
Icon.Default.mergeOptions({
  iconRetinaUrl: icon,
  iconUrl: icon,
  shadowUrl: iconShadow,
});

interface EnhancedMapProps {
  onStationClick?: (station: DWLRStation) => void;
  selectedStation?: string;
  className?: string;
}

// Custom marker icons
const createCustomIcon = (status: string, isSelected: boolean = false) => {
  const color = status === 'safe' ? '#22c55e' : 
               status === 'moderate' ? '#f59e0b' : 
               status === 'critical' ? '#ef4444' : '#3b82f6';
  
  const size = isSelected ? 40 : 30;
  
  return divIcon({
    html: `
      <div style="
        width: ${size}px; 
        height: ${size}px; 
        background: ${color}; 
        border: 3px solid white; 
        border-radius: 50%; 
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        ${isSelected ? 'animation: pulse 2s infinite;' : ''}
      ">
        <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>
    `,
    className: 'custom-marker',
    iconSize: [size, size],
    iconAnchor: [size/2, size],
  });
};

const MapController = ({ stations }: { stations: DWLRStation[] }) => {
  const map = useMap();

  useEffect(() => {
    if (stations.length > 0) {
      const bounds = stations.map(station => [station.coordinates.lat, station.coordinates.lng] as [number, number]);
      map.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [stations, map]);

  return null;
};

export const EnhancedMap = ({ onStationClick, selectedStation, className }: EnhancedMapProps) => {
  const [stations] = useState<DWLRStation[]>(dwlrStations);

  const getStationStatus = (currentLevel: number): string => {
    if (currentLevel > 15) return 'safe';
    if (currentLevel > 8) return 'moderate';
    if (currentLevel > 0) return 'critical';
    return 'dry';
  };

  return (
    <Card className={`overflow-hidden shadow-2xl border-0 bg-gradient-to-br from-background via-background to-muted/20 ${className}`}>
      <div className="p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-b">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Live Groundwater Network
            </h2>
            <p className="text-muted-foreground mt-1">Real-time DWLR stations across India</p>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100">
              <Droplets className="w-3 h-3 mr-1" />
              {stations.filter(s => getStationStatus(s.currentLevel) === 'safe').length} Safe
            </Badge>
            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100">
              <AlertTriangle className="w-3 h-3 mr-1" />
              {stations.filter(s => getStationStatus(s.currentLevel) === 'moderate').length} Moderate
            </Badge>
            <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100">
              <Activity className="w-3 h-3 mr-1" />
              {stations.filter(s => getStationStatus(s.currentLevel) === 'critical').length} Critical
            </Badge>
          </div>
        </div>
      </div>
      
      <div className="relative h-[500px]">
        <MapContainer
          center={[20.5937, 78.9629]} // India center
          zoom={5}
          className="h-full w-full"
          style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            className="map-tiles"
          />
          
          <MapController stations={stations} />
          
          {stations.map((station) => {
            const status = getStationStatus(station.currentLevel);
            const isSelected = selectedStation === station.id;

            return (
              <Marker
                key={station.id}
                position={[station.coordinates.lat, station.coordinates.lng]}
                icon={createCustomIcon(status, isSelected)}
                eventHandlers={{
                  click: () => onStationClick?.(station),
                }}
              >
                <Popup className="custom-popup">
                  <div className="p-2 min-w-[200px]">
                    <h3 className="font-semibold text-lg mb-2">{station.name}</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Water Level:</span>
                        <span className="font-medium">{station.currentLevel}m</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Status:</span>
                        <Badge variant="outline" className={`capitalize bg-${status === 'safe' ? 'emerald' : status === 'moderate' ? 'amber' : 'red'}-50`}>
                          {status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Location:</span>
                        <span className="text-sm">{station.district}</span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
        
        {/* Floating stats panel */}
        <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-md rounded-xl p-4 shadow-xl border border-border/50">
          <div className="text-sm font-medium text-muted-foreground mb-2">Network Overview</div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-sm">Safe: {stations.filter(s => getStationStatus(s.currentLevel) === 'safe').length}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <span className="text-sm">Moderate: {stations.filter(s => getStationStatus(s.currentLevel) === 'moderate').length}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-sm">Critical: {stations.filter(s => getStationStatus(s.currentLevel) === 'critical').length}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
