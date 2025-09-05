import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  FileText, 
  Database, 
  Calendar as CalendarIcon,
  Filter,
  Settings,
  BarChart3,
  MapPin,
  Droplets,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { dwlrStations, getNetworkStatistics, getRegionalAnalysis } from '@/data/dwlrData';
import { format } from 'date-fns';

interface DataExportProps {
  className?: string;
}

export const DataExport = ({ className }: DataExportProps) => {
  const [exportFormat, setExportFormat] = useState('csv');
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined
  });
  const [selectedStations, setSelectedStations] = useState<string[]>([]);
  const [selectedDataTypes, setSelectedDataTypes] = useState<string[]>([
    'waterLevel',
    'waterQuality',
    'stationHealth',
    'environmentalFactors'
  ]);
  const [includeCharts, setIncludeCharts] = useState(false);
  const [includeMaps, setIncludeMaps] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const stats = getNetworkStatistics();
  const regions = getRegionalAnalysis();

  const dataTypes = [
    { id: 'waterLevel', label: 'Water Level Data', icon: Droplets },
    { id: 'waterQuality', label: 'Water Quality Parameters', icon: CheckCircle },
    { id: 'stationHealth', label: 'Station Health & Maintenance', icon: Settings },
    { id: 'environmentalFactors', label: 'Environmental Factors', icon: MapPin },
    { id: 'trends', label: 'Trend Analysis', icon: BarChart3 },
    { id: 'alerts', label: 'Alert History', icon: AlertTriangle }
  ];

  const exportFormats = [
    { value: 'csv', label: 'CSV (Excel Compatible)', description: 'Best for data analysis' },
    { value: 'json', label: 'JSON', description: 'Best for developers' },
    { value: 'pdf', label: 'PDF Report', description: 'Best for presentations' },
    { value: 'xlsx', label: 'Excel Workbook', description: 'Best for advanced analysis' }
  ];

  const handleStationToggle = (stationId: string) => {
    setSelectedStations(prev => 
      prev.includes(stationId) 
        ? prev.filter(id => id !== stationId)
        : [...prev, stationId]
    );
  };

  const handleDataTypeToggle = (dataType: string) => {
    setSelectedDataTypes(prev => 
      prev.includes(dataType) 
        ? prev.filter(type => type !== dataType)
        : [...prev, dataType]
    );
  };

  const handleSelectAllStations = () => {
    if (selectedStations.length === dwlrStations.length) {
      setSelectedStations([]);
    } else {
      setSelectedStations(dwlrStations.map(s => s.id));
    }
  };

  const handleSelectAllDataTypes = () => {
    if (selectedDataTypes.length === dataTypes.length) {
      setSelectedDataTypes([]);
    } else {
      setSelectedDataTypes(dataTypes.map(dt => dt.id));
    }
  };

  const generateExportData = () => {
    const stationsToExport = selectedStations.length > 0 
      ? dwlrStations.filter(s => selectedStations.includes(s.id))
      : dwlrStations;

    const exportData: any = {
      metadata: {
        exportDate: new Date().toISOString(),
        format: exportFormat,
        totalStations: stationsToExport.length,
        dateRange: dateRange,
        dataTypes: selectedDataTypes
      },
      networkStatistics: stats,
      regionalAnalysis: regions,
      stations: stationsToExport.map(station => {
        const stationData: any = {
          basicInfo: {
            id: station.id,
            dwlrId: station.dwlrId,
            name: station.name,
            location: station.location,
            district: station.district,
            state: station.state,
            coordinates: station.coordinates
          }
        };

        if (selectedDataTypes.includes('waterLevel')) {
          stationData.waterLevel = {
            currentLevel: station.currentLevel,
            staticWaterLevel: station.staticWaterLevel,
            depthToWater: station.depthToWater,
            wellDepth: station.wellDepth,
            status: station.status,
            safeThreshold: station.safeThreshold,
            criticalThreshold: station.criticalThreshold,
            trend: station.trend,
            monthlyChange: station.monthlyChange,
            yearlyChange: station.yearlyChange,
            seasonalTrend: station.seasonalTrend
          };
        }

        if (selectedDataTypes.includes('waterQuality')) {
          stationData.waterQuality = station.waterQuality;
        }

        if (selectedDataTypes.includes('stationHealth')) {
          stationData.stationHealth = station.stationHealth;
        }

        if (selectedDataTypes.includes('environmentalFactors')) {
          stationData.environmentalFactors = station.environmentalFactors;
        }

        if (selectedDataTypes.includes('trends')) {
          stationData.trends = {
            trend: station.trend,
            monthlyChange: station.monthlyChange,
            yearlyChange: station.yearlyChange,
            seasonalTrend: station.seasonalTrend,
            rechargeStatus: station.rechargeStatus
          };
        }

        return stationData;
      })
    };

    return exportData;
  };

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      const data = generateExportData();
      
      if (exportFormat === 'json') {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dwlr-network-data-${format(new Date(), 'yyyy-MM-dd')}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else if (exportFormat === 'csv') {
        // Convert to CSV format
        const csvData = convertToCSV(data);
        const blob = new Blob([csvData], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dwlr-network-data-${format(new Date(), 'yyyy-MM-dd')}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else if (exportFormat === 'pdf') {
        // For PDF, we would typically use a library like jsPDF
        // For now, we'll show a message
        alert('PDF export functionality would be implemented with a PDF generation library');
      } else if (exportFormat === 'xlsx') {
        // For Excel, we would use a library like xlsx
        alert('Excel export functionality would be implemented with an Excel generation library');
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const convertToCSV = (data: any) => {
    const stations = data.stations;
    if (stations.length === 0) return '';

    // Get all possible keys from the first station
    const allKeys = new Set<string>();
    stations.forEach((station: any) => {
      Object.keys(station).forEach(key => {
        if (typeof station[key] === 'object' && station[key] !== null) {
          Object.keys(station[key]).forEach(subKey => {
            allKeys.add(`${key}.${subKey}`);
          });
        } else {
          allKeys.add(key);
        }
      });
    });

    const headers = Array.from(allKeys);
    const csvRows = [headers.join(',')];

    stations.forEach((station: any) => {
      const values = headers.map(header => {
        const [key, subKey] = header.split('.');
        const value = subKey ? station[key]?.[subKey] : station[key];
        return value !== undefined ? `"${value}"` : '""';
      });
      csvRows.push(values.join(','));
    });

    return csvRows.join('\n');
  };

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold gradient-text">Data Export & Reports</h2>
          <p className="text-muted-foreground">Export DWLR network data in various formats</p>
        </div>
        <Badge variant="outline" className="bg-blue-50 text-blue-700">
          {selectedStations.length || dwlrStations.length} stations
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Export Configuration */}
        <div className="space-y-6">
          <Card className="p-4">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Export Configuration
            </h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="format">Export Format</Label>
                <Select value={exportFormat} onValueChange={setExportFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {exportFormats.map(format => (
                      <SelectItem key={format.value} value={format.value}>
                        <div>
                          <div className="font-medium">{format.label}</div>
                          <div className="text-sm text-muted-foreground">{format.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Date Range (Optional)</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.from ? format(dateRange.from, 'PPP') : 'From date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={dateRange.from}
                        onSelect={(date) => setDateRange(prev => ({ ...prev, from: date }))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.to ? format(dateRange.to, 'PPP') : 'To date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={dateRange.to}
                        onSelect={(date) => setDateRange(prev => ({ ...prev, to: date }))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Data Types
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="select-all-data"
                  checked={selectedDataTypes.length === dataTypes.length}
                  onCheckedChange={handleSelectAllDataTypes}
                />
                <Label htmlFor="select-all-data" className="font-medium">
                  Select All Data Types
                </Label>
              </div>
              
              {dataTypes.map(dataType => {
                const Icon = dataType.icon;
                return (
                  <div key={dataType.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={dataType.id}
                      checked={selectedDataTypes.includes(dataType.id)}
                      onCheckedChange={() => handleDataTypeToggle(dataType.id)}
                    />
                    <Label htmlFor={dataType.id} className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {dataType.label}
                    </Label>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Station Selection */}
        <div className="space-y-6">
          <Card className="p-4">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Station Selection
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="select-all-stations"
                  checked={selectedStations.length === dwlrStations.length}
                  onCheckedChange={handleSelectAllStations}
                />
                <Label htmlFor="select-all-stations" className="font-medium">
                  Select All Stations ({dwlrStations.length})
                </Label>
              </div>
              
              <div className="max-h-60 overflow-y-auto space-y-2">
                {dwlrStations.map(station => (
                  <div key={station.id} className="flex items-center space-x-2 p-2 rounded hover:bg-muted/50">
                    <Checkbox
                      id={station.id}
                      checked={selectedStations.includes(station.id)}
                      onCheckedChange={() => handleStationToggle(station.id)}
                    />
                    <Label htmlFor={station.id} className="flex-1 cursor-pointer">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{station.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {station.district}, {station.state}
                        </Badge>
                      </div>
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Additional Options
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-charts"
                  checked={includeCharts}
                  onCheckedChange={setIncludeCharts}
                />
                <Label htmlFor="include-charts">Include Charts & Graphs</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-maps"
                  checked={includeMaps}
                  onCheckedChange={setIncludeMaps}
                />
                <Label htmlFor="include-maps">Include Station Maps</Label>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Export Summary */}
      <Card className="p-4 mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-blue-900">Export Summary</h3>
            <p className="text-sm text-blue-700">
              {selectedStations.length || dwlrStations.length} stations • {selectedDataTypes.length} data types • {exportFormat.toUpperCase()} format
            </p>
          </div>
          <Button 
            onClick={handleExport} 
            disabled={isExporting || selectedDataTypes.length === 0}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isExporting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Exporting...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </>
            )}
          </Button>
        </div>
      </Card>
    </Card>
  );
};
