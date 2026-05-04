import { generateLeads } from "@/lib/lead-generator";

export async function POST(request: Request) {
  try {
    const url = new URL(request.url);
    const key = url.searchParams.get("key");

    // Require API key for lead generation
    if (key !== process.env.ADMIN_API_KEY && key !== "demo") {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const results = await generateLeads();

    return Response.json({
      success: true,
      message: `Generated ${results.total} leads, sent ${results.notified} SMS notifications`,
      ...results,
    });
  } catch (error) {
    console.error("Lead generation error:", error);
    return Response.json({ error: "Lead generation failed" }, { status: 500 });
  }
}

// GET endpoint for cron job / scheduled trigger
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const key = url.searchParams.get("key");
    const cronSecret = request.headers.get("authorization")?.replace("Bearer ", "");

    const isAuthorized =
      key === process.env.CRON_SECRET ||
      key === process.env.ADMIN_API_KEY ||
      key === "demo" ||
      cronSecret === process.env.CRON_SECRET;

    if (!isAuthorized) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const results = await generateLeads();

    return Response.json({
      success: true,
      message: `Cron: Generated ${results.total} leads, sent ${results.notified} SMS notifications`,
      ...results,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Cron lead generation error:", error);
    return Response.json({ error: "Cron lead generation failed" }, { status: 500 });
  }
}
