import { NextResponse } from 'next/server';
import { Groq } from 'groq-sdk';
import { createClient } from '@supabase/supabase-js';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: Request) {
  try {
    const { subject, topics, examDate } = await req.json();

    const prompt = `Create a structured study plan for the subject "${subject}" covering the following topics: "${topics}". The exam is on ${examDate}. Output ONLY a valid JSON array of objects representing days until the exam. Example format: [{"day": "Day 1", "task": "Review basic arrays"}]. Do not write any conversational text or markdown wrappers outside the JSON array code block.`;

   //   UPDATED WORKING CODE
const chatCompletion = await groq.chat.completions.create({
  messages: [{ role: 'user', content: prompt }],
  model: 'llama-3.3-70b-versatile', // <-- Swapped to a currently hosted model
  temperature: 0.5,
});


    const rawResponse = chatCompletion.choices[0]?.message?.content || '[]';
    // Clean potential markdown wrap responses
    const jsonString = rawResponse.substring(rawResponse.indexOf('['), rawResponse.lastIndexOf(']') + 1);
    const schedule = JSON.parse(jsonString);

    // Save directly to database
    const { data, error } = await supabase
      .from('study_plans')
      .insert([{ subject, topics, exam_date: examDate, schedule }])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, plan: data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

