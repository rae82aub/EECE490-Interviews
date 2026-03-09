import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
  try {
    const { jobDescription } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: "GEMINI_API_KEY is missing in .env.local" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
You are an experienced interviewer.

Generate exactly 4 realistic interview questions based on this job description.

Job Description:
${jobDescription}

Rules:
- Return only 4 questions
- Make them interview-style
- No explanations
- No headings
- One question per line
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    console.log("Gemini raw text:", text);

    const questions = text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .map((line) => line.replace(/^\d+[\).\-\s]*/, ""))
      .filter((line) => line.includes("?"))
      .slice(0, 4);

    return Response.json({ questions });
  } catch (error) {
    console.error("Generate questions route error:", error);
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to generate questions",
      },
      { status: 500 }
    );
  }
}