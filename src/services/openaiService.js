// Carrega variáveis de ambiente
import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";

/*
Criamos uma instância do cliente da OpenAI somente se a chave
OPENAI_API_KEY estiver definida no arquivo .env. Assim, a ausência
da chave não quebra a inicialização do servidor; o erro só é lançado
quando generateTasks é chamada sem a chave configurada.
Isso evita expor credenciais no código ou no GitHub.
*/
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    })
  : null;

export default openai;

/**
 * Função responsável por gerar tarefas a partir de um objetivo
 * utilizando um modelo de linguagem da OpenAI.
 *
 * @param {string} goal - objetivo informado pelo usuário
 * @returns {Promise<string>} lista de tarefas geradas pela IA
 */
export async function generateTasks(goal) {

  if (!openai) {
    throw new Error("OPENAI_API_KEY não configurada");
  }

  // Criamos um prompt estruturado para guiar o comportamento da IA
  const prompt = `
Você é um assistente de produtividade.

Crie uma lista de tarefas práticas para atingir o seguinte objetivo:
"${goal}"

Retorne apenas uma lista numerada de tarefas claras e objetivas.
`;

  // Chamada para a API da OpenAI usando chat completions
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "Você é um assistente que cria listas de tarefas."
      },
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.7
  });

  // Retorna apenas o texto gerado pela IA
  return response.choices[0].message.content;
}
