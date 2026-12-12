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

I used the Code0 VS Code extension (Frigga) to understand the project and debug a connection problem. I checked every answer against the files and my terminal output before using it.

### Activity 1: Understanding the routes and the model
- **What I asked Code0:** Explain what `server/src/routes/expenseRoutes.js` does and how it connects to `Expense.js`, without changing any code.
- **How it helped:** It listed the three endpoints (GET, POST, DELETE), the Mongoose method each one calls, and how the routes import the model with `require`.
- **What I verified myself:** I opened both files and checked each endpoint and each model rule against the answer. I also noted that the error handler in `index.js` converts invalid ids into a 400 response, which Code0 did not mention.
- **Outcome:** I kept the explanation in my notes and used it to describe the request flow above. I did not change any code.

### Activity 2: Debugging the MongoDB connection
- **What I asked Code0:** Why the `querySrv ECONNREFUSED` error happened, and why the legacy connection string fixed it.
- **How it helped:** It explained that a `mongodb+srv://` string first does a DNS SRV lookup, while a legacy `mongodb://` string lists the server addresses directly, so that lookup is skipped. It suggested the DNS lookup likely failed on my network.
- **What I verified myself:** My terminal showed "MongoDB connected" after I switched to the legacy string. I did not confirm the DNS cause myself, so I treat it as a likely explanation, not a proven one. I also found that one of Code0's claims about the README was wrong, so I did not use it.
- **Outcome:** I kept the legacy connection string in `server/.env` and kept the password out of my notes.

### Activity 3: Input validation
- **What I asked Code0:** How the `title` and `amount` rules in `Expense.js` work.
- **How it helped:** It listed each rule: `title` is a required string, trimmed, with a maximum of 100 characters, and `amount` is a required number with a minimum of 0. It also explained that a violation produces a `ValidationError`, which the routes return as a 400.
- **What I verified myself:** I matched each rule to the code in `Expense.js`. I also sent a POST with an empty title and a negative amount, and the server returned a validation error without saving anything.
- **Outcome:** I kept the schema rules unchanged and used the curl test as evidence that validation works.

## Known Limitations
- No user authentication
- No edit feature
- No pagination
- CORS allows all origins (fine for a demo, not for production)
- No automated tests yet