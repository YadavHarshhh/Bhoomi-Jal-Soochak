import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Droplets, AlertTriangle, Activity } from 'lucide-react';

interface StaticIndiaMapProps {
  className?: string;
}

export const StaticIndiaMap = ({ className }: StaticIndiaMapProps) => {
  // Simplified India map coordinates
  const indiaMapPath = "M 150 50 L 200 60 L 240 100 L 230 150 L 220 200 L 180 230 L 150 240 L 120 230 L 80 200 L 70 150 L 80 100 L 120 60 L 150 50 Z";

  // Major cities/districts with their status
  const districts = [
    { name: 'Delhi', x: 160, y: 80, status: 'over-exploited' },
    { name: 'Mumbai', x: 110, y: 140, status: 'critical' },
    { name: 'Chennai', x: 190, y: 200, status: 'over-exploited' },
    { name: 'Kolkata', x: 210, y: 130, status: 'safe' },
    { name: 'Bangalore', x: 170, y: 180, status: 'over-exploited' },
    { name: 'Hyderabad', x: 170, y: 160, status: 'critical' },
    { name: 'Pune', x: 130, y: 150, status: 'semi-critical' },
    { name: 'Ahmedabad', x: 110, y: 120, status: 'critical' },
    { name: 'Jaipur', x: 140, y: 100, status: 'semi-critical' },
    { name: 'Lucknow', x: 170, y: 110, status: 'safe' },
    { name: 'Patna', x: 200, y: 120, status: 'safe' },
    { name: 'Bhopal', x: 150, y: 130, status: 'semi-critical' },
    { name: 'Chandigarh', x: 150, y: 75, status: 'critical' },
    { name: 'Kochi', x: 160, y: 210, status: 'safe' },
    { name: 'Guwahati', x: 240, y: 110, status: 'safe' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return '#22c55e';
      case 'semi-critical': return '#f59e0b';
      case 'critical': return '#ef4444';
      case 'over-exploited': return '#dc2626';
      default: return '#3b82f6';
    }
  };

  const getStatusSize = (status: string) => {
    switch (status) {
      case 'safe': return 6;
      case 'semi-critical': return 8;
      case 'critical': return 10;
      case 'over-exploited': return 12;
      default: return 6;
    }
  };

  const statusCounts = {
    safe: districts.filter(d => d.status === 'safe').length,
    semiCritical: districts.filter(d => d.status === 'semi-critical').length,
    critical: districts.filter(d => d.status === 'critical').length,
    overExploited: districts.filter(d => d.status === 'over-exploited').length,
  };

  return (
    <Card className={`p-6 shadow-soft card-hover-glow ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold gradient-text">India Groundwater Status</h2>
          <p className="text-sm text-muted-foreground">Major districts groundwater assessment</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-success/10 text-success">
            <Droplets className="w-3 h-3 mr-1" />
            Safe: {statusCounts.safe}
          </Badge>
          <Badge variant="outline" className="bg-warning/10 text-warning">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Critical: {statusCounts.critical + statusCounts.semiCritical}
          </Badge>
          <Badge variant="outline" className="bg-critical/10 text-critical">
            <Activity className="w-3 h-3 mr-1" />
            Over-exploited: {statusCounts.overExploited}
          </Badge>
        </div>
      </div>
      
      <div className="relative h-96 bg-gradient-to-br from-primary/5 to-accent/10 rounded-lg overflow-hidden">
        <svg 
          className="w-full h-full" 
          viewBox="0 0 300 280" 
          preserveAspectRatio="xMidYMid meet"
        >
          {/* India map outline */}
          <path
            d={indiaMapPath}
            fill="hsl(var(--primary))"
            fillOpacity="0.1"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            className="transition-all duration-300"
          />
          
          {/* State boundaries (simplified) */}
          <g opacity="0.3">
            <path d="M 120 60 L 180 70 L 190 110 L 150 120 L 120 110 Z" fill="none" stroke="hsl(var(--border))" strokeWidth="1" />
            <path d="M 120 110 L 150 120 L 160 160 L 130 170 L 100 150 Z" fill="none" stroke="hsl(var(--border))" strokeWidth="1" />
            <path d="M 150 50 L 200 60 L 210 100 L 180 90 L 150 50 Z" fill="none" stroke="hsl(var(--border))" strokeWidth="1" />
            <path d="M 100 150 L 130 160 L 140 200 L 120 210 L 90 180 Z" fill="none" stroke="hsl(var(--border))" strokeWidth="1" />
            <path d="M 160 180 L 190 190 L 200 230 L 170 240 L 150 210 Z" fill="none" stroke="hsl(var(--border))" strokeWidth="1" />
          </g>
          
          {/* District markers */}
          {districts.map((district, index) => (
            <g key={index}>
              <circle
                cx={district.x}
                cy={district.y}
                r={getStatusSize(district.status)}
                fill={getStatusColor(district.status)}
                stroke="white"
                strokeWidth="2"
                className="transition-all duration-300 hover:scale-110 cursor-pointer drop-shadow-lg"
              />
              <text
                x={district.x}
                y={district.y - getStatusSize(district.status) - 8}
                textAnchor="middle"
                className="text-xs font-medium fill-current text-foreground"
                style={{ fontSize: '10px' }}
              >
                {district.name}
              </text>
            </g>
          ))}
        </svg>
        
        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-background/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border">
          <div className="text-xs font-medium text-muted-foreground mb-3">Groundwater Status</div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-success"></div>
              <span className="text-xs">Safe</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-warning"></div>
              <span className="text-xs">Semi-Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-critical"></div>
              <span className="text-xs">Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <span className="text-xs">Over-exploited</span>
            </div>
          </div>
        </div>
        
        {/* Summary Stats */}
        <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border">
          <div className="text-xs font-medium text-muted-foreground mb-2">Network Summary</div>
          <div className="space-y-1">
            <div className="text-xs">Total Districts: <span className="font-medium">{districts.length}</span></div>
            <div className="text-xs">Safe: <span className="font-medium text-success">{statusCounts.safe}</span></div>
            <div className="text-xs">At Risk: <span className="font-medium text-warning">{statusCounts.critical + statusCounts.semiCritical + statusCounts.overExploited}</span></div>
          </div>
        </div>
      </div>
    </Card>
  );
};