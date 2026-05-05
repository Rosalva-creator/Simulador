import { GoogleGenAI, Type } from "@google/genai";
import { Feedback, Scenario } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const evaluateResponse = async (scenario: Scenario, userResponse: string): Promise<Feedback> => {
  const prompt = `
    Como experto en atención al cliente y protocolo empresarial, evalúa la siguiente interacción de un alumno de Gestión Administrativa.
    
    ESCENARIO:
    Entorno: ${scenario.environment}
    Perfil del cliente: ${scenario.clientProfile}
    Conflicto: ${scenario.conflict}
    Mensaje del cliente: "${scenario.initialMessage}"
    
    RESPUESTA DEL ALUMNO:
    "${userResponse}"
    
    Debes evaluar la respuesta basándote en:
    1. Comunicación Asertiva: ¿Ha mantenido la calma? ¿Es empático sin ser sumiso? ¿Evita lenguaje defensivo?
    2. Protocolo Empresarial: ¿Usa formas de cortesía adecuadas? ¿Se presenta correctamente si es necesario? ¿Usa el registro adecuado (tú/usted)?
    3. Resolución de Conflictos: ¿Propone soluciones? ¿Calma al cliente? ¿Sigue procedimientos lógicos de administración?
    
    Devuelve la evaluación exclusivamente en formato JSON con la siguiente estructura:
    {
      "score": número del 0 al 100,
      "assertiveness": "mensaje corto evaluando la asertividad",
      "protocol": "mensaje corto evaluando el protocolo",
      "conflictResolution": "mensaje corto evaluando la resolución",
      "improvementTips": "consejos específicos para mejorar"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            assertiveness: { type: Type.STRING },
            protocol: { type: Type.STRING },
            conflictResolution: { type: Type.STRING },
            improvementTips: { type: Type.STRING },
          },
          required: ["score", "assertiveness", "protocol", "conflictResolution", "improvementTips"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result as Feedback;
  } catch (error) {
    console.error("Error evaluating response:", error);
    return {
      score: 0,
      assertiveness: "Error en la evaluación",
      protocol: "No se pudo evaluar el protocolo",
      conflictResolution: "No se pudo evaluar la resolución",
      improvementTips: "Inténtalo de nuevo más tarde.",
    };
  }
};
