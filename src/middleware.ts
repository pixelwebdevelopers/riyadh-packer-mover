import { NextRequest, NextResponse } from "next/server";

const LINK_HEADER =
  '</llms.txt>; rel="alternate"; type="text/plain", </llms-full.txt>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"';

function buildMarkdownForPath(pathname: string): string {
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  const canonical = `https://riyadhmoverpacker.com${pathname === "/" ? "" : pathname}`;

  if (!isEnglish) {
    return `# نقل عفش بالرياض | شركة نقل عفش واثاث 24 ساعة

> شركة نقل عفش وأثاث متكاملة في الرياض تعمل على مدار 24 ساعة بأحدث سيارات الدينا المقفلة والمبطنة، مع نجارين محترفين لفك وتركيب غرف النوم وايكيا، تغليف فقاعي وكرتوني أصلي، وفنيي مكيفات سبليت.

- **الموقع الرسمي:** ${canonical}
- **الهاتف والواتساب المباشر:** +966 53 032 8860 (0530328860)
- **ساعات العمل:** 24 ساعة / 7 أيام في الأسبوع
- **المقر الرئيسي:** طريق الملك فهد، حي العليا، الرياض 12211

## الأسعار التقديرية الرسمية (2027)
- **استوديو / غرفة واحدة:** 300 – 450 ريال
- **شقة غرفتين وصالة:** 450 – 650 ريال
- **شقة 3 غرف وصالة:** 650 – 950 ريال
- **فيلا / منزل مستقل:** 1,500 – 2,800+ ريال
- **فك وتركيب مكيف سبليت:** 120 – 180 ريال (مع حبس الفريون)

## الروابط الأساسية
- [الرئيسية (نقل عفش بالرياض)](https://riyadhmoverpacker.com/)
- [نقل عفش منازل بالرياض](https://riyadhmoverpacker.com/house-shifting-riyadh)
- [نقل عفش فلل بالرياض](https://riyadhmoverpacker.com/villa-moving-riyadh)
- [نقل عفش للكمباوندات والأجانب](https://riyadhmoverpacker.com/compound-moving-riyadh)
- [فك وتركيب مطابخ ايكيا بالرياض](https://riyadhmoverpacker.com/ikea-kitchen-assembly-riyadh)
- [نقل عفش فوري 24 ساعة بالرياض](https://riyadhmoverpacker.com/same-day-movers-riyadh)
- [حاسبة تكلفة نقل العفش بالرياض 2027](https://riyadhmoverpacker.com/moving-cost-calculator-riyadh)
- [أوقات منع الشاحنات وقائمة الفحص 2027](https://riyadhmoverpacker.com/moving-checklist-riyadh)
- [دينا نقل عفش بالرياض](https://riyadhmoverpacker.com/dyna-naql-afsh-riyadh)
- [شركة نقل اثاث بالرياض](https://riyadhmoverpacker.com/naql-athath-riyadh)
- [جدول الأسعار](https://riyadhmoverpacker.com/prices)
- [الخدمات](https://riyadhmoverpacker.com/services)
- [أحياء الرياض (97 حي)](https://riyadhmoverpacker.com/areas)
- [النقل بين المدن (16 مساراً)](https://riyadhmoverpacker.com/routes)
- [تخزين اثاث بالرياض](https://riyadhmoverpacker.com/storage-riyadh)
- [من نحن](https://riyadhmoverpacker.com/about)
- [اتصل بنا](https://riyadhmoverpacker.com/contact)
- [الشروط والأحكام](https://riyadhmoverpacker.com/terms)
`;
  }

  return `# Riyadh Packers Movers (شركة نقل عفش بالرياض)

> Certified 24/7 residential and commercial moving company in Riyadh, Saudi Arabia. Closed padded Dyna box trucks (4.5m & 6m), master IKEA/European carpenters, 5-layer bubble packing, and Freon-safe split AC technicians with 20–30 minute arrival across Riyadh.

- **Canonical URL:** ${canonical}
- **Direct Phone & WhatsApp:** +966 53 032 8860 (0530328860)
- **Operating Hours:** 24/7 Round the Clock
- **Headquarters:** King Fahd Road, Al Olaya, Riyadh 12211, Saudi Arabia

## 2027 Moving Price Benchmarks (SAR)
| Move Size | Price Range (SAR) | Included |
| :--- | :--- | :--- |
| Studio / Single Room | 300 – 450 SAR | Closed Dyna/Wanait + crew + bed assembly |
| 2-Bedroom Apartment | 450 – 650 SAR | Closed Dyna + 3–4 loaders + master carpenter |
| 3-Bedroom Apartment | 650 – 950 SAR | 2 Closed Dynas + 4–5 loaders + full carpentry |
| Detached Villa | 1,500 – 2,800+ SAR | Multi-truck convoy + full packing & carpentry |
| Split AC Service | 120 – 180 SAR / unit | Freon gas lock + copper pipe & cooling check |

## Key Links
- [Home (English)](https://riyadhmoverpacker.com/en)
- [House Shifting in Riyadh](https://riyadhmoverpacker.com/en/house-shifting-riyadh)
- [Villa Moving in Riyadh](https://riyadhmoverpacker.com/en/villa-moving-riyadh)
- [Compound & Expat Relocation](https://riyadhmoverpacker.com/en/compound-moving-riyadh)
- [IKEA & Kitchen Assembly Riyadh](https://riyadhmoverpacker.com/en/ikea-kitchen-assembly-riyadh)
- [24/7 Urgent & Same-Day Movers](https://riyadhmoverpacker.com/en/same-day-movers-riyadh)
- [Riyadh Moving Cost Calculator 2027](https://riyadhmoverpacker.com/en/moving-cost-calculator-riyadh)
- [Riyadh Moving Checklist & Truck-Ban Hours](https://riyadhmoverpacker.com/en/moving-checklist-riyadh)
- [Pricing Guide](https://riyadhmoverpacker.com/en/prices)
- [Services](https://riyadhmoverpacker.com/en/services)
- [Fleet Specifications](https://riyadhmoverpacker.com/en/fleet)
- [Riyadh Districts (97 Live Guides)](https://riyadhmoverpacker.com/en/areas)
- [Intercity Saudi Routes (16 Corridors)](https://riyadhmoverpacker.com/en/routes)
- [About Us](https://riyadhmoverpacker.com/en/about)
- [Contact Desk](https://riyadhmoverpacker.com/en/contact)
- [Terms & Conditions](https://riyadhmoverpacker.com/en/terms)
- [Full LLM Knowledge Base](https://riyadhmoverpacker.com/llms-full.txt)
`;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Permanent 301 Redirects: /ar and /ar/* -> / and /* (preserves SEO link equity cleanly)
  if (pathname === "/ar" || pathname === "/ar/") {
    const target = request.nextUrl.clone();
    target.pathname = "/";
    return NextResponse.redirect(target, 301);
  }
  if (pathname.startsWith("/ar/")) {
    const target = request.nextUrl.clone();
    target.pathname = pathname.replace(/^\/ar/, "") || "/";
    return NextResponse.redirect(target, 301);
  }

  const accept = request.headers.get("accept") || "";

  // Serve Markdown directly when an AI agent explicitly requests text/markdown
  if (
    accept.includes("text/markdown") &&
    !pathname.startsWith("/api/") &&
    !pathname.startsWith("/.well-known/") &&
    !pathname.endsWith(".txt") &&
    !pathname.endsWith(".xml") &&
    !pathname.endsWith(".json")
  ) {
    const markdown = buildMarkdownForPath(pathname);
    return new NextResponse(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Vary": "Accept",
        "Link": LINK_HEADER,
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  const requestHeaders = new Headers(request.headers);
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  requestHeaders.set("x-locale", isEnglish ? "en" : "ar");

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  if (pathname === "/count" || pathname.startsWith("/count/") || pathname.startsWith("/api/")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return response;
  }
  response.headers.set("Link", LINK_HEADER);
  response.headers.set("Vary", "Accept");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images/|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js|woff2?)).*)",
  ],
};
