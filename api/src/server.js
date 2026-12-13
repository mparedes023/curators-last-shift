import "dotenv/config";
import express from "express";
import notebookRoutes from "./routes/notebookRoutes.js";
import clueRoutes from "./routes/clueRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import { connectDb } from "./db.js";
import { sessionMiddleware } from "./session.js";
import helmet from "helmet";

const app = express();
app.set("trust proxy", 1);
app.use(express.json());

// Helmet() applied
app.use(helmet());

// middleware session
app.use(sessionMiddleware);

// auth API routes
app.use("/api/auth", authRoutes);

// notebook API routes
app.use("/api/notebook",notebookRoutes);

// Clue API routes
app.use("/api/clues", clueRoutes);

// 404 handler (runs only if no route matched)
app.use(notFound);
// Error handler (runs only if an error is thrown)
app.use(errorHandler);

await connectDb();

const PORT = process.env.PORT ?? 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});