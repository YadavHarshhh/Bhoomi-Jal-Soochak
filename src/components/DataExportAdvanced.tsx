import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Download, 
  FileText, 
  Database, 
  Calendar,
  MapPin,
  Filter,
  CheckCircle,
  AlertCircle,
  Clock,
  BarChart3,
  Globe,
  Users,
  Settings,
  RefreshCw
} from 'lucide-react';
import { dwlrStations, getNetworkStatistics } from '@/data/dwlrData';
import { realTimeDataService } from '@/services/realTimeDataService';
import { cn } from '@/lib/utils';

interface ExportConfig {
  format: 'csv' | 'json' | 'excel' | 'pdf';
  timeRange: '24h' | '7d' | '30d' | '1y' | 'custom';
  startDate?: string;
  endDate?: string;
  stations: string[];
  dataTypes: string[];
  includeMetadata: boolean;
  includeCharts: boolean;
  includeAnalysis: boolean;
}

interface ExportJob {
  id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  fileName: string;
  fileSize?: string;
  downloadUrl?: string;
  createdAt: string;
  completedAt?: string;
  error?: string;
}

export const DataExportAdvanced: React.FC = () => {
  const [exportConfig, setExportConfig] = useState<ExportConfig>({
    format: 'csv',
    timeRange: '7d',
    stations: [],
    dataTypes: ['waterLevel', 'recharge', 'resourceEvaluation'],
    includeMetadata: true,
    includeCharts: false,
    includeAnalysis: true
  });
  
  const [exportJobs, setExportJobs] = useState<ExportJob[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [selectedStations, setSelectedStations] = useState<string[]>([]);
  const [customDateRange, setCustomDateRange] = useState({
    startDate: '',
    endDate: ''
  });

  const stats = getNetworkStatistics();

  const dataTypeOptions = [
    { id: 'waterLevel', label: 'Water Level Data', description: 'Historical water level readings' },
    { id: 'recharge', label: 'Recharge Estimates', description: 'Daily recharge calculations' },
    { id: 'resourceEvaluation', label: 'Resource Evaluation', description: 'Sustainability and availability metrics' },
    { id: 'waterQuality', label: 'Water Quality', description: 'Chemical and physical parameters' },
    { id: 'environmental', label: 'Environmental Data', description: 'Rainfall, temperature, humidity' },
    { id: 'stationHealth', label: 'Station Health', description: 'Battery, connectivity, maintenance status' }
  ];

  const formatOptions = [
    { id: 'csv', label: 'CSV', description: 'Comma-separated values for Excel' },
    { id: 'json', label: 'JSON', description: 'Structured data for APIs' },
    { id: 'excel', label: 'Excel', description: 'Microsoft Excel workbook' },
    { id: 'pdf', label: 'PDF Report', description: 'Formatted report with charts' }
  ];

  const timeRangeOptions = [
    { id: '24h', label: 'Last 24 Hours' },
    { id: '7d', label: 'Last 7 Days' },
    { id: '30d', label: 'Last 30 Days' },
    { id: '1y', label: 'Last Year' },
    { id: 'custom', label: 'Custom Range' }
  ];

  useEffect(() => {
    // Load existing export jobs from localStorage
    const savedJobs = localStorage.getItem('exportJobs');
    if (savedJobs) {
      setExportJobs(JSON.parse(savedJobs));
    }
  }, []);

  const handleStationToggle = (stationId: string) => {
    setSelectedStations(prev => 
      prev.includes(stationId) 
        ? prev.filter(id => id !== stationId)
        : [...prev, stationId]
    );
  };

  const handleSelectAllStations = () => {
    if (selectedStations.length === dwlrStations.length) {
      setSelectedStations([]);
    } else {
      setSelectedStations(dwlrStations.map(s => s.id));
    }
  };

  const handleExport = async () => {
    if (selectedStations.length === 0) {
      alert('Please select at least one station');
      return;
    }

    const jobId = `export_${Date.now()}`;
    const newJob: ExportJob = {
      id: jobId,
      status: 'pending',
      progress: 0,
      fileName: `groundwater_data_${new Date().toISOString().split('T')[0]}.${exportConfig.format}`,
      createdAt: new Date().toISOString()
    };

    setExportJobs(prev => [newJob, ...prev]);
    setIsExporting(true);

    // Simulate export process
    try {
      await simulateExportProcess(jobId);
    } catch (error) {
      console.error('Export failed:', error);
      setExportJobs(prev => prev.map(job => 
        job.id === jobId 
          ? { ...job, status: 'failed', error: 'Export failed' }
          : job
      ));
    } finally {
      setIsExporting(false);
    }
  };

  const simulateExportProcess = async (jobId: string) => {
    const steps = [
      { progress: 20, message: 'Collecting data from stations...' },
      { progress: 40, message: 'Processing water level data...' },
      { progress: 60, message: 'Calculating recharge estimates...' },
      { progress: 80, message: 'Generating resource evaluations...' },
      { progress: 100, message: 'Finalizing export...' }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setExportJobs(prev => prev.map(job => 
        job.id === jobId 
          ? { ...job, progress: step.progress, status: 'processing' }
          : job
      ));
    }

    // Complete the job
    setExportJobs(prev => prev.map(job => 
      job.id === jobId 
        ? { 
            ...job, 
            status: 'completed', 
            progress: 100,
            completedAt: new Date().toISOString(),
            fileSize: '2.3 MB',
            downloadUrl: '#'
          }
        : job
    ));

    // Save to localStorage
    const updatedJobs = exportJobs.map(job => 
      job.id === jobId 
        ? { 
            ...job, 
            status: 'completed', 
            progress: 100,
            completedAt: new Date().toISOString(),
            fileSize: '2.3 MB',
            downloadUrl: '#'
          }
        : job
    );
    localStorage.setItem('exportJobs', JSON.stringify(updatedJobs));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'processing': return 'text-blue-600 bg-blue-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-yellow-600 bg-yellow-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'processing': return <RefreshCw className="w-4 h-4 animate-spin" />;
      case 'failed': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Export Configuration */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Database className="w-5 h-5 mr-2" />
            Export Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Format Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Export Format</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {formatOptions.map((format) => (
                <div
                  key={format.id}
                  className={cn(
                    "p-3 border rounded-lg cursor-pointer transition-all",
                    exportConfig.format === format.id 
                      ? "border-primary bg-primary/5" 
                      : "border-muted hover:border-primary/50"
                  )}
                  onClick={() => setExportConfig(prev => ({ ...prev, format: format.id as any }))}
                >
                  <div className="font-medium text-sm">{format.label}</div>
                  <div className="text-xs text-muted-foreground">{format.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Time Range */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Time Range</Label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {timeRangeOptions.map((range) => (
                <Button
                  key={range.id}
                  variant={exportConfig.timeRange === range.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setExportConfig(prev => ({ ...prev, timeRange: range.id as any }))}
                  className="justify-start"
                >
                  {range.label}
                </Button>
              ))}
            </div>
            
            {exportConfig.timeRange === 'custom' && (
              <div className="grid grid-cols-2 gap-4 mt-3">
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={customDateRange.startDate}
                    onChange={(e) => setCustomDateRange(prev => ({ ...prev, startDate: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={customDateRange.endDate}
                    onChange={(e) => setCustomDateRange(prev => ({ ...prev, endDate: e.target.value }))}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Station Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-semibold">Stations ({selectedStations.length} selected)</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={handleSelectAllStations}
              >
                {selectedStations.length === dwlrStations.length ? 'Deselect All' : 'Select All'}
              </Button>
            </div>
            <div className="max-h-48 overflow-y-auto border rounded-lg p-3 space-y-2">
              {dwlrStations.map((station) => (
                <div key={station.id} className="flex items-center space-x-3">
                  <Checkbox
                    id={station.id}
                    checked={selectedStations.includes(station.id)}
                    onCheckedChange={() => handleStationToggle(station.id)}
                  />
                  <Label htmlFor={station.id} className="flex-1 cursor-pointer">
                    <div className="font-medium text-sm">{station.name}</div>
                    <div className="text-xs text-muted-foreground">{station.district}, {station.state}</div>
                  </Label>
                  <Badge variant="outline" className="text-xs">
                    {station.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Data Types */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Data Types</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {dataTypeOptions.map((type) => (
                <div key={type.id} className="flex items-center space-x-3">
                  <Checkbox
                    id={type.id}
                    checked={exportConfig.dataTypes.includes(type.id)}
                    onCheckedChange={(checked) => {
                      setExportConfig(prev => ({
                        ...prev,
                        dataTypes: checked 
                          ? [...prev.dataTypes, type.id]
                          : prev.dataTypes.filter(t => t !== type.id)
                      }));
                    }}
                  />
                  <Label htmlFor={type.id} className="flex-1 cursor-pointer">
                    <div className="font-medium text-sm">{type.label}</div>
                    <div className="text-xs text-muted-foreground">{type.description}</div>
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Options */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Additional Options</Label>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="metadata"
                  checked={exportConfig.includeMetadata}
                  onCheckedChange={(checked) => 
                    setExportConfig(prev => ({ ...prev, includeMetadata: !!checked }))
                  }
                />
                <Label htmlFor="metadata" className="cursor-pointer">
                  Include station metadata and configuration
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="charts"
                  checked={exportConfig.includeCharts}
                  onCheckedChange={(checked) => 
                    setExportConfig(prev => ({ ...prev, includeCharts: !!checked }))
                  }
                />
                <Label htmlFor="charts" className="cursor-pointer">
                  Include charts and visualizations (PDF only)
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="analysis"
                  checked={exportConfig.includeAnalysis}
                  onCheckedChange={(checked) => 
                    setExportConfig(prev => ({ ...prev, includeAnalysis: !!checked }))
                  }
                />
                <Label htmlFor="analysis" className="cursor-pointer">
                  Include analysis and recommendations
                </Label>
              </div>
            </div>
          </div>

          {/* Export Button */}
          <Button 
            onClick={handleExport}
            disabled={isExporting || selectedStations.length === 0}
            className="w-full"
            size="lg"
          >
            <Download className="w-4 h-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Start Export'}
          </Button>
        </CardContent>
      </Card>

      {/* Export Jobs */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2" />
            Export Jobs
          </CardTitle>
        </CardHeader>
        <CardContent>
          {exportJobs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Database className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No export jobs yet</p>
              <p className="text-sm">Start an export to see your jobs here</p>
            </div>
          ) : (
            <div className="space-y-4">
              {exportJobs.map((job) => (
                <div key={job.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(job.status)}
                      <div>
                        <div className="font-medium text-sm">{job.fileName}</div>
                        <div className="text-xs text-muted-foreground">
                          Created {new Date(job.createdAt).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(job.status)}>
                      {job.status}
                    </Badge>
                  </div>
                  
                  {job.status === 'processing' && (
                    <div className="space-y-2">
                      <Progress value={job.progress} className="h-2" />
                      <div className="text-xs text-muted-foreground">
                        {job.progress}% complete
                      </div>
                    </div>
                  )}
                  
                  {job.status === 'completed' && (
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        {job.fileSize} • Completed {new Date(job.completedAt!).toLocaleString()}
                      </div>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  )}
                  
                  {job.status === 'failed' && (
                    <Alert>
                      <AlertCircle className="w-4 h-4" />
                      <AlertDescription>
                        Export failed: {job.error}
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Export Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Exports</p>
              <p className="text-2xl font-bold">{exportJobs.length}</p>
            </div>
            <FileText className="w-8 h-8 text-primary" />
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold text-green-600">
                {exportJobs.filter(j => j.status === 'completed').length}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">In Progress</p>
              <p className="text-2xl font-bold text-blue-600">
                {exportJobs.filter(j => j.status === 'processing').length}
              </p>
            </div>
            <RefreshCw className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
      </div>
    </div>
  );
};
