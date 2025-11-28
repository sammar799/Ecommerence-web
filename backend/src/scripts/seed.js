import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Product from '../models/product.model.js';
import User from '../models/user.model.js';
import { products } from '../data/products.seed.js';
import { config } from '../config/env.js';
import connectDB from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from project root (5 levels up from backend/src/scripts/seed.js)
dotenv.config({ path: join(__dirname, '../../../../.env') });

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Seed products
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products successfully`);

    // Create admin user if it doesn't exist
    const adminExists = await User.findOne({ email: config.adminEmail });
    if (!adminExists) {
      const adminUser = await User.create({
        name: 'Admin User',
        email: config.adminEmail,
        password: config.adminPassword,
        role: 'admin'
      });
      console.log(`Admin user created: ${adminUser.email}`);
    } else {
      // Update existing user to admin if needed
      if (adminExists.role !== 'admin') {
        adminExists.role = 'admin';
        await adminExists.save();
        console.log(`Updated user ${adminExists.email} to admin role`);
      } else {
        console.log(`Admin user already exists: ${adminExists.email}`);
      }
    }

    console.log('Database seeding completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
