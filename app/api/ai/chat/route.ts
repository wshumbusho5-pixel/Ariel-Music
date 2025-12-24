import { NextRequest, NextResponse } from 'next/server';
import { getOllamaClient } from '@/lib/ai/ollama-client';

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const ollamaClient = getOllamaClient();

    // Check if Ollama is available
    const isAvailable = await ollamaClient.checkConnection();
    if (!isAvailable) {
      return NextResponse.json(
        { error: 'AI assistant is not available. Please make sure Ollama is running.' },
        { status: 503 }
      );
    }

    // Get response from Ollama
    const response = await ollamaClient.chat(message, history || []);

    return NextResponse.json({ response });
  } catch (error) {
    console.error('AI chat error:', error);
    return NextResponse.json(
      { error: 'Failed to process your message' },
      { status: 500 }
    );
  }
}

// Streaming endpoint
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const message = searchParams.get('message');

  if (!message) {
    return NextResponse.json(
      { error: 'Message is required' },
      { status: 400 }
    );
  }

  try {
    const ollamaClient = getOllamaClient();

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of ollamaClient.chatStream(message)) {
            controller.enqueue(encoder.encode(chunk));
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch (error) {
    console.error('AI stream error:', error);
    return NextResponse.json(
      { error: 'Failed to stream response' },
      { status: 500 }
    );
  }
}
