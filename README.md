# FinEdge – Personal Finance & Expense Tracker API

FinEdge is a RESTful backend API built with **Node.js** and **Express** for tracking personal income, expenses, and generating financial insights.

It demonstrates:

- Node.js runtime & async programming with `fs/promises`
- Express.js routing & middleware
- RESTful CRUD APIs
- Modular MVC-style architecture (routes → controllers → services → models)
- Custom middleware (logging, validation, auth, rate limiting, error handling)
- Simple JSON file persistence
- Basic analytics & AI-like savings tips
- In-memory cache with TTL for performance

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Persistence:** JSON files using `fs/promises`
- **Auth:** JWT (mock session)
- **Testing:** Jest + Supertest
- **Config:** dotenv (`.env`)

---

## Project Structure

```txt
src/
├── app.js
├── routes/
│   ├── userRoutes.js
│   ├── transactionRoutes.js
│   └── summaryRoutes.js
├── controllers/
│   ├── userController.js
│   ├── transactionController.js
│   └── summaryController.js
├── services/
│   ├── userService.js
│   ├── transactionService.js
│   └── cacheService.js
├── models/
│   ├── userModel.js
│   └── transactionModel.js
├── middleware/
│   ├── logger.js
│   ├── validator.js
│   ├── errorHandler.js
│   ├── rateLimiter.js
│   └── auth.js
├── utils/
│   ├── analytics.js
│   ├── aiHelper.js
│   └── CustomError.js
└── data/
    ├── users.json
    └── transactions.json
