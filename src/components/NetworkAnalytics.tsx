import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Activity, 
  AlertTriangle, 
  Battery, 
  TrendingUp, 
  TrendingDown,
  MapPin,
  Droplets,
  Wifi,
  WifiOff,
  Settings,
  BarChart3,
  PieChart,
  Globe,
  Shield,
  Zap,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { 
  getNetworkStatistics, 
  getNetworkHealth, 
  getRegionalAnalysis, 
  getNetworkAlerts,
  dwlrStations 
} from '@/data/dwlrData';

export const NetworkAnalytics = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const stats = getNetworkStatistics();
  const health = getNetworkHealth();
  const regions = getRegionalAnalysis();
  const alerts = getNetworkAlerts();

  const getHealthColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-600';
      case 'good': return 'text-blue-600';
      case 'fair': return 'text-yellow-600';
      case 'poor': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getHealthBgColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-50 border-green-200';
      case 'good': return 'bg-blue-50 border-blue-200';
      case 'fair': return 'bg-yellow-50 border-yellow-200';
      case 'poor': return 'bg-red-50 border-red-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Network Health Overview */}
      <Card className="p-6 shadow-soft">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold gradient-text">Network Health Dashboard</h2>
            <p className="text-muted-foreground">Real-time DWLR network monitoring and analytics</p>
          </div>
          <div className={`px-4 py-2 rounded-lg border ${getHealthBgColor(health.status)}`}>
            <div className="flex items-center gap-2">
              <Activity className={`w-5 h-5 ${getHealthColor(health.status)}`} />
              <span className={`font-semibold ${getHealthColor(health.status)}`}>
                {health.status.toUpperCase()}
              </span>
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              Health Score: {health.score}%
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Globe className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Stations</div>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Wifi className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-green-600">{stats.online}</div>
            <div className="text-sm text-muted-foreground">Online</div>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Battery className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="text-2xl font-bold text-yellow-600">{stats.avgBatteryLevel}%</div>
            <div className="text-sm text-muted-foreground">Avg Battery</div>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-purple-600">{stats.avgDataQuality.toFixed(1)}</div>
            <div className="text-sm text-muted-foreground">Data Quality</div>
          </div>
        </div>

        {/* Health Score Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Overall Network Health</span>
            <span className="text-sm text-muted-foreground">{health.score}%</span>
          </div>
          <Progress value={health.score} className="h-3" />
        </div>

        {/* Recommendations */}
        {health.recommendations.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span className="font-medium text-amber-800">Recommendations</span>
            </div>
            <ul className="space-y-1">
              {health.recommendations.map((rec, index) => (
                <li key={index} className="text-sm text-amber-700">• {rec}</li>
              ))}
            </ul>
          </div>
        )}
      </Card>

      {/* Detailed Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="regional">Regional</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Status Distribution */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                Status Distribution
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm">Safe</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{stats.safe}</span>
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      {((stats.safe / stats.total) * 100).toFixed(1)}%
                    </Badge>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-sm">Moderate</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{stats.moderate}</span>
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
                      {((stats.moderate / stats.total) * 100).toFixed(1)}%
                    </Badge>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm">Critical</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{stats.critical}</span>
                    <Badge variant="outline" className="bg-red-50 text-red-700">
                      {((stats.critical / stats.total) * 100).toFixed(1)}%
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Water Quality Overview */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Droplets className="w-5 h-5" />
                Water Quality
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Excellent Quality</span>
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    {stats.excellentQuality} stations
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Poor Quality</span>
                  <Badge variant="outline" className="bg-red-50 text-red-700">
                    {stats.poorQuality} stations
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Average Level</span>
                  <span className="font-medium">{stats.avgLevel}m</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Declining Trend</span>
                  <Badge variant="outline" className="bg-orange-50 text-orange-700">
                    {stats.declining} stations
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="regional" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(regions).map(([state, region]: [string, any]) => (
              <Card key={state} className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {state}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Stations</span>
                    <span className="font-medium">{region.stations.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Avg Water Level</span>
                    <span className="font-medium">{region.avgLevel.toFixed(2)}m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Avg Battery</span>
                    <span className="font-medium">{region.avgBattery.toFixed(1)}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Quality Score</span>
                    <Badge variant="outline" className={
                      region.avgQuality >= 3 ? 'bg-green-50 text-green-700' :
                      region.avgQuality >= 2 ? 'bg-yellow-50 text-yellow-700' :
                      'bg-red-50 text-red-700'
                    }>
                      {region.avgQuality.toFixed(1)}/4
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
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
                          {alert.type === 'critical' && <XCircle className="w-4 h-4 text-red-600" />}
                          {alert.type === 'maintenance' && <Settings className="w-4 h-4 text-yellow-600" />}
                          {alert.type === 'battery' && <Battery className="w-4 h-4 text-red-600" />}
                          {alert.type === 'connectivity' && <WifiOff className="w-4 h-4 text-red-600" />}
                          {alert.type === 'quality' && <AlertCircle className="w-4 h-4 text-yellow-600" />}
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

        <TabsContent value="trends" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Network Trends
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Rising Trends</span>
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    {dwlrStations.filter(s => s.trend === 'rising').length}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Stable Trends</span>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700">
                    {dwlrStations.filter(s => s.trend === 'stable').length}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Declining Trends</span>
                  <Badge variant="outline" className="bg-red-50 text-red-700">
                    {dwlrStations.filter(s => s.trend === 'declining').length}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Poor Recharge</span>
                  <Badge variant="outline" className="bg-orange-50 text-orange-700">
                    {stats.poorRecharge} stations
                  </Badge>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Maintenance Status
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Maintenance Due</span>
                  <Badge variant="outline" className="bg-red-50 text-red-700">
                    {stats.maintenanceDue} stations
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Good Status</span>
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    {dwlrStations.filter(s => s.stationHealth.maintenanceStatus === 'good').length}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Warning Status</span>
                  <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
                    {dwlrStations.filter(s => s.stationHealth.maintenanceStatus === 'warning').length}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Critical Status</span>
                  <Badge variant="outline" className="bg-red-50 text-red-700">
                    {dwlrStations.filter(s => s.stationHealth.maintenanceStatus === 'critical').length}
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
