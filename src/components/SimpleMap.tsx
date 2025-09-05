import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Card } from '@/components/ui/card';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default markers
import { Icon } from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = new Icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

Icon.Default.mergeOptions({
  iconRetinaUrl: icon,
  iconUrl: icon,
  shadowUrl: iconShadow,
});

export const SimpleMap = () => {
  return (
    <Card className="p-4">
      <h2 className="text-lg font-semibold mb-4">Test Map</h2>
      <div style={{ height: '400px', width: '100%' }}>
        <MapContainer
          center={[25.5941, 85.1376]}
          zoom={10}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={[25.5941, 85.1376]}>
            <Popup>
              Test marker in Patna, Bihar
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </Card>
  );
};