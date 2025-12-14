# 🚀 Quick Start Guide - MERN Workout Tracker

## ⚠️ Important: Fix MongoDB Connection First!

Your MongoDB connection string in `backend/.env` needs to be updated with the correct password.

### Step 1: Update MongoDB Connection

1. Open `backend/.env`
2. Replace `<db_password>` with your actual MongoDB Atlas password:

```env
MONGO_URI=mongodb+srv://Riritashi:YOUR_ACTUAL_PASSWORD@nosql.w77gkqu.mongodb.net/workoutdb?retryWrites=true&w=majority&appName=NoSQL
```

**To get your password:**
- Go to MongoDB Atlas (mongodb.com/cloud/atlas)
- Sign in
- Go to Database Access
- Reset password if needed
- Copy the new password

---

## 🎯 Running the Application (2 Terminals)

### Terminal 1: Start Backend

```powershell
cd c:\Users\admin\Documents\Codes\NoSQL\backend
npm run dev
```

**Expected output:**
```
[nodemon] starting `node server.js`
connected to db & listening on port 4000
```

### Terminal 2: Start Frontend

```powershell
cd c:\Users\admin\Documents\Codes\NoSQL\frontend
npm start
```

**Expected output:**
```
Compiled successfully!
Local: http://localhost:3000
```

---

## 📱 Using the Application

### 1. First Time Setup

1. Open browser: `http://localhost:3000`
2. Click **"Signup"**
3. Enter email: `test@example.com`
4. Enter strong password: `Test123!@#`
5. Click **"Sign up"**

### 2. Create Your First Workout

1. After signup, you'll see the home page
2. Fill in the form on the right:
   - **Exercise Title:** Bench Press
   - **Load (kg):** 80
   - **Reps:** 10
3. Click **"Add Workout"**
4. Your workout appears on the left!

### 3. Manage Workouts

- **View:** All workouts display on the left side
- **Delete:** Click the trash icon on any workout
- **Logout:** Click "Log out" in the top right

---

## 🔧 Troubleshooting

### Backend won't start (MongoDB error)

**Problem:** `Error: querySrv ENOTFOUND`

**Solution:**
1. Check `backend/.env` has correct password
2. Check MongoDB Atlas IP whitelist:
   - Go to Network Access
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

### Frontend can't connect to backend

**Problem:** `Failed to fetch` errors

**Solution:**
1. Make sure backend is running on port 4000
2. Check `frontend/package.json` has:
   ```json
   "proxy": "http://localhost:4000"
   ```

### Port 4000 already in use

**Solution:**
```powershell
# Find process using port 4000
netstat -ano | findstr :4000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

### Password validation fails

**Password must have:**
- At least 8 characters
- 1 lowercase letter
- 1 uppercase letter
- 1 number
- 1 special character

**Example good passwords:**
- `Test123!@#`
- `SecurePass99!`
- `MyWorkout2024$`

---

## 📊 Testing Checklist

Once both servers are running:

- [ ] Can access http://localhost:3000
- [ ] Can signup with new email
- [ ] Can login with created account
- [ ] Can create workout
- [ ] Can see workout in list
- [ ] Can delete workout
- [ ] Can logout
- [ ] After logout, redirects to login
- [ ] After refresh, still logged in

---

## 🎨 What You Should See

### Login Page
```
┌─────────────────────────┐
│  Workout Buddy          │
│           Login│Signup  │
├─────────────────────────┤
│                         │
│    Log In               │
│                         │
│    Email address:       │
│    [____________]       │
│                         │
│    Password:            │
│    [____________]       │
│                         │
│    [  Log in  ]         │
│                         │
└─────────────────────────┘
```

