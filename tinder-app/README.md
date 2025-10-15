# Tinder-Like Social Connection App

A full-stack web application that allows users to connect with others in a Tinder-style interface. Built with React, Node.js, Express, and MongoDB.

## Features

✨ **Authentication System**
- User signup and login
- JWT-based authentication
- Secure password hashing with bcrypt

👤 **Profile Management**
- View and edit user profiles
- Add bio, interests, and preferences
- Set age range and distance preferences

💕 **Tinder-like Swipe Interface**
- Swipe right to like users
- Swipe left to pass
- Instant match notifications
- Beautiful card-based UI

🤝 **Connection System**
- Send connection requests
- Review and respond to requests
- View all matches
- Unmatch functionality

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router v6
- Axios for API calls
- react-tinder-card for swipe functionality
- react-toastify for notifications

## Project Structure

```
tinder-app/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── profileController.js
│   │   └── connectionController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── profileRoutes.js
│   │   └── connectionRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Auth/
    │   │   ├── Home/
    │   │   ├── Profile/
    │   │   ├── Matches/
    │   │   ├── Connections/
    │   │   ├── Navbar/
    │   │   └── PrivateRoute.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── .env.example
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB installed and running locally or MongoDB Atlas account
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd tinder-app/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tinder-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

5. Start the backend server:
```bash
npm run dev
```

The backend server will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd tinder-app/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

5. Start the frontend development server:
```bash
npm start
```

The app will open in your browser at http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Profile
- `GET /api/profile/:id` - Get user profile (protected)
- `PUT /api/profile` - Update profile (protected)
- `DELETE /api/profile` - Delete profile (protected)

### Connections
- `GET /api/connections/discover` - Get users to swipe (protected)
- `POST /api/connections/like/:userId` - Like a user (protected)
- `POST /api/connections/dislike/:userId` - Dislike a user (protected)
- `GET /api/connections/matches` - Get all matches (protected)
- `POST /api/connections/request/:userId` - Send connection request (protected)
- `GET /api/connections/requests` - Get connection requests (protected)
- `PUT /api/connections/request/:requestId` - Accept/reject request (protected)
- `DELETE /api/connections/match/:userId` - Unmatch (protected)

## Usage

1. **Sign Up**: Create a new account with your details
2. **Complete Profile**: Add bio, interests, and set preferences
3. **Discover**: Swipe through potential matches
   - Swipe right (or click ♥) to like
   - Swipe left (or click ✕) to pass
4. **Get Matched**: When two users like each other, it's a match!
5. **View Matches**: See all your matches in the Matches page
6. **Connection Requests**: Send and review connection requests
7. **Edit Profile**: Update your profile anytime

## Features in Detail

### Swipe System
- Smooth card animations
- Touch-friendly on mobile devices
- Visual feedback for swipes
- Instant match notifications

### Profile Customization
- Personal information
- Bio and interests
- Age and gender preferences
- Distance preferences

### Match Management
- View all matches
- Unmatch option
- Match history

### Connection Requests
- Send requests to users
- Accept or reject incoming requests
- Request notifications

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation
- CORS enabled

## Future Enhancements

- [ ] Real-time chat messaging
- [ ] Photo upload functionality
- [ ] Location-based matching
- [ ] Advanced filters
- [ ] User verification
- [ ] Block/Report users
- [ ] Push notifications
- [ ] Activity status
- [ ] Profile visibility controls

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For support, please open an issue in the repository or contact the development team.

---

Made with ❤️ for connecting people
