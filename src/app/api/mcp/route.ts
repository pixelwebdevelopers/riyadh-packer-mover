import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";
import { getPublishedDistricts } from "@/data/districtsData";
import { ROUTES_DATA } from "@/data/routesData";

export async function GET() {
  return NextResponse.json(
    {
      name: "riyadh-packers-movers",
      version: "1.0.0",
      protocol: "mcp-streamable-http",
      documentation: `${SITE_CONFIG.baseUrl}/llms.txt`,
      tools: [
        "get_moving_rates",
        "list_riyadh_districts",
        "list_intercity_routes",
      ],
    },
    {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}

export async function POST(req: NextRequest) {
  let body: { id?: unknown; method?: string; params?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400 }
    );
  }

  const id = body.id ?? null;
  const method = body.method ?? "";

  if (method === "initialize") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {}, resources: {} },
        serverInfo: { name: "riyadh-packers-movers", version: "1.0.0" },
      },
    });
  }

  if (method === "tools/list") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: {
        tools: [
          {
            name: "get_moving_rates",
            description: "Returns official 2026 SAR moving price benchmarks in Riyadh and contact details.",
            inputSchema: { type: "object", properties: {} },
          },
          {
            name: "list_riyadh_districts",
            description: "Lists published Riyadh districts covered with 20-30 min dispatch.",
            inputSchema: {
              type: "object",
              properties: {
                zone: { type: "string", enum: ["central", "north", "east", "west", "south"] },
              },
            },
          },
          {
            name: "list_intercity_routes",
            description: "Lists intercity Saudi moving routes from Riyadh with SAR pricing and transit times.",
            inputSchema: { type: "object", properties: {} },
          },
        ],
      },
    });
  }

  if (method === "tools/call") {
    const toolName = String(body.params?.name ?? "");
    if (toolName === "get_moving_rates") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                brand: "Riyadh Packers Movers (شركة نقل عفش بالرياض)",
                phone: "+966 53 032 8860",
                whatsapp: "https://wa.me/966530328860",
                currency: "SAR",
                rates: {
                  studioOrSingleRoom: "300 - 450 SAR",
                  twoBedroomApartment: "450 - 650 SAR",
                  threeBedroomApartment: "650 - 950 SAR",
                  detachedVilla: "1,500 - 2,800+ SAR",
                  splitAcServicePerUnit: "120 - 180 SAR",
                  kitchenCarpentry: "250 - 450 SAR",
                },
              }),
            },
          ],
        },
      });
    }

    if (toolName === "list_riyadh_districts") {
      const zoneFilter = body.params?.arguments && typeof body.params.arguments === "object"
        ? (body.params.arguments as Record<string, unknown>).zone
        : undefined;
      const districts = getPublishedDistricts()
        .filter((d) => !zoneFilter || d.zoneKey === zoneFilter)
        .map((d) => ({
          slug: d.slug,
          nameEn: d.name.en,
          nameAr: d.name.ar,
          zone: d.zoneKey,
          startingPrice: d.startingPrice,
          url: `${SITE_CONFIG.baseUrl}/areas/${d.slug}`,
        }));
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(districts) }] },
      });
    }

    if (toolName === "list_intercity_routes") {
      const routes = Object.values(ROUTES_DATA).map((r) => ({
        slug: r.slug,
        name: r.name.en,
        distance: r.distance,
        transitTime: r.transitTime,
        priceRange: r.priceRange,
        url: `${SITE_CONFIG.baseUrl}/routes/${r.slug}`,
      }));
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(routes) }] },
      });
    }
  }

  return NextResponse.json(
    { jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } },
    { status: 404 }
  );
}
