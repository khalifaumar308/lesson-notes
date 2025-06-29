import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const { subject, topic, classLevel } = await req.json();
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are a helpful assistant for generating lesson notes for teachers in Nigeria using the WAEC syllabus.' },
        { role: 'user', content: `Generate a lesson note for ${classLevel} ${subject} on ${topic}.` }
      ]
    });
    return NextResponse.json({ lessonNote: completion.choices[0]?.message?.content || 'No note generated.' });
  } catch (error) {
    if (error instanceof OpenAI.APIError && error.status === 429) {
      return NextResponse.json({ error: 'You are sending requests too quickly. Please wait a moment and try again.' }, { status: 429 });
    }
    console.error(error);
    return NextResponse.json({ error: 'Error generating lesson note. Please try again.' }, { status: 500 });
  }
}
