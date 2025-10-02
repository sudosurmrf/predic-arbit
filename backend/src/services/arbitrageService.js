import { broadcastArbitrageUpdate } from '../server.js';

export class ArbitrageService {
  constructor() {
    this.opportunities = new Map();
    this.mockData = this.generateMockOpportunities();
  }

  generateMockOpportunities() {
    return [
      {
        id: '1',
        marketName: '2024 Presidential Election Winner',
        platformA: { name: 'PredictIt', yesPrice: 0.52, noPrice: 0.49 },
        platformB: { name: 'Polymarket', yesPrice: 0.48, noPrice: 0.53 },
        totalCost: 0.97,
        profit: 0.03,
        profitPercentage: 3.09,
        volume: 10000,
        priorityScore: 300,
        timestamp: new Date().toISOString()
      },
      {
        id: '2',
        marketName: 'Bitcoin above $100k by Dec 2024',
        platformA: { name: 'Manifold', yesPrice: 0.35, noPrice: 0.66 },
        platformB: { name: 'PredictIt', yesPrice: 0.62, noPrice: 0.39 },
        totalCost: 0.96,
        profit: 0.04,
        profitPercentage: 4.17,
        volume: 5000,
        priorityScore: 200,
        timestamp: new Date().toISOString()
      }
    ];
  }

  async getOpportunities() {
    const opportunities = [];

    for (const opp of this.mockData) {
      const arbitrageOpp = this.calculateArbitrage(opp);
      if (arbitrageOpp.profitable) {
        opportunities.push(arbitrageOpp);
      }
    }

    return opportunities.sort((a, b) => b.priorityScore - a.priorityScore);
  }

  calculateArbitrage(market) {
    const buyYesOnA = market.platformA.yesPrice;
    const buyNoOnB = market.platformB.noPrice;
    const totalCostAB = buyYesOnA + buyNoOnB;

    const buyYesOnB = market.platformB.yesPrice;
    const buyNoOnA = market.platformA.noPrice;
    const totalCostBA = buyYesOnB + buyNoOnA;

    let bestOption = null;
    let totalCost = 0;

    if (totalCostAB < totalCostBA) {
      bestOption = {
        buyYesOn: market.platformA.name,
        buyNoOn: market.platformB.name,
        yesPrice: buyYesOnA,
        noPrice: buyNoOnB
      };
      totalCost = totalCostAB;
    } else {
      bestOption = {
        buyYesOn: market.platformB.name,
        buyNoOn: market.platformA.name,
        yesPrice: buyYesOnB,
        noPrice: buyNoOnA
      };
      totalCost = totalCostBA;
    }

    const profit = 1.00 - totalCost;
    const profitPercentage = (profit / totalCost) * 100;

    return {
      ...market,
      ...bestOption,
      totalCost: parseFloat(totalCost.toFixed(4)),
      profit: parseFloat(profit.toFixed(4)),
      profitPercentage: parseFloat(profitPercentage.toFixed(2)),
      profitable: totalCost < 1.00,
      priorityScore: profit * market.volume
    };
  }

  async getOpportunityById(id) {
    const opportunities = await this.getOpportunities();
    return opportunities.find(opp => opp.id === id);
  }

  async executeArbitrage(opportunityId, amount) {
    const opportunity = await this.getOpportunityById(opportunityId);

    if (!opportunity) {
      throw new Error('Opportunity not found');
    }

    if (!opportunity.profitable) {
      throw new Error('Opportunity is no longer profitable');
    }

    const execution = {
      opportunityId,
      amount,
      expectedProfit: amount * opportunity.profit,
      status: 'simulated',
      timestamp: new Date().toISOString(),
      details: {
        buyYes: {
          platform: opportunity.buyYesOn,
          price: opportunity.yesPrice,
          contracts: amount
        },
        buyNo: {
          platform: opportunity.buyNoOn,
          price: opportunity.noPrice,
          contracts: amount
        }
      }
    };

    broadcastArbitrageUpdate({
      type: 'execution',
      data: execution
    });

    return execution;
  }

  startMonitoring() {
    setInterval(async () => {
      const opportunities = await this.getOpportunities();
      broadcastArbitrageUpdate({
        type: 'opportunities',
        data: opportunities
      });
    }, 5000);
  }
}