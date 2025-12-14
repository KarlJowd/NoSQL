# Organization Members Management System (One MSU - Student Portal)

A comprehensive web application built with the MERN stack for managing student organization memberships at Mindanao State University (MSU).

## 🎯 Features

### Two User Roles:
1. **MEMBER (Student)**
   - Secure signup/login with institutional email
   - View and edit personal profile
   - View all organizations they belong to
   - See membership position and organization details

2. **ORG_ADMIN (Organization Officer)**
   - Secure signup/login with organizational email
   - View and edit organization profile
   - View all members in the organization
   - View detailed member information
   - Add/remove members from organization
   - Update member positions

### Security Features:
- JWT-based authentication with 7-day token expiration
- bcrypt password hashing with 10 salt rounds
- Role-based access control (RBAC)
- Protected API routes with middleware
- Secure password validation (min 8 chars, uppercase, lowercase, number, special char)

## 🛠️ Tech Stack

**Frontend:**
- React 18.1.0
- React Router v6 for navigation
- Context API for state management
- CSS with MSU branding (maroon & gold)

**Backend:**
- Node.js with Express.js 4.18.1
- MongoDB 6.3.6 with Mongoose ODM
- JWT for authentication (jsonwebtoken 8.5.1)
- bcrypt 5.0.1 for password hashing
- validator 13.7.0 for input validation

**Environment:**
- Dotenv for environment variables
- CORS enabled for development
- Morgan for HTTP request logging

## 📁 Project Structure

```
NoSQL/
├── backend/
│   ├── server.js                          # Express server entry point
│   ├── seed.js                            # Demo data seeding script
│   ├── .env                               # Environment variables
│   ├── package.json
│   ├── models/
│   │   ├── userModel.js                   # MemberAccount schema
│   │   ├── workoutModel.js                # OrganizationAccount schema
│   │   └── organizationMembershipModel.js # Membership relationship
│   ├── controllers/
│   │   ├── userController.js              # Authentication (login/signup)
│   │   ├── workoutController.js           # Member profile management
│   │   └── organizationController.js      # Organization & member management
│   ├── middleware/
│   │   └── requireAuth.js                 # JWT & role-based auth
│   └── routes/
│       ├── user.js                        # /api/auth routes
│       ├── workouts.js                    # /api/members routes
│       └── organizations.js               # /api/orgs routes
├── frontend/
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── App.js                         # Main app with routing
│       ├── index.js                       # React entry point
│       ├── index.css                      # Global styles
│       ├── components/
│       │   └── Navbar.js                  # Navigation bar
│       ├── pages/
│       │   ├── MemberLogin.js             # Student login
│       │   ├── MemberSignup.js            # Student registration
│       │   ├── MemberDashboard.js         # Student dashboard
│       │   ├── OrgLogin.js                # Organization login
│       │   ├── OrgSignup.js               # Organization registration
│       │   └── OrgDashboard.js            # Organization dashboard
│       ├── context/
│       │   └── AuthContext.js             # Auth state management
│       └── hooks/
│           ├── useAuthContext.js
│           ├── useLogin.js
│           ├── useSignup.js
│           └── useLogout.js
```

## 🚀 Getting Started

### Prerequisites:
- Node.js (v14+)
- MongoDB Atlas account or local MongoDB instance
- npm or yarn

### Installation:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd NoSQL
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```

3. **Create `.env` file in backend directory:**
   ```env
   PORT=4000
   MONGO_URI=your_mongodb_connection_string
   SECRET=your_jwt_secret_key
   ```

4. **Seed Demo Data (Optional):**
   ```bash
   node seed.js
   ```
   This creates:
   - 3 organizations (CS Society, Math Club, Varsity)
   - 5 members
   - 7 memberships
   - All demo accounts use password: `Password123!`

5. **Start Backend Server:**
   ```bash
   npm run dev
   ```
   Server runs on http://localhost:4000

6. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   ```

7. **Start Frontend:**
   ```bash
   npm start
   ```
   App runs on http://localhost:3000

## 🎮 Demo Accounts (After Seeding)

### Members:
- **john@msuiit.edu.ph** / Password123!
- **jane@msuiit.edu.ph** / Password123!
- **alice@msuiit.edu.ph** / Password123!
- **bob@msuiit.edu.ph** / Password123!
- **charlie@msuiit.edu.ph** / Password123!

### Organizations:
- **cssociety@msuiit.edu.ph** / Password123!
- **mathclub@msuiit.edu.ph** / Password123!
- **varsity@msuiit.edu.ph** / Password123!

## 📝 API Endpoints

