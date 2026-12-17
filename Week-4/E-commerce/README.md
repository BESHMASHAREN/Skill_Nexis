
# ShopEase – E-Commerce Web Application

## About
ShopEase is a full-stack e-commerce web application that allows customers to browse products, manage their shopping cart, place orders, and track order status. Admins can manage products and customer orders.

## Technologies Used

### Frontend
- React.js
- Vite
- Axios
- React Router
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Features

### Customer
- User registration and login
- Browse and search products
- View product details
- Add products to cart
- Update cart quantities
- Mock checkout
- Place orders
- Track order status

### Admin
- Admin dashboard
- View total products and orders
- Add products
- Edit products
- Delete products
- View customer orders
- Update order status

## Project Structure

```text
E-commerce/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/BESHMASHAREN/Skill_Nexis.git
```

### 2. Backend Setup

```bash
cd Week-4/E-commerce/backend
npm install
```

Create a `.env` file in the backend folder with your own configuration:

```env
PORT=5006
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Week-4/E-commerce/frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Important Notes
- Checkout uses a mock order flow; no real payment processing is included.
- Never upload your `.env` file or private credentials to GitHub.

## Learning Outcomes
- Full-stack application development
- REST API development
- MongoDB database integration
- JWT-based authentication
- Role-based authorization
- React frontend development
- E-commerce cart and order management

## Developer
**Beshma Sharen**

GitHub: [BESHMASHAREN](https://github.com/BESHMASHAREN)
