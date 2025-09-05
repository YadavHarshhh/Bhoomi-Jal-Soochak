import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Droplets, 
  MapPin, 
  Activity, 
  AlertTriangle, 
  Search,
  Navigation,
  Filter,
  Bell,
  Database,
  Zap,
  Layers,
  Download,
  Map,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Minus,
  Battery,
  Wifi,
  Clock,
  BarChart3,
  Globe,
  Settings
} from 'lucide-react';
import { RealTimeMonitor } from '@/components/RealTimeMonitor';
import { dwlrStations, getNetworkStatistics, getNetworkHealth, getNetworkAlerts } from '@/data/dwlrData';
import { realTimeDataService } from '@/services/realTimeDataService';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

export const MobileDashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredStations, setFilteredStations] = useState(dwlrStations);
  const [selectedStation, setSelectedStation] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [networkHealth, setNetworkHealth] = useState<any>(null);
  const [alerts, setAlerts] = useState<any[]>([]);

  const stats = getNetworkStatistics();

  useEffect(() => {
    // Load network health and alerts
    setNetworkHealth(getNetworkHealth());
    setAlerts(getNetworkAlerts());
  }, []);

  useEffect(() => {
    const filtered = dwlrStations.filter(station =>
      station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      station.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      station.state.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredStations(filtered);
  }, [searchQuery]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate refresh delay
    setTimeout(() => {
      setNetworkHealth(getNetworkHealth());
      setAlerts(getNetworkAlerts());
      setIsRefreshing(false);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'text-green-600 bg-green-100';
      case 'moderate': return 'text-yellow-600 bg-yellow-100';
      case 'critical': return 'text-red-600 bg-red-100';
      case 'dry': return 'text-red-800 bg-red-200';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTrendIcon = (trend: 'rising' | 'stable' | 'declining') => {
    switch (trend) {
      case 'rising': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'declining': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-4 sticky top-0 z-50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <Droplets className="w-6 h-6 mr-2" />
            <div>
              <h1 className="text-lg font-bold">Hydro Watch India</h1>
              <p className="text-xs opacity-90">Real-time Groundwater Monitoring</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="h-8 w-8 p-0 text-white border-white/30"
            >
              <RefreshCw className={cn("w-4 h-4", isRefreshing && "animate-spin")} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/maps')}
              className="h-8 w-8 p-0 text-white border-white/30"
            >
              <Map className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search stations or districts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/10 border-white/30 text-white placeholder:text-white/70"
          />
        </div>
      </div>

      {/* Alert Banner */}
      {alerts.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-400 p-3">
          <div className="flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-400 mr-2" />
            <div className="text-sm">
              <p className="font-medium text-red-800">
                {alerts.length} alert{alerts.length > 1 ? 's' : ''} require attention
              </p>
              <p className="text-red-600">
                {alerts[0]?.message}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
            <TabsTrigger value="stations" className="text-xs">Stations</TabsTrigger>
            <TabsTrigger value="analysis" className="text-xs">Analysis</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            {/* Network Health */}
            {networkHealth && (
              <Card className="shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    Network Health
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {networkHealth.score}%
                    </div>
                    <Badge className={cn(
                      "text-sm",
                      networkHealth.status === 'excellent' ? 'bg-green-100 text-green-800' :
                      networkHealth.status === 'good' ? 'bg-blue-100 text-blue-800' :
                      networkHealth.status === 'fair' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    )}>
                      {networkHealth.status}
                    </Badge>
                  </div>
                  
                  {networkHealth.recommendations.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold">Recommendations:</h4>
                      {networkHealth.recommendations.map((rec: string, index: number) => (
                        <div key={index} className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                          • {rec}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Total Stations</p>
                    <p className="text-xl font-bold">{stats.total}</p>
                  </div>
                  <Database className="w-5 h-5 text-primary" />
                </div>
              </Card>
              
              <Card className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Online</p>
                    <p className="text-xl font-bold text-green-600">{stats.online}</p>
                  </div>
                  <Wifi className="w-5 h-5 text-green-600" />
                </div>
              </Card>
              
              <Card className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Safe Levels</p>
                    <p className="text-xl font-bold text-green-600">{stats.safe}</p>
                  </div>
                  <Droplets className="w-5 h-5 text-green-600" />
                </div>
              </Card>
              
              <Card className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Critical</p>
                    <p className="text-xl font-bold text-red-600">{stats.critical + stats.dry}</p>
                  </div>
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
              </Card>
            </div>

            {/* Recent Alerts */}
            {alerts.length > 0 && (
              <Card className="shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    Recent Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {alerts.slice(0, 3).map((alert, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                        <AlertTriangle className={cn(
                          "w-4 h-4 mt-0.5",
                          alert.priority === 'high' ? 'text-red-600' :
                          alert.priority === 'medium' ? 'text-yellow-600' :
                          'text-blue-600'
                        )} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{alert.station}</p>
                          <p className="text-xs text-muted-foreground">{alert.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(alert.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Stations Tab */}
          <TabsContent value="stations" className="space-y-4">
            <div className="space-y-3">
              {filteredStations.map((station) => (
                <Card 
                  key={station.id} 
                  className={cn(
                    "shadow-lg cursor-pointer transition-all duration-200",
                    selectedStation === station.id ? "ring-2 ring-primary" : "hover:shadow-xl"
                  )}
                  onClick={() => setSelectedStation(selectedStation === station.id ? null : station.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Droplets className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm">{station.name}</h3>
                          <p className="text-xs text-muted-foreground">{station.district}, {station.state}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(station.status)}>
                          {station.status}
                        </Badge>
                        {getTrendIcon(station.trend)}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Water Level</p>
                        <p className="font-semibold">{station.currentLevel}m</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Recharge Status</p>
                        <p className="font-semibold capitalize">{station.rechargeStatus}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Quality</p>
                        <p className="font-semibold capitalize">{station.waterQuality.quality}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Battery</p>
                        <p className="font-semibold">{station.stationHealth.batteryLevel}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-4">
            <Card className="shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Network Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <p className="text-2xl font-bold text-primary">{stats.avgLevel}m</p>
                      <p className="text-xs text-muted-foreground">Avg Water Level</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{stats.declining}</p>
                      <p className="text-xs text-muted-foreground">Declining Trend</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold">Regional Distribution</h4>
                    <div className="text-xs space-y-1">
                      <div className="flex justify-between">
                        <span>States Covered:</span>
                        <span>{stats.states}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Districts Covered:</span>
                        <span>{stats.districts}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Network Health:</span>
                        <span>{stats.networkHealth.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Station Detail Modal */}
      {selectedStation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white rounded-t-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Station Details</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedStation(null)}
                className="h-8 w-8 p-0"
              >
                ×
              </Button>
            </div>
            <div className="p-4">
              <RealTimeMonitor
                stationId={selectedStation}
                stationName={dwlrStations.find(s => s.id === selectedStation)?.name || ''}
                location={`${dwlrStations.find(s => s.id === selectedStation)?.district}, ${dwlrStations.find(s => s.id === selectedStation)?.state}`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
