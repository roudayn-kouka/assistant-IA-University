import 'dotenv/config'; // charge automatiquement .env
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import askRoutes from "./routes/ask.js";

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(rateLimit({ windowMs: 1 * 60 * 1000, max: 60 })); // 60 requêtes / min

// Routes
app.use("/api", askRoutes);

// Connexion MongoDB (Mongoose v6+)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connecté ✅"))
  .catch(err => console.error("Erreur MongoDB :", err));

// Démarrage serveur
app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));