# 🤖 AI Task Generator API

API REST que usa inteligência artificial (Google Gemini) para transformar um objetivo informado pelo usuário em uma lista de tarefas práticas gerada pelo modelo.

## 🌐 Deploy

Documentação interativa da API (Swagger), publicada no Render:

👉 **[ai-task-generator-q4vl.onrender.com/api-docs](https://ai-task-generator-q4vl.onrender.com/api-docs)**

> Como o serviço usa o plano gratuito do Render, a primeira requisição pode demorar alguns segundos enquanto a instância "acorda".

## ✨ Funcionalidades

- Geração de tarefas a partir de um objetivo em linguagem natural, usando a API do Google Gemini (modelo `gemini-2.5-flash`, pacote `@google/genai`)
- Resposta em JSON com o objetivo e a lista de tarefas gerada
- Documentação interativa com Swagger/OpenAPI, que permite testar os endpoints pelo navegador
- Validação da entrada e tratamento de erros com respostas padronizadas
- Chave de API protegida por variável de ambiente (nunca versionada)

## 🛠️ Stack

- **Node.js** (≥ 22) — ambiente de execução
- **Express** — framework da API REST
- **Google Gemini API** (pacote `@google/genai`) — geração das tarefas
- **Swagger/OpenAPI** (`swagger-jsdoc` + `swagger-ui-express`) — documentação
- **dotenv** — variáveis de ambiente
- **Render** — deploy

## 📡 Endpoints

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/` | Status da API |
| `POST` | `/api/ai/generate` | Gera uma lista de tarefas a partir de um objetivo |
| `GET` | `/api-docs` | Documentação interativa (Swagger UI) |

### Exemplo de requisição

```http
POST /api/ai/generate
Content-Type: application/json

{
  "goal": "Aprender React em 30 dias"
}
```

### Exemplo de resposta

```json
{
  "goal": "Aprender React em 30 dias",
  "tasks": "1. Estudar os fundamentos do React..."
}
```

## ▶️ Como rodar localmente

Pré-requisitos: Node.js 22 ou superior e uma chave gratuita da API do Google Gemini, criada em [aistudio.google.com](https://aistudio.google.com).

```bash
git clone https://github.com/Fonseca-Thotham/ai-task-generator.git
cd ai-task-generator
npm install
```

Crie um arquivo `.env` na raiz do projeto (use o `.env.example` como referência):

```env
GEMINI_API_KEY=sua_chave_aqui
PORT=3000
```

Inicie o servidor:

```bash
npm start
```

A API ficará disponível em `http://localhost:3000` e a documentação em `http://localhost:3000/api-docs`.

## 👤 Autor

**Matheus Fonseca** — estudante de Ciência da Computação (Descomplica), Brasília/DF

- GitHub: [github.com/Fonseca-Thotham](https://github.com/Fonseca-Thotham)
- LinkedIn: [linkedin.com/in/fonsecamatheuss](https://www.linkedin.com/in/fonsecamatheuss/)
- E-mail: [matheusfonsecade@hotmail.com](mailto:matheusfonsecade@hotmail.com)
