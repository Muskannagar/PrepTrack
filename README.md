# PrepTrack – Placement Preparation Tracker

A full-stack web application designed to help students organize, track, and monitor their placement preparation progress in one place.

PrepTrack allows users to track their preparation across important technical subjects, monitor their progress, and maintain company-wise application statuses. It provides individual accounts so that every user's progress is securely stored and available even after logging out or refreshing the application.

**Live Application:** https://prep-track-coral.vercel.app/

**GitHub Repository:** https://github.com/Muskannagar/PrepTrack

---

## Features

### 1. User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Individual user accounts.
- Protected progress APIs using authentication middleware.

### 2. Subject Preparation Tracker

Track preparation progress across three important technical subjects.

**Data Structures and Algorithms (DSA)**
- Arrays
- Linked Lists
- Queues
- Trees

**Operating Systems (OS)**
- Process Management
- CPU Scheduling
- Memory Management
- Deadlocks

**Computer Networks (CN)**
- OSI Model
- TCP/IP Models
- HTTP/HTTPS
- TCP vs UDP

Features:
- Mark topics as completed using checkboxes.
- Automatically calculate subject-wise progress.
- Display overall preparation progress.
- Save progress to the database.

### 3. Company Application Tracker

Track your preparation and application status for different companies.

Currently supported:
- TCS
- Google
- Amazon

Available statuses:
- Preparing
- Applied
- Not Started

Company statuses are saved separately for each user.

### 4. Persistent User Progress
- User progress is stored in a cloud-hosted database.
- Progress is retrieved after login.
- Changes are saved through API requests.
- Data remains available across sessions and devices.

### 5. Responsive Interface
- Built using React and React Bootstrap.
- Navigation between subjects and company tracking.
- Progress bars for visual monitoring.
- Accessible through desktop and mobile browsers.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| React Bootstrap | UI components and styling |
| React Router DOM | Client-side routing |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB-compatible DocumentDB | Database |
| Mongoose | Database modeling and interaction |
| JWT | Authentication |
| bcrypt | Password hashing |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| Layerbase | Cloud database hosting |

---

## Project Architecture

PrepTrack follows a client-server architecture.

```text
                 User
                  |
                  v
          React Frontend
             (Vercel)
                  |
                  | HTTP Requests
                  | JWT Authentication
                  v
          Express Backend
              (Render)
                  |
          Authentication
          and Progress APIs
                  |
                  v
          Mongoose Models
                  |
                  v
       Layerbase DocumentDB
          (Cloud Database)
```

### How the Application Works

1. A user registers or logs in through the React frontend.
2. The backend verifies the user's credentials.
3. Passwords are hashed using bcrypt during registration.
4. After successful login, the backend generates a JWT token.
5. The frontend stores the token in browser localStorage.
6. Protected API requests include the token in the Authorization header.
7. Authentication middleware verifies the token and identifies the user.
8. The backend retrieves or updates the corresponding user's progress in the database.
9. React updates the interface using the returned data.

---

## Project Structure

```text
PrepTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── UserProgress.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── progressRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── src/
│   ├── MyComponents/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── Progress.js
│   │   ├── Subject.js
│   │   └── Company.js
│   │
│   ├── Login.js
│   ├── Signin.js
│   ├── App.js
│   └── ...
│
├── public/
├── .gitignore
├── package.json
└── README.md
```

---

## Database Design

PrepTrack uses two main database models.

### User Model

Stores registered user information.

Typical fields:
- Username
- Password (hashed)
- Other authentication-related fields defined in the model

### UserProgress Model

Stores individual preparation progress.

| Field | Description |
|---|---|
| userId | Reference to the registered user |
| checkedTopics | Stores completed subject topics |
| companies | Stores company-wise application statuses |
| createdAt | Record creation timestamp |
| updatedAt | Last update timestamp |

Example progress document:

```json
{
  "checkedTopics": {
    "array": true,
    "LinkedList": true,
    "Queue": false,
    "Trees": true,
    "pm": true,
    "cs": false,
    "osi": true
  },
  "companies": {
    "tcsStatus": "1",
    "googleStatus": "2",
    "amazonStatus": "3"
  }
}
```

