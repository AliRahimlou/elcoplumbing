import { insertLead } from "./db";
import type { Lead } from "./db";
import { sendSummaryEmail } from "./sms";
import { markLeadNotified } from "./db";

// Service areas within 50 miles of 2520 Ruger Dr NE, Marietta, GA 30066
const SERVICE_AREAS = [
  "Marietta", "Kennesaw", "Roswell", "Alpharetta", "Smyrna", "Acworth",
  "Woodstock", "Canton", "Dallas", "Powder Springs", "Austell", "Douglasville",
  "Sandy Springs", "Dunwoody", "Brookhaven", "Decatur", "Tucker", "Lawrenceville",
  "Duluth", "Suwanee", "Johns Creek", "Cumming", "Holly Springs", "Ball Ground",
  "Cartersville", "Gainesville", "Covington", "Conyers", "Peachtree City",
  "Newnan", "Fayetteville", "McDonough", "Stockbridge", "Mableton", "Vinings",
  "Buckhead", "Midtown Atlanta", "East Point", "College Park", "Union City",
];

const PLUMBING_KEYWORDS = [
  "plumber near me",
  "emergency plumber",
  "plumbing repair",
  "drain cleaning",
  "water heater repair",
  "sewer line repair",
  "pipe repair",
  "toilet repair",
  "faucet repair",
  "garbage disposal repair",
  "plumbing inspection",
  "clogged drain",
  "leaking pipe",
  "water leak repair",
  "tankless water heater",
  "sump pump repair",
  "gas line repair",
  "bathroom remodel plumbing",
  "kitchen plumbing",
  "commercial plumbing",
];

export interface LeadSource {
  platform: string;
  query: string;
  city: string;
  results: ScrapedLead[];
}

export interface ScrapedLead {
  name: string;
  phone: string;
  email?: string;
  address?: string;
  service_needed: string;
  source: string;
  city: string;
}

// 1. ACTIONABLE LEADS: Property managers, GCs, real estate agents - they have phone numbers
// and regularly need plumbers for their properties/projects
export async function findActionableBusinessLeads(apiKey: string): Promise<ScrapedLead[]> {
  const leads: ScrapedLead[] = [];
  const baseUrl = "https://maps.googleapis.com/maps/api/place/textsearch/json";

  // These are businesses that HIRE plumbers regularly
  const searches = [
    "property management company",
    "general contractor",
    "real estate agent office",
    "home renovation contractor",
    "apartment maintenance",
    "commercial property manager",
    "home builder",
    "handyman service",
    "real estate investor office",
    "facility management company",
  ];

  for (const city of SERVICE_AREAS.slice(0, 6)) {
    for (const keyword of searches) {
      try {
        const url = `${baseUrl}?query=${encodeURIComponent(`${keyword} ${city} GA`)}&key=${apiKey}`;
        const res = await fetch(url);
        if (!res.ok) continue;
        const data = await res.json();

        if (!data.results) continue;

        for (const place of data.results.slice(0, 3)) {
          if (!place.place_id) continue;

          // Get phone number + website
          const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place.place_id}&fields=formatted_phone_number,website,name,formatted_address&key=${apiKey}`;
          const detRes = await fetch(detailsUrl);
          if (!detRes.ok) continue;
          const detData = await detRes.json();
          const phone = detData?.result?.formatted_phone_number || "";

          if (phone) {
            leads.push({
              name: detData?.result?.name || place.name,
              phone: phone.replace(/[^0-9]/g, ""),
              address: detData?.result?.formatted_address || place.formatted_address,
              service_needed: keyword,
              source: "google_places",
              city,
            });
          }
        }
      } catch {
        console.error(`Failed ${keyword} search in ${city}`);
      }
    }
  }

  return leads;
}

// 2. MARKETING TARGETS: People from Google Reviews who had plumbing problems
// No phone numbers - use for targeted advertising, door knocking, or direct mail
export async function findMarketingTargets(apiKey: string): Promise<ScrapedLead[]> {
  const leads: ScrapedLead[] = [];
  const baseUrl = "https://maps.googleapis.com/maps/api/place/textsearch/json";

  // Find competing plumbers, get their unhappy customers
  for (const city of SERVICE_AREAS.slice(0, 4)) {
    try {
      const url = `${baseUrl}?query=${encodeURIComponent(`plumber ${city} GA`)}&key=${apiKey}`;
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();

      if (!data.results) continue;

      for (const place of data.results.slice(0, 3)) {
        if (!place.place_id) continue;

        const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place.place_id}&fields=reviews,name&key=${apiKey}`;
        const detRes = await fetch(detailsUrl);
        if (!detRes.ok) continue;
        const detData = await detRes.json();

        const reviews = detData?.result?.reviews || [];
        const competitorName = detData?.result?.name || place.name || "";

        for (const review of reviews) {
          if (review.rating <= 3 && review.author_name) {
            leads.push({
              name: review.author_name,
              phone: "",
              service_needed: `Unhappy with ${competitorName} (${review.rating}★)`,
              source: `google_review:${place.place_id}`,
              city,
            });
          }
        }
      }
    } catch {
      console.error(`Failed competitor review search for ${city}`);
    }
  }

  return leads;
}

