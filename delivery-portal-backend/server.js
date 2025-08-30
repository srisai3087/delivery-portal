import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import authRoutes from './src/routes/auth.js';
import applicationsRoutes from './src/routes/applications.js';
import hubsRoutes from './src/routes/hubs.js';
import deliveryBoysRoutes from './src/routes/deliveryboys.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(cors());
app.use(express.json({ limit: '5mb' }));

// Static uploads folder (for images, files, etc.)
app.use('/uploads', express.static('src/uploads'));

// Health check endpoint
app.get('/api/health', (_, res) => res.json({ ok: true }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationsRoutes);
app.use('/api/hubs', hubsRoutes);
app.use('/api/deliveryboys', deliveryBoysRoutes);

// MongoDB Connection
mongoose.connect(MONGO_URI, { autoIndex: true })
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => {
    console.error('❌ Mongo connect error', err);
    process.exit(1);
  });

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