The `userId` field connects each progress document to its respective user.

---

## API Endpoints

Backend base URL:

```text
https://preptrack-1q1n.onrender.com
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signin` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Progress APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/progress` | Retrieve the authenticated user's progress |
| PUT | `/api/progress` | Update subject and company progress |

The progress endpoints require a valid JWT token.

Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check whether the backend is running |

---

## Installation and Local Setup

Follow these steps to run PrepTrack locally.

### Prerequisites

Install the following:

- Node.js and npm
- Git
- A MongoDB-compatible database
- VS Code or another code editor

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

### 4. Configure Backend Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=5000
MONGO_URI=your_database_connection_string
JWT_SECRET=your_secret_key
```

Use your own database connection string and a strong, private JWT secret.

### 5. Configure Frontend Environment Variables

Create a `.env` file in the project root:

```env
REACT_APP_API_URL=http://localhost:5000
```

The frontend uses this environment variable to communicate with the backend.

### 6. Start the Backend

From the `backend` directory:

```bash
npm start
```

The backend will run at:

```text
http://localhost:5000
```

### 7. Start the Frontend

Open another terminal in the project root:

```bash
npm start
```

The frontend will run at:

```text
http://localhost:3000
```

You can now register an account and start using PrepTrack.

---

## Deployment

PrepTrack is deployed using three separate services.

| Component | Hosting Service |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Layerbase DocumentDB |

### Frontend Deployment – Vercel

1. Connect the GitHub repository to Vercel.
2. Select the React project.
3. Configure the root directory as the repository root.
4. Add the following environment variable:

```env
REACT_APP_API_URL=https://preptrack-1q1n.onrender.com
```

5. Deploy the project.

Frontend URL:

https://prep-track-coral.vercel.app/

### Backend Deployment – Render

1. Create a new Web Service on Render.
2. Connect the PrepTrack GitHub repository.
3. Set the root directory to `backend`.
4. Configure the build command:

```bash
npm install
```

5. Configure the start command:

```bash
npm start
```

6. Add the required environment variables:

```env
MONGO_URI=your_cloud_database_connection_string
JWT_SECRET=your_secret_key
```

7. Deploy the backend.

Backend URL:

https://preptrack-1q1n.onrender.com

### Database Deployment – Layerbase

The application uses Layerbase DocumentDB as its cloud-hosted database.

The backend connects to the database using Mongoose and the `MONGO_URI` environment variable.

The database is hosted separately from the frontend and backend, allowing user information and progress to persist independently of application deployments.

---

## Security Considerations

- Passwords are hashed using bcrypt before storage.
- JWT tokens are used to authenticate protected requests.
- Authentication middleware verifies tokens before allowing access to progress APIs.
- User progress is associated with individual user IDs.
- Database credentials and JWT secrets are stored in environment variables.
- Environment files and sensitive configuration are excluded from Git using `.gitignore`.

**Note:** Never commit database credentials, JWT secrets, or user passwords to the public repository.

---

## Future Improvements

Potential features for future development:

- Add more companies to the company tracker.
- Add more technical subjects and topics.
- Introduce daily and weekly preparation goals.
- Add coding problem tracking with difficulty levels.
- Include interview preparation checklists.
- Add visual analytics and progress history.
- Improve authentication with logout and token expiration handling.
- Add reminders and preparation streaks.

---

## Learning Outcomes

Building PrepTrack provided practical experience with:

- Developing a full-stack MERN-style application.
- Connecting React frontend components with an Express backend.
- Creating REST APIs using Node.js and Express.
- Implementing JWT authentication and password hashing.
- Designing database models using Mongoose.
- Managing user-specific data and persistent application state.
- Handling GET and PUT requests.
- Configuring environment variables and CORS.
- Deploying frontend and backend separately.
- Debugging API, authentication, database, and deployment issues.
- Using Git and GitHub for version control.

---

## Author

**Muskan Nagar**

Integrated M.Tech – Information Technology

GitHub: https://github.com/Muskannagar

---

*PrepTrack – Stay consistent. Get Placed.*
