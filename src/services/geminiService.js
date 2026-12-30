// Carrega variáveis de ambiente
import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

/*
Criamos uma instância do cliente do Google Gemini somente se a chave
GEMINI_API_KEY estiver definida no arquivo .env. Assim, a ausência
da chave não quebra a inicialização do servidor; o erro só é lançado
quando generateTasks é chamada sem a chave configurada.
Isso evita expor credenciais no código ou no GitHub.
*/
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

export default ai;

/**
 * Função responsável por gerar tarefas a partir de um objetivo
 * utilizando um modelo de linguagem do Google Gemini.
 *
 * @param {string} goal - objetivo informado pelo usuário
 * @returns {Promise<string>} lista de tarefas geradas pela IA
 */
export async function generateTasks(goal) {

  if (!ai) {
    throw new Error("GEMINI_API_KEY não configurada");
  }

  // Criamos um prompt estruturado para guiar o comportamento da IA
  const prompt = `
Você é um assistente de produtividade.

Crie uma lista de tarefas práticas para atingir o seguinte objetivo:
"${goal}"

Retorne apenas uma lista numerada de tarefas claras e objetivas.
`;

  // Chamada para a API do Google Gemini
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt
  });

  // Retorna apenas o texto gerado pela IA
  return response.text;
}
