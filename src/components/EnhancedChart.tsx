import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus, Activity, Thermometer } from "lucide-react";

interface DataPoint {
  time: string;
  level: number;
  temperature?: number;
  batteryLevel?: number;
}

interface EnhancedChartProps {
  data: DataPoint[];
  title: string;
  height?: number;
  showThresholds?: boolean;
  safeThreshold?: number;
  criticalThreshold?: number;
  showTemperature?: boolean;
  width?: string | number;
}

export const EnhancedChart = ({
  data,
  title,
  height = 300,
  showThresholds = false,
  safeThreshold,
  criticalThreshold,
  showTemperature = false,
  width = "70%"
}: EnhancedChartProps) => {
  const maxLevel = Math.max(...data.map(d => d.level));
  const minLevel = Math.min(...data.map(d => d.level));
  const range = maxLevel - minLevel || 1;

  const getPointPosition = (index: number, level: number) => {
    const x = (index / (data.length - 1)) * 100;
    const y = ((maxLevel - level) / range) * 70 + 15; // Better padding
    return { x, y };
  };

  const pathData = data.map((point, index) => {
    const { x, y } = getPointPosition(index, point.level);
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const getCurrentStatus = () => {
    if (!data.length) return 'default';
    const currentLevel = data[data.length - 1].level;
    if (currentLevel < 2) return 'critical';
    if (currentLevel < 5) return 'warning';
    return 'success';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return '#10b981'; // Emerald
      case 'warning': return '#f59e0b'; // Amber
      case 'critical': return '#ef4444'; // Red
      default: return '#3b82f6'; // Blue
    }
  };

  const getStatusGradient = (status: string) => {
    switch (status) {
      case 'success': return ['#10b981', '#34d399', '#6ee7b7'];
      case 'warning': return ['#f59e0b', '#fbbf24', '#fcd34d'];
      case 'critical': return ['#ef4444', '#f87171', '#fca5a5'];
      default: return ['#3b82f6', '#60a5fa', '#93c5fd'];
    }
  };

  const status = getCurrentStatus();
  const strokeColor = getStatusColor(status);
  const gradientColors = getStatusGradient(status);

  const avgTemp = showTemperature && data.some(d => d.temperature)
    ? data.reduce((sum, d) => sum + (d.temperature || 0), 0) / data.length
    : null;

  const getSafeThresholdY = () => {
    if (!safeThreshold) return null;
    return ((maxLevel - safeThreshold) / range) * 70 + 15;
  };

  const getCriticalThresholdY = () => {
    if (!criticalThreshold) return null;
    return ((maxLevel - criticalThreshold) / range) * 70 + 15;
  };

  // Calculate trend
  const getTrend = () => {
    if (data.length < 2) return 'stable';
    const firstHalf = data.slice(0, Math.floor(data.length / 2));
    const secondHalf = data.slice(Math.floor(data.length / 2));

    const firstAvg = firstHalf.reduce((sum, d) => sum + d.level, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((sum, d) => sum + d.level, 0) / secondHalf.length;

    const diff = secondAvg - firstAvg;
    if (Math.abs(diff) < 0.1) return 'stable';
    return diff > 0 ? 'rising' : 'falling';
  };

  const trend = getTrend();

  return (
    <Card className="p-6 shadow-xl border-0 bg-gradient-to-br from-background via-background to-accent/5 hover:shadow-2xl transition-all duration-500 max-w-3xl mx-auto" style={{ width }}>
      {title && (
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {title}
            </h3>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className={`text-xs transition-all duration-300 hover:scale-105 border-0 px-3 py-1 ${
              status === 'success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 shadow-emerald-100 dark:shadow-emerald-900' :
              status === 'warning' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300 shadow-amber-100 dark:shadow-amber-900' :
              'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300 shadow-red-100 dark:shadow-red-900'
            }`}>
              <div className="flex items-center gap-1.5">
                {trend === 'rising' && <TrendingUp className="w-3 h-3" />}
                {trend === 'falling' && <TrendingDown className="w-3 h-3" />}
                {trend === 'stable' && <Minus className="w-3 h-3" />}
                <span className="font-medium">
                  {status === 'success' ? 'Safe' : status === 'warning' ? 'Moderate' : 'Critical'}
                </span>
              </div>
            </Badge>
            {avgTemp && (
              <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border-0 px-3 py-1 shadow-blue-100 dark:shadow-blue-900 transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-1">
                  <Thermometer className="w-3 h-3" />
                  {avgTemp.toFixed(1)}°C
                </div>
              </Badge>
            )}
          </div>
        </div>
      )}

      <div className="relative chart-container" style={{ height }}>
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Enhanced grid and background */}
          <defs>
            <pattern id="enhancedGrid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgb(229, 231, 235)" strokeWidth="0.2" className="chart-grid"/>
            </pattern>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={gradientColors[0]} stopOpacity="0.4"/>
              <stop offset="30%" stopColor={gradientColors[1]} stopOpacity="0.2"/>
              <stop offset="100%" stopColor={gradientColors[2]} stopOpacity="0.05"/>
            </linearGradient>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={gradientColors[0]}/>
              <stop offset="50%" stopColor={gradientColors[1]}/>
              <stop offset="100%" stopColor={gradientColors[2]}/>
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <filter id="shadow">
              <feDropShadow dx="0" dy="3" stdDeviation="2" floodColor="rgba(0,0,0,0.15)"/>
            </filter>
          </defs>

          {/* Background with subtle pattern */}
          <rect width="100" height="100" fill="url(#enhancedGrid)" opacity="0.4" />

          {/* Threshold zones with enhanced styling */}
          {showThresholds && criticalThreshold && (
            <rect
              x="0"
              y="0"
              width="100"
              height={getCriticalThresholdY()}
              fill="rgba(239, 68, 68, 0.08)"
              className="animate-pulse"
            />
          )}

          {showThresholds && safeThreshold && criticalThreshold && (
            <rect
              x="0"
              y={getCriticalThresholdY()}
              width="100"
              height={getSafeThresholdY()! - getCriticalThresholdY()!}
              fill="rgba(245, 158, 11, 0.08)"
            />
          )}

          {showThresholds && safeThreshold && (
            <rect
              x="0"
              y={getSafeThresholdY()}
              width="100"
              height={100 - getSafeThresholdY()!}
              fill="rgba(16, 185, 129, 0.08)"
            />
          )}

          {/* Enhanced threshold lines */}
          {showThresholds && safeThreshold && (
            <line
              x1="0"
              y1={getSafeThresholdY()}
              x2="100"
              y2={getSafeThresholdY()}
              stroke="rgb(16, 185, 129)"
              strokeWidth="2.5"
              strokeDasharray="8,4"
              opacity="0.9"
            />
          )}

          {showThresholds && criticalThreshold && (
            <line
              x1="0"
              y1={getCriticalThresholdY()}
              x2="100"
              y2={getCriticalThresholdY()}
              stroke="rgb(239, 68, 68)"
              strokeWidth="2.5"
              strokeDasharray="8,4"
              opacity="0.9"
            />
          )}

          {/* Enhanced area fill */}
          <path
            d={`${pathData} L 100 85 L 0 85 Z`}
            fill="url(#areaGradient)"
            opacity="0.7"
          />

          {/* Chart line with gradient and enhanced styling */}
          <path
            d={pathData}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="chart-line drop-shadow-lg"
            filter="url(#glow)"
          />

          {/* Enhanced data points */}
          {data.map((point, index) => {
            const { x, y } = getPointPosition(index, point.level);
            const isLastPoint = index === data.length - 1;
            return (
              <g key={index} className="chart-point">
                <circle
                  cx={x}
                  cy={y}
                  r={isLastPoint ? "7" : "4.5"}
                  fill="white"
                  stroke={gradientColors[0]}
                  strokeWidth="3.5"
                  className={`transition-all duration-300 cursor-pointer ${isLastPoint ? 'animate-pulse shadow-lg' : 'hover:scale-125 hover:shadow-md'}`}
                  filter="url(#shadow)"
                />
                <circle
                  cx={x}
                  cy={y}
                  r={isLastPoint ? "3.5" : "2.5"}
                  fill={gradientColors[0]}
                  className="transition-all duration-300"
                />
                {/* Enhanced hover area */}
                <circle
                  cx={x}
                  cy={y}
                  r="12"
                  fill="transparent"
                  className="cursor-pointer"
                />
              </g>
            );
          })}
        </svg>
      </div>
    </Card>
  );
};
