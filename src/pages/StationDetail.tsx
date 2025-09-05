import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EnhancedChart } from "@/components/EnhancedChart";
import { EnhancedMap } from "@/components/EnhancedMap";
import {
  ArrowLeft,
  MapPin,
  AlertTriangle,
  Download,
  Share,
  Bell,
  Droplets,
  Loader2
} from "lucide-react";
import { dwlrStations, generateHourlyData, generateWeeklyData, DWLRStation } from "@/data/dwlrData";

export const StationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [station, setStation] = useState<DWLRStation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStation = () => {
      setLoading(true);
      setError(null);

      // Find station by ID from static data
      const foundStation = dwlrStations.find(s => s.id === id);
      if (foundStation) {
        setStation(foundStation);
      } else {
        setError('Station not found');
      }

      setLoading(false);
    };

    fetchStation();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !station) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">{error || 'Station Not Found'}</h2>
          <Button onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  // Generate mock chart data for demonstration
  const generateMockChartData = () => {
    const data = [];
    const now = new Date();
    for (let i = 23; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
      data.push({
        time: timestamp.toTimeString().slice(0, 5),
        level: station.currentLevel + (Math.random() - 0.5) * 2,
        temperature: 25 + Math.random() * 5,
        batteryLevel: station.stationHealth.batteryLevel + (Math.random() - 0.5) * 10
      });
    }
    return data;
  };

  const chartData = generateMockChartData();

  const getStatusColor = (currentLevel: number) => {
    if (currentLevel > 15) return 'success';
    if (currentLevel > 8) return 'warning';
    return 'critical';
  };

  const getStatusText = (currentLevel: number) => {
    if (currentLevel > 15) return 'Safe Level';
    if (currentLevel > 8) return 'Moderate Risk';
    return 'Critical';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary text-white p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Button
              variant="outline"
              size="sm"
              className="text-white border-white/30 mr-3"
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-xl font-bold">{station.name}</h1>
                <Badge variant="outline" className="text-white border-white/30 text-xs">
                  {station.dwlrId}
                </Badge>
              </div>
              <p className="text-sm opacity-90">{station.district}, {station.state}</p>
              <p className="text-xs opacity-75">{station.coordinates.lat.toFixed(4)}°N, {station.coordinates.lng.toFixed(4)}°E</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-white border-white/30">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="text-white border-white/30">
              <Share className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">

        {/* Current Status */}
        <Card className="p-4 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Current Status</h2>
            <Badge variant="outline" className={`bg-${getStatusColor(station.currentLevel)}/10 text-${getStatusColor(station.currentLevel)}`}>
              {getStatusText(station.currentLevel)}
            </Badge>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center text-primary mb-2">
                <Droplets className="w-6 h-6 mr-2" />
                <span className="text-2xl font-bold">{station.currentLevel}m</span>
              </div>
              <p className="text-sm text-muted-foreground">Current Level</p>
              <p className="text-xs text-muted-foreground">Groundwater Level</p>
            </div>

            <div className="text-center">
              <div className="text-muted-foreground mb-2">
                <span className="text-sm">
                  {new Date(station.lastUpdated).toLocaleDateString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Last Update</p>
              <p className="text-xs text-muted-foreground">Static Data</p>
            </div>
          </div>
        </Card>

        {/* Alert Banner */}
        {station.currentLevel <= station.criticalThreshold && (
          <Card className="p-4 border-warning bg-warning/5">
            <div className="flex items-center">
              <AlertTriangle className="w-5 h-5 text-warning mr-3" />
              <div>
                <p className="font-medium text-warning">Low Water Level Alert</p>
                <p className="text-sm text-muted-foreground">
                  Current water level: {station.currentLevel}m - Below safe threshold ({station.safeThreshold}m)
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Chart Section */}
        <EnhancedChart
          data={chartData}
          title="Water Level Trend"
          height={300}
          showThresholds={true}
          safeThreshold={station.safeThreshold}
          criticalThreshold={station.criticalThreshold}
          showTemperature={true}
        />

        {/* Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button className="w-full" variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Generate Report
          </Button>

          <Button className="w-full">
            <Bell className="w-4 h-4 mr-2" />
            Set Alert
          </Button>
        </div>

        {/* Station Location */}
        <Card className="p-4 shadow-soft">
          <h3 className="text-lg font-semibold mb-4">Station Location & Details</h3>
          <div className="h-48 bg-gradient-to-br from-primary/5 to-accent/10 rounded-lg flex items-center justify-center border-2 border-dashed border-border mb-4">
            <div className="w-full h-full rounded-lg overflow-hidden">
              {/* Insert the interactive map component here */}
              <EnhancedMap
                latitude={station.coordinates.lat}
                longitude={station.coordinates.lng}
                zoom={12}
                markers={[{ lat: station.coordinates.lat, lng: station.coordinates.lng, label: station.name }]}
              />
            </div>
          </div>

          {/* Station metadata */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-accent/5 rounded-lg">
              <p className="text-muted-foreground">Station ID</p>
              <p className="font-medium">{station.dwlrId}</p>
            </div>
            <div className="p-3 bg-accent/5 rounded-lg">
              <p className="text-muted-foreground">Data Source</p>
              <p className="font-medium">Static Data</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
