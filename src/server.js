// Importa bibliotecas principais
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Importa rotas da aplicação
import aiRoutes from "./routes/aiRoutes.js";

// Carrega variáveis de ambiente
dotenv.config();

// Cria instância do servidor Express
const app = express();

// Middleware para permitir comunicação entre diferentes origens
app.use(cors());

// Middleware que permite trabalhar com JSON no body das requisições
app.use(express.json());

// Define rota base para funcionalidades de IA
app.use("/api/ai", aiRoutes);

// Define porta do servidor
const PORT = process.env.PORT || 3000;

// Inicializa o servidor
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});