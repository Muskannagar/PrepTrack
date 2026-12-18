# PrepTrack – Your Placement Preparation Tracker

PrepTrack is a web-based placement preparation tracker that helps students organize their technical preparation, monitor learning progress, and track company-specific placement goals in one place.

The goal is to make placement preparation more structured, consistent, and easier to manage.

## Features

- **User Authentication:** Register and log in securely using username and password.
- **JWT Authentication:** Protect user-specific progress data using JSON Web Tokens.
- **Subject-wise Progress Tracking:** Track completed topics across:
  - Data Structures and Algorithms
  - Operating Systems
  - Computer Networks
- **Company Tracker:** Maintain preparation statuses for companies such as TCS, Google, and Amazon.
- **Progress Persistence:** Save and retrieve individual user progress using MongoDB.
- **Responsive Interface:** Built using React and React Bootstrap.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, React Bootstrap, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| API Communication | Fetch API |
| Version Control | Git, GitHub |

## Project Structure

```text
PrepTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── UserProgress.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── progressRoutes.js
│   ├── .env
│   └── server.js
│
├── src/
│   ├── components/
│   ├── pages/
│   └── App.js
│
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Muskannagar/PrepTrack.git
cd PrepTrack
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/prep_tracker
JWT_SECRET=your_secret_key
```

Replace the MongoDB URI and JWT secret with your own configuration.

### 5. Start the Backend

From the `backend` directory:

```bash
npx nodemon server.js
```

The backend runs at:

`http://localhost:5000`

### 6. Start the Frontend

Open another terminal in the project root:

```bash
npm start
```

The frontend runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signin` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/progress` | Fetch authenticated user's progress |
| PUT | `/api/progress` | Save or update user progress |
| GET | `/api/health` | Check backend status |

Progress endpoints require JWT authentication through the Authorization header.

## How It Works

1. A user registers or logs in.
2. The backend verifies credentials and generates a JWT.
3. The frontend uses the token for authenticated API requests.
4. Users update their subject topics and company preparation statuses.
5. The backend stores the progress in MongoDB, associated with the authenticated user's ID.
6. When users return, their saved progress is fetched from the database.

## Learning Objectives

This project is also a hands-on learning experience in:

- Building REST APIs using Express.js.
- Connecting React applications with a Node.js backend.
- Implementing JWT-based authentication.
- Hashing passwords using bcrypt.
- Designing MongoDB schemas with Mongoose.
- Managing user-specific data and persistent application state.
- Handling GET and PUT requests between frontend and backend.

## Future Improvements

- Add more companies and customizable preparation statuses.
- Introduce placement preparation schedules and daily goals.
- Add interview question and coding practice tracking.
- Improve analytics with detailed progress visualizations.
- Deploy the application for public access.

---

**PrepTrack – Prepare consistently. Track your progress. Get placement-ready.**
