
# TripTales – Travel Planning Website (MERN)

SE-385 Web Frameworks semester project. Explore tourist destinations in Pakistan, plan trips with a day-wise itinerary, calculate the budget, and save favourite places. Admins manage destinations and categories.

**Team:** Sania Saeed · Zoya Mateen · Khadija · Aiman Fatima · Nimra Akhlaq

## Live Links

| Platform | Link |
|---|---|
| Frontend (Vercel) | Coming soon |
| Backend API | Coming soon |
| GitHub | https://github.com/004052bssef24-lang/TripTales |

## Demo Logins

Created using `npm run seed`.

| Role | Email | Password |
|---|---|---|
| User | user@triptales.com | User@123 |
| Admin | admin@triptales.com | Admin@123 |

## Tech Stack

React (Vite), React Router, Axios, Context API, Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcrypt and express-validator.

## Folder Structure

```text
triptales/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── vercel.json
│
├── server/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── seed/
│   └── package.json
│
└── docs/
```

## Run Locally

### 1. Database

Create a MongoDB Atlas cluster and database user. Configure network access and copy the MongoDB connection string.

### 2. Backend

```bash
cd server
npm install
```

Create `.env` using `.env.example` and configure:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
PORT=5000
```

Then run:

```bash
npm run seed
npm run dev
```

Backend: http://localhost:5000

### 3. Frontend

```bash
cd client
npm install
```

Create `.env` using `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Run:

```bash
npm run dev
```

Frontend: http://localhost:5173

## Main Features

- User registration and login.
- Browse and search tourist destinations.
- View destination details.
- Plan trips with day-wise itineraries.
- Calculate trip budgets.
- Save and remove favourite destinations.
- View and manage personal trips.
- Admin dashboard.
- Manage destinations and categories.

## Deployment

- MongoDB Atlas: Cloud database hosting.
- Vercel: Frontend and backend deployment (subject to backend configuration).
- Environment variables: Configure securely in the deployment dashboard.

Never upload `.env` files, passwords or private API keys to GitHub.

## Git Workflow

- Use a separate branch for each issue.
- Open pull requests for completed tasks.
- Request teammate review before merging.
- Use meaningful commit messages.

See `docs/TEAM_TASKS.md` and `docs/ISSUES.md` for project details.
