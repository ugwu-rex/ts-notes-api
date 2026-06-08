import express from "express";
import dotenv from "dotenv";
import categoryRoutes from "./routes/category.routes";

import { connectDB } from "./services/database.service";

import noteRoutes from "./routes/note.routes";

import { logger } from "./middleware/logger.middleware";
import authRoutes from "./routes/auth.routes";

dotenv.config();

const app = express();

app.use(logger);

app.use(express.json());


connectDB();

app.use("/api/notes", noteRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/auth", authRoutes);
const PORT =
    process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(
        `Server running on ${PORT}`
    );
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});
