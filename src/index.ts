import dotenv from "dotenv";
dotenv.config();
import { ChatGroq } from "@langchain/groq";

import { SystemMessage, HumanMessage } from "@langchain/core/messages";

const model = new ChatGroq({
  model: "llama-3.3-70b-versatile",

    temperature: 1,      // 0 = consistent answers, 1 = creative/random
    maxTokens: 20,      // limit how long the reply is
});
 
async function main() {
  const response = await model.invoke([
    new SystemMessage("You are a helpful  teacher"),
    new HumanMessage("What is langchain ?"),
  ]);
  console.log(response.content);
}

main();


