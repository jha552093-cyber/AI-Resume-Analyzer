import { NextResponse } from 'next/server';
import { ai } from '@/services/ai';

export async function POST(req: Request) {
  try {
    const { messages, message, resumeContext, jobContext } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const response = await ai.generateChatResponse(
      messages || [],
      message,
      resumeContext || '',
      jobContext || ''
    );

    return NextResponse.json({
      role: 'assistant',
      content: response
    });
  } catch (e: any) {
    console.error('Chat API error:', e);
    return NextResponse.json({ error: e.message || 'Internal Server Error' }, { status: 500 });
  }
}
