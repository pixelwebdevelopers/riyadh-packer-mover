import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  const serverCard = {
    $schema: "https://modelcontextprotocol.io/schemas/server-card/v1.json",
    serverInfo: {
      name: "riyadh-packers-movers",
      title: "Riyadh Packers Movers (شركة نقل عفش بالرياض)",
      version: "1.0.0",
    },
    name: "riyadh-packers-movers",
    version: "1.0.0",
    description:
      "Official Model Context Protocol (MCP) server for Riyadh Packers Movers — providing live 2026 SAR moving rate benchmarks, 58+ Riyadh district coverage, intercity Saudi route estimates, and 24/7 dispatch contact details.",
    endpoint: `${SITE_CONFIG.baseUrl}/api/mcp`,
    transport: {
      type: "streamable-http",
      endpoint: `${SITE_CONFIG.baseUrl}/api/mcp`,
    },
    capabilities: {
      tools: {
        listChanged: false,
      },
      resources: {
        subscribe: false,
        listChanged: false,
      },
      prompts: {
        listChanged: false,
      },
    },
    authentication: {
      required: false,
    },
    documentationUrl: `${SITE_CONFIG.baseUrl}/llms.txt`,
  };

  return NextResponse.json(serverCard, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
