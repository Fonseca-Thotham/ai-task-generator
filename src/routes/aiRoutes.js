import express from "express";
import { generateTasks } from "../services/openaiService.js";
const router = express.Router();

/**
 * @swagger
 * /api/ai/generate:
 *   post:
 *     summary: Generate tasks using AI
 *     description: Generates a list of tasks based on a user goal.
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
 * utilizando inteligência artificial.
 */
router.post("/generate", async (req, res) => {

  const { goal } = req.body;

  if (!goal) {
    return res.status(400).json({
      error: "Goal is required",
    });
  }

  try {

    // Chamamos o serviço responsável pela integração com IA
    const tasks = await generateTasks(goal);

    res.json({
      goal,
      tasks,
    });

  } catch (error) {
  console.error("FULL ERROR:", error);

  const message =
    error?.status === 429
      ? "OpenAI quota exceeded. Please check billing and usage limits."
      : error?.message || "Failed to generate tasks";

  res.status(error?.status || 500).json({
    error: message,
  });
}

});

export default router;