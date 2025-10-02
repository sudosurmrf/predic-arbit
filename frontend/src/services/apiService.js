const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  async request(endpoint, options = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  async getOpportunities() {
    return this.request('/arbitrage/opportunities');
  }

  async getOpportunityById(id) {
    return this.request(`/arbitrage/opportunities/${id}`);
  }

  async executeArbitrage(opportunityId, amount) {
    return this.request('/arbitrage/execute', {
      method: 'POST',
      body: JSON.stringify({ opportunityId, amount }),
    });
  }

  async getPlatforms() {
    return this.request('/platforms');
  }

  async getPlatformMarkets(platformId) {
    return this.request(`/platforms/${platformId}/markets`);
  }

  async getMarketDetails(platformId, marketId) {
    return this.request(`/platforms/${platformId}/markets/${marketId}`);
  }
}

export const apiService = new ApiService();