import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChoroplethMap } from './ChoroplethMap';
import { ArrowLeftRight, Calendar, TrendingDown, TrendingUp } from 'lucide-react';
import { districtDataByYear, getDistrictDataByYear, getDistrictSummary } from '@/data/districtData';

export const ComparisonMaps = () => {
  const [leftYear, setLeftYear] = useState<number>(2006);
  const [rightYear, setRightYear] = useState<number>(2014);
  const [syncZoom, setSyncZoom] = useState(true);

  const availableYears = [2006, 2010, 2014, 2018, 2022, 2024];

  const getComparisonStats = () => {
    const leftData = getDistrictDataByYear(leftYear);
    const rightData = getDistrictDataByYear(rightYear);
    
    const improvements = rightData.filter(right => {
      const left = leftData.find(l => l.district === right.district);
      return left && right.waterLevel > left.waterLevel;
    }).length;

    const deteriorations = rightData.filter(right => {
      const left = leftData.find(l => l.district === right.district);
      return left && right.waterLevel < left.waterLevel;
    }).length;

    return { improvements, deteriorations };
  };

  const stats = getComparisonStats();
  const leftSummary = getDistrictSummary(leftYear);
  const rightSummary = getDistrictSummary(rightYear);

  return (
    <div className="space-y-6">
      {/* Enhanced Controls */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Groundwater Status Comparison</h2>
            <p className="text-muted-foreground">Compare groundwater levels across different time periods</p>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant={syncZoom ? "default" : "outline"}
              size="sm"
              onClick={() => setSyncZoom(!syncZoom)}
            >
              <ArrowLeftRight className="w-4 h-4 mr-2" />
              Sync Zoom
            </Button>
          </div>
        </div>

        {/* Year Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <Select value={leftYear.toString()} onValueChange={(value) => setLeftYear(parseInt(value))}>
              <SelectTrigger>
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                {availableYears.map(year => (
                  <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-center">
            <div className="text-lg font-medium text-muted-foreground">vs</div>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <Select value={rightYear.toString()} onValueChange={(value) => setRightYear(parseInt(value))}>
              <SelectTrigger>
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                {availableYears.map(year => (
                  <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Detailed Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2 p-4 bg-green-50 rounded-lg">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <div>
              <div className="text-sm text-green-600">Improved Districts</div>
              <div className="text-2xl font-bold text-green-700">{stats.improvements}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 p-4 bg-red-50 rounded-lg">
            <TrendingDown className="w-6 h-6 text-red-600" />
            <div>
              <div className="text-sm text-red-600">Deteriorated</div>
              <div className="text-2xl font-bold text-red-700">{stats.deteriorations}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 p-4 bg-blue-50 rounded-lg">
            <div className="w-6 h-6 bg-blue-600 rounded"></div>
            <div>
              <div className="text-sm text-blue-600">{leftYear} Avg Level</div>
              <div className="text-2xl font-bold text-blue-700">{leftSummary.avgWaterLevel}m</div>
            </div>
          </div>
          <div className="flex items-center gap-2 p-4 bg-purple-50 rounded-lg">
            <div className="w-6 h-6 bg-purple-600 rounded"></div>
            <div>
              <div className="text-sm text-purple-600">{rightYear} Avg Level</div>
              <div className="text-2xl font-bold text-purple-700">{rightSummary.avgWaterLevel}m</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Side-by-Side Maps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChoroplethMap
          year={leftYear}
          title={`Groundwater Status ${leftYear}`}
          data={getDistrictDataByYear(leftYear)}
          className="h-[600px]"
        />
        <ChoroplethMap
          year={rightYear}
          title={`Groundwater Status ${rightYear}`}
          data={getDistrictDataByYear(rightYear)}
          className="h-[600px]"
        />
      </div>
    </div>
  );
};
