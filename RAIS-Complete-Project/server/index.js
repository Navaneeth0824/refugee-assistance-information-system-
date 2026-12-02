import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.routes.js';
import refugeeRoutes from './routes/refugees.routes.js';
import ngoRoutes from './routes/ngos.routes.js';
import servicesRoutes from './routes/services.routes.js';
import requestsRoutes from './routes/requests.routes.js';
import statsRoutes from './routes/stats.routes.js';
import { db } from './config/db.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors({
  origin: true,
  credentials: true
}));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    platform: 'RAIS Humanitarian Cloud Engine',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    database: 'connected (Universal Cloud Store)'
  });
});

// Mount API Routes
app.use('/api/auth', authRoutes);
app.use('/api/refugees', refugeeRoutes);
app.use('/api/ngos', ngoRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/requests', requestsRoutes);
app.use('/api/stats', statsRoutes);

// Serve unified frontend static build (single URL for both frontend & backend)
const DIST_DIR = path.resolve(__dirname, '../dist');
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`===================================================`);
  console.log(`  🚀 RAIS Unified Cloud & Web System Running`);
  console.log(`  🌐 Application URL: http://localhost:${PORT}`);
  console.log(`  🏥 API Health:      http://localhost:${PORT}/api/health`);
  console.log(`  🌍 Persistent DB:   Universal Cloud Store (database.json)`);
  console.log(`===================================================`);
});

export default app;
