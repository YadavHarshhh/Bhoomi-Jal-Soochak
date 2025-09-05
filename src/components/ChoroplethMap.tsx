import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Download, Info } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface DistrictData {
  district: string;
  state: string;
  status: 'safe' | 'critical' | 'over-exploited' | 'semi-critical';
  waterLevel: number;
  trend: 'improving' | 'declining' | 'stable';
  year: number;
}

interface ChoroplethMapProps {
  year: number;
  title: string;
  data: DistrictData[];
  className?: string;
}

const MapController = ({ bounds }: { bounds: any }) => {
  const map = useMap();
  
  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds);
    }
  }, [bounds, map]);
  
  return null;
};

export const ChoroplethMap = ({ year, title, data, className }: ChoroplethMapProps) => {
  const [geoData, setGeoData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  useEffect(() => {
    // Load GeoJSON data for Indian districts
    const loadGeoData = async () => {
      try {
        setLoading(true);
        // You can download this from GADM or use a CDN
        const response = await fetch('/data/india-districts.geojson');
        const geojson = await response.json();
        setGeoData(geojson);
      } catch (error) {
        console.error('Failed to load GeoJSON:', error);
        // Fallback to mock data structure
        setGeoData({
          type: "FeatureCollection",
          features: data.map((district, index) => ({
            type: "Feature",
            properties: {
              NAME: district.district,
              STATE: district.state,
              ...district
            },
            geometry: {
              type: "Polygon",
              coordinates: [[[77 + index * 0.1, 28 + index * 0.1], [77.1 + index * 0.1, 28 + index * 0.1], [77.1 + index * 0.1, 28.1 + index * 0.1], [77 + index * 0.1, 28.1 + index * 0.1], [77 + index * 0.1, 28 + index * 0.1]]]
            }
          }))
        });
      } finally {
        setLoading(false);
      }
    };

    loadGeoData();
  }, [data]);

  const getColor = (status: string, trend: string) => {
    if (trend === 'improving') {
      return status === 'safe' ? '#22c55e' : '#16a34a';
    } else if (trend === 'declining') {
      return status === 'over-exploited' ? '#dc2626' : '#ef4444';
    } else {
      switch (status) {
        case 'safe': return '#22c55e';
        case 'critical': return '#f59e0b';
        case 'over-exploited': return '#dc2626';
        case 'semi-critical': return '#fb923c';
        default: return '#6b7280';
      }
    }
  };

  const style = (feature: any) => {
    const districtData = data.find(d => 
      d.district.toLowerCase() === feature.properties.NAME?.toLowerCase()
    );
    
    return {
      fillColor: districtData ? getColor(districtData.status, districtData.trend) : '#e5e7eb',
      weight: 1,
      opacity: 1,
      color: 'white',
      dashArray: '',
      fillOpacity: 0.8
    };
  };

  const onEachFeature = (feature: any, layer: any) => {
    const districtData = data.find(d => 
      d.district.toLowerCase() === feature.properties.NAME?.toLowerCase()
    );

    if (districtData) {
      layer.bindPopup(`
        <div class="p-3 min-w-[200px]">
          <h3 class="font-semibold text-lg mb-2">${districtData.district}</h3>
          <div class="space-y-1">
            <div class="flex justify-between">
              <span class="text-sm text-gray-600">State:</span>
              <span class="font-medium">${districtData.state}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-sm text-gray-600">Status:</span>
              <span class="font-medium capitalize">${districtData.status}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-sm text-gray-600">Trend:</span>
              <span class="font-medium capitalize">${districtData.trend}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-sm text-gray-600">Water Level:</span>
              <span class="font-medium">${districtData.waterLevel}m</span>
            </div>
          </div>
        </div>
      `);
    }

    layer.on({
      mouseover: (e: any) => {
        const layer = e.target;
        layer.setStyle({
          weight: 3,
          color: '#666',
          dashArray: '',
          fillOpacity: 0.9
        });
        setSelectedDistrict(feature.properties.NAME);
      },
      mouseout: (e: any) => {
        const layer = e.target;
        layer.setStyle(style(feature));
        setSelectedDistrict(null);
      }
    });
  };

  if (loading) {
    return (
      <Card className={`p-8 ${className}`}>
        <div className="flex items-center justify-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
          <span className="text-lg font-medium">Loading map data...</span>
        </div>
      </Card>
    );
  }

  return (
    <Card className={`overflow-hidden shadow-2xl border-0 ${className}`}>
      <div className="p-4 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-b">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-sm text-muted-foreground">Year: {year}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Info className="w-4 h-4 mr-2" />
              Legend
            </Button>
          </div>
        </div>
      </div>

      <div className="relative h-[500px]">
        <MapContainer
          center={[20.5937, 78.9629]} // India center
          zoom={5}
          className="h-full w-full"
          style={{ background: '#f8fafc' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; OpenStreetMap contributors'
          />
          
          {geoData && (
            <>
              <GeoJSON
                data={geoData}
                style={style}
                onEachFeature={onEachFeature}
              />
              <MapController bounds={L.geoJSON(geoData).getBounds()} />
            </>
          )}
        </MapContainer>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border">
          <div className="text-sm font-medium mb-3">Groundwater Status</div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-500"></div>
              <span className="text-xs">Safe/Improving</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-orange-500"></div>
              <span className="text-xs">Semi-Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-yellow-500"></div>
              <span className="text-xs">Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-red-500"></div>
              <span className="text-xs">Over-Exploited</span>
            </div>
          </div>
        </div>

        {/* Status Panel */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border">
          <div className="text-sm font-medium mb-2">District Summary</div>
          <div className="space-y-1 text-xs">
            <div>Safe: {data.filter(d => d.status === 'safe').length}</div>
            <div>Critical: {data.filter(d => d.status === 'critical').length}</div>
            <div>Over-Exploited: {data.filter(d => d.status === 'over-exploited').length}</div>
            <div>Semi-Critical: {data.filter(d => d.status === 'semi-critical').length}</div>
          </div>
          {selectedDistrict && (
            <div className="mt-2 pt-2 border-t">
              <div className="text-xs text-gray-600">Hovering:</div>
              <div className="text-sm font-medium">{selectedDistrict}</div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};