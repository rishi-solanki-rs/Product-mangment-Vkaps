const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('../models/User');
const connectDB = require('../config/db');

const ensureAdminUser = async () => {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@example.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';

  let adminUser = await User.findOne({ email: adminEmail });

  if (!adminUser) {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    adminUser = await User.create({
      email: adminEmail,
      password: hashedPassword,
    });

    console.log(`Seeded admin user: ${adminEmail}`);
  }

  return adminUser;
};

if (require.main === module) {
  connectDB()
    .then(async () => {
      await ensureAdminUser();
      process.exit(0);
    })
    .catch((error) => {
      console.error('Admin seed failed:', error);
      process.exit(1);
    });
}

module.exports = ensureAdminUser;
