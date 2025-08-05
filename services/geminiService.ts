
import { GoogleGenAI, Type } from "@google/genai";
import type { FormData, Diagnosis } from '../types.ts';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const diagnosisSchema = {
  type: Type.OBJECT,
  properties: {
    'Fault Status': { 
      type: Type.STRING,
      enum: ['Healthy', 'Fault Detected'],
      description: 'The overall status of the component.' 
    },
    'Fault Type': { 
      type: Type.STRING, 
      description: 'The specific type of fault detected (e.g., Overheating, Short Circuit). Should be "N/A" if healthy.'
    },
    'Explanation': { 
      type: Type.STRING, 
      description: 'A simple, clear explanation of the diagnosis.' 
    },
    'Suggested Repair Action': { 
      type: Type.STRING, 
      description: 'A concrete, actionable step the system can take to mitigate the fault. Should be "None required" if healthy.'
    },
    'Confidence Score': { 
      type: Type.NUMBER, 
      description: 'A score between 0.0 and 1.0 representing the confidence in the diagnosis.' 
    }
  },
  required: ['Fault Status', 'Fault Type', 'Explanation', 'Suggested Repair Action', 'Confidence Score']
};

export const runDiagnosis = async (data: FormData): Promise<Diagnosis> => {
  const prompt = `
    You are an expert in electronic circuit diagnostics and fault recovery. 
    Your task is to analyze real-time sensor data from an electronic circuit and identify if there is a fault. 
    If a fault is detected, classify its type, explain the cause in simple terms, and suggest a self-repair action the circuit can take.
    Also provide a confidence score for your diagnosis (between 0 and 1).

    If no fault is detected, clearly state that all parameters are within safe limits.
    
    Analyze the following data:
    - Component Name: ${data.componentName}
    - Voltage: ${data.voltage} V
    - Current: ${data.current} A
    - Temperature: ${data.temperature} °C
    - Signal Status: ${data.signalStatus}
    - Historical Fault Log: ${data.historicalLog || 'None'}

    Respond ONLY with a JSON object matching the specified schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: diagnosisSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);
    
    // Ensure the confidence score is a number, as Gemini might return it as a string in some edge cases
    parsedJson['Confidence Score'] = parseFloat(parsedJson['Confidence Score']);

    return parsedJson as Diagnosis;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the AI diagnostics service.");
  }
};