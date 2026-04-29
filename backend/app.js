import express from "express";
import cors from "cors";

import uploadRoutes from "./routes/upload.routes.js";

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});
app.use("/api/upload", uploadRoutes);

export default app;