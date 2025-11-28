import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const products = [
  {
    name: 'GoPro HERO6 4K Action Camera - Black',
    price: 99.50,
    oldPrice: 1128.00,
    image: 'https://via.placeholder.com/300',
    images: [
      'https://via.placeholder.com/600',
      'https://via.placeholder.com/600',
      'https://via.placeholder.com/600'
    ],
    description: 'High-quality action camera for capturing your adventures in 4K resolution.',
    category: 'Mobile accessory',
    stock: 50,
    brand: 'GoPro',
    rating: 7.5,
    reviews: 154,
    sold: 200,
    features: ['4K Video', 'Waterproof', 'Wi-Fi']
  },
  {
    name: 'Canon Camera EOS 2000, Black 10x zoom',
    price: 998.00,
    oldPrice: 1128.00,
    image: 'https://via.placeholder.com/300',
    images: [
      'https://via.placeholder.com/600',
      'https://via.placeholder.com/600'
    ],
    description: 'Professional DSLR camera with 10x zoom capability.',
    category: 'Electronics',
    stock: 30,
    brand: 'Canon',
    rating: 8.5,
    reviews: 89,
    sold: 120,
    features: ['10x Zoom', 'DSLR', 'HD Video']
  },
  {
    name: 'Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle',
    price: 98.00,
    oldPrice: 1128.00,
    image: 'https://via.placeholder.com/300',
    images: [
      'https://via.placeholder.com/600',
      'https://via.placeholder.com/600',
      'https://via.placeholder.com/600'
    ],
    description: 'Comfortable cotton t-shirt perfect for everyday wear.',
    category: 'Clothing',
    stock: 100,
    brand: 'Generic',
    rating: 9.3,
    reviews: 32,
    sold: 154,
    features: ['Cotton', 'Long Sleeve', 'Slim Fit']
  },
  {
    name: 'Smartwatch Silver',
    price: 199.99,
    oldPrice: 299.99,
    image: 'https://via.placeholder.com/300',
    images: [
      'https://via.placeholder.com/600',
      'https://via.placeholder.com/600'
    ],
    description: 'Feature-rich smartwatch with fitness tracking and notifications.',
    category: 'Mobile accessory',
    stock: 75,
    brand: 'Apple',
    rating: 8.0,
    reviews: 245,
    sold: 500,
    features: ['Fitness Tracking', 'Notifications', 'Water Resistant']
  },
  {
    name: 'Laptop Pro 15"',
    price: 1299.99,
    oldPrice: 1499.99,
    image: 'https://via.placeholder.com/300',
    images: [
      'https://via.placeholder.com/600',
      'https://via.placeholder.com/600'
    ],
    description: 'High-performance laptop for work and gaming.',
    category: 'Computer and tech',
    stock: 25,
    brand: 'Lenovo',
    rating: 9.0,
    reviews: 156,
    sold: 300,
    features: ['15" Display', '16GB RAM', 'SSD Storage']
  },
  {
    name: 'Wireless Headphones',
    price: 79.99,
    oldPrice: 129.99,
    image: 'https://via.placeholder.com/300',
    images: [
      'https://via.placeholder.com/600',
      'https://via.placeholder.com/600'
    ],
    description: 'Premium wireless headphones with noise cancellation.',
    category: 'Electronics',
    stock: 60,
    brand: 'Sony',
    rating: 8.5,
    reviews: 189,
    sold: 400,
    features: ['Wireless', 'Noise Cancellation', 'Long Battery']
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    await Product.insertMany(products);
    console.log('Seeded products successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedProducts();

