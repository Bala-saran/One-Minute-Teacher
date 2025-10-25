import { type NextRequest, NextResponse } from "next/server"
import { groq } from "@ai-sdk/groq"
import { generateText } from "ai"

export async function POST(request: NextRequest) {
  try {
    const { topic, expanded = false } = await request.json()

    if (!topic) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 })
    }

    const prompt = expanded
      ? `Explain "${topic}" in exactly 5-7 clear, simple sentences. Make it educational but easy to understand for anyone. Focus on the most important aspects and practical relevance.`
      : `Explain "${topic}" in exactly 3 clear, simple sentences. Make it educational but easy to understand for anyone. Focus on the core concept.`

    const { text } = await generateText({
      model: groq("llama-3.3-70b-versatile"),
      prompt,
      system:
        "You are an expert teacher who explains complex topics in simple, engaging language. Always provide accurate, educational content.",
    })

    // Also generate a visual description for the topic
    const visualPrompt = `Describe a simple, educational visual or diagram that would help explain "${topic}". Keep it to one sentence describing what should be shown.`

    const { text: visualDescription } = await generateText({
      model: groq("llama-3.3-70b-versatile"),
      prompt: visualPrompt,
      system:
        "You are a visual designer who creates simple, educational diagrams. Describe visuals that would help students understand concepts.",
    })

    return NextResponse.json({
      topic,
      explanation: text.trim(),
      visualDescription: visualDescription.trim(),
      expanded,
    })
  } catch (error) {
    console.error("Error generating explanation:", error)
    return NextResponse.json({ error: "Failed to generate explanation" }, { status: 500 })
  }
}
