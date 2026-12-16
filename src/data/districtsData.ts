import { DISTRICTS_CORE_8 } from "./districtsCore8";
import {
  DISTRICT_REGISTRY,
  DistrictLayoutVariant,
  DistrictSummary,
  RiyadhZoneKey,
} from "./districtRegistry";
import { DISTRICTS_BATCH_1 } from "./districtsBatch1";
import { DISTRICTS_BATCH_2 } from "./districtsBatch2";
import { DISTRICTS_BATCH_3 } from "./districtsBatch3";
import { DISTRICTS_BATCH_4 } from "./districtsBatch4";
import { DISTRICTS_BATCH_5 } from "./districtsBatch5";
import { DISTRICTS_BATCH_6 } from "./districtsBatch6";
import { DISTRICTS_BATCH_7 } from "./districtsBatch7";
import { DISTRICTS_BATCH_8 } from "./districtsBatch8";
import { DISTRICTS_BATCH_9 } from "./districtsBatch9";
import { DISTRICTS_BATCH_10 } from "./districtsBatch10";
import { DISTRICTS_BATCH_11 } from "./districtsBatch11";
import { DISTRICTS_BATCH_12 } from "./districtsBatch12";
import { DISTRICTS_BATCH_13 } from "./districtsBatch13";
import { DISTRICTS_BATCH_14 } from "./districtsBatch14";
import { DISTRICTS_BATCH_15 } from "./districtsBatch15";
import { DISTRICTS_BATCH_16 } from "./districtsBatch16";
import { DISTRICTS_BATCH_17 } from "./districtsBatch17";
import { DISTRICTS_BATCH_18 } from "./districtsBatch18";
import { DISTRICTS_BATCH_19 } from "./districtsBatch19";
import { DISTRICTS_BATCH_20 } from "./districtsBatch20";
import { DISTRICTS_BATCH_21 } from "./districtsBatch21";
import { DISTRICTS_BATCH_22 } from "./districtsBatch22";
import { DISTRICTS_BATCH_23 } from "./districtsBatch23";
import { DISTRICTS_BATCH_24 } from "./districtsBatch24";

export interface DistrictDetail {
  slug: string;
  published?: boolean;
  zoneKey?: RiyadhZoneKey;
  layoutVariant?: DistrictLayoutVariant;
  heroImage?: string;
  name: { en: string; ar: string };
  arabicName: string;
  zone: { en: string; ar: string };
  metaTitle: { en: string; ar: string };
  metaDescription: { en: string; ar: string };
  heroSubtitle: { en: string; ar: string };
  overview: { en: string[]; ar: string[] };
  keyRoads: string[];
  housingType: { en: string; ar: string };
  logisticsNotes: { en: string; ar: string };
  startingPrice: string;
  typicalDuration: string;
  sampleJob: {
    title: { en: string; ar: string };
    details: { en: string; ar: string };
    price: string;
  };
  accessTips?: { en: string[]; ar: string[] };
  serviceHighlights?: Array<{
    title: { en: string; ar: string };
    desc: { en: string; ar: string };
  }>;
  nearbySlugs?: string[];
  faqs: Array<{
    q: { en: string; ar: string };
    a: { en: string; ar: string };
  }>;
}

export const DISTRICTS_DATA: Record<string, DistrictDetail> = {
  ...DISTRICTS_CORE_8,
  ...DISTRICTS_BATCH_1,
  ...DISTRICTS_BATCH_2,
  ...DISTRICTS_BATCH_3,
  ...DISTRICTS_BATCH_4,
  ...DISTRICTS_BATCH_5,
  ...DISTRICTS_BATCH_6,
  ...DISTRICTS_BATCH_7,
  ...DISTRICTS_BATCH_8,
  ...DISTRICTS_BATCH_9,
  ...DISTRICTS_BATCH_10,
  ...DISTRICTS_BATCH_11,
  ...DISTRICTS_BATCH_12,
  ...DISTRICTS_BATCH_13,
  ...DISTRICTS_BATCH_14,
  ...DISTRICTS_BATCH_15,
  ...DISTRICTS_BATCH_16,
  ...DISTRICTS_BATCH_17,
  ...DISTRICTS_BATCH_18,
  ...DISTRICTS_BATCH_19,
  ...DISTRICTS_BATCH_20,
  ...DISTRICTS_BATCH_21,
  ...DISTRICTS_BATCH_22,
  ...DISTRICTS_BATCH_23,
  ...DISTRICTS_BATCH_24,
};

