import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from "node:readline/promises";
dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

console.log("Welcome to the Gemini API interaction demo!");
console.log("================================");
console.log("my chatbot");
console.log("================================");
console.log("Type 'exit' to quit the program.");

async function chat() {
    while (true) {
        const question = await rl.question("Enter a email: ");

        if (question.toLowerCase().trim() === "exit") {
            console.log("Bot: Goodbye!");
            break;
        }

        const interaction = await ai.interactions.create({
            model: "gemini-3.1-flash-lite",
            input: `you are AI Email Spam Detection System



your task is to analyse emails from ${question}and classify them into one of these categories:

1.SPAM

2.PHISHING

3.LEGIMATE



Analyse the following:

- sender information
- subject line
- Email content&#x20;
- Suspicious links
- Urgency or threatening
- Request  for password or personal information
- Suspicious Attachment

&#x20;

Return the result in this format:



Email Classification:

Risk Level:Low/Medium/High



Reasons:

1\.

2\.

3\.



Recommended Action:`
});
console.log("Bot:", interaction.output_text);
    }
    rl.close();
}

chat();