import express from "express";
import { generateTasks } from "../services/geminiService.js";

const router = express.Router();

/**
 * @swagger
 * /api/ai/generate:
 *   post:
 *     summary: Generate tasks using AI
 *     description: Generates a list of tasks based on a user goal using Google Gemini.
 *     tags:
 *       - AI
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               goal:
 *                 type: string
 *                 example: Learn JavaScript in 30 days
 *     responses:
 *       200:
 *         description: List of generated tasks
 */

/**
 * Endpoint responsável por gerar tarefas automaticamente
 * utilizando inteligência artificial (Google Gemini).
 */
router.post("/generate", async (req, res) => {
  try {
    const { goal } = req.body;

    if (!goal) {
      return res.status(400).json({
        error: "Goal is required"
      });
    }

    const tasks = await generateTasks(goal);

    return res.json({
      goal,
      tasks
    });

  } catch (error) {
    console.error(error);

    if (error?.status === 429 || error?.code === 429) {
      return res.status(429).json({
        error: "Limite da API de IA excedido. Tente novamente mais tarde."
      });
    }

    return res.status(500).json({
      error: "Erro ao gerar tarefas"
    });
  }
});

export default router;
