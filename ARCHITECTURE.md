# 🏗️ MERN Stack Architecture Diagram

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                     http://localhost:3000                        │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ HTTP Requests
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      REACT FRONTEND                              │
│  ┌────────────┐  ┌─────────────┐  ┌──────────────┐            │
│  │   Pages    │  │  Components │  │   Contexts   │            │
│  │            │  │             │  │              │            │
│  │ - Home     │  │ - Navbar    │  │ - Auth       │            │
│  │ - Login    │  │ - Workout   │  │ - Workouts   │            │
│  │ - Signup   │  │   Details   │  │              │            │
│  │            │  │ - Workout   │  └──────────────┘            │
│  │            │  │   Form      │                               │
│  └────────────┘  └─────────────┘                               │
│                                                                  │
│  Custom Hooks: useLogin, useLogout, useSignup, useWorkouts     │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ Proxy: localhost:4000
                                │ JWT Token in Headers
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXPRESS.JS BACKEND                            │
│                   http://localhost:4000                          │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    MIDDLEWARE                             │  │
│  │  - express.json() - Parse JSON bodies                    │  │
│  │  - requireAuth    - Verify JWT tokens                    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────┐         ┌──────────────────┐            │
│  │     ROUTES       │         │   CONTROLLERS     │            │
│  │                  │         │                   │            │
│  │ /api/user        │────────▶│ userController    │            │
│  │  - POST /login   │         │  - loginUser      │            │
│  │  - POST /signup  │         │  - signupUser     │            │
│  │                  │         │                   │            │
│  │ /api/workouts    │────────▶│ workoutController │            │
│  │  - GET /         │         │  - getWorkouts    │            │
│  │  - POST /        │         │  - createWorkout  │            │
│  │  - DELETE /:id   │         │  - deleteWorkout  │            │
│  │  - PATCH /:id    │         │  - updateWorkout  │            │
│  └──────────────────┘         └──────────────────┘            │
│                                        │                         │
│                                        ▼                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                      MODELS                               │  │
│  │                                                           │  │
│  │  userModel.js                workoutModel.js             │  │
│  │  ┌──────────────┐             ┌──────────────┐          │  │
│  │  │ Schema:      │             │ Schema:      │          │  │
│  │  │ - email      │             │ - title      │          │  │
│  │  │ - password   │             │ - load       │          │  │
│  │  │              │             │ - reps       │          │  │
│  │  │ Methods:     │             │ - user_id    │          │  │
│  │  │ - signup()   │             │ - timestamps │          │  │
│  │  │ - login()    │             │              │          │  │
│  │  └──────────────┘             └──────────────┘          │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ Mongoose ODM
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                       MONGODB ATLAS                              │
│                    (Cloud Database)                              │
│                                                                  │
│  Database: workoutdb                                            │
│                                                                  │
│  Collections:                                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  users                                                  │    │
│  │  ┌─────────────────────────────────────────────────┐   │    │
│  │  │ { _id, email, password (hashed), createdAt }    │   │    │
│  │  └─────────────────────────────────────────────────┘   │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  workouts                                               │    │
│  │  ┌─────────────────────────────────────────────────┐   │    │
│  │  │ { _id, title, load, reps, user_id, createdAt }  │   │    │
│  │  └─────────────────────────────────────────────────┘   │    │
│  └────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Request Flow Examples

### 1. User Signup Flow

```
┌──────────┐                ┌──────────┐                ┌──────────┐
│  React   │                │ Express  │                │ MongoDB  │
│ (Signup) │                │ Backend  │                │  Atlas   │
└────┬─────┘                └────┬─────┘                └────┬─────┘
     │                           │                           │
     │ POST /api/user/signup     │                           │
     │ { email, password }       │                           │
     │──────────────────────────▶│                           │
     │                           │                           │
     │                           │ Validate email format     │
     │                           │ Check password strength   │
     │                           │                           │
     │                           │ Hash password (bcrypt)    │
     │                           │                           │
     │                           │ Create user in DB         │
     │                           │──────────────────────────▶│
     │                           │                           │
     │                           │ User document created     │
     │                           │◀──────────────────────────│
     │                           │                           │
     │                           │ Generate JWT token        │
     │                           │ (includes user _id)       │
     │                           │                           │
     │ 200 OK                    │                           │
     │ { email, token }          │                           │
     │◀──────────────────────────│                           │
     │                           │                           │
     │ Store in localStorage     │                           │
     │ Update AuthContext        │                           │
     │ Redirect to Home          │                           │
     │                           │                           │
```

