# 🤖 AI Task Generator API

An API that uses OpenAI to generate structured task lists based on user goals.

## 🚀 Features

* Generate tasks using AI
* REST API built with Express
* Swagger documentation
* Cloud deployment (Render)
* Secure environment variables

## 🛠️ Tech Stack

* Node.js
* Express
* OpenAI API
* Swagger (OpenAPI)
* Render

## 🌐 Live Demo

👉 https://ai-task-generator-q4vl.onrender.com/api-docs

## 📦 How to Run Locally

```bash
git clone https://github.com/Fonseca-Thotham/ai-task-generator.git
cd ai-task-generator
npm install
npm start
```

## ⚠️ Notes

This project requires a valid OpenAI API key with available quota/billing enabled.

If you receive a 429 error, please check your OpenAI usage and billing settings.

## 📌 API Endpoint

POST `/api/ai/generate`

```json
{
  "goal": "Learn JavaScript in 30 days"
}
```

---

Made by Matheus Fonseca 🚀
