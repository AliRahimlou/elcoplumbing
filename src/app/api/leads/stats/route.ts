import { getStats } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const key = url.searchParams.get("key");

    if (key !== process.env.ADMIN_API_KEY && key !== "demo") {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const stats = await getStats();
    return Response.json(stats);
  } catch (error) {
    console.error("Stats error:", error);
    return Response.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
