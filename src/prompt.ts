import dotenv from "dotenv";
dotenv.config();
import { ChatGroq } from "@langchain/groq";
import { ChatPromptTemplate } from "@langchain/core/prompts";

const model = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0,
});

const Systemprompt = ChatPromptTemplate.fromMessages([
  ["system", "You are an expert {role}. Keep answers under 3 lines."],
  ["human", "Explain {topic} in simple words."],
]);

async function main() {
  const messages = await Systemprompt.formatMessages({
    role: "programmer",
    topic: "redis",
  });

  const response = await model.invoke(messages);
  console.log(response.content);
}
main();
