import express from 'express';
import { ArbitrageService } from '../services/arbitrageService.js';

const router = express.Router();
const arbitrageService = new ArbitrageService();

router.get('/opportunities', async (req, res) => {
  try {
    const opportunities = await arbitrageService.getOpportunities();
    res.json(opportunities);
  } catch (error) {
    console.error('Error fetching opportunities:', error);
    res.status(500).json({ error: 'Failed to fetch opportunities' });
  }
});

router.get('/opportunities/:id', async (req, res) => {
  try {
    const opportunity = await arbitrageService.getOpportunityById(req.params.id);
    if (!opportunity) {
      return res.status(404).json({ error: 'Opportunity not found' });
    }
    res.json(opportunity);
  } catch (error) {
    console.error('Error fetching opportunity:', error);
    res.status(500).json({ error: 'Failed to fetch opportunity' });
  }
});

router.post('/execute', async (req, res) => {
  try {
    const { opportunityId, amount } = req.body;
    const result = await arbitrageService.executeArbitrage(opportunityId, amount);
    res.json(result);
  } catch (error) {
    console.error('Error executing arbitrage:', error);
    res.status(500).json({ error: 'Failed to execute arbitrage' });
  }
});

export default router;