const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

// ==========================================
// GET /api/tasks - Récupérer les tâches
// ==========================================
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// ==========================================
// POST /api/tasks - Ajouter une tâche
// ==========================================
router.post("/", auth, async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ message: "Le titre est requis" });
    }

    const task = new Task({
      title: req.body.title,
      user: req.user.id,
    });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// ==========================================
// DELETE /api/tasks/:id - Supprimer une tâche
// ==========================================
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!task) {
      return res
        .status(404)
        .json({ message: "Tâche non trouvée ou non autorisée" });
    }

    await Task.deleteOne({ _id: req.params.id });
    res.json({ message: "Tâche supprimée avec succès" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur lors de la suppression" });
  }
});

module.exports = router;
