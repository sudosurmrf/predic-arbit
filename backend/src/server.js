import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import arbitrageRoutes from './routes/arbitrage.js';
import platformRoutes from './routes/platforms.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin:['http://localhost:3000'],
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: ['http://localhost:5173']
}));
app.use(express.json());

app.use('/api/arbitrage', arbitrageRoutes);
app.use('/api/platforms', platformRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('subscribe', (data) => {
    console.log('Client subscribed to updates:', data);
    socket.join('arbitrage-updates');
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

export const broadcastArbitrageUpdate = (data) => {
  io.to('arbitrage-updates').emit('arbitrage-opportunity', data);
};

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});