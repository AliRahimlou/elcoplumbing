import nodemailer from "nodemailer";
import type { Lead } from "./db";

const CARRIER_GATEWAYS: Record<string, string> = {
  verizon: "vzwpix.com",
  att: "mms.att.net",
  tmobile: "tmomail.net",
  sprint: "pm.sprint.com",
  cricket: "mms.cricketwireless.net",
  metro: "mymetropcs.com",
  boost: "myboostmobile.com",
  uscellular: "mms.uscc.net",
};

const OWNER_PHONE = (() => {
  let phone = (process.env.LEAD_NOTIFICATION_PHONE || "6787721218").replace(/[^0-9]/g, "");
  if (phone.length === 11 && phone.startsWith("1")) {
    phone = phone.slice(1);
  }
  return phone;
})();
const CARRIER = process.env.CARRIER || "verizon";
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const LEAD_NOTIFICATION_EMAIL =
  process.env.LEAD_NOTIFICATION_EMAIL || "arshiarahimlou@icloud.com";

function getTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

// Send notification for a single lead (used by contact form)
export async function sendLeadNotification(lead: Lead): Promise<boolean> {
  const message = `NEW LEAD!\nName: ${lead.name}\nPhone: ${lead.phone}\nService: ${lead.service_needed}\nEmail: ${lead.email || "N/A"}\nAddress: ${lead.address || "N/A"}\nIssue: ${lead.message || "N/A"}`;

  if (!SMTP_USER || !SMTP_PASS) {
    console.log("SMS not configured. Lead:", lead.name);
    return false;
  }

  const gateway = CARRIER_GATEWAYS[CARRIER.toLowerCase()];
  const transporter = getTransporter();
  let sent = false;

  // Email the configured lead recipient
  try {
    await transporter.sendMail({
      from: SMTP_USER,
      to: LEAD_NOTIFICATION_EMAIL,
      subject: `New Lead: ${lead.name}`,
      text: message,
    });
    sent = true;
  } catch (error) {
    console.error("Email failed:", error);
  }

  // SMS via carrier gateway
  if (gateway) {
    try {
      await transporter.sendMail({
        from: SMTP_USER,
        to: `${OWNER_PHONE}@${gateway}`,
        subject: "",
        text: message,
      });
      console.log(`SMS sent to ${OWNER_PHONE}@${gateway}`);
    } catch (error) {
      console.error("SMS gateway failed:", error);
    }
  }

  return sent;
}

// Send daily summary with lead details (used by cron)
export async function sendSummaryEmail(leads: Lead[], sources: string[]): Promise<boolean> {
  if (!SMTP_USER || !SMTP_PASS) return false;

  const withPhone = leads.filter((l) => l.phone);
  const noPhone = leads.filter((l) => !l.phone);
  const gateway = CARRIER_GATEWAYS[CARRIER.toLowerCase()];
  const transporter = getTransporter();
  let sent = false;

  // --- 1. FULL EMAIL REPORT ---
  let body = `ELCO PLUMBING - DAILY LEAD REPORT\n`;
  body += `================================\n`;
  body += `${withPhone.length} ACTIONABLE leads (with phone) | ${noPhone.length} marketing targets\n`;
  body += `Sources: ${sources.join(", ")}\n\n`;

  if (withPhone.length > 0) {
    body += `========== CALL THESE NOW ==========\n\n`;
    for (const lead of withPhone) {
      body += `Name: ${lead.name}\n`;
      body += `Phone: ${lead.phone}\n`;
      if (lead.address) body += `Address: ${lead.address}\n`;
      body += `Type: ${lead.service_needed}\n`;
      body += `---\n`;
    }
  }

  if (noPhone.length > 0) {
    body += `\n========== MARKETING TARGETS (no phone) ==========\n`;
    body += `These are real people who had plumbing issues.\n`;
    body += `Use for: Google/Facebook ads targeting, door-to-door, direct mail\n\n`;
    for (const lead of noPhone.slice(0, 20)) {
      body += `${lead.name} - ${lead.service_needed} (${lead.source?.includes("google_review") ? "Google Review" : lead.source || ""})\n`;
    }
    if (noPhone.length > 20) {
      body += `\n+${noPhone.length - 20} more - see admin dashboard\n`;
    }
  }

  try {
    await transporter.sendMail({
      from: SMTP_USER,
      to: SMTP_USER,
      subject: `Elco: ${withPhone.length} leads to CALL + ${noPhone.length} marketing targets`,
      text: body,
    });
    console.log(`Summary email sent to ${SMTP_USER}`);
    sent = true;
  } catch (error) {
    console.error("Summary email failed:", error);
  }

  // --- 2. SMS TEXT with top actionable leads ---
  if (gateway && withPhone.length > 0) {
    let sms = `Elco: ${withPhone.length} leads to call!\n`;
    for (const lead of withPhone.slice(0, 3)) {
      sms += `${lead.name.substring(0, 25)} ${lead.phone}\n`;
    }
    if (withPhone.length > 3) {
      sms += `+${withPhone.length - 3} more - check email`;
    }

    try {
      await transporter.sendMail({
        from: SMTP_USER,
        to: `${OWNER_PHONE}@${gateway}`,
        subject: "",
        text: sms,
      });
      console.log(`SMS summary sent to ${OWNER_PHONE}@${gateway}`);
    } catch (error) {
      console.error("SMS summary failed:", error);
    }
  } else if (gateway) {
    // No phone leads but still notify
    try {
      await transporter.sendMail({
        from: SMTP_USER,
        to: `${OWNER_PHONE}@${gateway}`,
        subject: "",
        text: `Elco: ${noPhone.length} marketing targets found. Check email for details.`,
      });
    } catch (error) {
      console.error("SMS summary failed:", error);
    }
  }

  return sent;
}