### 2. Create Workout Flow

```
┌──────────┐                ┌──────────┐                ┌──────────┐
│  React   │                │ Express  │                │ MongoDB  │
│ (Home)   │                │ Backend  │                │  Atlas   │
└────┬─────┘                └────┬─────┘                └────┬─────┘
     │                           │                           │
     │ POST /api/workouts        │                           │
     │ Headers: Authorization    │                           │
     │ Body: {title,load,reps}   │                           │
     │──────────────────────────▶│                           │
     │                           │                           │
     │                           │ requireAuth middleware    │
     │                           │ - Extract JWT token       │
     │                           │ - Verify with SECRET      │
     │                           │ - Get user_id from token  │
     │                           │                           │
     │                           │ Validate fields           │
     │                           │ (check not empty)         │
     │                           │                           │
     │                           │ Create workout            │
     │                           │ - Add user_id             │
     │                           │ - Add timestamps          │
     │                           │──────────────────────────▶│
     │                           │                           │
     │                           │ Workout saved             │
     │                           │◀──────────────────────────│
     │                           │                           │
     │ 200 OK                    │                           │
     │ { workout object }        │                           │
     │◀──────────────────────────│                           │
     │                           │                           │
     │ Dispatch CREATE_WORKOUT   │                           │
     │ Update WorkoutContext     │                           │
     │ Re-render component       │                           │
     │ Show new workout in list  │                           │
     │                           │                           │
```

### 3. Get Workouts Flow (Protected)

```
┌──────────┐                ┌──────────┐                ┌──────────┐
│  React   │                │ Express  │                │ MongoDB  │
│ (Home)   │                │ Backend  │                │  Atlas   │
└────┬─────┘                └────┬─────┘                └────┬─────┘
     │                           │                           │
     │ GET /api/workouts         │                           │
     │ Headers: Authorization:   │                           │
     │ Bearer <jwt_token>        │                           │
     │──────────────────────────▶│                           │
     │                           │                           │
     │                           │ requireAuth middleware    │
     │                           │ - Parse "Bearer token"    │
     │                           │ - jwt.verify(token)       │
     │                           │ - Extract user._id        │
     │                           │ - Attach to req.user      │
     │                           │                           │
     │                           │ Find workouts             │
     │                           │ WHERE user_id = req.user  │
     │                           │ SORT BY createdAt DESC    │
     │                           │──────────────────────────▶│
     │                           │                           │
     │                           │ Array of workouts         │
     │                           │◀──────────────────────────│
     │                           │                           │
     │ 200 OK                    │                           │
     │ [ workout1, workout2 ]    │                           │
     │◀──────────────────────────│                           │
     │                           │                           │
     │ Dispatch SET_WORKOUTS     │                           │
     │ Map over workouts array   │                           │
     │ Render WorkoutDetails     │                           │
     │ for each workout          │                           │
     │                           │                           │
```

---

## Authentication Flow Detail

### JWT Token Structure

```
Header: { alg: "HS256", typ: "JWT" }
Payload: { _id: "user_mongodb_id", iat: 1234567890, exp: 1234827890 }
Signature: HMACSHA256(base64(header) + "." + base64(payload), SECRET)
```

### Token Lifecycle

```
1. Signup/Login ───▶ Server generates JWT ───▶ Client stores in:
                                                 - localStorage
                                                 - AuthContext

2. Every API request ───▶ Client sends: Authorization: Bearer <token>

3. Server middleware ───▶ jwt.verify(token, SECRET) ───▶ Extract user_id

4. Controller uses ───▶ req.user._id ───▶ Query database

5. Logout ───▶ Client removes token from localStorage & context
```

---

## State Management Flow (Context API)

### AuthContext Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    AuthContext                               │
│                                                              │
│  State: { user: { email, token } | null }                   │
│                                                              │
│  Actions:                                                    │
│  - LOGIN  → Set user object, save to localStorage           │
│  - LOGOUT → Clear user, remove from localStorage            │
│                                                              │
│  Used by:                                                    │
│  - Navbar (display email, logout button)                    │
│  - Home (protect route, pass token to API)                  │
│  - WorkoutForm (pass token to API)                          │
│  - App.js (route protection)                                │
└─────────────────────────────────────────────────────────────┘
```

### WorkoutContext Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   WorkoutContext                             │
│                                                              │
│  State: { workouts: [] | null }                             │
│                                                              │
│  Actions:                                                    │
│  - SET_WORKOUTS    → Replace entire array (on fetch)        │
│  - CREATE_WORKOUT  → Prepend new workout to array           │
│  - DELETE_WORKOUT  → Filter out deleted workout             │
│                                                              │
│  Used by:                                                    │
│  - Home (fetch and display all workouts)                    │
│  - WorkoutDetails (delete workout)                          │
│  - WorkoutForm (create workout)                             │
└─────────────────────────────────────────────────────────────┘
```

