import express from 'express';
import { PlatformService } from '../services/platformService.js';

const router = express.Router();
const platformService = new PlatformService();

router.get('/', async (req, res) => {
  try {
    const platforms = await platformService.getAllPlatforms();
    res.json(platforms);
  } catch (error) {
    console.error('Error fetching platforms:', error);
    res.status(500).json({ error: 'Failed to fetch platforms' });
  }
});

router.get('/:platformId/markets', async (req, res) => {
  try {
    const markets = await platformService.getMarkets(req.params.platformId);
    res.json(markets);
  } catch (error) {
    console.error('Error fetching markets:', error);
    res.status(500).json({ error: 'Failed to fetch markets' });
  }
});

router.get('/:platformId/markets/:marketId', async (req, res) => {
  try {
    const { platformId, marketId } = req.params;
    const market = await platformService.getMarketDetails(platformId, marketId);
    res.json(market);
  } catch (error) {
    console.error('Error fetching market details:', error);
    res.status(500).json({ error: 'Failed to fetch market details' });
  }
});

export default router;