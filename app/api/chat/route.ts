import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function POST(req: Request) {
  try {
    const { message, subject } = await req.json()
    const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash-lite' })

    const prompt = `You are an expert AI Study Buddy helping a student with the subject "${subject}". 
    Answer the following question clearly, concisely, and in a friendly manner. Use examples if needed.
    
    Student's Question: "${message}"`

    const result = await model.generateContent(prompt)
    return Response.json({ reply: result.response.text() })
  } catch (err: any) {
    return Response.json({ reply: 'Error connecting to AI.' }, { status: 500 })
  }
}