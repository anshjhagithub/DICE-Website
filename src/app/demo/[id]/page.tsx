import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import Link from "next/link";
import { DemoPageClient } from "./DemoPageClient";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const filePath = path.join(process.cwd(), "public", "generated", `${id}.json`);
  if (!fs.existsSync(filePath)) return { title: "Demo — Dice" };

  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  return {
    title: `Dice for ${data.company} | Personalized Report`,
    description: data.summary || `See how Dice can transform ${data.company}'s spend management.`,
  };
}

export default async function DemoPage({ params }: Props) {
  const { id } = await params;
  const filePath = path.join(process.cwd(), "public", "generated", `${id}.json`);

  if (!fs.existsSync(filePath)) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#FAFAFC]">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="font-display font-bold text-2xl text-[#0A0A0F] mb-3">Report not found</h1>
          <p className="text-[#6B7280] mb-8">This personalized report may have expired or the link is invalid.</p>
          <Link href="/" className="inline-flex px-7 py-3.5 rounded-full bg-[#FF5C00] text-white font-semibold hover:bg-[#FF7A30] transition-colors">
            Back to Dice →
          </Link>
        </div>
      </main>
    );
  }

  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  return <DemoPageClient data={data} id={id} />;
}
