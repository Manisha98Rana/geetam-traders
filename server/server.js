const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const db = require('./config/db');
const apiRoutes = require('./routes/api');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors());

// Body Parsers
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Static Uploads Directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    app: 'Geetam Traders REST API',
    timestamp: new Date().toISOString(),
    dbEngine: db.getEngine()
  });
});

// API Routes
app.use('/api', apiRoutes);

// Error Handling Middleware
app.use(errorHandler);

// Initialize DB and start server
async function startServer() {
  await db.initDb();

  // Run initial seed if necessary
  try {
    const seedScript = require('./seed');
  } catch (err) {
    console.log('[Server] Seed notice:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`  GEETAM TRADERS REST API Server is running on port ${PORT}`);
    console.log(`  Health Check: http://localhost:${PORT}/api/health`);
    console.log(`  Database Engine: ${db.getEngine().toUpperCase()}`);
    console.log(`=======================================================`);
  });
}

startServer();

module.exports = app;
