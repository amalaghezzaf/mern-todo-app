const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  console.error("❌ MONGO_URI est undefined. Vérifiez votre fichier .env");
  process.exit(1);
}

mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ MongoDB connecté avec succès !"))
  .catch((err) => {
    console.error("❌ Erreur de connexion MongoDB :", err.message);
    console.error("👉 Vérifiez que MongoDB Compass est bien lancé.");
  });

// Routes
const taskRoutes = require("./routes/tasks");
const authRoutes = require("./routes/auth");

app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);

// Route de test
app.get("/", (req, res) => {
  res.json({ message: "✅ API MERN Todo fonctionne !" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () =>
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`)
);
