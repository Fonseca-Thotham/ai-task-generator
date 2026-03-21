const generateBtn = document.getElementById("generateBtn");
const goalInput = document.getElementById("goal");
const output = document.getElementById("output");
const statusText = document.getElementById("status");

// URL da sua API em produção
const API_URL = "https://ai-task-generator-q4vl.onrender.com/api/ai/generate";

generateBtn.addEventListener("click", async () => {
  const goal = goalInput.value.trim();

  if (!goal) {
    statusText.textContent = "Please enter a goal before generating tasks.";
    output.textContent = "Your generated tasks will appear here...";
    return;
  }

  statusText.textContent = "Generating tasks with AI...";
  output.textContent = "";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ goal })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong while generating tasks.");
    }

    output.textContent = data.tasks;
    statusText.textContent = "Tasks generated successfully.";
  } catch (error) {
    statusText.textContent = "Failed to generate tasks.";
    output.textContent = error.message;
  }
});