import { NextRequest, NextResponse } from "next/server";
import { getContactCountCollection, ContactCountDoc } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours

function sanitizeMethod(raw: unknown): ContactCountDoc["method"] {
  if (raw === "phone" || raw === "whatsapp" || raw === "form") return raw;
  return "whatsapp";
}

export async function POST(request: NextRequest) {
  try {
    // Server-side cookie guard for 24h deduplication
    if (request.cookies.get("rpm_cc")?.value === "1") {
      return NextResponse.json({ counted: false, reason: "cookie_cooldown" }, { status: 200 });
    }

    let body: { visitorId?: unknown; method?: unknown; page?: unknown } = {};
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const rawVisitorId =
      typeof body.visitorId === "string" && body.visitorId.trim().length >= 6
        ? body.visitorId.trim().slice(0, 128)
        : request.cookies.get("rpm_vid")?.value || "";

    if (!rawVisitorId) {
      return NextResponse.json({ error: "Missing visitorId" }, { status: 400 });
    }

    const method = sanitizeMethod(body.method);
    const page =
      typeof body.page === "string" && body.page.startsWith("/")
        ? body.page.slice(0, 200)
        : "/";

    const collection = await getContactCountCollection();
    const cutoff = new Date(Date.now() - COOLDOWN_MS);

    const recentHit = await collection.findOne({
      visitorId: rawVisitorId,
      createdAt: { $gte: cutoff },
    });

    if (recentHit) {
      const res = NextResponse.json({ counted: false, reason: "window_deduped" }, { status: 200 });
      res.cookies.set("rpm_cc", "1", {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24,
      });
      return res;
    }

    await collection.insertOne({
      visitorId: rawVisitorId,
      method,
      page,
      createdAt: new Date(),
    });

    const res = NextResponse.json({ counted: true }, { status: 201 });
    res.cookies.set("rpm_vid", rawVisitorId, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
    res.cookies.set("rpm_cc", "1", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    return res;
  } catch (error) {
    console.error("POST /api/contact-count error:", error);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const collection = await getContactCountCollection();
    const now = Date.now();
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const last7d = new Date(now - 7 * 24 * 60 * 60 * 1000);
    const last30d = new Date(now - 30 * 24 * 60 * 60 * 1000);

    const [total, today, last7Days, last30Days, phone, whatsapp, form, recent] =
      await Promise.all([
        collection.countDocuments({}),
        collection.countDocuments({ createdAt: { $gte: startOfToday } }),
        collection.countDocuments({ createdAt: { $gte: last7d } }),
        collection.countDocuments({ createdAt: { $gte: last30d } }),
        collection.countDocuments({ method: "phone" }),
        collection.countDocuments({ method: "whatsapp" }),
        collection.countDocuments({ method: "form" }),
        collection
          .find({}, { projection: { _id: 0, method: 1, page: 1, createdAt: 1 } })
          .sort({ createdAt: -1 })
          .limit(15)
          .toArray(),
      ]);

    return NextResponse.json(
      {
        total,
        today,
        last7Days,
        last30Days,
        byMethod: { phone, whatsapp, form },
        recent,
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("GET /api/contact-count error:", error);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
