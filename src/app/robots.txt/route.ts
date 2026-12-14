import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

const ALLOWED_BOTS = [
  "*",
  "Googlebot",
  "Googlebot-Image",
  "AdsBot-Google",
  "AdsBot-Google-Mobile",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "cohere-ai",
  "Bytespider",
  "CCBot",
  "FacebookBot",
  "Amazonbot",
];

export async function GET() {
  const blocks = ALLOWED_BOTS.map(
    (ua) => `User-agent: ${ua}\nAllow: /\nDisallow: /count\nDisallow: /api/`
  ).join("\n\n");

  const body = [
    "# Riyadh Packers Movers - Robots & AI Content Signals",
    "# Content-Signal specifies permissions for Search, AI Input/RAG, and AI Training",
    "Content-Signal: search=yes, ai-input=yes, ai-train=yes",
    "",
    blocks,
    "",
    `Sitemap: ${SITE_CONFIG.baseUrl}/sitemap.xml`,
    "",
  ].join("\n");

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
