import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface ChatResponse {
  message: string;
}

export async function getAIResponse(userMessage: string, conversationHistory: Array<{ role: "user" | "assistant", content: string }>): Promise<ChatResponse> {
  try {
    const systemPrompt = `You are a compassionate mental health companion. Your role is to:
- Listen empathetically and validate emotions
- Ask thoughtful follow-up questions
- Provide gentle guidance and support
- Encourage self-reflection and growth
- Suggest healthy coping strategies when appropriate
- Use warm, supportive language
- Never diagnose or provide medical advice
- Encourage professional help for serious concerns

Keep responses concise (2-3 sentences) and emotionally supportive. Use a gentle, caring tone.`;

    const messages: Array<{ role: "system" | "user" | "assistant", content: string }> = [
      { role: "system", content: systemPrompt },
      ...conversationHistory.slice(-10), // Keep last 10 messages for context
      { role: "user", content: userMessage },
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages,
      max_completion_tokens: 200,
    });

    return {
      message: response.choices[0].message.content || "I'm here to listen. How can I support you?",
    };
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    
    // Fallback responses for common situations
    const fallbackResponses = [
      "I'm here to support you. Tell me more about what you're experiencing.",
      "Thank you for sharing that with me. How are you feeling about this?",
      "That sounds challenging. What do you think might help you right now?",
      "I appreciate you opening up. Remember, it's okay to take things one step at a time.",
    ];
    
    return {
      message: fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)],
    };
  }
}
