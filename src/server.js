import express from "express";
import cors from "cors";
import morgan from "morgan";
import { config } from "./config/env.config.js";
import objectRoutes from "./routes/objects.routes.js";
import DBService from "./services/database/database.service.js";

const app = express();

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

async function start() {
  try {
    // Dependencies
    const dependencies = {
      DBService,
    };

    // Health Check
    app.get("/api/v1", (req, res) => {
      res.status(200).json({
        success: true,
        message: "🚀 HTTPS server is running correctly!",
        timestamp: new Date().toISOString(),
      });
    });

    // Routes with DI
    app.use("/api/v1/:objectType", objectRoutes(dependencies));

    // Global error handler
    app.use((err, req, res, next) => {
      res.status(500).json({
        success: false,
        errorMessage: err.message || "Internal Server Error",
        error: err,
      });
    });

    app.listen(config.PORT, () =>
      console.log(`🚀 Server running on http://localhost:${config.PORT}`)
    );
  } catch (err) {
    console.error("❌ Error starting server:", err);
    process.exit(1);
  }
}

start();