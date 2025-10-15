# Quick Start Guide

Follow these steps to get the Tinder-like app up and running quickly!

## Prerequisites Check

Make sure you have:
- ✅ Node.js installed (v14+): `node --version`
- ✅ MongoDB installed and running: `mongod --version`
- ✅ npm installed: `npm --version`

## Quick Setup (5 minutes)

### Step 1: Install Dependencies

From the `tinder-app` directory:

```bash
# Install all dependencies at once
npm run install-all
```

Or install separately:
```bash
# Install backend dependencies
npm run install-backend

# Install frontend dependencies
npm run install-frontend
```

### Step 2: Start MongoDB

Make sure MongoDB is running on your system:

**macOS/Linux:**
```bash
mongod
```

**Windows:**
```bash
"C:\Program Files\MongoDB\Server\<version>\bin\mongod.exe"
```

Or use MongoDB Atlas (cloud):
- Create a free account at mongodb.com/atlas
- Get your connection string
- Update `backend/.env` with your connection string

### Step 3: Start the Application

**Open 2 terminal windows:**

**Terminal 1 - Backend:**
```bash
cd tinder-app/backend
npm run dev
```

Backend runs on: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd tinder-app/frontend
npm start
```

Frontend runs on: http://localhost:3000

## First Time Usage

1. **Create an Account**
   - Navigate to http://localhost:3000
   - Click "Sign up"
   - Fill in your details (age must be 18+)
   - Click "Sign Up"

2. **Complete Your Profile**
   - Go to "Profile"
   - Click "Edit Profile"
   - Add bio and interests
   - Set your preferences
   - Save changes

3. **Start Swiping!**
   - Go to "Discover"
   - Swipe right (♥) to like
   - Swipe left (✕) to pass
   - Get matched when both like each other!

## Testing with Multiple Users

To test the matching feature:

1. Create User 1 (e.g., john@example.com)
2. Logout and create User 2 (e.g., jane@example.com)
3. As User 2, swipe right on User 1
4. Logout and login as User 1
5. Swipe right on User 2
6. You'll get a match notification! 🎉

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running with `mongod` command

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change PORT in `backend/.env` to a different port (e.g., 5001)

### CORS Error
```
Access to fetch blocked by CORS policy
```
**Solution:** Make sure backend is running and REACT_APP_API_URL in `frontend/.env` is correct

### React App Not Loading
**Solution:** 
- Clear browser cache
- Delete `node_modules` and run `npm install` again
- Check console for errors

## API Health Check

Test if backend is running:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{"status":"OK","message":"Server is running"}
```

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tinder-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Common Commands

```bash
# Backend
cd backend
npm run dev          # Start with nodemon (auto-reload)
npm start            # Start production server

# Frontend
cd frontend
npm start            # Start development server
npm run build        # Build for production

# Database
mongod               # Start MongoDB
mongo                # Open MongoDB shell
```

## Next Steps

- 📸 Add profile photos
- 💬 Implement chat (future feature)
- 🔔 Set up notifications
- 🌍 Add location-based matching

## Need Help?

- Check the main README.md for detailed documentation
- Review API endpoints in README.md
- Open an issue if you encounter problems

---

Happy Connecting! 💕
