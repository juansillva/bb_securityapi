import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

export interface ResultadoIA {
  score: number;
  nivel_risco: "BAIXO" | "MEDIO" | "ALTO";
  motivos: string[];
  explicacao: string;
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function analisarGolpe(mensagem: string): Promise<ResultadoIA> {
  const prompt = `
        Você é um especialista em detecção de golpes digitais.

        Analise a mensagem abaixo e determine se ela possui características de golpe.

        Retorne obrigatoriamente:

        {
        "score": number,
        "nivel_risco": "BAIXO|MEDIO|ALTO",
        "motivos": [],
        "explicacao": ""
        }

        Mensagem:
        ${mensagem}
        `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",

    contents: prompt,

    config: {
      responseMimeType: "application/json",
    },
  });

  const content = response.text?.trim() || "";

  try {
    return JSON.parse(content);
  } catch {
    // fallback caso venha markdown
    const jsonMatch = content.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      console.error("Resposta Gemini:", content);

      throw new Error("Resposta inválida do Gemini");
    }

    return JSON.parse(jsonMatch[0]);
  }
}
