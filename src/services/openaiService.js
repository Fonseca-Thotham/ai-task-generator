import OpenAI from "openai";

// Instancia o cliente da OpenAI usando chave da variável de ambiente
const openai = new OpenAI({
   apiKey: process.env.OPENAI_API_KEY,
  });

/**
 * Função responsável por gerar tarefas a partir de um objetivo
 * utilizando um modelo de linguagem da OpenAI.
 *
 * @param {string} goal - objetivo informado pelo usuário
 * @returns {Promise<string>} lista de tarefas geradas pela IA
 */
export async function generateTasks(goal) {

  // Criamos um prompt estruturado para guiar o comportamento da IA
  const response = await openai.chat.completions.create({

    model: "gpt-4.1-mini",

    messages: [
      {
        role: "system",
        content:
          "You are an assistant specialized in productivity and task planning.",
      },
      {
        role: "user",
        content: `Create a structured list of tasks to accomplish the following goal: ${goal}`,
      },
    ],
  });

  // Retorna o texto gerado pelo modelo
  return response.choices[0].message.content;
}