import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')
const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash-lite' })

export async function POST(req: Request) {
  try {
    const { name, exam_date, weak_areas, daily_hours } = await req.json()

    const prompt = `You are a study planner. Generate a study plan.
Subject: ${name}
Exam Date: ${exam_date}
Weak Areas: ${weak_areas || 'none'}
Daily Hours: ${daily_hours}

Return ONLY a valid JSON array (no markdown):
[{"date": "YYYY-MM-DD", "tasks": ["task 1", "task 2"]}]`

    const result = await model.generateContent(prompt)
    const text = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim()
    const plan = JSON.parse(text)

    return Response.json({ plan })
  } catch (err: any) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}