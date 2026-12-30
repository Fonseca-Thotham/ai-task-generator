# AI Task Generator

Projeto que fiz para praticar integração com API de inteligência artificial. Você escreve um objetivo — tipo "aprender React em 30 dias" ou "me preparar para uma entrevista" — e ele devolve uma lista de tarefas práticas para chegar lá, gerada pelo Google Gemini.

Tem uma página simples para testar direto no navegador e também a API por trás dela, documentada com Swagger.

**Testar online:** https://ai-task-generator-q4vl.onrender.com
**Documentação da API:** https://ai-task-generator-q4vl.onrender.com/api-docs

> O deploy está no plano gratuito do Render, então a primeira visita pode demorar um pouco enquanto o serviço acorda. É normal, só esperar.

## Por que fiz esse projeto

Eu já tinha feito um CRUD completo e queria dar o próximo passo: consumir uma API externa de verdade, com chave, limite de uso e erro para tratar. Escolhi gerar listas de tarefas porque é um caso simples de entender e fácil de testar se a resposta faz sentido.

No caminho aprendi algumas coisas na prática:

- A primeira versão usava a API da OpenAI, mas a cota gratuita acabou e o projeto parou de funcionar. Migrei para o Gemini, que tem um nível gratuito mais generoso para projetos de estudo.
- Chave de API não vai no código de jeito nenhum. Ela fica em variável de ambiente, tanto local (`.env`) quanto no Render.
- Nem todo erro é culpa do meu código: limite de requisições (429), modelo descontinuado e chave não configurada são situações diferentes, e a API responde cada uma do seu jeito em vez de simplesmente quebrar.

## Como funciona

O front é uma página HTML/CSS/JS simples que chama a rota `POST /api/ai/generate`. O back-end, em Node com Express, valida a entrada, monta o prompt e chama o modelo `gemini-3.5-flash-lite` usando o pacote `@google/genai`. A resposta volta em JSON com o objetivo e a lista gerada.

```http
POST /api/ai/generate
Content-Type: application/json

{
  "goal": "Aprender React em 30 dias"
}
```

```json
{
  "goal": "Aprender React em 30 dias",
  "tasks": "1. Estudar os fundamentos do React..."
}
```

Se o objetivo vier vazio, a API responde `400`. Se o limite da API de IA estourar, responde `429` com uma mensagem explicando.

## Tecnologias

Node.js, Express, Google Gemini API (`@google/genai`), Swagger/OpenAPI para a documentação e dotenv para as variáveis de ambiente. Deploy no Render.

## Rodando localmente

Você vai precisar do Node 22 ou mais novo e de uma chave gratuita do Gemini, que dá para criar em [aistudio.google.com/apikey](https://aistudio.google.com/apikey).

```bash
git clone https://github.com/Fonseca-Thotham/ai-task-generator.git
cd ai-task-generator
npm install
```

Crie um arquivo `.env` na raiz (tem um `.env.example` de referência):

```env
GEMINI_API_KEY=sua_chave_aqui
PORT=3000
```

Depois é só subir o servidor:

```bash
npm start
```

A página fica em `http://localhost:3000` e a documentação em `http://localhost:3000/api-docs`.

## Autor

Matheus Fonseca, estudante de Ciência da Computação em Brasília/DF, buscando primeira oportunidade em tecnologia.

[GitHub](https://github.com/Fonseca-Thotham) · [LinkedIn](https://www.linkedin.com/in/fonsecamatheuss/)