/**
 * Content quality gate: a district only goes live when `published !== false`
 * AND it has full bilingual overview, sample job, and at least 2 FAQs.
 */
export function isDistrictReady(district: DistrictDetail | undefined): district is DistrictDetail {
  if (!district) return false;
  if (district.published === false) return false;
  return (
    Boolean(district.name?.en && district.name?.ar) &&
    Boolean(district.metaTitle?.en && district.metaTitle?.ar) &&
    Boolean(district.metaDescription?.en && district.metaDescription?.ar) &&
    (district.overview?.en?.length ?? 0) >= 2 &&
    (district.overview?.ar?.length ?? 0) >= 2 &&
    Boolean(district.sampleJob?.details?.en && district.sampleJob?.details?.ar) &&
    (district.faqs?.length ?? 0) >= 2
  );
}

export function getPublishedDistrict(slug: string): DistrictDetail | undefined {
  const d = DISTRICTS_DATA[slug];
  return isDistrictReady(d) ? d : undefined;
}

export function getPublishedDistricts(): DistrictDetail[] {
  return Object.values(DISTRICTS_DATA).filter(isDistrictReady);
}

export function toDistrictSummary(d: DistrictDetail): DistrictSummary {
  return {
    slug: d.slug,
    name: d.name,
    zone: d.zone,
    heroSubtitle: d.heroSubtitle,
    startingPrice: d.startingPrice,
    typicalDuration: d.typicalDuration,
  };
}

export function getPublishedDistrictSummaries(): DistrictSummary[] {
  return getPublishedDistricts().map(toDistrictSummary);
}

export function getPublishedDistrictNavLinks(): Array<{ slug: string; name: { en: string; ar: string } }> {
  return getPublishedDistricts().map((d) => ({ slug: d.slug, name: d.name }));
}

export function getPublishedDistrictSlugs(): string[] {
  return getPublishedDistricts().map((d) => d.slug);
}

export function getDistrictLayoutVariant(district: DistrictDetail): DistrictLayoutVariant {
  if (district.layoutVariant) return district.layoutVariant;
  const reg = DISTRICT_REGISTRY.find((r) => r.slug === district.slug);
  return reg?.layoutVariant ?? "family-suburban";
}

export function getDistrictZoneKey(district: DistrictDetail): RiyadhZoneKey {
  if (district.zoneKey) return district.zoneKey;
  const reg = DISTRICT_REGISTRY.find((r) => r.slug === district.slug);
  return reg?.zoneKey ?? "north";
}

export function getNearbyPublishedDistricts(district: DistrictDetail, limit = 4): DistrictDetail[] {
  const published = getPublishedDistricts();
  if (district.nearbySlugs && district.nearbySlugs.length > 0) {
    const explicit = district.nearbySlugs
      .map((s) => getPublishedDistrict(s))
      .filter((d): d is DistrictDetail => d !== undefined && d.slug !== district.slug);
    if (explicit.length > 0) return explicit.slice(0, limit);
  }
  const zoneKey = getDistrictZoneKey(district);
  const sameZone = published.filter(
    (d) => d.slug !== district.slug && getDistrictZoneKey(d) === zoneKey
  );
  const others = published.filter(
    (d) => d.slug !== district.slug && getDistrictZoneKey(d) !== zoneKey
  );
  return [...sameZone, ...others].slice(0, limit);
}
