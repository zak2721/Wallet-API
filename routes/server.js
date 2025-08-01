import 'dotenv/config';
import express from "express";
import cors from 'cors';
import { initDB, sql } from './config/db.js';
import rateLimitMiddleware from './middleware/rate.js';
import transactionsRoute from "./routes/transactionsRoute.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(rateLimitMiddleware);

// Routes
app.get("/", (req, res) => {
  res.send("I am zekarias, I am a full stack developer");
});

app.use("/api/transactions", transactionsRoute);

const PORT = process.env.PORT || 5001;

// Start server
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log("Database connected successfully");
  });
}).catch(err => {
  console.error("Server failed to start:", err);
  process.exit(1);
});