# RecycLink Backend API

Backend API for the RecycLink intelligent waste management system with MongoDB integration.

## Features

- ✅ User Authentication (Login/Signup)
- ✅ JWT Token-based authentication
- ✅ Password hashing with bcrypt
- ✅ **MongoDB database integration**
- ✅ **Automatic fallback to in-memory storage**
- ✅ Sensor data endpoints
- ✅ Bin status monitoring
- ✅ Compartment control
- ✅ CORS enabled

## Installation

```bash
npm install
```

## MongoDB Setup

The backend supports MongoDB for persistent storage. See [MONGODB-SETUP.md](./MONGODB-SETUP.md) for detailed setup instructions.

**Quick Start:**
- **Local:** Install MongoDB and it will auto-connect to `mongodb://localhost:27017/recyclink`
- **Cloud:** Use MongoDB Atlas (free tier) and update `MONGODB_URI` in `.env`
- **No MongoDB?** The server automatically falls back to in-memory storage

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
CORS_ORIGIN=http://localhost:5173

# MongoDB (optional - falls back to in-memory if not available)
MONGODB_URI=mongodb://localhost:27017/recyclink
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/recyclink
```

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

## API Endpoints

### Authentication

#### POST `/api/auth/signup`
Create a new user account.

**Request:**
```json
{
  "username": "john",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Account created successfully!",
  "user": {
    "id": 1,
    "username": "john",
    "email": "john@example.com"
  },
  "token": "jwt-token-here"
}
```

#### POST `/api/auth/login`
Login with existing account.

**Request:**
```json
{
  "username": "john",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful!",
  "user": {
    "id": 1,
    "username": "john",
    "email": "john@example.com"
  },
  "token": "jwt-token-here"
}
```

### Sensors

#### GET `/api/sensors`
Get current sensor readings.

**Response:**
```json
{
  "temperature": 25.5,
  "humidity": 60.2,
  "gasLevel": 450.8
}
```

#### GET `/api/status`
Get bin status.

**Response:**
```json
{
  "isOccupied": false,
  "recyclableLid": "closed",
  "nonRecyclableLid": "open",
  "activeUser": null
}
```

#### POST `/api/control`
Control compartment.

**Request:**
```json
{
  "compartment": "recyclable",
  "action": "open"
}
```

**Response:**
```json
{
  "success": true,
  "message": "recyclable compartment opened successfully",
  "compartment": "recyclable",
  "action": "open",
  "timestamp": "2025-11-04T10:30:00.000Z"
}
```

### Health Check

#### GET `/api/health`
Check if the server is running.

**Response:**
```json
{
  "status": "ok",
  "message": "RecycLink API is running",
  "timestamp": "2025-11-04T10:30:00.000Z"
}
```

## Technology Stack

- **Express.js** - Web framework
- **MongoDB** - Database (with Mongoose ODM)
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Database Schema

### User Model
```javascript
{
  username: String (unique, indexed),
  email: String (unique, indexed),
  password: String (hashed),
  createdAt: Date,
  lastLogin: Date,
  timestamps: true
}
```

## Notes

- **MongoDB is optional** - Server automatically falls back to in-memory storage if MongoDB is not available
- User data persists in MongoDB when connected
- For production, use MongoDB Atlas or a proper database hosting service
- Change the JWT_SECRET in production
- Implement rate limiting for authentication endpoints
- Add input validation and sanitization

## MongoDB Connection Status

When starting the server, you'll see one of these messages:

**With MongoDB:**
```
✅ MongoDB Connected: localhost
📦 Database: recyclink
```

**Without MongoDB:**
```
⚠️  Running without database - using in-memory storage
💡 To use MongoDB: See MONGODB-SETUP.md
```
