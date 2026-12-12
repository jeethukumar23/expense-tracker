# Expense Tracker (MERN)

A web app to add, view, and delete personal expenses, with a running total.

## Features
- Add an expense with a title, amount, and category
- View all expenses, newest first
- Delete an expense
- Live total of all expenses
- Validation on the client and the server, with clear error messages

## Technologies
- MongoDB (Atlas) with Mongoose
- Express.js and Node.js
- React (Vite)

## Architecture
React frontend → REST API (Express) → MongoDB

- `server/src/models/Expense.js`: database schema and validation
- `server/src/routes/expenseRoutes.js`: API endpoints (GET, POST, DELETE)
- `server/src/index.js`: app setup, database connection, and central error handling
- `client/src/App.jsx`: UI and API calls

## Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/jeethukumar23/expense-tracker.git
   cd expense-tracker
   ```

2. Install the backend:

   ```bash
   cd server
   npm install
   ```

   Then create a file named `.env` inside the `server` folder with:

   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```

3. Install the frontend:

   ```bash
   cd ../client
   npm install
   ```

## Running the app
- Backend: `cd server && npm run dev` (should show "MongoDB connected")
- Frontend: `cd client && npm run dev`, then open http://localhost:5173

## API endpoints

| Method | Route | Description |
|---|---|---|
| GET | /api/expenses | List all expenses |
| POST | /api/expenses | Create an expense |
| DELETE | /api/expenses/:id | Delete an expense |
| GET | /api/health | Health check |

## Screenshots

<img width="1917" height="976" alt="image" src="https://github.com/user-attachments/assets/1649a304-e006-4012-afec-08bf13195d46" />
<img width="1908" height="973" alt="image" src="https://github.com/user-attachments/assets/28b5a7ea-978c-451a-976f-7d0699648bcd" />

## AI Development Experience (Code0)

I used the Code0 VS Code extension (Frigga) during development. Below are the tasks where I used it. Replace these examples with what you actually did.

### Activity 1: Understanding the project structure
- **What I asked Code0:** [e.g., how the Express routes connect to the Mongoose model]
- **How it helped:** [e.g., it explained the flow from route to model to database]
- **What I verified myself:** [e.g., I ran the POST and GET curl commands and checked the saved data]
- **Outcome:** [e.g., I kept the structure and added comments to the route file]

### Activity 2: Debugging the MongoDB connection
- **What I asked Code0:** [e.g., why the connection failed with querySrv ECONNREFUSED]
- **How it helped:** [e.g., it suggested trying the non-SRV connection string]
- **What I verified myself:** [e.g., I checked that "MongoDB connected" appeared in the terminal]
- **Outcome:** [e.g., I used the legacy connection string in `.env`]

### Activity 3: Input validation
- **What I asked Code0:** [e.g., how to validate the amount and title in the model]
- **How it helped:** [e.g., it showed the Mongoose `required` and `min` options]
- **What I verified myself:** [e.g., I sent an invalid POST request and confirmed the 400 error]
- **Outcome:** [e.g., I kept the schema rules and checked them in the UI]

## Known Limitations
- No user authentication
- No edit feature
- No pagination
- CORS allows all origins (fine for a demo, not for production)
- No automated tests yet