export class PlatformService {
  constructor() {
    this.platforms = this.initializePlatforms();
  }

  initializePlatforms() {
    return [
      {
        id: 'predictit',
        name: 'PredictIt',
        hasApi: true,
        apiEndpoint: 'https://www.predictit.org/api/marketdata/all/',
        requiresAuth: false,
        status: 'active'
      },
      {
        id: 'polymarket',
        name: 'Polymarket',
        hasApi: true,
        apiEndpoint: 'https://clob.polymarket.com',
        requiresAuth: false,
        status: 'active'
      },
      {
        id: 'manifold',
        name: 'Manifold Markets',
        hasApi: true,
        apiEndpoint: 'https://api.manifold.markets/v0',
        requiresAuth: false,
        status: 'active'
      },
      {
        id: 'kalshi',
        name: 'Kalshi',
        hasApi: false,
        requiresScraping: true,
        status: 'active'
      }
    ];
  }

  async getAllPlatforms() {
    return this.platforms;
  }

  async getMarkets(platformId) {
    const mockMarkets = [
      {
        id: '1',
        platformId,
        name: '2024 Presidential Election',
        category: 'Politics',
        yesPrice: 0.52,
        noPrice: 0.49,
        volume: 150000,
        lastUpdated: new Date().toISOString()
      },
      {
        id: '2',
        platformId,
        name: 'Bitcoin above $100k by EOY',
        category: 'Crypto',
        yesPrice: 0.35,
        noPrice: 0.66,
        volume: 75000,
        lastUpdated: new Date().toISOString()
      },
      {
        id: '3',
        platformId,
        name: 'Fed Rate Cut in Q1 2025',
        category: 'Economics',
        yesPrice: 0.71,
        noPrice: 0.30,
        volume: 50000,
        lastUpdated: new Date().toISOString()
      }
    ];

    return mockMarkets;
  }

  async getMarketDetails(platformId, marketId) {
    const markets = await this.getMarkets(platformId);
    return markets.find(m => m.id === marketId);
  }

  async fetchPrices(platformId, marketId) {
    const platform = this.platforms.find(p => p.id === platformId);

    if (!platform) {
      throw new Error('Platform not found');
    }

    if (platform.hasApi) {
      return this.fetchFromAPI(platform, marketId);
    } else {
      return this.fetchByScraping(platform, marketId);
    }
  }

  async fetchFromAPI(platform, marketId) {
    try {
      const response = await fetch(`${platform.apiEndpoint}/markets/${marketId}`);
      const data = await response.json();
      return this.normalizePriceData(data, platform.id);
    } catch (error) {
      console.error(`Error fetching from ${platform.name}:`, error);
      throw error;
    }
  }

  async fetchByScraping(platform, marketId) {
    console.log(`Scraping would be implemented for ${platform.name}`);
    return {
      yesPrice: Math.random() * 0.5 + 0.25,
      noPrice: Math.random() * 0.5 + 0.25,
      timestamp: new Date().toISOString()
    };
  }

  normalizePriceData(data, platformId) {
    switch (platformId) {
      case 'predictit':
        return {
          yesPrice: data.lastTradePrice,
          noPrice: 1 - data.lastTradePrice,
          volume: data.volume,
          timestamp: new Date().toISOString()
        };
      case 'polymarket':
        return {
          yesPrice: parseFloat(data.outcome_a_price),
          noPrice: parseFloat(data.outcome_b_price),
          volume: data.volume,
          timestamp: new Date().toISOString()
        };
      default:
        return {
          yesPrice: data.yesPrice || data.yes_price,
          noPrice: data.noPrice || data.no_price,
          volume: data.volume,
          timestamp: new Date().toISOString()
        };
    }
  }
}