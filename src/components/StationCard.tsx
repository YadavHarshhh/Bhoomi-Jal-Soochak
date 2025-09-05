import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Activity, AlertTriangle, Database, TrendingUp, TrendingDown, Minus, Layers, Waves, Mountain, Beaker, Droplets, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface StationCardProps {
  id: string;
  dwlrId: string;
  name: string;
  location: string;
  currentLevel: number;
  status: 'safe' | 'moderate' | 'critical' | 'dry';
  lastUpdated: string;
  aquiferType: 'alluvial' | 'hard_rock' | 'coastal' | 'volcanic';
  trend: 'rising' | 'stable' | 'declining';
  rechargeStatus: 'active' | 'moderate' | 'poor' | 'none';
  waterQuality: 'excellent' | 'good' | 'acceptable' | 'poor';
}

export const StationCard = ({ 
  id,
  dwlrId,
  name, 
  location, 
  currentLevel, 
  status, 
  lastUpdated,
  aquiferType,
  trend,
  rechargeStatus,
  waterQuality
}: StationCardProps) => {
  const navigate = useNavigate();
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'bg-gradient-success';
      case 'moderate': return 'bg-gradient-warning';
      case 'critical': return 'bg-gradient-critical';
      case 'dry': return 'bg-gradient-critical';
      default: return 'bg-gradient-primary';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'safe': return 'Safe Level';
      case 'moderate': return 'Moderate Risk';
      case 'critical': return 'Critical';
      case 'dry': return 'Dry Well';
      default: return 'Unknown';
    }
  };

  const getAquiferIcon = (type: string) => {
    switch (type) {
      case 'alluvial': return <Layers className="w-3 h-3" />;
      case 'hard_rock': return <Mountain className="w-3 h-3" />;
      case 'coastal': return <Waves className="w-3 h-3" />;
      case 'volcanic': return <Activity className="w-3 h-3" />;
      default: return <Layers className="w-3 h-3" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'rising': return <TrendingUp className="w-3 h-3 text-success" />;
      case 'declining': return <TrendingDown className="w-3 h-3 text-critical" />;
      default: return <Minus className="w-3 h-3 text-muted-foreground" />;
    }
  };

  const getRechargeColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'moderate': return 'text-warning';
      case 'poor': return 'text-warning';
      case 'none': return 'text-critical';
      default: return 'text-muted-foreground';
    }
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-success';
      case 'acceptable': return 'text-warning';
      case 'poor': return 'text-critical';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <Card 
      className="p-6 card-premium hover:shadow-premium cursor-pointer group transition-all duration-500 hover:scale-[1.02] relative overflow-hidden"
      onClick={() => navigate(`/station/${id}`)}
    >
      {/* Premium background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Floating orb effect */}
      <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 float-animation" />
      
      <div className="relative z-10">
        {/* Enhanced header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-bold text-xl gradient-text-premium group-hover:scale-105 transition-transform duration-300">
                {name}
              </h3>
              <Badge variant="outline" className="glass-effect text-xs hover:bg-primary/20 transition-all duration-300">
                {dwlrId}
              </Badge>
            </div>
            <div className="flex items-center text-muted-foreground text-sm mb-3">
              <MapPin className="w-4 h-4 mr-2 group-hover:text-primary transition-colors" />
              {location}
            </div>
          </div>
          
          <Badge 
            className={`${getStatusColor(status)} text-white font-medium px-3 py-1 shadow-lg ${
              status === 'critical' ? 'pulse-critical' : ''
            }`}
          >
            {getStatusText(status)}
          </Badge>
        </div>
        
        {/* Enhanced main data display */}
        <div className="flex items-center justify-between mb-4">
          <div className="relative">
            <div className="flex items-center text-primary group-hover:text-primary/90 transition-colors">
              <div className="relative">
                <Droplets className="w-6 h-6 mr-3 group-hover:animate-bounce transition-all duration-300" />
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="text-3xl font-bold gradient-text-premium group-hover:scale-110 transition-transform duration-300">
                {currentLevel}m
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1 font-medium">Water Level</p>
          </div>
          
          <div className="text-right glass-effect p-3 rounded-lg">
            <p className="text-xs text-muted-foreground font-medium">Last Updated</p>
            <p className="text-sm font-semibold">{lastUpdated}</p>
          </div>
        </div>

        {/* Additional indicators */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center">
            <Zap className="w-3 h-3 mr-1" />
            <span className={getRechargeColor(rechargeStatus)}>
              {rechargeStatus} recharge
            </span>
          </div>
          <div className="flex items-center">
            <Beaker className="w-3 h-3 mr-1" />
            <span className={getQualityColor(waterQuality)}>
              {waterQuality} quality
            </span>
          </div>
        </div>
      
        {/* Alert banners */}
        {(status === 'critical' || status === 'dry') && (
          <div className="mt-3 p-2 bg-critical/10 rounded-lg flex items-center">
            <AlertTriangle className="w-4 h-4 text-critical mr-2" />
            <span className="text-sm text-critical">
              {status === 'dry' ? 'Alert: Well is dry' : 'Alert: Below safe threshold'}
            </span>
          </div>
        )}
      
        {trend === 'declining' && (
          <div className="mt-2 p-2 bg-warning/10 rounded-lg flex items-center">
            <TrendingDown className="w-4 h-4 text-warning mr-2" />
            <span className="text-sm text-warning">Declining water level trend</span>
          </div>
        )}
      </div>
    </Card>
  );
};
