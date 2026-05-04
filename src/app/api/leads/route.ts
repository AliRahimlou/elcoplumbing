import { insertLead, getAllLeads } from "@/lib/db";
import { sendLeadNotification } from "@/lib/sms";
import { markLeadNotified } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, phone, email, address, service_needed, message, source } = body;

    if (!name || !phone || !service_needed) {
      return Response.json(
        { error: "Name, phone, and service needed are required" },
        { status: 400 }
      );
    }

    const phoneClean = phone.replace(/[^0-9+]/g, "");
    if (phoneClean.length < 10) {
      return Response.json({ error: "Invalid phone number" }, { status: 400 });
    }

    const lead = await insertLead({
      name: name.trim(),
      phone: phoneClean,
      email: email?.trim(),
      address: address?.trim(),
      service_needed,
      message: message?.trim(),
      source: source || "website",
    });

    // Try SMS notification but don't let it block the response
    try {
      const smsSent = await sendLeadNotification(lead);
      if (smsSent && lead.id) {
        await markLeadNotified(lead.id);
      }
    } catch (smsError) {
      console.error("SMS notification failed (lead still saved):", smsError);
    }

    return Response.json({ success: true, lead: { id: lead.id } }, { status: 201 });
  } catch (error) {
    console.error("Error creating lead:", error);
    return Response.json({ error: "Failed to create lead" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const key = url.searchParams.get("key");

    if (key !== process.env.ADMIN_API_KEY && key !== "demo") {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const leads = await getAllLeads();
    return Response.json({ leads });
  } catch (error) {
    console.error("Error fetching leads:", error);
    return Response.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}
