import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "AI Task Generator API",
      version: "1.0.0",
      description: "API que usa OpenAI para gerar tarefas inteligentes"
    },
    servers: [
      {
        url: "http://localhost:3000"
      }
    ]
  },

  apis: ["./src/routes/*.js"]
};

const swaggerSpec = swaggerJSDoc(options);

export { swaggerUi, swaggerSpec };