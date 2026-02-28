import express from "express";
import { getRelevantChunks } from "../services/ragSearch.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { question, facultyId } = req.body;

    if (!question || !facultyId) {
      return res.status(400).json({ error: "Question et facultyId requis" });
    }

    const chunks = await getRelevantChunks(question, facultyId);

    res.json({ answer: chunks });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;