# 🛠️ Troubleshooting & Common Issues

## Table of Contents
1. [MongoDB Connection Issues](#mongodb-connection-issues)
2. [Backend Server Issues](#backend-server-issues)
3. [Frontend Issues](#frontend-issues)
4. [Authentication Issues](#authentication-issues)
5. [API Request Issues](#api-request-issues)
6. [Development Environment Issues](#development-environment-issues)

---

## MongoDB Connection Issues

### ❌ Error: `querySrv ENOTFOUND _mongodb._tcp...`

**Cause:** MongoDB connection string is incorrect or DNS can't resolve MongoDB Atlas server.

**Solutions:**

1. **Fix connection string in `backend/.env`:**
   ```env
   # WRONG - Has placeholder
   MONGO_URI=mongodb+srv://username:<db_password>@...
   
   # RIGHT - Actual password
   MONGO_URI=mongodb+srv://username:MyActualPass123@nosql.w77gkqu.mongodb.net/workoutdb?retryWrites=true&w=majority
   ```

2. **Get your actual connection string:**
   - Go to MongoDB Atlas
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the full string
   - Replace `<password>` with your database user password

3. **Special characters in password:**
   If your password has special characters, URL-encode them:
   - `@` → `%40`
   - `#` → `%23`
   - `$` → `%24`
   - `%` → `%25`

### ❌ Error: `MongooseServerSelectionError: Could not connect`

**Cause:** IP address not whitelisted in MongoDB Atlas.

**Solution:**

1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"
5. Wait 2-3 minutes for changes to propagate
6. Restart your backend server

### ❌ Error: `Authentication failed`

**Cause:** Wrong database username or password.

**Solution:**

1. Go to MongoDB Atlas → Database Access
2. Click "Edit" on your user
3. Click "Edit Password"
4. Set a new password (save it!)
5. Update `backend/.env` with new password
6. Restart backend server

---

## Backend Server Issues

### ❌ Error: `Port 4000 is already in use`

**Cause:** Another process is using port 4000.

**Solution 1 - Kill the process:**
```powershell
# Find what's using port 4000
netstat -ano | findstr :4000

# Output will show: TCP 0.0.0.0:4000 ... LISTENING 12345
# Kill it (replace 12345 with actual PID)
taskkill /PID 12345 /F
```

**Solution 2 - Change port:**
```env
# In backend/.env
PORT=5000  # Use a different port
```

Then update frontend proxy in `frontend/package.json`:
```json
"proxy": "http://localhost:5000"
```

### ❌ Error: `Cannot find module 'express'`

**Cause:** Dependencies not installed.

**Solution:**
```powershell
cd backend
npm install
```

### ❌ Error: `npm : File ... cannot be loaded because running scripts is disabled`

**Cause:** PowerShell execution policy restriction.

**Solution:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### ❌ Backend runs but immediately crashes

**Cause:** Usually a syntax error or missing environment variable.

**Solution:**

1. Check terminal output for error message
2. Verify `.env` file exists and has all required variables:
   ```env
   PORT=4000
   MONGO_URI=mongodb+srv://...
   SECRET=your_secret_key
   ```
3. Check for syntax errors in recent code changes
4. Add error logging:
   ```javascript
   mongoose.connect(process.env.MONGO_URI)
     .then(() => console.log('MongoDB connected!'))
     .catch((error) => console.log('MongoDB error:', error))
   ```

---

## Frontend Issues

### ❌ Error: `Failed to fetch` or `Network error`

**Cause:** Backend is not running or proxy not configured.

**Solution:**

1. **Check backend is running:**
   - Open http://localhost:4000 in browser
   - Should see "Cannot GET /" (means server is running)
   
2. **Verify proxy in `frontend/package.json`:**
   ```json
   {
     "proxy": "http://localhost:4000",
     "name": "frontend",
     ...
   }
   ```

3. **Restart frontend after adding proxy:**
   ```powershell
   cd frontend
   # Stop with Ctrl+C
   npm start
   ```

### ❌ Error: `Cannot find module 'react-router-dom'`

**Cause:** Dependencies not installed.

**Solution:**
```powershell
cd frontend
npm install
```

### ❌ Blank page / White screen

**Cause:** JavaScript error in React code.

**Solution:**

1. Open browser console (F12)
2. Look for red error messages
3. Common causes:
   - Missing import statement
   - Typo in component name
   - Missing return statement in component
   - Unclosed JSX tags

4. Check React DevTools for component errors

### ❌ Changes not showing up

**Cause:** Browser cache or dev server not detecting changes.

**Solution:**

1. **Hard refresh browser:**
   - Chrome/Edge: Ctrl + Shift + R
   - Firefox: Ctrl + F5

2. **Restart dev server:**
   ```powershell
   # Press Ctrl+C to stop
   npm start
   ```

3. **Clear browser cache:**
   - Open browser settings
   - Clear browsing data
   - Select "Cached images and files"

---

## Authentication Issues

### ❌ Error: `Password not strong enough`

**Cause:** Password doesn't meet validation requirements.

**Requirements:**
- Minimum 8 characters
- At least 1 lowercase letter (a-z)
- At least 1 uppercase letter (A-Z)
- At least 1 number (0-9)
- At least 1 special character (!@#$%^&*)

**Valid examples:**
```
Test123!@#
SecurePass99!
MyWorkout2024$
```

**Invalid examples:**
```
test123      ❌ No uppercase or special char
Test123      ❌ No special character
test!@#      ❌ No uppercase or number
```

### ❌ Error: `Email not valid`

**Cause:** Email format is incorrect.

**Solution:**
```
Valid:   user@example.com
Valid:   test.user@email.co.uk
Invalid: user@email
Invalid: user.email.com
Invalid: @example.com
```

### ❌ Error: `Email already in use`

**Cause:** Account with this email already exists.

**Solution:**

1. Try logging in instead of signing up
2. Use a different email address
3. Or manually delete user from MongoDB:
   - Go to MongoDB Atlas
   - Browse Collections
   - Find `users` collection
   - Delete the user document
   - Try signup again

### ❌ Error: `Authorization token required`

**Cause:** JWT token not being sent with request.

**Solution:**

1. **Check user is logged in:**
   ```javascript
   const { user } = useAuthContext()
   console.log('User:', user) // Should show { email, token }
   ```

2. **Check Authorization header:**
   ```javascript
   headers: {
     'Authorization': `Bearer ${user.token}`
   }
   ```

3. **Check localStorage:**
   - Open browser DevTools (F12)
   - Go to Application → Local Storage
   - Should see `user` key with value
   - If missing, login again

### ❌ Error: `Request is not authorized` (even when logged in)

**Cause:** JWT token expired or SECRET key mismatch.

**Solution:**

1. **Check token expiration:**
   - Default is 3 days
   - If token expired, logout and login again

2. **Verify SECRET in backend/.env:**
   - Must be the same SECRET used to create the token
   - If changed, all users must login again

3. **Clear localStorage and login again:**
   ```javascript
   localStorage.clear()
   // Then login through UI
   ```

---

## API Request Issues

### ❌ Error: `No such workout`

**Cause:** Workout ID is invalid or workout doesn't exist.

**Solution:**

1. Check MongoDB ObjectId format (24 hex characters)
2. Verify workout belongs to logged-in user
3. Check if workout was already deleted

### ❌ Error: `Please fill in all the fields`

**Cause:** Required fields are missing from request.

**Solution:**

For workout creation, ensure all fields are provided:
```javascript
{
  "title": "Bench Press",  // Required, non-empty string
  "load": 80,              // Required, number
  "reps": 10               // Required, number
}
```

### ❌ CORS errors in browser console

**Cause:** Frontend and backend on different origins without CORS enabled.

**Solution:**

1. **If using proxy (development):**
   - Should work automatically
   - Verify proxy in `frontend/package.json`

2. **If not using proxy:**
   Add CORS to backend:
   ```javascript
   // backend/server.js
   const cors = require('cors')
   
   // Install: npm install cors
   app.use(cors())
   ```

3. **For production:**
   ```javascript
   app.use(cors({
     origin: 'https://your-frontend-domain.com'
   }))
   ```

---

## Development Environment Issues

### ❌ `nodemon: command not found`

**Cause:** nodemon not installed or not in PATH.

**Solution:**

Option 1 - Install globally:
```powershell
npm install -g nodemon
```

Option 2 - Use npx:
```powershell
npx nodemon server.js
```

Option 3 - Use regular node:
```powershell
node server.js
```

### ❌ Node.js version too old

**Cause:** Node.js version is below 14.

**Solution:**

1. Check current version:
   ```powershell
   node --version
   ```

2. If below v14, download latest from https://nodejs.org

3. Restart terminal after installation

### ❌ `ENOENT: no such file or directory`

**Cause:** File or directory doesn't exist.

**Common causes:**

1. **Wrong path:**
   ```javascript
   // WRONG
   require('./models/User')  // Capital U
   
   // RIGHT
   require('./models/userModel')  // Match actual filename
   ```

2. **File not created yet:**
   - Check if file exists in file explorer
   - Create missing file

3. **Working directory incorrect:**
   ```powershell
   # Make sure you're in correct directory
   pwd  # Should show: .../NoSQL/backend
   ```

### ❌ `npm ERR! code EINTEGRITY`

**Cause:** Corrupted package-lock.json or cache.

**Solution:**
```powershell
# Delete node_modules and package-lock.json
rm -r node_modules
rm package-lock.json

# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

---

## Browser/UI Issues

### ❌ Workouts not displaying

**Possible causes and solutions:**

1. **Not logged in:**
   - Check if user is logged in
   - Look for email in navbar
   - If not, login again

2. **No workouts created:**
   - Create a test workout using the form
   - Should appear immediately

3. **API request failing:**
   - Open browser DevTools (F12)
   - Go to Network tab
   - Look for failed requests (red)
   - Check error message

4. **Context not updating:**
   ```javascript
   // In Home.js, add logging
   const { workouts } = useWorkoutsContext()
   console.log('Workouts:', workouts)
   ```

### ❌ Form not clearing after submit

**Cause:** State not being reset after successful creation.

**Solution:**

Check `WorkoutForm.js` has this in success block:
```javascript
if (response.ok) {
  setTitle('')
  setLoad('')
  setReps('')
  setError(null)
  setEmptyFields([])
  dispatch({type: 'CREATE_WORKOUT', payload: json})
}
```

### ❌ Delete button not working

**Possible causes:**

1. **Icon not showing:**
   - Add Google Material Symbols font to `public/index.html`:
   ```html
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" />
   ```

2. **Click handler not firing:**
   - Check browser console for errors
   - Verify Authorization header is being sent

3. **Workout not removed from UI:**
   - Check WorkoutContext dispatch is called
   - Verify reducer is filtering correctly

---

## Database Issues

### ❌ Duplicate key error

**Cause:** Trying to create document with duplicate unique field (like email).

**Solution:**

1. Use different email for signup
2. Or delete existing user from MongoDB Atlas

### ❌ Validation error from MongoDB

**Cause:** Required field missing or wrong data type.

**Solution:**

Check your model schema matches the data being sent:
```javascript
// If model requires 'title' but you send 'name', it will fail
const workout = await Workout.create({
  title: 'Bench Press',  // Must match schema
  load: 80,
  reps: 10
})
```

---

## Quick Diagnostic Checklist

When something isn't working, check these in order:

### 1. Environment
- [ ] Node.js installed (v14+)
- [ ] All dependencies installed (`npm install`)
- [ ] `.env` file exists with all variables
- [ ] MongoDB connection string correct

### 2. Backend
- [ ] Backend server running on port 4000
- [ ] No errors in terminal
- [ ] Can access http://localhost:4000 (even if error page)
- [ ] MongoDB connected successfully

### 3. Frontend
- [ ] Frontend dev server running on port 3000
- [ ] Browser opened automatically
- [ ] No errors in browser console (F12)
- [ ] Proxy configured in package.json

### 4. Authentication
- [ ] Can signup with strong password
- [ ] Can login with correct credentials
- [ ] Email shows in navbar
- [ ] Token stored in localStorage

### 5. Functionality
- [ ] Can create workout
- [ ] Workouts display in list
- [ ] Can delete workout
- [ ] Logout works
- [ ] Data persists after refresh

---

## Getting More Help

If issue persists:

1. **Read error messages carefully**
   - They usually tell you exactly what's wrong
   - Google the exact error message

2. **Check browser DevTools**
   - Console tab: JavaScript errors
   - Network tab: API request/response
   - Application tab: localStorage data

3. **Check terminal output**
   - Backend terminal: Server errors
   - Frontend terminal: Build errors

4. **Isolate the problem**
   - Does backend work? Test with Postman/Thunder Client
   - Does frontend work? Check React DevTools
   - Where exactly does it fail?

5. **Review the guides**
   - BUILD_GUIDE.md: Full documentation
   - QUICK_START.md: Setup steps
   - ARCHITECTURE.md: How everything connects

---

## Common Mistake Patterns

### 1. Forgetting to restart servers
After changing:
- `.env` → Restart backend
- `package.json` → Restart both
- Backend code → Restart backend
- Frontend code → Auto-restarts (but sometimes needs manual restart)

### 2. Wrong directory
```powershell
# Make sure you're in correct folder
cd backend   # For backend commands
cd frontend  # For frontend commands
```

### 3. Missing await keyword
```javascript
// WRONG - Doesn't wait for response
const response = fetch('/api/workouts')

// RIGHT - Waits for response
const response = await fetch('/api/workouts')
```

### 4. Not checking user exists
```javascript
// WRONG - Will error if user is null
const response = await fetch('/api/workouts', {
  headers: { 'Authorization': `Bearer ${user.token}` }
})

// RIGHT - Check user first
if (!user) return
const response = await fetch('/api/workouts', {
  headers: { 'Authorization': `Bearer ${user.token}` }
})
```

### 5. Console logging (for debugging)
Add these to understand what's happening:
```javascript
console.log('User:', user)
console.log('Workouts:', workouts)
console.log('Response:', response)
console.log('JSON:', json)
```

---

**Remember:** Most issues are:
1. Server not running
2. Wrong environment variables
3. Missing dependencies
4. Typos in code

Check these first! 🔍
