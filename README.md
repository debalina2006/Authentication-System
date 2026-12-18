
# Authentication System

A Full Stack Authentication System developed using React.js, Node.js, Express.js and MongoDB.

## Project Overview

This project provides a secure user authentication system where users can register, log in, access a protected dashboard and log out.

## Features

- User Registration
- User Login
- Password Hashing using bcryptjs
- JWT (JSON Web Token) Authentication
- Protected Dashboard
- Logout Functionality
- Duplicate Email Validation
- Invalid Login Error Handling
- MongoDB Database Integration

## Technologies Used

### Frontend
- React.js
- Vite
- Axios
- React Router DOM
- HTML
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- CORS

## Project Structure

```text
Authentication System/
│
├── client/
│   └── src/
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   └── Dashboard.jsx
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── dashboardRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── server.js
│   └── .env
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |
| GET | /api/dashboard | Access protected dashboard |

## Security Features

- Passwords are hashed using bcryptjs before storing in MongoDB.
- JWT is used to authenticate users.
- Protected routes prevent unauthorized dashboard access.
- Environment variables are used to store sensitive configuration.

## Testing

The following functionalities have been tested:

- Successful user registration
- Successful login
- Password hashing verification
- Invalid password handling
- Duplicate email validation
- Protected dashboard access
- Logout functionality

## Author

**Debalina Roy**

## Project Type

Full Stack Web Development Project
