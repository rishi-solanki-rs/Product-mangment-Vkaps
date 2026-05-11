const dotenv = require('dotenv');
dotenv.config();
const app = require('./app.js');
const connectDB = require('./config/db.js');
const ensureAdminUser = require('./seed/adminSeed.js');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    await ensureAdminUser();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
