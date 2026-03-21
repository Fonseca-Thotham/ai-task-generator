// Carrega variáveis de ambiente PRIMEIRO
import dotenv from "dotenv";
dotenv.config();

console.log("API KEY carregada:", process.env.OPENAI_API_KEY);

// Bibliotecas principais
import express from "express";
import cors from "cors";

// Swagger
import { swaggerUi, swaggerSpec } from "./docs/swagger.js";

// Rotas da aplicação
import aiRoutes from "./routes/aiRoutes.js";

// Cria instância do servidor Express
const app = express();

// Middleware para permitir comunicação entre diferentes origens
app.use(cors());

// Middleware que permite trabalhar com JSON no body das requisições
app.use(express.json());

// rota da documentação da API
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Define rota base para funcionalidades de IA
app.use("/api/ai", aiRoutes);

// Define porta do servidor
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    message: "AI Task Generator API is running successfully.",
    docs: "/api-docs"
  });
});

// Inicializa o servidor
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});