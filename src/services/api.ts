import axios from 'axios';

// Use relative path when proxying through Vite dev server
// In production, this would need to be configured differently
const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface PingResponse {
  message: string;
  service: string;
}

export interface HealthResponse {
  status: string;
}

export const pingService = {
  async getPing(): Promise<PingResponse> {
    const response = await apiClient.get<PingResponse>('/ping');
    return response.data;
  },

  async getHealth(): Promise<HealthResponse> {
    const response = await apiClient.get<HealthResponse>('/health');
    return response.data;
  },
};

export default apiClient;
