import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";
import mammoth from "mammoth";

// Helper to extract text from files
async function extractText(fileBuffer: Buffer, filename: string): Promise<string> {
  const ext = path.extname(filename).toLowerCase();
  
  if (ext === ".pdf") {
    try {
      // NOTE: pdf-lib doesn't extract text directly. For production, consider using pdf-parse or tesseract.js for OCR.
      // Here we return a placeholder and rely on user-provided text.
      return "PDF content extraction not implemented in this demo.";
    } catch (e) {
      console.error("PDF parse error:", e);
      return "Error reading PDF.";
    }
  } else if (ext === ".docx") {
    try {
      const result = await mammoth.extractRawText({ buffer: fileBuffer });
      return result.value || "";
    } catch (e) {
      console.error("DOCX parse error:", e);
      return "Error reading DOCX.";
    }
  } else {
    // Assume plain text
    return fileBuffer.toString("utf-8");
  }
}

// Generate blog content using Mistral
async function generateBlogWithMistral(apiKey: string, userInput: string) {
  const systemPrompt = `You are a content writer for Dice, India's corporate spend orchestration platform. 
  Dice is India's corporate spend orchestration platform. 500K+ employees, 150K+ vendors, $1.5B+ processed annually.
  Products: Expense Management, Procurement (P2P), Accounts Payable, Travel Management, Bill Payments, Imprest Payments.
  AI Products: PayableGPT, Scanner Room.
  Integrations: SAP, Oracle, Tally, UPI/NPCI, etc.
  Compliance: SOC 2 Type II, ISO 27001, GST validation.
  
  Your task:
  1. Generate a compelling blog title based on the user's input.
  2. Enhance the user's content into a full blog post (3-4 sections) while preserving the original meaning.
  3. Identify 3-5 relevant keywords for SEO.
  4. Return JSON with: { title: string, content: string, keywords: string[] }`;

  const userPrompt = `Enhance this content into a Dice blog post:
"${userInput}"

Guidelines:
- Keep the original core message intact.
- Add Dice context where relevant (spend management, automation, compliance).
- Structure: Intro, 2-3 body sections, conclusion.
- Tone: Professional, insightful, slightly conversational.
- Output JSON only.`;

  const res = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "mistral-small-latest",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
      response_format: { type: "json_object" },
    }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("Mistral API error:", res.status, errorText);
    throw new Error(`Mistral API error: ${res.status}`);
  }

  const data = await res.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty response from Mistral");

  return JSON.parse(content);
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const text = formData.get("text") as string | null;

    if (!file && !text) {
      return NextResponse.json({ error: "Please provide a file or text." }, { status: 400 });
    }

    let userInput = text || "";
    if (file) {
      const buffer = Buffer.from(await file.arrayBuffer());
      userInput = await extractText(buffer, file.name);
    }

    if (!userInput.trim()) {
      return NextResponse.json({ error: "No content to process." }, { status: 400 });
    }

    const apiKey = process.env.MISTRAL_API_KEY;

     console.log(apiKey, "-->>> 3")
    if (!apiKey) {
      return NextResponse.json({ error: "Mistral API key not configured." }, { status: 500 });
    }

    const aiResult = await generateBlogWithMistral(apiKey, userInput);

    // Store the generated blog
    const id = randomUUID().slice(0, 12);
    const blog = {
      id,
      title: aiResult.title,
      content: aiResult.content,
      keywords: aiResult.keywords,
      createdAt: new Date().toISOString(),
      slug: aiResult.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    };

    const dir = path.join(process.cwd(), "public", "generated");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `blog-${id}.json`), JSON.stringify(blog, null, 2));

    return NextResponse.json({ id, title: blog.title, slug: blog.slug, success: true });
  } catch (error: unknown) {
    console.error("Blog upload error:", error);
    return NextResponse.json(
      { error: "Failed to process content" },
      { status: 500 }
    );
  }
}