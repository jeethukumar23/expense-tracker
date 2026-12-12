# Expense Tracker (MERN)

A web app to record personal expenses, see them in a list, delete them, and check a running total.

## Problem
Many people lose track of small everyday spending. This app lets you record each expense, see where your money goes, and check your running total in one place.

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

   Use the connection string from MongoDB Atlas (Connect → Drivers), with your database user's password in place of the placeholder. Never commit `.env`; it is listed in `.gitignore`.

3. Install the frontend:

   ```bash
   cd ../client
   npm install
   ```

## Running the app
- Backend: `cd server && npm run dev` (should show "MongoDB connected" and "Server running on port 5000")
- Frontend: in a second terminal, `cd client && npm run dev`, then open http://localhost:5173

## API endpoints

| Method | Route | Description |
|---|---|---|
| GET | /api/expenses | List all expenses, newest first |
| POST | /api/expenses | Create an expense |
| DELETE | /api/expenses/:id | Delete an expense |
| GET | /api/health | Health check |

## Screenshots

![Expense list](screenshots/list1.png)
![Expense list with total](screenshots/list2.png)
![Backend running](screenshots/terminal.png)

## Testing
I tested the main workflows by hand in the browser and with curl:
- Add a valid expense: it appears in the list and the total updates
- Add an expense with an empty title: an error message is shown
- Send a request with an empty title and a negative amount to the API: the server returns a validation error
- Delete an expense: it disappears and the total updates
- Refresh the page: the saved data is still there

This project has no automated tests yet.

## Bugs fixed
- **MongoDB SRV lookup failed (`querySrv ECONNREFUSED`):** switched from the `mongodb+srv://` connection string to the standard `mongodb://` string, which connects directly to the server addresses.
- **Server crashed with `uri parameter ... got "undefined"`:** `MONGO_URI` was missing from `server/.env`. Fixed by making sure the line starts with `MONGO_URI=`.

## AI Development Experience (Code0)

I used the Code0 VS Code extension (Frigga) to understand the project and debug a connection problem. I checked the answers I could verify against the files and my terminal output.

Code0's chat needed an AI provider connected before it would answer. It also ran some terminal commands on my computer, even though I asked it not to change code, so I reviewed its answers and did not rely on them alone.

### Activity 1: Understanding the routes and the model
- **What I asked Code0:** Explain what `server/src/routes/expenseRoutes.js` does and how it connects to `Expense.js`, without changing any code.
- **How it helped:** It listed the three endpoints (GET, POST, DELETE), the Mongoose method each one calls, and how the routes import the model with `require`.
- **What I verified myself:** I compared its answer with the two files. I also noticed that the error handler in `index.js` converts invalid ids into a 400 response, which Code0 did not mention.
- **Outcome:** I used the explanation to write the architecture section. I did not change any code.

### Activity 2: Debugging the MongoDB connection
- **What I asked Code0:** Why the `querySrv ECONNREFUSED` error happened, and why the legacy connection string fixed it.
- **How it helped:** It explained that a `mongodb+srv://` string first does a DNS SRV lookup, while a `mongodb://` string lists the server addresses directly, so that lookup is skipped. It suggested the DNS lookup likely failed on my network.
- **What I verified myself:** My terminal showed "MongoDB connected" after I switched to the standard string. I did not confirm the DNS cause myself, so I treat it as a likely explanation, not a proven one. I also found that one of Code0's claims about the README was wrong, so I did not use it.
- **Outcome:** I kept the standard connection string in `server/.env`.

### Activity 3: Input validation
- **What I asked Code0:** How the `title` and `amount` rules in `Expense.js` work.
- **How it helped:** It listed each rule: `title` is a required string, trimmed, with a maximum of 100 characters, and `amount` is a required number with a minimum of 0. It also explained that a violation produces a `ValidationError`, which the routes return as a 400.
- **What I verified myself:** I compared the rules with the code in `Expense.js`. I also sent a POST with an empty title and a negative amount, and the server returned a validation error.
- **Outcome:** I kept the schema rules unchanged and used the curl test as evidence that validation works.

### Activity 4: Explaining the React data loading
- **What I asked Code0:** How the `useEffect` in `App.jsx` loads the expenses, without changing any code.
- **How it helped:** It explained that the empty dependency array makes the effect run once on the first render, and walked through `loadExpenses` step by step, from the fetch to the state update.
- **What I verified myself:** I matched its explanation to the `useEffect` and `loadExpenses` code in `App.jsx`. I also checked `main.jsx` and found that `StrictMode` can run the effect twice in development, which Code0 did not mention. I also noticed that `loadExpenses` runs again after add and delete, which it also left out.
- **Outcome:** I kept the explanation in my notes and changed no code. I added the StrictMode and add/delete points to my understanding of the file.

## Known Limitations
- No user authentication
- No edit feature
- No pagination
- CORS allows all origins (fine for a demo, not for production)
- No automated tests yet