---

## File Dependencies Map

```
server.js
  ├── routes/workouts.js
  │     ├── middleware/requireAuth.js
  │     │     └── models/userModel.js
  │     └── controllers/workoutController.js
  │           └── models/workoutModel.js
  │
  └── routes/user.js
        └── controllers/userController.js
              └── models/userModel.js

App.js
  ├── context/AuthContext.js
  ├── context/WorkoutContext.js
  ├── components/Navbar.js
  │     ├── hooks/useAuthContext.js
  │     └── hooks/useLogout.js
  │
  └── pages/
        ├── Home.js
        │   ├── hooks/useAuthContext.js
        │   ├── hooks/useWorkoutsContext.js
        │   ├── components/WorkoutDetails.js
        │   └── components/WorkoutForm.js
        │
        ├── Login.js
        │   ├── hooks/useAuthContext.js
        │   └── hooks/useLogin.js
        │
        └── Signup.js
            ├── hooks/useAuthContext.js
            └── hooks/useSignup.js
```

---

## Security Layers

```
┌────────────────────────────────────────────────────────────┐
│  Layer 1: Password Security                                │
│  - validator.isStrongPassword() on signup                  │
│  - bcrypt.hash() with 10 salt rounds                       │
│  - Never store plain text passwords                        │
└────────────────────────────────────────────────────────────┘
                         │
                         ▼
┌────────────────────────────────────────────────────────────┐
│  Layer 2: JWT Authentication                               │
│  - Token generated with SECRET key                         │
│  - Token expires in 3 days                                 │
│  - Token includes only user _id (no sensitive data)        │
└────────────────────────────────────────────────────────────┘
                         │
                         ▼
┌────────────────────────────────────────────────────────────┐
│  Layer 3: Authorization Middleware                         │
│  - requireAuth verifies token on every request             │
│  - Extracts user_id from verified token                    │
│  - Rejects requests with invalid/missing tokens            │
└────────────────────────────────────────────────────────────┘
                         │
                         ▼
┌────────────────────────────────────────────────────────────┐
│  Layer 4: User-Specific Data                               │
│  - Workouts filtered by user_id                            │
│  - Users can only access their own data                    │
│  - Database queries include user_id filter                 │
└────────────────────────────────────────────────────────────┘
```

---

## Technology Stack Detail

```
┌─────────────────────────────────────────────────────────────┐
│                     TECHNOLOGY STACK                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Frontend (React)                                           │
│  ├── react: ^18.1.0          Component library             │
│  ├── react-router-dom: ^6.3  Client-side routing           │
│  ├── date-fns: ^2.28         Date formatting               │
│  └── react-scripts: 5.0.1    Build tooling                 │
│                                                              │
│  Backend (Node.js + Express)                                │
│  ├── express: ^4.18.1        Web framework                  │
│  ├── mongoose: ^6.3.6        MongoDB ODM                    │
│  ├── bcrypt: ^5.0.1          Password hashing              │
│  ├── jsonwebtoken: ^8.5.1    JWT authentication            │
│  ├── validator: ^13.7.0      Input validation              │
│  └── dotenv: ^16.0.1         Environment variables         │
│                                                              │
│  Database                                                    │
│  └── MongoDB Atlas           Cloud NoSQL database           │
│                                                              │
│  Development Tools                                           │
│  ├── nodemon                 Auto-restart server            │
│  └── VS Code                 Code editor                    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

This architecture follows the **MVC pattern** (Model-View-Controller):
- **Models:** userModel.js, workoutModel.js
- **Views:** React components (pages, components)
- **Controllers:** userController.js, workoutController.js

It implements **REST API** principles:
- GET: Retrieve data
- POST: Create data
- DELETE: Remove data
- PATCH: Update data

And uses **JWT for stateless authentication**:
- No sessions stored on server
- Token contains all needed info
- Scalable for distributed systems
