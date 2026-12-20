import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from './config';
import { errorHandler } from './middleware/errorHandler';
import authRoutes from './routes/auth.routes';
import deviceRoutes from './routes/device.routes';
import locationRoutes from './routes/location.routes';
import securityRoutes from './routes/security.routes';

const app = express();

// Security middlewares
app.use(helmet());
app.use(cors({
  origin: config.corsOrigins,
  credentials: true,
}));

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Terlalu banyak permintaan, coba lagi nanti',
  },
});
app.use('/api/', limiter);

// Health check
app.get('/health', (_req, res) => {
  res.json({
    success: true,
    service: 'SENTINEL GUARD Backend',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/devices', locationRoutes);
app.use('/api/devices', securityRoutes);
app.use('/api/security', securityRoutes);

// 404
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan',
  });
});

// Error handler
app.use(errorHandler);

export default app;
