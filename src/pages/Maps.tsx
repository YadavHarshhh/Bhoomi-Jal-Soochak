import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Map, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ComparisonMaps } from "@/components/ComparisonMaps";
import { ChoroplethMap } from "@/components/ChoroplethMap";
import { EnhancedMap } from "@/components/EnhancedMap";

export const Maps = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'current' | 'comparison' | 'live'>('current');

  const currentYearData = [
    { district: 'Patna', state: 'Bihar', status: 'safe' as const, waterLevel: 15.2, trend: 'stable' as const, year: 2024 },
    { district: 'Gaya', state: 'Bihar', status: 'critical' as const, waterLevel: 8.5, trend: 'declining' as const, year: 2024 },
    { district: 'Muzaffarpur', state: 'Bihar', status: 'semi-critical' as const, waterLevel: 12.1, trend: 'stable' as const, year: 2024 },
    { district: 'Darbhanga', state: 'Bihar', status: 'safe' as const, waterLevel: 18.3, trend: 'improving' as const, year: 2024 },
    { district: 'Bhagalpur', state: 'Bihar', status: 'over-exploited' as const, waterLevel: 5.2, trend: 'declining' as const, year: 2024 },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="sm"
              className="text-white border-white/30 mr-3"
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center">
              <Map className="w-8 h-8 mr-3" />
              <div>
                <h1 className="text-xl font-bold">Interactive Maps</h1>
                <p className="text-sm opacity-90">Groundwater status visualization</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b bg-white">
        <div className="p-4">
          <div className="flex space-x-4">
            <Button
              variant={activeTab === 'current' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('current')}
            >
              Current Status
            </Button>
            <Button
              variant={activeTab === 'comparison' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('comparison')}
            >
              Historical Comparison
            </Button>
            <Button
              variant={activeTab === 'live' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('live')}
            >
              Live DWLR Network
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'current' && (
          <ChoroplethMap
            year={2024}
            title="Current Groundwater Status"
            data={currentYearData}
            className="h-[700px]"
          />
        )}

        {activeTab === 'comparison' && <ComparisonMaps />}

        {activeTab === 'live' && (
          <EnhancedMap 
            className="h-[700px]"
          />
        )}
      </div>
    </div>
  );
};