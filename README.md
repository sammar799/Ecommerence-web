# Ecommerce Full-Stack Web Application

A complete eCommerce web application built with React, Express.js, and MongoDB, featuring product listings, shopping cart, user authentication, and admin panel.

## Features

- **Frontend:**
  - Responsive design (mobile, tablet, desktop)
  - Product listing with filters and search
  - Product details page
  - Shopping cart with save for later
  - User authentication (login/register)
  - Admin panel for product management

- **Backend:**
  - RESTful API with Express.js
  - MongoDB database
  - JWT authentication
  - Protected routes
  - Cart management

## Tech Stack

- **Frontend:** React, Vite, TailwindCSS v4, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (JSON Web Tokens)

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Ecommerce-Web
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-secret-key-change-this-in-production
VITE_API_URL=http://localhost:5000/api
```

4. Seed the database (optional):
```bash
npm run seed
```

## Running the Application

### Development Mode

1. Start the backend server:
```bash
npm run server
```

2. In a new terminal, start the frontend:
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Project Structure

```
Ecommerce-Web/
├── src/
│   ├── components/       # Reusable React components
│   ├── pages/            # Page components
│   ├── context/          # React Context providers
│   ├── services/         # API service functions
│   └── ...
├── server/
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Express middleware
│   ├── config/           # Configuration files
│   └── index.js          # Server entry point
└── ...
```

## API Endpoints

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `GET /api/products/category/:category` - Get products by category
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove from cart
- `POST /api/cart/save/:itemId` - Save item for later
- `POST /api/cart/move/:itemId` - Move item to cart

## Deployment

### Option 1: Render

1. **Backend Deployment:**
   - Create a new Web Service on Render
   - Connect your GitHub repository
   - Set build command: `npm install`
   - Set start command: `node server/index.js`
   - Add environment variables:
     - `MONGODB_URI` (MongoDB Atlas connection string)
     - `JWT_SECRET`
     - `PORT` (optional, Render provides this)

2. **Frontend Deployment:**
   - Create a new Static Site on Render
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Add environment variable:
     - `VITE_API_URL` (your backend URL)

### Option 2: Vercel

1. **Frontend Deployment:**
   - Install Vercel CLI: `npm i -g vercel`
   - Run `vercel` in the project root
   - Add environment variable: `VITE_API_URL`

2. **Backend Deployment:**
   - Deploy to Render or Heroku (see Option 1 or 3)

### Option 3: Heroku

1. **Full-Stack Deployment:**
   - Install Heroku CLI
   - Create `Procfile`:
     ```
     web: node server/index.js
     ```
   - Run:
     ```bash
     heroku create
     heroku config:set MONGODB_URI=your-mongodb-uri
     heroku config:set JWT_SECRET=your-secret
     git push heroku main
     ```

### MongoDB Atlas Setup

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get connection string
4. Update `MONGODB_URI` in environment variables

## Creating Admin User

To create an admin user, you can either:

1. Use MongoDB Compass or MongoDB Shell:
```javascript
use ecommerce
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

2. Or modify the seed script to create an admin user

## Production Build

Build the frontend for production:
```bash
npm run build
```

The production build will be in the `dist` directory.

## License

This project is for educational purposes.

## Contributing

This is a project for learning purposes. Feel free to fork and modify as needed.
