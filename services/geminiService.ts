import { GoogleGenAI } from "@google/genai";
import { SummaryStyle, STYLE_LABELS } from "../types";

/**
 * Sends PDF page images to Gemini for full translation with specific formatting.
 */
export const translateAndSummarize = async (
  pdfImages: string[],
  style: SummaryStyle,
  apiKey: string,
  modelId: string
): Promise<string> => {
  try {
    if (!apiKey) {
      throw new Error("API Key가 설정되지 않았습니다. 설정 메뉴에서 API Key를 입력해주세요.");
    }

    const ai = new GoogleGenAI({ apiKey: apiKey });

    let styleInstruction = "";

    // Customize instruction based on selected style for TRANSLATION
    switch (style) {
      // --- Original 10 Styles ---
      case 'minimal':
        styleInstruction = "Translate literally and faithfully. Keep formatting simple and clean. Do not add unnecessary embellishments.";
        break;
      case 'notion':
        styleInstruction = "Use a Notion-style format. Use bolding for key terms, use callout blocks (blockquotes) for important definitions found in the text.";
        break;
      case 'cards':
        styleInstruction = "Separate distinct paragraphs or topics visually. The output should look like a collection of information cards.";
        break;
      case 'manual':
        styleInstruction = "Use an imperative, instructional tone (e.g., 'Check this...', 'Observe that...'). Clear, step-by-step phrasing.";
        break;
      case 'dashboard':
        styleInstruction = "Highlight every numerical figure, statistic, or percentage in **Bold** or separate them into mini-lists. Focus on the data.";
        break;
      case 'report':
        styleInstruction = "Use a formal, professional business/academic report tone. Use 'It is observed that...' style phrasing. High formality.";
        break;
      case 'dev':
        styleInstruction = "Keep all technical terms, variable names, and function names in English. Do not translate industry-standard jargon. Use code blocks for code.";
        break;
      case 'presentation':
        styleInstruction = "Translate into a spoken, presentation-style script. Short sentences. Engaging tone intended for an audience.";
        break;
      case 'story':
        styleInstruction = "Translate into a flowing narrative. Connect sentences smoothly like an essay or story. High readability.";
        break;
      case 'wiki':
        styleInstruction = "Format like a Wiki page. Concise, objective tone. Use headers frequently to structure the information.";
        break;

      // --- New 10 Styles ---
      case 'academic':
        styleInstruction = "Translate using strict academic Korean (e.g., use '본 연구는...', '사료된다'). Maintain citation formats perfectly. Passive voice is acceptable.";
        break;
      case 'blog':
        styleInstruction = "Translate into a friendly Tech Blog post style. Use polite Korean (Haeyo-che, ~해요). Use bold text for emphasis. Make it engaging.";
        break;
      case 'eli5':
        styleInstruction = "Explain Like I'm 5. Translate the content but simplify the language drastically. Use analogies. Use very simple Korean.";
        break;
      case 'marketing':
        styleInstruction = "Translate as if it's a sales copy or marketing material. Use punchy, persuasive language. Focus on benefits and results.";
        break;
      case 'legal':
        styleInstruction = "Translate using legal contract terminology. Be extremely precise. Use conservative phrasing.";
        break;
      case 'bullet':
        styleInstruction = "Translate every paragraph into a bulleted list item. Break down long sentences into sub-bullets for quick scanning.";
        break;
      case 'news':
        styleInstruction = "Translate like a newspaper article. Use a journalistic tone (e.g., '~했다', '밝혔다'). Objective and factual.";
        break;
      case 'email':
        styleInstruction = "Format the translation as a business email. 'Dear Team, here is the translated content...'. Professional and polite.";
        break;
      case 'textbook':
        styleInstruction = "Translate like a textbook. Define difficult terms in parentheses. Use a didactic, educational tone.";
        break;
      case 'debate':
        styleInstruction = "Frame the translation as a Q&A or a dialogue where the content answers implied questions. Use a conversational debate tone.";
        break;

      default:
        styleInstruction = "Translate faithfully to Korean.";
    }

    const systemPrompt = `
      You are an expert translator fluent in both English and Korean.
      Your goal is to read the provided document images and translate the content into natural, high-quality Korean.

      **CRITICAL INSTRUCTION:** 
      - **OUTPUT MUST BE IN KOREAN.** 
      - Do NOT just transcribe the English text. The user cannot read English. You MUST translate it.
      - If the text is already in Korean, refine it. 
      - Validate that your final output is in Korean before finishing.

      **Handling Content:**
      1. **Text (Paragraphs, Sentences):** Translate all explanatory text into Korean (한국어).
      2. **Mathematics & Formulas:** Keep LaTeX formulas, variables, and numbers exactly as they are in the original. Do NOT translate variable names (e.g. keep "PE", "pos", "sin", "cos" as is).
      3. **Technical Terms:** You may keep key technical terms in English (e.g., "Transformer", "Self-Attention") or provide the Korean translation with the English term in parentheses.
      4. **Code:** Keep code blocks unchanged.
      5. **Structure:** Preserve the structure of the document (headers, paragraphs).

      **Style Guide:**
      Apply the following style/tone to your Korean workflow:
      "${STYLE_LABELS[style]}"
      Details: ${styleInstruction}

      **Formatting Rules:**
      - Output valid Markdown.
      - Start your response immediately with the Korean translation.
    `;

    // Prepare content parts
    const parts: any[] = [{ text: systemPrompt }];

    // Add images
    pdfImages.forEach((base64String) => {
      // base64String is like "data:image/jpeg;base64,....."
      const base64Data = base64String.split(',')[1];
      const mimeType = base64String.split(';')[0].split(':')[1];

      parts.push({
        inlineData: {
          mimeType: mimeType,
          data: base64Data
        }
      });
    });

    const response = await ai.models.generateContent({
      model: modelId,
      contents: { parts: parts },
    });

    return response.text || "번역 결과를 생성할 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error; // Re-throw to handle in UI
  }
};