import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Droplets, 
  Activity, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Battery,
  Wifi,
  WifiOff,
  RefreshCw,
  MapPin,
  Clock,
  Zap
} from 'lucide-react';
import { realTimeDataService, RealTimeDataPoint, RechargeEstimate, ResourceEvaluation } from '@/services/realTimeDataService';
import { cn } from '@/lib/utils';

interface RealTimeMonitorProps {
  stationId: string;
  stationName: string;
  location: string;
  className?: string;
}

export const RealTimeMonitor: React.FC<RealTimeMonitorProps> = ({
  stationId,
  stationName,
  location,
  className
}) => {
  const [currentData, setCurrentData] = useState<RealTimeDataPoint | null>(null);
  const [rechargeEstimate, setRechargeEstimate] = useState<RechargeEstimate | null>(null);
  const [resourceEvaluation, setResourceEvaluation] = useState<ResourceEvaluation | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const updateData = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // Fetch real-time data
      const [recharge, resource] = await Promise.all([
        realTimeDataService.estimateRecharge(stationId, 'daily'),
        realTimeDataService.evaluateResource(stationId)
      ]);
      
      setRechargeEstimate(recharge);
      setResourceEvaluation(resource);
      setLastUpdated(new Date());
      setIsConnected(true);
    } catch (error) {
      console.error('Error updating data:', error);
      setIsConnected(false);
    } finally {
      setIsLoading(false);
    }
  }, [stationId]);

  useEffect(() => {
    // Subscribe to real-time updates
    const handleRealTimeUpdate = (data: RealTimeDataPoint) => {
      if (data.stationId === stationId) {
        setCurrentData(data);
        setLastUpdated(new Date());
        setIsConnected(data.connectivityStatus === 'online');
      }
    };

    realTimeDataService.subscribe(stationId, handleRealTimeUpdate);
    
    // Initial data fetch
    updateData();

    // Set up periodic updates
    const interval = setInterval(updateData, 60000); // Update every minute

    return () => {
      realTimeDataService.unsubscribe(stationId);
      clearInterval(interval);
    };
  }, [stationId, updateData]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-600 bg-green-100';
      case 'good': return 'text-blue-600 bg-blue-100';
      case 'fair': return 'text-yellow-600 bg-yellow-100';
      case 'poor': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'critical': return 'text-red-600 bg-red-100';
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
    <div className={cn("space-y-4", className)}>
      {/* Header */}
      <Card className="shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Droplets className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg font-semibold">{stationName}</CardTitle>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="w-3 h-3 mr-1" />
                  {location}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {isConnected ? (
                <Wifi className="w-4 h-4 text-green-600" />
              ) : (
                <WifiOff className="w-4 h-4 text-red-600" />
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={updateData}
                disabled={isLoading}
                className="h-8 w-8 p-0"
              >
                <RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Real-time Water Level */}
      {currentData && (
        <Card className="shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Current Water Level</h3>
              <Badge className={getStatusColor(currentData.dataQuality)}>
                {currentData.dataQuality}
              </Badge>
            </div>
            
            <div className="text-center mb-4">
              <div className="text-4xl font-bold text-primary mb-2">
                {currentData.waterLevel}m
              </div>
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Updated {lastUpdated?.toLocaleTimeString()}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Battery className="w-4 h-4 text-muted-foreground" />
                <span>Battery: {currentData.batteryLevel}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-muted-foreground" />
                <span>Signal: {currentData.signalStrength}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recharge Estimation */}
      {rechargeEstimate && (
        <Card className="shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Daily Recharge Estimate</h3>
              <Badge className={getStatusColor(rechargeEstimate.confidence)}>
                {rechargeEstimate.confidence} confidence
              </Badge>
            </div>
            
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {rechargeEstimate.estimatedRecharge} mm/day
              </div>
              <div className="text-sm text-muted-foreground">
                Method: {rechargeEstimate.method.replace('_', ' ')}
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Rainfall:</span>
                <span>{rechargeEstimate.factors.rainfall.toFixed(1)} mm</span>
              </div>
              <div className="flex justify-between">
                <span>Temperature:</span>
                <span>{rechargeEstimate.factors.temperature.toFixed(1)}°C</span>
              </div>
              <div className="flex justify-between">
                <span>Evapotranspiration:</span>
                <span>{rechargeEstimate.factors.evapotranspiration.toFixed(1)} mm/day</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Resource Evaluation */}
      {resourceEvaluation && (
        <Card className="shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Resource Evaluation</h3>
              <Badge className={getRiskColor(resourceEvaluation.riskLevel)}>
                {resourceEvaluation.riskLevel} risk
              </Badge>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {resourceEvaluation.availableResource.toFixed(0)} m³
                  </div>
                  <div className="text-sm text-muted-foreground">Available Resource</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {resourceEvaluation.utilizationRate.toFixed(1)}%
                  </div>
                  <div className="text-sm text-muted-foreground">Utilization Rate</div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Sustainability Index</span>
                  <span>{resourceEvaluation.sustainabilityIndex.toFixed(1)}/100</span>
                </div>
                <Progress 
                  value={resourceEvaluation.sustainabilityIndex} 
                  className="h-2"
                />
              </div>

              {resourceEvaluation.recommendations.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold">Recommendations:</h4>
                  {resourceEvaluation.recommendations.map((rec, index) => (
                    <Alert key={index} className="py-2">
                      <AlertTriangle className="w-4 h-4" />
                      <AlertDescription className="text-sm">{rec}</AlertDescription>
                    </Alert>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Loading State */}
      {isLoading && (
        <Card className="shadow-lg">
          <CardContent className="p-4 text-center">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-primary" />
            <p className="text-sm text-muted-foreground">Updating data...</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
