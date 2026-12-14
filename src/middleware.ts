import { NextRequest, NextResponse } from "next/server";

const LINK_HEADER =
  '</llms.txt>; rel="alternate"; type="text/plain", </llms-full.txt>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"';

function buildMarkdownForPath(pathname: string): string {
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const canonical = `https://riyadhmoverpacker.com${pathname === "/" ? "" : pathname}`;

  if (isArabic) {
    return `# شركة نقل عفش بالرياض | Riyadh Packers Movers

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
- [الرئيسية](https://riyadhmoverpacker.com/ar)
- [جدول الأسعار](https://riyadhmoverpacker.com/ar/prices)
- [الخدمات](https://riyadhmoverpacker.com/ar/services)
- [أحياء الرياض (58+ حي)](https://riyadhmoverpacker.com/ar/areas)
- [النقل بين المدن](https://riyadhmoverpacker.com/ar/routes)
- [من نحن](https://riyadhmoverpacker.com/ar/about)
- [اتصل بنا](https://riyadhmoverpacker.com/ar/contact)
- [الشروط والأحكام](https://riyadhmoverpacker.com/ar/terms)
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
- [Home](https://riyadhmoverpacker.com/)
- [Pricing Guide](https://riyadhmoverpacker.com/prices)
- [Services](https://riyadhmoverpacker.com/services)
- [Fleet Specifications](https://riyadhmoverpacker.com/fleet)
- [Riyadh Districts (58+ Live Guides)](https://riyadhmoverpacker.com/areas)
- [Intercity Saudi Routes](https://riyadhmoverpacker.com/routes)
- [About Us](https://riyadhmoverpacker.com/about)
- [Contact Desk](https://riyadhmoverpacker.com/contact)
- [Terms & Conditions](https://riyadhmoverpacker.com/terms)
- [Full LLM Knowledge Base](https://riyadhmoverpacker.com/llms-full.txt)
`;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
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
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  requestHeaders.set("x-locale", isArabic ? "ar" : "en");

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