### Authentication (`/api/auth`)
- `POST /member/login` - Member login
- `POST /member/signup` - Member registration
- `POST /org/login` - Organization login
- `POST /org/signup` - Organization registration

### Members (`/api/members`) - Protected, requires MEMBER role
- `GET /me` - Get own profile
- `PATCH /me` - Update own profile
- `GET /me/organizations` - Get all organizations member belongs to
- `GET /:memberId` - Get member details (org admin access)
- `PATCH /:memberId` - Update member profile (org admin access)

### Organizations (`/api/orgs`) - Protected, requires ORG_ADMIN role
- `GET /me` - Get organization profile
- `PATCH /me` - Update organization profile
- `GET /me/members` - Get all organization members
- `GET /me/members/:memberId` - Get specific member details
- `POST /me/members` - Add member to organization
- `DELETE /me/members/:membershipId` - Remove member (deactivate)
- `PATCH /me/members/:membershipId/position` - Update member position

## 🗄️ Data Models

### MemberAccount (Student)
```javascript
{
  email: String (unique, required),
  password: String (hashed, required),
  role: 'MEMBER' (default),
  studentId: String (unique, required),
  firstName: String (required),
  lastName: String (required),
  course: String (required),
  yearLevel: Number (1-5, required),
  phoneNumber: String (optional),
  bio: String (optional),
  isActive: Boolean (default: true)
}
```

### OrganizationAccount
```javascript
{
  email: String (unique, required),
  password: String (hashed, required),
  role: 'ORG_ADMIN' (default),
  organizationName: String (unique, required),
  organizationCode: String (unique, uppercase, required),
  description: String (optional),
  category: Enum (Academic, Sports, Arts, Cultural, Religious, Service, Special Interest),
  establishedYear: Number (optional),
  contactEmail: String (optional),
  contactNumber: String (optional),
  officeLocation: String (optional),
  isActive: Boolean (default: true)
}
```

### OrganizationMembership (Many-to-Many)
```javascript
{
  memberId: ObjectId (ref: MemberAccount, required),
  organizationId: ObjectId (ref: OrganizationAccount, required),
  joinedDate: Date (default: now),
  position: Enum (Member, Officer, Treasurer, Secretary, Vice President, President),
  isActive: Boolean (default: true),
  deactivatedDate: Date (optional),
  deactivatedBy: ObjectId (optional)
}
```

## 🎨 UI Design

- **Color Scheme:** MSU Maroon (#8B0000) & Gold (#FFD700)
- **Typography:** Poppins font family
- **Responsive:** Mobile-friendly design
- **Components:** Cards, tables, modals, forms with validation feedback

## 🔒 Security Best Practices

- Passwords never stored in plain text
- JWT tokens stored in localStorage
- Authorization header for protected routes
- Role-based middleware validation
- Input validation on both frontend and backend
- Email format validation
- Strong password requirements enforced

## 🧪 Testing the Application

### Member Flow:
1. Navigate to http://localhost:3000
2. Click "Member Login" or go to `/member/login`
3. Use demo account or signup at `/member/signup`
4. After login, view/edit profile
5. View organizations you belong to
6. Test logout

### Organization Flow:
1. Navigate to "Org Login" or `/org/login`
2. Use demo account or signup at `/org/signup`
3. After login, view/edit organization profile
4. View members list with positions
5. Click "View" to see member details
6. Test remove member functionality
7. Test logout

### API Testing (with Postman/Thunder Client):
1. Login to get token
2. Use token in Authorization header: `Bearer <token>`
3. Test CRUD operations for members/organizations
4. Verify role-based access control

## 📚 Development Notes

- Frontend proxy configured to `http://localhost:4000`
- CORS enabled for development
- Error handling middleware catches all server errors
- Comprehensive validation on signup/login
- MongoDB indexes on unique fields (email, studentId, organizationCode)
- Soft delete pattern for memberships (deactivate, not delete)

## 🐛 Troubleshooting

**Cannot connect to MongoDB:**
- Verify MONGO_URI in `.env`
- Check MongoDB Atlas whitelist IP settings
- Ensure database user has read/write permissions

**JWT token errors:**
- Check SECRET in `.env`
- Verify token format in Authorization header
- Clear localStorage and re-login

**Port conflicts:**
- Change PORT in backend `.env`
- Update proxy in frontend `package.json`

**Seed script fails:**
- Drop existing collections first
- Check for unique constraint violations
- Verify MongoDB connection before seeding

## 📄 License

This project is for educational purposes as part of MSU coursework.

## 👥 Contributors

Developed for Organization Members Management coursework at Mindanao State University - Iligan Institute of Technology (MSU-IIT).

---

**Last Updated:** 2024
**Version:** 1.0.0
