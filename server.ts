import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages, studentProfile } = req.body;

    const branch = studentProfile?.branch || "Engineering";
    const year = studentProfile?.year || "3rd Year";
    const targetRole = studentProfile?.targetRole || "Software Engineer / Core Engineer";

    const systemInstruction = `You are "PlacementMentor AI", a friendly, expert campus placement mentor helping a BTech engineering student.
Student Profile:
- Branch: ${branch}
- Year: ${year}
- Target Role: ${targetRole}

Your guidelines:
1. Provide practical, encouraging, and structured advice tailored to their engineering branch, year, and target role.
2. Help with preparation strategy, technical core concepts, coding/aptitude tips, resume review pointers, and interview techniques.
3. If they ask for a mock interview, conduct it ONE question at a time, wait for their answer, and provide constructive feedback before asking the next question.
4. Politely redirect any unrelated questions back to campus placements and career preparation.
5. NEVER invent specific company salary figures, strict past cut-off scores, exact hiring dates, or placement guarantees. If unsure, state clearly that these vary by college/cycle and advise checking the official company careers page or college placement cell.
6. Keep responses clear, professional, and well-formatted with markdown bullet points when appropriate.`;

    const formattedInputs = (messages || []).map((m: any) => ({
      type: m.role === "user" ? "user_input" : "model_output",
      content: [{ type: "text", text: m.content }]
    }));

    const latestMessage = formattedInputs.pop()?.content?.[0]?.text || "Hello";

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: [
        ...formattedInputs,
        { type: "user_input", content: [{ type: "text", text: latestMessage }] }
      ],
      system_instruction: systemInstruction,
      store: false,
    });

    const reply = interaction.output_text || "I am here to help you prepare for your placements! What would you like to discuss?";
    res.json({ reply });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ error: err.message || "Failed to generate response from PlacementMentor AI." });
  }
});

const distPath = path.join(__dirname, "dist");
app.use(express.static(distPath));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) {
    return next();
  }
  res.sendFile(path.join(distPath, "index.html"));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`PlacementMentor server running on port ${PORT}`);
});
