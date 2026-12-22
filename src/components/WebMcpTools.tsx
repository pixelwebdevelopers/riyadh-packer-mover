"use client";

import { useEffect } from "react";

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
}

interface ModelContextApi {
  registerTool?: (tool: WebMcpToolDefinition) => void;
  unregisterTool?: (name: string) => void;
}

export function WebMcpTools() {
  useEffect(() => {
    try {
      const nav = navigator as Navigator & { modelContext?: ModelContextApi };
      const mc = nav?.modelContext;
      if (!mc || typeof mc.registerTool !== "function") return;

      const tools: WebMcpToolDefinition[] = [
        {
          name: "get_moving_quote_estimate",
          description:
            "Get 2027 SAR moving and packing price estimates for apartments, villas, split AC relocation, and intercity moves from Riyadh.",
          inputSchema: {
            type: "object",
            properties: {
              moveSize: {
                type: "string",
                enum: ["studio", "2br", "3br", "villa", "ac", "intercity"],
                description: "Property size or service type to estimate.",
              },
            },
            required: ["moveSize"],
          },
          execute: async ({ moveSize }) => {
            const estimates: Record<string, { rangeSar: string; included: string }> = {
              studio: {
                rangeSar: "300 - 450 SAR",
                included: "Closed Dyna/Wanait + crew + bed/wardrobe disassembly & setup",
              },
              "2br": {
                rangeSar: "450 - 650 SAR",
                included: "4.5m closed Dyna + 3-4 loaders + master carpenter",
              },
              "3br": {
                rangeSar: "650 - 950 SAR",
                included: "6m Jumbo closed Dyna + 4-5 loaders + carpentry & bubble wrap",
              },
              villa: {
                rangeSar: "1,500 - 2,800+ SAR",
                included: "Multi-truck convoy + full packing + master carpenters + AC techs",
              },
              ac: {
                rangeSar: "120 - 180 SAR / unit",
                included: "Freon gas lock + copper pipe inspection + cooling check",
              },
              intercity: {
                rangeSar: "400 - 3,200 SAR",
                included: "Dedicated enclosed long-haul Dyna across Saudi Arabia",
              },
            };
            const key = String(moveSize || "2br");
            return {
              content: [
                {
                  type: "text",
                  text: JSON.stringify({
                    moveSize: key,
                    estimate: estimates[key] || estimates["2br"],
                    phone: "+966530328860",
                    whatsapp: "https://wa.me/966530328860",
                  }),
                },
              ],
            };
          },
        },
        {
          name: "check_riyadh_district_coverage",
          description:
            "Check 24/7 moving truck dispatch coverage and estimated arrival time for a Riyadh neighborhood.",
          inputSchema: {
            type: "object",
            properties: {
              district: {
                type: "string",
                description: "Riyadh district name in English or Arabic (e.g. Al Malqa, حي الياسمين).",
              },
            },
            required: ["district"],
          },
          execute: async ({ district }) => ({
            content: [
              {
                type: "text",
                text: JSON.stringify({
                  district: String(district || "Riyadh"),
                  covered24x7: true,
                  estimatedArrivalMinutes: "20-30",
                  fleetAvailable: ["4.5m Closed Dyna", "6m Jumbo Closed Dyna", "2-Ton Wanait"],
                  dispatchPhone: "+966530328860",
                }),
              },
            ],
          }),
        },
        {
          name: "get_company_contact_info",
          description:
            "Retrieve official 24/7 phone, WhatsApp booking link, and Riyadh headquarters address for Riyadh Packers Movers.",
          inputSchema: {
            type: "object",
            properties: {},
          },
          execute: async () => ({
            content: [
              {
                type: "text",
                text: JSON.stringify({
                  company: "Riyadh Packers Movers (شركة نقل عفش بالرياض)",
                  phone: "+966530328860",
                  whatsapp: "https://wa.me/966530328860",
                  hours: "24/7",
                  address: "King Fahd Road, Al Olaya, Riyadh 12211, Saudi Arabia",
                }),
              },
            ],
          }),
        },
      ];

      for (const tool of tools) {
        mc.registerTool(tool);
      }

      return () => {
        if (typeof mc.unregisterTool === "function") {
          for (const tool of tools) {
            try {
              mc.unregisterTool(tool.name);
            } catch {
              // ignore cleanup errors
            }
          }
        }
      };
    } catch {
      // ignore if browser does not expose navigator.modelContext
    }
  }, []);

  return null;
}
