import api from './api';

export const healthService = {
  getHealthProfile: async (patientId) => {
    const response = await api.get(`/health-data/profile/${patientId}`);
    return response.data;
  },

  getHealthMetricsHistory: async (patientId, metricType) => {
    const response = await api.get(`/health-data/metrics/${patientId}`, {
      params: { metric_type: metricType }
    });
    return response.data;
  },

  addHealthMetric: async (patientId, metricData) => {
    const response = await api.post(`/health-data/metrics/${patientId}`, metricData);
    return response.data;
  },

  predictRisk: async (riskData) => {
    const response = await api.post('/risk/predict', riskData);
    return response.data;
  },

  queryAssistant: async (query) => {
    const response = await api.post('/assistant/query', { query });
    return response.data;
  }
};