// 3. Craigslist - real people posting they need plumbing services
export async function findCraigslistLeads(): Promise<ScrapedLead[]> {
  const leads: ScrapedLead[] = [];

  // Craigslist Atlanta RSS feeds - services wanted section
  const feeds = [
    "https://atlanta.craigslist.org/search/hsw?query=plumb&format=rss",
    "https://atlanta.craigslist.org/search/hsw?query=drain&format=rss",
    "https://atlanta.craigslist.org/search/hsw?query=water+heater&format=rss",
    "https://atlanta.craigslist.org/search/hsw?query=pipe+leak&format=rss",
    "https://atlanta.craigslist.org/search/hsw?query=toilet&format=rss",
    "https://atlanta.craigslist.org/search/hsw?query=faucet&format=rss",
  ];

  for (const feedUrl of feeds) {
    try {
      const res = await fetch(feedUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
          "Accept": "application/rss+xml, application/xml, text/xml",
        },
      });

      if (!res.ok) continue;
      const xml = await res.text();

      const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || [];
      for (const item of items.slice(0, 5)) {
        const titleMatch = item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/) ||
                          item.match(/<title>(.*?)<\/title>/);
        const linkMatch = item.match(/<link>(.*?)<\/link>/);
        const descMatch = item.match(/<description><!\[CDATA\[(.*?)\]\]><\/description>/) ||
                         item.match(/<description>(.*?)<\/description>/);

        const title = titleMatch?.[1]?.trim() || "";
        const link = linkMatch?.[1]?.trim() || "";
        const desc = descMatch?.[1]?.trim() || "";

        const phoneMatch = (desc + " " + title).match(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);

        if (title) {
          leads.push({
            name: title.substring(0, 80),
            phone: phoneMatch ? phoneMatch[0].replace(/[^0-9]/g, "") : "",
            service_needed: "Craigslist - Needs Plumber",
            source: link || feedUrl,
            city: "Atlanta Metro",
          });
        }
      }
    } catch (e) {
      console.error(`Craigslist feed failed:`, e);
    }
  }

  return leads;
}

// Main lead generation orchestrator
export async function generateLeads(): Promise<{
  total: number;
  notified: number;
  sources: string[];
  debug?: string[];
}> {
  const allLeads: ScrapedLead[] = [];
  const sources: string[] = [];
  const debug: string[] = [];
  debug.push(`turso_url:${(process.env.TURSO_DATABASE_URL || "UNSET").substring(0, 20)}...`);

  // 1. ACTIONABLE: Businesses that hire plumbers (WITH phone numbers)
  if (process.env.GOOGLE_API_KEY) {
    try {
      const bizLeads = await findActionableBusinessLeads(process.env.GOOGLE_API_KEY);
      allLeads.push(...bizLeads);
      sources.push(`actionable_with_phone:${bizLeads.length}`);
    } catch (e) {
      console.error("Business lead search failed:", e);
      sources.push("actionable:error");
    }
  }

  // 2. Craigslist - real people posting they need plumbing help
  try {
    const craigslistLeads = await findCraigslistLeads();
    allLeads.push(...craigslistLeads);
    sources.push(`craigslist:${craigslistLeads.length}`);
  } catch (e) {
    console.error("Craigslist search failed:", e);
    sources.push("craigslist:error");
  }

  // 3. MARKETING: Unhappy customers of competitors (names only, no phone)
  if (process.env.GOOGLE_API_KEY) {
    try {
      const marketingLeads = await findMarketingTargets(process.env.GOOGLE_API_KEY);
      allLeads.push(...marketingLeads);
      sources.push(`marketing_targets:${marketingLeads.length}`);
    } catch (e) {
      console.error("Marketing target search failed:", e);
      sources.push("marketing:error");
    }
  }

  // Deduplicate by phone (for business leads) or name (for review leads)
  const seen = new Set<string>();
  const uniqueLeads = allLeads.filter((lead) => {
    const key = lead.phone ? lead.phone : lead.name.toLowerCase().trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  debug.push(`after_dedup:${uniqueLeads.length}`);

  // Save all leads to database
  const savedLeads: Lead[] = [];
  for (const lead of uniqueLeads) {
    try {
      const saved = await insertLead({
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        address: lead.address,
        service_needed: lead.service_needed,
        source: lead.source,
      });
      savedLeads.push(saved);
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : String(e);
      debug.push(`save_error:${errMsg.substring(0, 100)}`);
      console.error(`Failed to save lead ${lead.name}:`, e);
    }
  }

  // Send summary email + SMS text (both handled by sendSummaryEmail)
  let notified = 0;
  if (savedLeads.length > 0) {
    const emailSent = await sendSummaryEmail(savedLeads, sources);
    debug.push(`notify_result:${emailSent}`);

    if (emailSent) {
      notified = 1;
      for (const lead of savedLeads) {
        if (lead.id) await markLeadNotified(lead.id);
      }
    }
  }

  return {
    total: savedLeads.length,
    notified,
    sources,
    debug,
  };
}

export { SERVICE_AREAS, PLUMBING_KEYWORDS };
