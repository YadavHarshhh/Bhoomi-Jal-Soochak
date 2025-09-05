// Real-time data service for DWLR stations
// Handles WebSocket connections, API polling, and data synchronization

export interface RealTimeDataPoint {
  stationId: string;
  timestamp: string;
  waterLevel: number;
  temperature?: number;
  batteryLevel?: number;
  signalStrength?: number;
  dataQuality: 'excellent' | 'good' | 'fair' | 'poor';
  connectivityStatus: 'online' | 'offline' | 'intermittent';
}

export interface RechargeEstimate {
  stationId: string;
  timestamp: string;
  estimatedRecharge: number; // mm/day
  confidence: 'high' | 'medium' | 'low';
  method: 'water_level_trend' | 'rainfall_correlation' | 'seasonal_analysis';
  factors: {
    rainfall: number;
    temperature: number;
    evapotranspiration: number;
    waterLevelChange: number;
    seasonalFactor: number;
  };
}

export interface ResourceEvaluation {
  stationId: string;
  timestamp: string;
  availableResource: number; // cubic meters
  utilizationRate: number; // percentage
  sustainabilityIndex: number; // 0-100
  recommendations: string[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

export class RealTimeDataService {
  private wsConnection: WebSocket | null = null;
  private pollingInterval: NodeJS.Timeout | null = null;
  private subscribers: Map<string, (data: RealTimeDataPoint) => void> = new Map();
  private isConnected = false;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private baseApiUrl = 'https://api.hydro-watch-india.gov.in/v1';

  constructor() {
    this.initializeConnection();
  }

  private async initializeConnection() {
    try {
      // Try WebSocket connection first
      await this.connectWebSocket();
    } catch (error) {
      console.warn('WebSocket connection failed, falling back to polling:', error);
      this.startPolling();
    }
  }

  private connectWebSocket(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        // In production, this would be a real WebSocket URL
        const wsUrl = 'wss://api.hydro-watch-india.gov.in/ws/dwlr';
        
        // For development, simulate WebSocket with polling
        this.startPolling();
        resolve();
        
        // Uncomment for real WebSocket implementation:
        /*
        this.wsConnection = new WebSocket(wsUrl);
        
        this.wsConnection.onopen = () => {
          console.log('WebSocket connected');
          this.isConnected = true;
          this.reconnectAttempts = 0;
          resolve();
        };
        
        this.wsConnection.onmessage = (event) => {
          try {
            const data: RealTimeDataPoint = JSON.parse(event.data);
            this.notifySubscribers(data);
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };
        
        this.wsConnection.onclose = () => {
          console.log('WebSocket disconnected');
          this.isConnected = false;
          this.handleReconnection();
        };
        
        this.wsConnection.onerror = (error) => {
          console.error('WebSocket error:', error);
          reject(error);
        };
        */
      } catch (error) {
        reject(error);
      }
    });
  }

  private startPolling() {
    // Poll every 30 seconds for real-time updates
    this.pollingInterval = setInterval(async () => {
      try {
        await this.fetchLatestData();
      } catch (error) {
        console.error('Error polling data:', error);
      }
    }, 30000);

    // Initial data fetch
    this.fetchLatestData();
  }

  private async fetchLatestData() {
    try {
      // In production, this would fetch from real API
      // For now, we'll simulate real-time data updates
      const mockData = this.generateMockRealTimeData();
      
      mockData.forEach(data => {
        this.notifySubscribers(data);
      });
    } catch (error) {
      console.error('Error fetching latest data:', error);
    }
  }

  private generateMockRealTimeData(): RealTimeDataPoint[] {
    const stations = [
      'DWLR_001', 'DWLR_002', 'DWLR_003', 'DWLR_004', 'DWLR_005',
      'DWLR_006', 'DWLR_007', 'DWLR_008', 'DWLR_009', 'DWLR_010'
    ];

    return stations.map(stationId => {
      const baseLevel = 10 + Math.random() * 20;
      const variation = (Math.random() - 0.5) * 0.5;
      
      return {
        stationId,
        timestamp: new Date().toISOString(),
        waterLevel: Number((baseLevel + variation).toFixed(2)),
        temperature: 20 + Math.random() * 15,
        batteryLevel: 60 + Math.random() * 40,
        signalStrength: 70 + Math.random() * 30,
        dataQuality: ['excellent', 'good', 'fair', 'poor'][Math.floor(Math.random() * 4)] as any,
        connectivityStatus: Math.random() > 0.1 ? 'online' : 'intermittent'
      };
    });
  }

  private notifySubscribers(data: RealTimeDataPoint) {
    this.subscribers.forEach((callback, stationId) => {
      if (stationId === data.stationId || stationId === 'all') {
        callback(data);
      }
    });
  }

  private handleReconnection() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = Math.pow(2, this.reconnectAttempts) * 1000; // Exponential backoff
      
      setTimeout(() => {
        console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
        this.connectWebSocket().catch(() => {
          this.startPolling();
        });
      }, delay);
    } else {
      console.error('Max reconnection attempts reached, falling back to polling');
      this.startPolling();
    }
  }

  // Public API methods
  subscribe(stationId: string, callback: (data: RealTimeDataPoint) => void) {
    this.subscribers.set(stationId, callback);
  }

  unsubscribe(stationId: string) {
    this.subscribers.delete(stationId);
  }

  async getHistoricalData(stationId: string, startDate: string, endDate: string): Promise<RealTimeDataPoint[]> {
    try {
      // In production, this would fetch from real API
      const response = await fetch(`${this.baseApiUrl}/stations/${stationId}/historical?start=${startDate}&end=${endDate}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching historical data:', error);
      return this.generateMockHistoricalData(stationId, startDate, endDate);
    }
  }

  private generateMockHistoricalData(stationId: string, startDate: string, endDate: string): RealTimeDataPoint[] {
    const data: RealTimeDataPoint[] = [];
    const start = new Date(startDate);
    const end = new Date(endDate);
    const hours = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60));
    
    for (let i = 0; i < hours; i++) {
      const timestamp = new Date(start.getTime() + i * 60 * 60 * 1000);
      const baseLevel = 10 + Math.random() * 20;
      const trend = Math.sin((i / hours) * Math.PI * 2) * 2;
      const randomVariation = (Math.random() - 0.5) * 1;
      
      data.push({
        stationId,
        timestamp: timestamp.toISOString(),
        waterLevel: Number((baseLevel + trend + randomVariation).toFixed(2)),
        temperature: 20 + Math.sin((i / hours) * Math.PI * 2) * 8 + Math.random() * 2,
        batteryLevel: 80 + Math.random() * 20,
        signalStrength: 85 + Math.random() * 15,
        dataQuality: 'good',
        connectivityStatus: 'online'
      });
    }
    
    return data;
  }

  async estimateRecharge(stationId: string, timeRange: 'daily' | 'weekly' | 'monthly'): Promise<RechargeEstimate> {
    try {
      // In production, this would use real algorithms
      const endDate = new Date();
      const startDate = new Date();
      
      switch (timeRange) {
        case 'daily':
          startDate.setDate(endDate.getDate() - 1);
          break;
        case 'weekly':
          startDate.setDate(endDate.getDate() - 7);
          break;
        case 'monthly':
          startDate.setMonth(endDate.getMonth() - 1);
          break;
      }

      const historicalData = await this.getHistoricalData(stationId, startDate.toISOString(), endDate.toISOString());
      
      // Calculate recharge using water level trend analysis
      const waterLevelChange = historicalData.length > 1 ? 
        historicalData[historicalData.length - 1].waterLevel - historicalData[0].waterLevel : 0;
      
      const rainfall = 20 + Math.random() * 80; // Mock rainfall data
      const temperature = 25 + Math.random() * 10;
      const evapotranspiration = 3 + Math.random() * 4;
      
      // Simple recharge estimation formula
      const rechargeRate = Math.max(0, waterLevelChange * 1000 + rainfall * 0.3 - evapotranspiration);
      
      return {
        stationId,
        timestamp: new Date().toISOString(),
        estimatedRecharge: Number(rechargeRate.toFixed(2)),
        confidence: rechargeRate > 5 ? 'high' : rechargeRate > 2 ? 'medium' : 'low',
        method: 'water_level_trend',
        factors: {
          rainfall,
          temperature,
          evapotranspiration,
          waterLevelChange,
          seasonalFactor: 1 + Math.sin((new Date().getMonth() / 12) * Math.PI * 2) * 0.3
        }
      };
    } catch (error) {
      console.error('Error estimating recharge:', error);
      throw error;
    }
  }

  async evaluateResource(stationId: string): Promise<ResourceEvaluation> {
    try {
      // In production, this would use comprehensive resource evaluation algorithms
      const currentData = await this.getHistoricalData(stationId, 
        new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), 
        new Date().toISOString()
      );
      
      if (currentData.length === 0) {
        throw new Error('No data available for resource evaluation');
      }

      const latestData = currentData[currentData.length - 1];
      const waterLevel = latestData.waterLevel;
      
      // Simple resource evaluation based on water level and trends
      const availableResource = waterLevel * 1000; // Simplified calculation
      const utilizationRate = Math.min(100, Math.max(0, (20 - waterLevel) / 20 * 100));
      const sustainabilityIndex = Math.min(100, waterLevel / 20 * 100);
      
      let riskLevel: 'low' | 'medium' | 'high' | 'critical' = 'low';
      const recommendations: string[] = [];
      
      if (waterLevel < 5) {
        riskLevel = 'critical';
        recommendations.push('Immediate water conservation measures required');
        recommendations.push('Consider emergency water supply arrangements');
      } else if (waterLevel < 10) {
        riskLevel = 'high';
        recommendations.push('Implement strict water usage controls');
        recommendations.push('Monitor recharge activities closely');
      } else if (waterLevel < 15) {
        riskLevel = 'medium';
        recommendations.push('Plan for water conservation measures');
        recommendations.push('Optimize recharge strategies');
      } else {
        recommendations.push('Maintain current water management practices');
        recommendations.push('Continue monitoring for early warning signs');
      }
      
      return {
        stationId,
        timestamp: new Date().toISOString(),
        availableResource: Number(availableResource.toFixed(2)),
        utilizationRate: Number(utilizationRate.toFixed(1)),
        sustainabilityIndex: Number(sustainabilityIndex.toFixed(1)),
        recommendations,
        riskLevel
      };
    } catch (error) {
      console.error('Error evaluating resource:', error);
      throw error;
    }
  }

  disconnect() {
    if (this.wsConnection) {
      this.wsConnection.close();
    }
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
    }
    this.subscribers.clear();
  }
}

// Export singleton instance
export const realTimeDataService = new RealTimeDataService();
