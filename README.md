# Finance Tracker App

A full-stack finance tracking application that helps users manage income and expenses, view monthly summaries, and visualize spending trends with charts.

Live, production-deployed project with authentication, OTP verification.

---

## Live Demo

Frontend  
https://finance-tracker-six-phi.vercel.app/signin

---

## What This Project Does

- User authentication using JWT
- Email OTP verification for signup and password reset
- Add, edit, delete income and expense transactions
- Monthly income, expense, and balance summary
- Interactive charts (Income vs Expense, trends)
- Pagination, filtering, and sorting
- Secure password change
- Fully responsive UI

---

## Tech Stack

### Frontend
- React (Vite)
- React Router
- Axios
- Chart.js
- Custom CSS (responsive)

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt
- Nodemailer (OTP emails)

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## Project Structure

finance-tracker/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── middlewares/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── utils/
│   │   └── main.jsx
│   └── vite.config.js
│
└── README.md

---

## How to Run Locally

### Clone Repository

```bash
git clone https://github.com/your-username/finance-tracker.git
cd finance-tracker
```
## Backend Setup
```bash
cd backend
npm install
```

## Create .env file inside backend:
```bash
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password

```
## Start backend:
```bash
npm run dev

```
## Backend runs on
http://localhost:5000

## Frontend Setup
```BASH 
cd frontend
npm install
```

## Create .env file inside frontend:
```BASH
VITE_API_URL=http://localhost:5000/api

```
## Start frontend:
```BASH
npm run dev
```

Frontend runs on
http://localhost:5173


### Features
- Authentication

- Signup with OTP verification

- Secure login using JWT

- Protected routes

- Transactions

- Add income and expenses

- Edit and delete transactions

- Pagination and filters

- Dashboard

-Total income

- Total expense

- Balance

- Monthly summary

- Charts

- Income vs Expense (Line / Bar toggle)

- Monthly spending trend

- Security

- Password hashing with bcrypt

- JWT-based authentication

- OTP expiration and validation

- Protected API routes

## Why This Project Stands Out

- Real-world authentication flow (OTP + JWT)

- Production-ready folder structure

- Deployed full-stack application

- Clean, responsive UI


## Future Improvements

- Recurring transactions

- Budget alerts

- CSV import/export

- AI-based spending insights

- Multi-currency support

## License

Open source and free to use.