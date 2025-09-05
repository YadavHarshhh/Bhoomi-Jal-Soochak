import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Settings, 
  Filter,
  Search,
  RefreshCw,
  Volume2,
  VolumeX,
  Mail,
  Smartphone,
  Globe,
  Zap,
  Droplets,
  Battery,
  Wifi,
  Activity
} from 'lucide-react';
import { dwlrStations, getNetworkAlerts } from '@/data/dwlrData';
import { realTimeDataService } from '@/services/realTimeDataService';
import { cn } from '@/lib/utils';

interface AlertRule {
  id: string;
  name: string;
  type: 'waterLevel' | 'battery' | 'connectivity' | 'quality' | 'recharge' | 'maintenance';
  condition: 'below' | 'above' | 'equals' | 'changes';
  threshold: number;
  enabled: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
  stations: string[];
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
    webhook: boolean;
  };
  cooldown: number; // minutes
  lastTriggered?: string;
}

interface AlertInstance {
  id: string;
  ruleId: string;
  stationId: string;
  stationName: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'acknowledged' | 'resolved';
  triggeredAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
  acknowledgedBy?: string;
  data: any;
}

export const AlertSystem: React.FC = () => {
  const [alerts, setAlerts] = useState<AlertInstance[]>([]);
  const [alertRules, setAlertRules] = useState<AlertRule[]>([]);
  const [activeTab, setActiveTab] = useState('alerts');
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    sms: false,
    push: true,
    sound: true
  });

  useEffect(() => {
    loadAlerts();
    loadAlertRules();
    
    // Subscribe to real-time updates
    const handleRealTimeUpdate = (data: any) => {
      checkAlertRules(data);
    };

    realTimeDataService.subscribe('all', handleRealTimeUpdate);

    return () => {
      realTimeDataService.unsubscribe('all');
    };
  }, []);

  const loadAlerts = () => {
    // Load from localStorage or API
    const savedAlerts = localStorage.getItem('alertInstances');
    if (savedAlerts) {
      setAlerts(JSON.parse(savedAlerts));
    } else {
      // Generate sample alerts
      const sampleAlerts = generateSampleAlerts();
      setAlerts(sampleAlerts);
    }
  };

  const loadAlertRules = () => {
    const defaultRules: AlertRule[] = [
      {
        id: 'water_level_critical',
        name: 'Critical Water Level',
        type: 'waterLevel',
        condition: 'below',
        threshold: 5,
        enabled: true,
        priority: 'critical',
        stations: dwlrStations.map(s => s.id),
        notifications: { email: true, sms: true, push: true, webhook: false },
        cooldown: 60
      },
      {
        id: 'battery_low',
        name: 'Low Battery',
        type: 'battery',
        condition: 'below',
        threshold: 20,
        enabled: true,
        priority: 'high',
        stations: dwlrStations.map(s => s.id),
        notifications: { email: true, sms: false, push: true, webhook: false },
        cooldown: 240
      },
      {
        id: 'station_offline',
        name: 'Station Offline',
        type: 'connectivity',
        condition: 'equals',
        threshold: 0,
        enabled: true,
        priority: 'high',
        stations: dwlrStations.map(s => s.id),
        notifications: { email: true, sms: true, push: true, webhook: true },
        cooldown: 30
      },
      {
        id: 'poor_water_quality',
        name: 'Poor Water Quality',
        type: 'quality',
        condition: 'equals',
        threshold: 1, // poor quality
        enabled: true,
        priority: 'medium',
        stations: dwlrStations.map(s => s.id),
        notifications: { email: true, sms: false, push: true, webhook: false },
        cooldown: 120
      }
    ];
    setAlertRules(defaultRules);
  };

  const generateSampleAlerts = (): AlertInstance[] => {
    const sampleStations = dwlrStations.slice(0, 3);
    return sampleStations.map((station, index) => ({
      id: `alert_${Date.now()}_${index}`,
      ruleId: 'water_level_critical',
      stationId: station.id,
      stationName: station.name,
      message: `Critical water level: ${station.currentLevel}m (threshold: 5m)`,
      priority: 'critical' as const,
      status: 'active' as const,
      triggeredAt: new Date(Date.now() - index * 3600000).toISOString(),
      data: { waterLevel: station.currentLevel, threshold: 5 }
    }));
  };

  const checkAlertRules = (data: any) => {
    // This would check real-time data against alert rules
    // For now, we'll just simulate some alerts
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      loadAlerts();
      setIsRefreshing(false);
    }, 1000);
  };

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { 
            ...alert, 
            status: 'acknowledged', 
            acknowledgedAt: new Date().toISOString(),
            acknowledgedBy: 'Current User'
          }
        : alert
    ));
  };

  const handleResolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { 
            ...alert, 
            status: 'resolved', 
            resolvedAt: new Date().toISOString()
          }
        : alert
    ));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-red-600 bg-red-100';
      case 'acknowledged': return 'text-yellow-600 bg-yellow-100';
      case 'resolved': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical': return <AlertTriangle className="w-4 h-4" />;
      case 'high': return <Zap className="w-4 h-4" />;
      case 'medium': return <Activity className="w-4 h-4" />;
      case 'low': return <Bell className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.stationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === 'all' || alert.priority === priorityFilter;
    const matchesStatus = statusFilter === 'all' || alert.status === statusFilter;
    
    return matchesSearch && matchesPriority && matchesStatus;
  });

  const alertStats = {
    total: alerts.length,
    active: alerts.filter(a => a.status === 'active').length,
    acknowledged: alerts.filter(a => a.status === 'acknowledged').length,
    resolved: alerts.filter(a => a.status === 'resolved').length,
    critical: alerts.filter(a => a.priority === 'critical').length
  };

  return (
    <div className="space-y-6">
      {/* Alert Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Alerts</p>
              <p className="text-2xl font-bold">{alertStats.total}</p>
            </div>
            <Bell className="w-8 h-8 text-primary" />
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active</p>
              <p className="text-2xl font-bold text-red-600">{alertStats.active}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Acknowledged</p>
              <p className="text-2xl font-bold text-yellow-600">{alertStats.acknowledged}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Resolved</p>
              <p className="text-2xl font-bold text-green-600">{alertStats.resolved}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Critical</p>
              <p className="text-2xl font-bold text-red-800">{alertStats.critical}</p>
            </div>
            <Zap className="w-8 h-8 text-red-800" />
          </div>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
          <TabsTrigger value="rules">Alert Rules</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Active Alerts Tab */}
        <TabsContent value="alerts" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search alerts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="acknowledged">Acknowledged</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
                    <RefreshCw className={cn("w-4 h-4", isRefreshing && "animate-spin")} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alert List */}
          <div className="space-y-3">
            {filteredAlerts.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Bell className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No alerts found</p>
                </CardContent>
              </Card>
            ) : (
              filteredAlerts.map((alert) => (
                <Card key={alert.id} className="shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-muted/50 rounded-lg">
                          {getPriorityIcon(alert.priority)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold text-sm">{alert.stationName}</h3>
                            <Badge className={getPriorityColor(alert.priority)}>
                              {alert.priority}
                            </Badge>
                            <Badge className={getStatusColor(alert.status)}>
                              {alert.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                            <span>Triggered: {new Date(alert.triggeredAt).toLocaleString()}</span>
                            {alert.acknowledgedAt && (
                              <span>Acknowledged: {new Date(alert.acknowledgedAt).toLocaleString()}</span>
                            )}
                            {alert.resolvedAt && (
                              <span>Resolved: {new Date(alert.resolvedAt).toLocaleString()}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {alert.status === 'active' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAcknowledgeAlert(alert.id)}
                          >
                            Acknowledge
                          </Button>
                        )}
                        {alert.status === 'acknowledged' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleResolveAlert(alert.id)}
                          >
                            Resolve
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* Alert Rules Tab */}
        <TabsContent value="rules" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                Alert Rules
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alertRules.map((rule) => (
                  <div key={rule.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Switch
                          checked={rule.enabled}
                          onCheckedChange={(checked) => 
                            setAlertRules(prev => prev.map(r => 
                              r.id === rule.id ? { ...r, enabled: checked } : r
                            ))
                          }
                        />
                        <div>
                          <h3 className="font-semibold text-sm">{rule.name}</h3>
                          <p className="text-xs text-muted-foreground">
                            {rule.type} {rule.condition} {rule.threshold}
                          </p>
                        </div>
                      </div>
                      <Badge className={getPriorityColor(rule.priority)}>
                        {rule.priority}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                      <div>
                        <span className="text-muted-foreground">Stations:</span>
                        <span className="ml-1 font-medium">{rule.stations.length}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cooldown:</span>
                        <span className="ml-1 font-medium">{rule.cooldown}m</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Email:</span>
                        <span className="ml-1 font-medium">{rule.notifications.email ? 'Yes' : 'No'}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">SMS:</span>
                        <span className="ml-1 font-medium">{rule.notifications.sms ? 'Yes' : 'No'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                Notification Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <Label className="text-sm font-medium">Email Notifications</Label>
                      <p className="text-xs text-muted-foreground">Receive alerts via email</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.email}
                    onCheckedChange={(checked) => 
                      setNotificationSettings(prev => ({ ...prev, email: checked }))
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Smartphone className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <Label className="text-sm font-medium">SMS Notifications</Label>
                      <p className="text-xs text-muted-foreground">Receive alerts via SMS</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.sms}
                    onCheckedChange={(checked) => 
                      setNotificationSettings(prev => ({ ...prev, sms: checked }))
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Bell className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <Label className="text-sm font-medium">Push Notifications</Label>
                      <p className="text-xs text-muted-foreground">Receive browser notifications</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.push}
                    onCheckedChange={(checked) => 
                      setNotificationSettings(prev => ({ ...prev, push: checked }))
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {notificationSettings.sound ? (
                      <Volume2 className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <VolumeX className="w-5 h-5 text-muted-foreground" />
                    )}
                    <div>
                      <Label className="text-sm font-medium">Sound Alerts</Label>
                      <p className="text-xs text-muted-foreground">Play sound for new alerts</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.sound}
                    onCheckedChange={(checked) => 
                      setNotificationSettings(prev => ({ ...prev, sound: checked }))
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
