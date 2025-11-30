// 1️⃣ Import des modules
import express from "express";
import dotenv from "dotenv";
import pg from "pg";
import cors from "cors";

// 2️⃣ Chargement des variables d'environnement
dotenv.config();
console.log("Database URL:", process.env.DATABASE_URL);

// 3️⃣ Création du client PostgreSQL avec SSL (pour Render)
const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// 4️⃣ Connexion à la base
client.connect()
  .then(() => console.log("✅ Connected to PostgreSQL"))
  .catch(err => console.error("❌ DB connection error:", err));

// 5️⃣ Création de l'application Express
const app = express();

// 6️⃣ Middleware
app.use(express.json());
app.use(cors({ origin: process.env.FRONT_URL }));

// 7️⃣ Route racine
app.get("/", (req, res) => {
  res.send("✅ API is running!");
});

// 8️⃣ Route pour tester la base de données
app.get("/test-db", async (req, res) => {
  try {
    const result = await client.query("SELECT NOW()");
    res.json({ time: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 9️⃣ Lancement du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});