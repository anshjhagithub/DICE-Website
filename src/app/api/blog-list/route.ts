import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const dir = path.join(process.cwd(), "public", "generated");
    if (!fs.existsSync(dir)) {
      return NextResponse.json({ blogs: [] });
    }

    const files = fs.readdirSync(dir);
    const blogFiles = files.filter(f => f.startsWith("blog-") && f.endsWith(".json"));
    
    const blogs = blogFiles.map(filename => {
      try {
        const content = fs.readFileSync(path.join(dir, filename), "utf-8");
        return JSON.parse(content);
      } catch (e) {
        console.error("Error reading blog file:", filename, e);
        return null;
      }
    }).filter(Boolean).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({ blogs });
  } catch (error) {
    console.error("Blog list error:", error);
    return NextResponse.json({ blogs: [], error: "Failed to fetch blogs" }, { status: 500 });
  }
}