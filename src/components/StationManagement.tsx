import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Settings, 
  Battery, 
  Wifi, 
  WifiOff, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  MapPin,
  Droplets,
  Activity,
  Download,
  Upload,
  RefreshCw,
  Bell,
  Calendar,
  Zap,
  Shield,
  Database,
  BarChart3
} from 'lucide-react';
import { dwlrStations, getNetworkAlerts } from '@/data/dwlrData';

interface StationManagementProps {
  selectedStation?: string;
  onStationSelect?: (stationId: string) => void;
}

export const StationManagement = ({ selectedStation, onStationSelect }: StationManagementProps) => {
  const [activeTab, setActiveTab] = useState('monitoring');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [maintenanceFilter, setMaintenanceFilter] = useState('all');
  const [selectedStationData, setSelectedStationData] = useState<any>(null);
  const alerts = getNetworkAlerts();

  useEffect(() => {
    if (selectedStation) {
      const station = dwlrStations.find(s => s.id === selectedStation);
      setSelectedStationData(station);
    }
  }, [selectedStation]);

  const filteredStations = dwlrStations.filter(station => {
    const matchesSearch = station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         station.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         station.state.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || station.status === statusFilter;
    
    const matchesMaintenance = maintenanceFilter === 'all' || 
                              (maintenanceFilter === 'due' && new Date(station.stationHealth.nextMaintenance) <= new Date()) ||
                              (maintenanceFilter === 'warning' && station.stationHealth.maintenanceStatus === 'warning') ||
                              (maintenanceFilter === 'critical' && station.stationHealth.maintenanceStatus === 'critical');
    
    return matchesSearch && matchesStatus && matchesMaintenance;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      case 'dry': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMaintenanceColor = (status: string) => {
    switch (status) {
      case 'good': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getConnectivityIcon = (status: string) => {
    switch (status) {
      case 'online': return <Wifi className="w-4 h-4 text-green-600" />;
      case 'offline': return <WifiOff className="w-4 h-4 text-red-600" />;
      case 'intermittent': return <Activity className="w-4 h-4 text-yellow-600" />;
      default: return <WifiOff className="w-4 h-4 text-gray-600" />;
    }
  };

  const getBatteryColor = (level: number) => {
    if (level > 70) return 'text-green-600';
    if (level > 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold gradient-text">Station Management</h2>
          <p className="text-muted-foreground">Monitor and manage DWLR stations across the network</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Import Config
          </Button>
          <Button size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh All
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Input
              placeholder="Search stations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="safe">Safe</SelectItem>
              <SelectItem value="moderate">Moderate</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="dry">Dry</SelectItem>
            </SelectContent>
          </Select>
          <Select value={maintenanceFilter} onValueChange={setMaintenanceFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by maintenance" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Maintenance</SelectItem>
              <SelectItem value="due">Maintenance Due</SelectItem>
              <SelectItem value="warning">Warning</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700">
              {filteredStations.length} stations
            </Badge>
          </div>
        </div>
      </Card>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="configuration">Configuration</TabsTrigger>
        </TabsList>

        <TabsContent value="monitoring" className="space-y-4">
          <div className="grid gap-4">
            {filteredStations.map((station) => (
              <Card key={station.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold">{station.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {station.dwlrId}
                      </Badge>
                      <Badge className={`text-xs ${getStatusColor(station.status)}`}>
                        {station.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {station.district}, {station.state}
                      </div>
                      <div className="flex items-center gap-1">
                        <Droplets className="w-4 h-4" />
                        {station.currentLevel}m
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        {getConnectivityIcon(station.stationHealth.connectivityStatus)}
                        <span className="capitalize">{station.stationHealth.connectivityStatus}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Battery className={`w-4 h-4 ${getBatteryColor(station.stationHealth.batteryLevel)}`} />
                        <span>{station.stationHealth.batteryLevel}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        <span className="capitalize">{station.stationHealth.dataQuality}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(station.stationHealth.nextMaintenance).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Station Configuration - {station.name}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-sm font-medium">Data Frequency</label>
                              <Select defaultValue={station.dataFrequency}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="hourly">Hourly</SelectItem>
                                  <SelectItem value="6hourly">6-Hourly</SelectItem>
                                  <SelectItem value="daily">Daily</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="text-sm font-medium">Safe Threshold</label>
                              <Input type="number" defaultValue={station.safeThreshold} />
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button variant="outline">Cancel</Button>
                            <Button>Save Changes</Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => onStationSelect?.(station.id)}
                    >
                      <BarChart3 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-4">
          <div className="grid gap-4">
            {filteredStations
              .filter(station => {
                const nextMaintenance = new Date(station.stationHealth.nextMaintenance);
                const today = new Date();
                return nextMaintenance <= new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000); // Next 30 days
              })
              .sort((a, b) => new Date(a.stationHealth.nextMaintenance).getTime() - new Date(b.stationHealth.nextMaintenance).getTime())
              .map((station) => {
                const nextMaintenance = new Date(station.stationHealth.nextMaintenance);
                const today = new Date();
                const daysUntil = Math.ceil((nextMaintenance.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                
                return (
                  <Card key={station.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold">{station.name}</h3>
                          <Badge className={`text-xs ${getMaintenanceColor(station.stationHealth.maintenanceStatus)}`}>
                            {station.stationHealth.maintenanceStatus.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className={
                            daysUntil <= 7 ? 'bg-red-50 text-red-700' :
                            daysUntil <= 14 ? 'bg-yellow-50 text-yellow-700' :
                            'bg-green-50 text-green-700'
                          }>
                            {daysUntil <= 0 ? 'OVERDUE' : `${daysUntil} days`}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Last Maintenance:</span>
                            <p className="font-medium">{new Date(station.stationHealth.lastMaintenance).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Next Maintenance:</span>
                            <p className="font-medium">{nextMaintenance.toLocaleDateString()}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Battery Level:</span>
                            <p className="font-medium">{station.stationHealth.batteryLevel}%</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule
                        </Button>
                        <Button size="sm">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Complete
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Active Alerts ({alerts.length})
            </h3>
            <div className="space-y-3">
              {alerts.length > 0 ? (
                alerts.map((alert, index) => (
                  <div key={index} className={`p-4 rounded-lg border ${
                    alert.priority === 'high' ? 'bg-red-50 border-red-200' :
                    alert.priority === 'medium' ? 'bg-yellow-50 border-yellow-200' :
                    'bg-blue-50 border-blue-200'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <AlertTriangle className="w-4 h-4 text-red-600" />
                          <span className="font-medium">{alert.station}</span>
                          <Badge variant="outline" className={
                            alert.priority === 'high' ? 'bg-red-50 text-red-700' :
                            alert.priority === 'medium' ? 'bg-yellow-50 text-yellow-700' :
                            'bg-blue-50 text-blue-700'
                          }>
                            {alert.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{alert.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(alert.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Bell className="w-4 h-4" />
                        </Button>
                        <Button size="sm">
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                  <p>No active alerts</p>
                </div>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="configuration" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Network Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Default Data Frequency</label>
                  <Select defaultValue="hourly">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hourly</SelectItem>
                      <SelectItem value="6hourly">6-Hourly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Alert Threshold</label>
                  <Input type="number" placeholder="Enter threshold value" />
                </div>
                <div>
                  <label className="text-sm font-medium">Maintenance Interval (days)</label>
                  <Input type="number" placeholder="90" />
                </div>
                <Button className="w-full">Save Network Settings</Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Data Management</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">Data Retention</p>
                    <p className="text-sm text-muted-foreground">Keep data for 2 years</p>
                  </div>
                  <Button variant="outline" size="sm">Configure</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">Backup Frequency</p>
                    <p className="text-sm text-muted-foreground">Daily backups</p>
                  </div>
                  <Button variant="outline" size="sm">Configure</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">Data Export</p>
                    <p className="text-sm text-muted-foreground">CSV, JSON formats</p>
                  </div>
                  <Button variant="outline" size="sm">Export</Button>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
