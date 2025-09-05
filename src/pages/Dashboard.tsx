import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Droplets,
  MapPin,
  Activity,
  AlertTriangle,
  Search,
  Bell,
  Database,
  Zap,
  Download,
  Map,
  RefreshCw,
  Smartphone,
  BarChart3,
  Monitor,
  Home,
  List,
  FileText,
  Settings,
  Loader2
} from "lucide-react";
import { dwlrStations, getNetworkStatistics, getNetworkHealth, getNetworkAlerts, DWLRStation } from "@/data/dwlrData";
import { useNavigate } from "react-router-dom";
import { GroundwaterCharts } from "@/components/GroundwaterCharts";
import { EnhancedMap } from "@/components/EnhancedMap";

const sidebarItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Stations",
    url: "/stations",
    icon: List,
  },
  {
    title: "Maps",
    url: "/maps",
    icon: Map,
  },
  {
    title: "Export",
    url: "/export",
    icon: FileText,
  },
  {
    title: "Mobile",
    url: "/mobile",
    icon: Smartphone,
  },
];

export const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredStations, setFilteredStations] = useState<DWLRStation[]>(dwlrStations);
  const [selectedStation, setSelectedStation] = useState<string | undefined>();
  const [activeTab, setActiveTab] = useState('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [networkHealth, setNetworkHealth] = useState<any>(null);
  const [alerts, setAlerts] = useState<any[]>([]);
  const stats = getNetworkStatistics();



  useEffect(() => {
    const filtered = dwlrStations.filter(station =>
      station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      station.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      station.state.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredStations(filtered);
  }, [searchQuery]);

  useEffect(() => {
    // Load network health and alerts
    setNetworkHealth(getNetworkHealth());
    setAlerts(getNetworkAlerts());
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Refresh mock data
    setTimeout(() => {
      setNetworkHealth(getNetworkHealth());
      setAlerts(getNetworkAlerts());
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Hydro Watch India</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sidebarItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        onClick={() => navigate(item.url)}
                        isActive={window.location.pathname === item.url}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <SidebarTrigger className="mr-3 text-white" />
                <Droplets className="w-8 h-8 mr-3" />
                <div>
                  <h1 className="text-xl font-bold">Groundwater Monitoring Dashboard</h1>
                  <p className="text-sm opacity-90">Real-time DWLR network status</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="text-white border-white/30 hover:bg-white/10"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
              </div>
            </div>
          </div>

      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="realtime">Real-time</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
            <TabsTrigger value="stations">Stations</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Stations</p>
                    <p className="text-2xl font-bold">{stats.total}</p>
                  </div>
                  <Database className="w-8 h-8 text-primary" />
                </div>
              </Card>
              
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Online</p>
                    <p className="text-2xl font-bold text-green-600">{stats.online}</p>
                  </div>
                  <Zap className="w-8 h-8 text-green-600" />
                </div>
              </Card>
              
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Water Level</p>
                    <p className="text-2xl font-bold text-blue-600">{stats.avgLevel}m</p>
                  </div>
                  <Droplets className="w-8 h-8 text-blue-600" />
                </div>
              </Card>
              
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Critical</p>
                    <p className="text-2xl font-bold text-red-600">{stats.critical + stats.dry}</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
              </Card>
            </div>

            {/* Network Health */}
            {networkHealth && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    Network Health
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <div className="text-4xl font-bold text-primary mb-2">
                      {networkHealth.score}%
                    </div>
                    <Badge className={
                      networkHealth.status === 'excellent' ? 'bg-green-100 text-green-800' :
                      networkHealth.status === 'good' ? 'bg-blue-100 text-blue-800' :
                      networkHealth.status === 'fair' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }>
                      {networkHealth.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )}



            {/* Recent Alerts */}
            {alerts.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    Recent Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {alerts.slice(0, 5).map((alert, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                        <AlertTriangle className="w-4 h-4 mt-0.5 text-red-600" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{alert.station}</p>
                          <p className="text-sm text-muted-foreground">{alert.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Real-time Tab */}
          <TabsContent value="realtime" className="space-y-6">
            <EnhancedMap className="h-[600px]" />
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <GroundwaterCharts />
          </TabsContent>

          {/* Stations Tab */}
          <TabsContent value="stations" className="space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search stations or districts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold">DWLR Stations ({filteredStations.length})</h2>
              
              <div className="grid gap-4">
                {filteredStations.map((station) => (
                  <Card key={station.id} className="p-4 cursor-pointer hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{station.name}</h3>
                        <p className="text-sm text-muted-foreground">{station.district}, {station.state}</p>
                      </div>
                      <Badge className={
                        station.status === 'safe' ? 'bg-green-100 text-green-800' :
                        station.status === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }>
                        {station.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Droplets className="w-5 h-5 mr-2 text-primary" />
                        <span className="text-2xl font-bold">{station.currentLevel}m</span>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        <p>Last updated: {new Date(station.lastUpdated).toLocaleDateString()}</p>
                        <p>Quality: {station.waterQuality.quality}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
        </main>
      </div>
    </SidebarProvider>
  );
};
