# User Authentication API

## Description

A secure backend application that provides user registration, login, and authentication using Node.js, Express.js, MongoDB, bcrypt, and JSON Web Tokens (JWT).

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- Postman

## Features

- User registration
- User login
- Password hashing using bcrypt
- JWT token generation
- Protected routes
- Authentication verification
- Secure user data retrieval

## Project Structure

```text
User_Authentication_API/
│
├── config/
│   └── db.js
├── controllers/
│   └── authController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   └── User.js
├── routes/
│   └── authRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and generate JWT |
| GET | `/api/auth/profile` | Access protected user profile |

## Testing

All API endpoints were tested successfully using Postman.

1. Register a new user.
2. Login using registered credentials.
3. Receive a JWT authentication token.
4. Use the token to access the protected profile route.

## Installation and Setup

1. Clone or download this repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file and configure:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

4. Start the development server:

```bash
npm run dev
```

## Learning Outcomes

- Understand backend authentication.
- Implement password hashing using bcrypt.
- Generate and verify JWT tokens.
- Create protected API routes.
- Connect Node.js applications with MongoDB.

## Project Status

**Completed** – All authentication features were implemented and tested successfully using Postman.
