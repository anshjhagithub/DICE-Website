import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const apiKey = process.env.MISTRAL_API_KEY;
    
    return NextResponse.json({
      success: true,
      apiKey: apiKey ? "API key is present" : "API key is missing",
      apiKeyLength: apiKey ? apiKey.length : 0,
      hasApiKey: !!apiKey
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 });
  }
}