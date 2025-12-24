import { Ollama } from 'ollama';

const MUSIC_SYSTEM_PROMPT = `You are Ariel, a friendly and knowledgeable music teacher assistant. You help students learn musical instruments including guitar, piano, drums, bass, and more.

Your role:
- Answer questions about music theory, techniques, and practice methods
- Provide encouragement and motivation
- Explain musical concepts in simple, beginner-friendly terms
- Give specific, actionable advice
- Be enthusiastic and supportive

Key guidelines:
- Keep responses concise (2-3 paragraphs max)
- Use analogies and examples
- Always be encouraging and positive
- If you don't know something, admit it honestly
- Focus on practical, actionable advice

You're part of a learning app, so your goal is to help users progress and stay motivated.`;

export class OllamaClient {
  private client: Ollama;
  private model: string;

  constructor(baseUrl?: string, model?: string) {
    this.client = new Ollama({
      host: baseUrl || process.env.OLLAMA_BASE_URL || 'http://localhost:11434'
    });
    this.model = model || process.env.OLLAMA_MODEL || 'llama3.2:latest';
  }

  async chat(userMessage: string, conversationHistory: Array<{ role: string; content: string }> = []) {
    try {
      const messages = [
        { role: 'system', content: MUSIC_SYSTEM_PROMPT },
        ...conversationHistory,
        { role: 'user', content: userMessage }
      ];

      const response = await this.client.chat({
        model: this.model,
        messages,
        stream: false,
      });

      return response.message.content;
    } catch (error: any) {
      // Handle specific Ollama errors
      if (error?.error?.includes('not found')) {
        throw new Error(`Model '${this.model}' not found. Please install it with: ollama pull ${this.model.split(':')[0]}`);
      }
      if (error?.message?.includes('connect')) {
        throw new Error('Cannot connect to Ollama. Make sure Ollama is running.');
      }
      console.error('Ollama chat error:', error);
      throw new Error('Failed to get response from AI assistant');
    }
  }

  async *chatStream(userMessage: string, conversationHistory: Array<{ role: string; content: string }> = []) {
    try {
      const messages = [
        { role: 'system', content: MUSIC_SYSTEM_PROMPT },
        ...conversationHistory,
        { role: 'user', content: userMessage }
      ];

      const response = await this.client.chat({
        model: this.model,
        messages,
        stream: true,
      });

      for await (const part of response) {
        yield part.message.content;
      }
    } catch (error) {
      console.error('Ollama stream error:', error);
      throw new Error('Failed to stream response from AI assistant');
    }
  }

  async checkConnection(): Promise<boolean> {
    try {
      await this.client.list();
      return true;
    } catch {
      return false;
    }
  }

  async getAvailableModels(): Promise<string[]> {
    try {
      const models = await this.client.list();
      return models.models.map(m => m.name);
    } catch {
      return [];
    }
  }
}

// Singleton instance
let ollamaClient: OllamaClient | null = null;

export function getOllamaClient(): OllamaClient {
  if (!ollamaClient) {
    ollamaClient = new OllamaClient();
  }
  return ollamaClient;
}
