export interface WRISDataPoint {
  stationId: string;
  stationName: string;
  latitude: number;
  longitude: number;
  waterLevel: number;
  date: string;
  district: string;
  state: string;
}

export interface WRISApiResponse {
  data: WRISDataPoint[];
  totalRecords: number;
  page: number;
  size: number;
}

export class IndiaWRISService {
  private baseUrl = 'http://localhost:4000/wris-data';

  async fetchGroundwaterData(params: {
    stateName: string;
    districtName: string;
    agencyName?: string;
    startDate: string;
    endDate: string;
    page?: number;
    size?: number;
  }): Promise<WRISApiResponse> {
    const searchParams = new URLSearchParams({
      stateName: params.stateName,
      districtName: params.districtName,
      agencyName: params.agencyName || 'CGWB',
      startdate: params.startDate,
      enddate: params.endDate,
      download: 'true',
      page: (params.page || 0).toString(),
      size: (params.size || 100).toString(),
    });

    try {
      const response = await fetch(`${this.baseUrl}?${searchParams}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const jsonData = await response.json();
      return jsonData;
    } catch (error) {
      console.error('Error fetching WRIS data:', error);
      throw error;
    }
  }

  private parseCSVResponse(csvText: string): WRISApiResponse {
    const lines = csvText.trim().split('\n');
    if (lines.length < 2) {
      return { data: [], totalRecords: 0, page: 0, size: 100 };
    }

    const headers = lines[0].split(',');
    const data: WRISDataPoint[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      if (values.length >= headers.length) {
        const row: any = {};
        headers.forEach((header, index) => {
          row[header.trim()] = values[index]?.trim() || '';
        });

        // Map CSV columns to our interface
        const station: WRISDataPoint = {
          stationId: row['Station ID'] || row['stationId'] || `station_${i}`,
          stationName: row['Station Name'] || row['stationName'] || `Station ${i}`,
          latitude: parseFloat(row['Latitude'] || row['latitude'] || '0'),
          longitude: parseFloat(row['Longitude'] || row['longitude'] || '0'),
          waterLevel: parseFloat(row['Water Level (m)'] || row['waterLevel'] || row['level'] || '0'),
          date: row['Date'] || row['date'] || new Date().toISOString().split('T')[0],
          district: row['District'] || row['district'] || '',
          state: row['State'] || row['state'] || '',
        };

        data.push(station);
      }
    }

    return {
      data,
      totalRecords: data.length,
      page: 0,
      size: 100,
    };
  }

  private transformResponse(rawData: any): WRISApiResponse {
    // Transform the API response to match our interface
    return {
      data: rawData.data?.map((item: any) => ({
        stationId: item.stationId || item.id,
        stationName: item.stationName || item.name,
        latitude: parseFloat(item.latitude || item.lat),
        longitude: parseFloat(item.longitude || item.lng),
        waterLevel: parseFloat(item.waterLevel || item.level),
        date: item.date || item.timestamp,
        district: item.district,
        state: item.state,
      })) || [],
      totalRecords: rawData.totalRecords || 0,
      page: rawData.page || 0,
      size: rawData.size || 500,
    };
  }
}

export const wrisService = new IndiaWRISService();