### Home Page (After Login)
```
┌────────────────────────────────────────────┐
│  Workout Buddy          user@email.com [Log out] │
├────────────────────────────────────────────┤
│                                            │
│  ┌─────────────────┐    ┌──────────────┐ │
│  │ Bench Press     │    │ Add Workout  │ │
│  │ Load: 80 kg     │    │              │ │
│  │ Reps: 10        │    │ Title:       │ │
│  │ 2 mins ago  [×] │    │ [_________]  │ │
│  └─────────────────┘    │              │ │
│                         │ Load:        │ │
│  ┌─────────────────┐    │ [_________]  │ │
│  │ Squats          │    │              │ │
│  │ Load: 100 kg    │    │ Reps:        │ │
│  │ Reps: 8         │    │ [_________]  │ │
│  │ 5 mins ago  [×] │    │              │ │
│  └─────────────────┘    │ [Add Workout]│ │
│                         └──────────────┘ │
└────────────────────────────────────────────┘
```

---

## 🗂️ Project Structure Summary

```
NoSQL/
├── backend/           ← Node.js + Express API
│   ├── .env          ← MongoDB connection (FIX THIS FIRST!)
│   ├── server.js     ← Entry point
│   ├── models/       ← Database schemas
│   ├── controllers/  ← Business logic
│   ├── routes/       ← API endpoints
│   └── middleware/   ← JWT authentication
│
├── frontend/         ← React UI
│   ├── src/
│   │   ├── pages/    ← Home, Login, Signup
│   │   ├── components/ ← Navbar, Forms
│   │   ├── context/  ← State management
│   │   └── hooks/    ← Custom React hooks
│   └── package.json  ← Has proxy to backend
│
├── BUILD_GUIDE.md    ← Detailed documentation
└── QUICK_START.md    ← This file!
```

---

## 🎓 Learning Path

### Beginner (You are here!)
1. ✅ Install dependencies
2. ✅ Fix MongoDB connection
3. ✅ Run backend and frontend
4. ✅ Test basic features

### Intermediate
1. Read `BUILD_GUIDE.md` for deep understanding
2. Modify the workout schema (add duration field)
3. Create an "Edit" feature for workouts
4. Add search/filter functionality

### Advanced
1. Add pagination for workouts
2. Create workout statistics/charts
3. Implement password reset via email
4. Deploy to production (Render + Vercel)

---

## 📚 Key Files to Understand

1. **Backend Entry:** `backend/server.js`
   - Connects to MongoDB
   - Sets up Express routes
   - Starts server

2. **Authentication:** `backend/middleware/requireAuth.js`
   - Verifies JWT tokens
   - Protects routes

3. **Frontend Entry:** `frontend/src/index.js`
   - Wraps app in contexts
   - Renders to DOM

4. **Main App:** `frontend/src/App.js`
   - Defines routes
   - Protects pages based on auth

---

## 💡 Pro Tips

1. **Keep both terminals open** - You need both backend and frontend running
2. **Check console for errors** - Press F12 in browser
3. **MongoDB Atlas free tier** - Enough for learning and small projects
4. **Use strong passwords** - The validator is strict for security
5. **LocalStorage** - Login persists across page refreshes

---

## 🆘 Still Having Issues?

### Check these in order:

1. **Node.js installed?**
   ```powershell
   node --version  # Should show v14 or higher
   ```

2. **Dependencies installed?**
   ```powershell
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

3. **MongoDB connection string correct?**
   - Open `backend/.env`
   - Password should NOT have `<` or `>`
   - Database name specified

4. **Both servers running?**
   - Backend: Terminal 1 showing "connected to db"
   - Frontend: Terminal 2 showing "Compiled successfully"

5. **Firewall blocking?**
   - Allow Node.js through Windows Firewall
   - Check antivirus settings

---

## 🎉 Success Criteria

You've successfully set up the app when:

✅ Backend shows: `connected to db & listening on port 4000`
✅ Frontend opens browser automatically to `http://localhost:3000`
✅ You can signup, login, create, and delete workouts
✅ Data persists after page refresh
✅ No errors in browser console (F12)

---

## 📞 Next Steps

Once everything works:

1. **Read the full guide:** `BUILD_GUIDE.md`
2. **Experiment:** Change colors, add fields, modify features
3. **Learn:** Understand how JWT authentication works
4. **Build:** Add your own features (edit, search, stats)
5. **Deploy:** Put it online for others to use

---

**You're ready to go! 🚀**

Start with fixing the MongoDB connection in `backend/.env`, then run both servers.

Good luck with your MERN stack journey!
