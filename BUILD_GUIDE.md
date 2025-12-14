# MERN Stack Workout Tracker - Complete Build Guide

## 📚 Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Architecture](#architecture)
4. [Database Schema](#database-schema)
5. [API Endpoints](#api-endpoints)
6. [Setup Instructions](#setup-instructions)
7. [Running the Application](#running-the-application)
8. [Code Explanation](#code-explanation)
9. [Testing Guide](#testing-guide)
10. [Deployment](#deployment)

---

## 📋 Project Overview

This is a full-stack workout tracking application that allows users to:
- **Register** with email and password
- **Login** with JWT authentication
- **Create** workout entries (title, load/weight, reps)
- **View** all their workouts (user-specific)
- **Delete** workouts
- **Secure** - users can only access their own data

---

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **bcrypt** - Password hashing
- **jsonwebtoken (JWT)** - Authentication tokens
- **validator** - Email and password validation
- **dotenv** - Environment variables

### Frontend
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Context API** - State management
- **Fetch API** - HTTP requests
- **date-fns** - Date formatting

---

## 🏗️ Architecture

### Project Structure
```
NoSQL/
├── backend/
│   ├── server.js                 # Entry point
│   ├── .env                      # Environment variables
│   ├── models/
│   │   ├── userModel.js         # User schema & auth methods
│   │   └── workoutModel.js      # Workout schema
│   ├── controllers/
│   │   ├── userController.js    # Login/signup logic
│   │   └── workoutController.js # CRUD operations
│   ├── routes/
│   │   ├── user.js              # Auth routes
│   │   └── workouts.js          # Workout routes
│   └── middleware/
│       └── requireAuth.js       # JWT verification
│
└── frontend/
    ├── public/
    │   └── index.html           # HTML template
    └── src/
        ├── App.js               # Main app component
        ├── index.js             # React entry point
        ├── index.css            # Global styles
        ├── pages/
        │   ├── Home.js          # Workout list page
        │   ├── Login.js         # Login page
        │   └── Signup.js        # Signup page
        ├── components/
        │   ├── Navbar.js        # Navigation bar
        │   ├── WorkoutDetails.js # Single workout card
        │   └── WorkoutForm.js   # Create workout form
        ├── context/
        │   ├── AuthContext.js   # User authentication state
        │   └── WorkoutContext.js # Workout state
        └── hooks/
            ├── useAuthContext.js
            ├── useWorkoutsContext.js
            ├── useLogin.js
            ├── useLogout.js
            └── useSignup.js
```

### Data Flow
1. **User Authentication Flow:**
   ```
   Login/Signup → API Request → User Controller → User Model
   → JWT Token Created → Stored in AuthContext → Used in Headers
   ```

2. **Workout CRUD Flow:**
   ```
   User Action → Component → API Request (with JWT) → requireAuth Middleware
   → Workout Controller → Workout Model → MongoDB → Response
   → Context Update → UI Re-render
   ```

---

## 🗄️ Database Schema

### User Model
```javascript
{
  email: String (required, unique, validated)
  password: String (required, hashed with bcrypt)
  createdAt: Timestamp (auto)
  updatedAt: Timestamp (auto)
}
```

### Workout Model
```javascript
{
  title: String (required)         // e.g., "Bench Press"
  load: Number (required)          // Weight in kg
  reps: Number (required)          // Number of repetitions
  user_id: String (required)       // Owner's user ID
  createdAt: Timestamp (auto)
  updatedAt: Timestamp (auto)
}
```

---

## 🔌 API Endpoints

### Authentication Routes (`/api/user`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/user/login` | Login user | No |
| POST | `/api/user/signup` | Register new user | No |

**Login/Signup Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "email": "user@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Workout Routes (`/api/workouts`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/workouts` | Get all user's workouts | Yes |
| GET | `/api/workouts/:id` | Get single workout | Yes |
| POST | `/api/workouts` | Create new workout | Yes |
| DELETE | `/api/workouts/:id` | Delete workout | Yes |
| PATCH | `/api/workouts/:id` | Update workout | Yes |

**Create Workout Request:**
```json
{
  "title": "Squats",
  "load": 100,
  "reps": 10
}
```

**Authentication Header Required:**
```
Authorization: Bearer <your_jwt_token>
```

---

## ⚙️ Setup Instructions

### 1. Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (free tier)
- Git
- VS Code (recommended)

### 2. MongoDB Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Create a database user with password

### 3. Environment Configuration

Update `backend/.env`:
```env
PORT=4000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority
SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
```

**Important:** Replace:
- `<username>` with your MongoDB username
- `<password>` with your database password
- `<dbname>` with your database name (e.g., "workoutdb")
- `SECRET` with a long random string

### 4. Install Dependencies

Already completed! But if needed:
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

---

## 🚀 Running the Application

### Development Mode (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:4000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
React app runs on `http://localhost:3000`

### Production Mode

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
# Then serve the build folder with a static server
```

---

## 📖 Code Explanation

### Backend Deep Dive

#### 1. server.js (Entry Point)
```javascript
// Loads environment variables from .env file
require('dotenv').config()

// Creates Express application
const app = express()

// Parses JSON request bodies
app.use(express.json())

// Connects to MongoDB
mongoose.connect(process.env.MONGO_URI)

// Starts server on port 4000
app.listen(process.env.PORT)
```

#### 2. Models

**userModel.js:**
- Defines user schema with email and password
- `signup()` static method:
  - Validates email format
  - Checks password strength
  - Hashes password with bcrypt (10 salt rounds)
  - Creates user in database
- `login()` static method:
  - Finds user by email
  - Compares password with hashed version

**workoutModel.js:**
- Simple schema with title, load, reps, user_id
- Timestamps automatically added

#### 3. Controllers

**userController.js:**
- `loginUser()`: Calls User.login(), creates JWT token
- `signupUser()`: Calls User.signup(), creates JWT token
- JWT expires in 3 days
- Token includes user's `_id`

**workoutController.js:**
- `getWorkouts()`: Finds workouts by user_id, sorted by newest
- `createWorkout()`: Validates fields, creates workout with user_id
- `deleteWorkout()`: Validates ObjectId, deletes workout
- `updateWorkout()`: Validates ObjectId, updates workout fields

#### 4. Middleware

**requireAuth.js:**
```javascript
// Verifies JWT token from Authorization header
// Extracts user from token
// Attaches user to req.user
// If invalid, returns 401 Unauthorized
```

#### 5. Routes

**user.js:**
```javascript
router.post('/login', loginUser)
router.post('/signup', signupUser)
```

**workouts.js:**
```javascript
// All routes protected by requireAuth middleware
router.get('/', getWorkouts)
router.post('/', createWorkout)
router.delete('/:id', deleteWorkout)
// etc.
```

### Frontend Deep Dive

#### 1. Context API (State Management)

**AuthContext.js:**
- Stores user object (email and token)
- Provides login/logout functions
- Persists to localStorage
- Initializes from localStorage on mount

**WorkoutContext.js:**
- Stores array of workouts
- Reducer handles:
  - `SET_WORKOUTS`: Replace all workouts
  - `CREATE_WORKOUT`: Add new workout
  - `DELETE_WORKOUT`: Remove workout

#### 2. Custom Hooks

**useLogin.js:**
```javascript
// Handles login logic
// POSTs to /api/user/login
// Updates AuthContext with response
// Stores in localStorage
```

**useSignup.js:**
```javascript
// Handles signup logic
// POSTs to /api/user/signup
// Similar to useLogin
```

**useLogout.js:**
```javascript
// Clears user from context
// Removes from localStorage
// Clears workout state
```

#### 3. Components

**Navbar.js:**
- Shows email and logout button if logged in
- Shows login/signup links if not logged in

**WorkoutDetails.js:**
- Displays single workout card
- Delete button calls DELETE endpoint
- Shows "time ago" with date-fns

**WorkoutForm.js:**
- Controlled inputs for title, load, reps
- POSTs to /api/workouts on submit
- Highlights empty fields in red
- Clears form on success

#### 4. Pages

**Home.js:**
- Fetches workouts on mount
- Maps through workouts array
- Shows WorkoutForm sidebar

**Login.js / Signup.js:**
- Form with email and password inputs
- Uses useLogin/useSignup hooks
- Redirects to home on success

#### 5. Routing

**App.js:**
```javascript
// Protected routes with Navigate
<Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
<Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
```

---

## 🧪 Testing Guide

### Manual Testing Checklist

#### 1. Authentication
- [ ] Signup with valid email and strong password
- [ ] Signup fails with weak password
- [ ] Signup fails with duplicate email
- [ ] Login with correct credentials
- [ ] Login fails with wrong password
- [ ] Login fails with non-existent email
- [ ] Logout clears user data
- [ ] Token persists after page refresh

#### 2. Workouts
- [ ] Create workout with all fields filled
- [ ] Create fails with empty fields (shows red borders)
- [ ] View all created workouts
- [ ] Delete workout removes it from list
- [ ] Cannot access workouts when logged out
- [ ] User A cannot see User B's workouts

### API Testing with Thunder Client/Postman

#### 1. Signup
```
POST http://localhost:4000/api/user/signup
Content-Type: application/json

{
  "email": "test@test.com",
  "password": "Test123!@#"
}
```

#### 2. Create Workout (with token)
```
POST http://localhost:4000/api/workouts
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "title": "Deadlift",
  "load": 150,
  "reps": 5
}
```

---

## 🌐 Deployment

### Backend Deployment (Railway/Render)

1. Create account on Railway.app or Render.com
2. Create new project from GitHub repo
3. Set environment variables:
   - `PORT`
   - `MONGO_URI`
   - `SECRET`
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Create account on Vercel.com or Netlify.com
2. Import GitHub repo
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Add environment variable:
   - `REACT_APP_API_URL` = your backend URL
6. Update frontend fetch calls to use `process.env.REACT_APP_API_URL`
7. Deploy

### Important Notes
- Update CORS in backend to allow frontend domain
- Use HTTPS for production
- Update MongoDB IP whitelist (allow all: 0.0.0.0/0)

---

## 🔒 Security Best Practices Implemented

1. **Password Hashing:** bcrypt with salt rounds
2. **JWT Authentication:** Expiring tokens
3. **Input Validation:** Email and password strength checks
4. **Authorization:** Users can only access their own workouts
5. **Environment Variables:** Sensitive data in .env
6. **Mongoose Injection Protection:** Using Mongoose schemas

---

## 🐛 Common Issues & Solutions

### Issue: Cannot connect to MongoDB
**Solution:** 
- Check MONGO_URI in .env
- Verify database password
- Add IP to MongoDB Atlas whitelist

### Issue: JWT errors
**Solution:**
- Check SECRET in .env
- Verify token format in Authorization header
- Check token expiration

### Issue: CORS errors
**Solution:**
Add to server.js:
```javascript
const cors = require('cors')
app.use(cors())
```

### Issue: Port already in use
**Solution:**
```bash
# Windows
netstat -ano | findstr :4000
taskkill /PID <PID> /F

# Change PORT in .env
```

---

## 📚 Learning Resources

- **MongoDB:** [MongoDB University](https://university.mongodb.com/)
- **Express:** [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- **React:** [React Official Docs](https://react.dev/)
- **Node.js:** [Node.js Docs](https://nodejs.org/docs/latest/api/)
- **JWT:** [JWT.io](https://jwt.io/introduction)

---

## 🎯 Next Steps / Enhancements

1. **Add Update Functionality:** Edit existing workouts
2. **Pagination:** Load workouts in pages
3. **Search/Filter:** Find specific workouts
4. **Charts:** Visualize workout progress over time
5. **Profile Page:** User settings and stats
6. **Password Reset:** Email-based password recovery
7. **Social Features:** Share workouts, follow users
8. **Mobile App:** React Native version
9. **Workout Templates:** Pre-defined workout plans
10. **Exercise Library:** Database of exercises with images

---

## 📞 Support

If you encounter issues:
1. Check the console for error messages
2. Verify environment variables
3. Check MongoDB connection
4. Ensure all dependencies are installed
5. Review this guide's troubleshooting section

---

**Built with ❤️ using the MERN Stack**
