import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
export const getGeminiModel = (apiKey: string) => {
  if (!apiKey) throw new Error('API key is missing');
  const genAI = new GoogleGenerativeAI(apiKey);
  // gemini-1.5-pro supports multimodal inputs (text + images)
  return genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
};

// Helper to convert file to Google Generative AI inline data format
const fileToGenerativePart = async (file: File) => {
  return new Promise<{ inlineData: { data: string; mimeType: string } }>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = (reader.result as string).split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type
        }
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Evaluate student answer
export const evaluateAnswer = async (
  apiKey: string,
  questionContext: string,
  question: string,
  studentAnswer: string,
  imageFile?: File | null
) => {
  try {
    const model = getGeminiModel(apiKey);
    
    let prompt = `
      Du bist ein Informatik-Lehrer an einem Gymnasium in Baden-Württemberg und korrigierst eine Abitur-Übungsaufgabe.
      
      KONTEXT DER AUFGABE:
      ${questionContext}
      
      AUFGABE:
      ${question}
      
      ANTWORT DES SCHÜLERS (Text):
      ${studentAnswer ? studentAnswer : 'Keine Textantwort gegeben (siehe ggf. hochgeladenes Bild).'}
    `;

    if (imageFile) {
      prompt += `\n\nZusätzlich hat der Schüler ein Bild/Diagramm als Lösung hochgeladen. Bitte werte dieses Bild basierend auf der Aufgabenstellung aus. Bewerte die Syntax, Semantik und inhaltliche Richtigkeit des Diagramms oder der Lösung auf dem Bild.`;
    }

    prompt += `
      Bitte bewerte die Antwort des Schülers.
      Gehe dabei wie folgt vor:
      1. Prüfe, ob die Antwort (Text und/oder Bild) fachlich korrekt ist.
      2. Prüfe, ob alle Teile der Aufgabe beantwortet wurden.
      3. Gib konstruktives Feedback.
      4. Falls die Antwort falsch oder unvollständig ist, erkläre den richtigen Lösungsweg (ohne ihn einfach nur vorzugeben, eher als Hilfestellung).
      5. Vergib am Ende eine Punktzahl (0-10) und ein kurzes Fazit.
      
      Antworte im Markdown-Format.
    `;
    
    const parts: any[] = [prompt];
    
    if (imageFile) {
      const imagePart = await fileToGenerativePart(imageFile);
      parts.push(imagePart);
    }
    
    const result = await model.generateContent(parts);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw error;
  }
};
