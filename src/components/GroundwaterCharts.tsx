import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
  Scatter,
  ScatterChart,
  ReferenceLine
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Droplets, 
  Activity, 
  BarChart3, 
  PieChart as PieChartIcon,
  Calendar,
  Download,
  RefreshCw
} from 'lucide-react';
import { realTimeDataService, RechargeEstimate, ResourceEvaluation } from '@/services/realTimeDataService';
import { dwlrStations } from '@/data/dwlrData';
import { cn } from '@/lib/utils';

interface GroundwaterChartsProps {
  stationId?: string;
  timeRange?: '24h' | '7d' | '30d' | '1y';
  className?: string;
}

export const GroundwaterCharts: React.FC<GroundwaterChartsProps> = ({
  stationId,
  timeRange = '7d',
  className
}) => {
  const [waterLevelData, setWaterLevelData] = useState<any[]>([]);
  const [rechargeData, setRechargeData] = useState<RechargeEstimate[]>([]);
  const [resourceData, setResourceData] = useState<ResourceEvaluation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTimeRange, setSelectedTimeRange] = useState(timeRange);

  useEffect(() => {
    loadData();
  }, [stationId, selectedTimeRange]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      if (stationId) {
        // Load data for specific station
        const endDate = new Date();
        const startDate = new Date();
        
        switch (selectedTimeRange) {
          case '24h':
            startDate.setDate(endDate.getDate() - 1);
            break;
          case '7d':
            startDate.setDate(endDate.getDate() - 7);
            break;
          case '30d':
            startDate.setDate(endDate.getDate() - 30);
            break;
          case '1y':
            startDate.setFullYear(endDate.getFullYear() - 1);
            break;
        }

        const [historicalData, recharge, resource] = await Promise.all([
          realTimeDataService.getHistoricalData(stationId, startDate.toISOString(), endDate.toISOString()),
          realTimeDataService.estimateRecharge(stationId, selectedTimeRange === '24h' ? 'daily' : 'weekly'),
          realTimeDataService.evaluateResource(stationId)
        ]);

        setWaterLevelData(historicalData.map(d => ({
          time: new Date(d.timestamp).toLocaleString(),
          waterLevel: d.waterLevel,
          temperature: d.temperature,
          batteryLevel: d.batteryLevel,
          signalStrength: d.signalStrength
        })));

        setRechargeData([recharge]);
        setResourceData([resource]);
      } else {
        // Load network-wide data
        setWaterLevelData(generateNetworkData());
        setRechargeData(generateNetworkRechargeData());
        setResourceData(generateNetworkResourceData());
      }
    } catch (error) {
      console.error('Error loading chart data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateNetworkData = () => {
    const data = [];
    const now = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const avgLevel = 12 + Math.sin((i / 30) * Math.PI * 2) * 3 + Math.random() * 2;
      
      data.push({
        time: date.toLocaleDateString(),
        waterLevel: Number(avgLevel.toFixed(2)),
        temperature: 25 + Math.sin((i / 30) * Math.PI * 2) * 5 + Math.random() * 2,
        safeStations: Math.floor(6 + Math.random() * 2),
        criticalStations: Math.floor(1 + Math.random() * 2)
      });
    }
    
    return data;
  };

  const generateNetworkRechargeData = () => {
    return dwlrStations.slice(0, 5).map(station => ({
      stationId: station.id,
      stationName: station.name,
      estimatedRecharge: 5 + Math.random() * 15,
      confidence: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)] as any,
      method: 'water_level_trend' as const,
      factors: {
        rainfall: 20 + Math.random() * 60,
        temperature: 20 + Math.random() * 15,
        evapotranspiration: 3 + Math.random() * 4,
        waterLevelChange: -2 + Math.random() * 4,
        seasonalFactor: 0.8 + Math.random() * 0.4
      }
    }));
  };

  const generateNetworkResourceData = () => {
    return dwlrStations.slice(0, 5).map(station => ({
      stationId: station.id,
      stationName: station.name,
      availableResource: 1000 + Math.random() * 5000,
      utilizationRate: 20 + Math.random() * 60,
      sustainabilityIndex: 30 + Math.random() * 50,
      recommendations: ['Monitor water usage', 'Implement recharge measures'],
      riskLevel: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)] as any
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return '#10b981';
      case 'moderate': return '#f59e0b';
      case 'critical': return '#ef4444';
      case 'dry': return '#dc2626';
      default: return '#6b7280';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return '#10b981';
      case 'medium': return '#f59e0b';
      case 'high': return '#f97316';
      case 'critical': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  if (isLoading) {
    return (
      <Card className={cn("shadow-lg", className)}>
        <CardContent className="p-6 text-center">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-primary" />
          <p className="text-sm text-muted-foreground">Loading chart data...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Time Range Selector */}
      <Card className="shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Groundwater Analysis
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={loadData}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="24h">24H</TabsTrigger>
              <TabsTrigger value="7d">7D</TabsTrigger>
              <TabsTrigger value="30d">30D</TabsTrigger>
              <TabsTrigger value="1y">1Y</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {/* Water Level Trend Chart */}
      <Card className="shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <Droplets className="w-5 h-5 mr-2" />
            Water Level Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={waterLevelData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="time" 
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return selectedTimeRange === '24h' ? 
                    date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) :
                    date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
                }}
              />
              <YAxis 
                label={{ value: 'Water Level (m)', angle: -90, position: 'insideLeft' }}
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
                formatter={(value: any, name: string) => [
                  typeof value === 'number' ? value.toFixed(2) : value,
                  name === 'waterLevel' ? 'Water Level (m)' : 
                  name === 'temperature' ? 'Temperature (°C)' :
                  name === 'batteryLevel' ? 'Battery (%)' :
                  name === 'signalStrength' ? 'Signal (%)' : name
                ]}
              />
              <Line 
                type="monotone" 
                dataKey="waterLevel" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
              />
              {stationId && (
                <>
                  <Line 
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="#10b981" 
                    strokeWidth={1}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                  <ReferenceLine y={10} stroke="#ef4444" strokeDasharray="3 3" label="Critical Level" />
                  <ReferenceLine y={15} stroke="#f59e0b" strokeDasharray="3 3" label="Safe Level" />
                </>
              )}
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recharge Analysis */}
      <Card className="shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <Activity className="w-5 h-5 mr-2" />
            Recharge Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={rechargeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="stationName" 
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                label={{ value: 'Recharge Rate (mm/day)', angle: -90, position: 'insideLeft' }}
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
                formatter={(value: any) => [value.toFixed(2) + ' mm/day', 'Recharge Rate']}
              />
              <Bar 
                dataKey="estimatedRecharge" 
                fill="#10b981"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Resource Evaluation */}
      <Card className="shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <PieChartIcon className="w-5 h-5 mr-2" />
            Resource Evaluation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sustainability Index */}
            <div>
              <h4 className="text-sm font-semibold mb-4">Sustainability Index</h4>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={resourceData.map((item, index) => ({
                      name: item.stationName,
                      value: item.sustainabilityIndex,
                      color: COLORS[index % COLORS.length]
                    }))}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {resourceData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: any) => [value.toFixed(1) + '/100', 'Sustainability Index']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Risk Distribution */}
            <div>
              <h4 className="text-sm font-semibold mb-4">Risk Level Distribution</h4>
              <div className="space-y-3">
                {resourceData.map((item, index) => (
                  <div key={item.stationId} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: getRiskColor(item.riskLevel) }}
                      />
                      <span className="text-sm font-medium">{item.stationName}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        className="text-xs"
                        style={{ 
                          backgroundColor: getRiskColor(item.riskLevel) + '20',
                          color: getRiskColor(item.riskLevel)
                        }}
                      >
                        {item.riskLevel}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {item.sustainabilityIndex.toFixed(1)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Network Overview */}
      {!stationId && (
        <Card className="shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Network Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={waterLevelData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => {
                    const date = new Date(value);
                    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
                  }}
                />
                <YAxis 
                  label={{ value: 'Water Level (m)', angle: -90, position: 'insideLeft' }}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="waterLevel" 
                  stroke="#3b82f6" 
                  fill="#3b82f6"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <ReferenceLine y={10} stroke="#ef4444" strokeDasharray="3 3" label="Critical" />
                <ReferenceLine y={15} stroke="#f59e0b" strokeDasharray="3 3" label="Safe" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
