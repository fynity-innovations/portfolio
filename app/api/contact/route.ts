import { NextResponse } from "next/server";
import { Resend } from "resend";

// ✅ Get API key safely
const apiKey = process.env.RESEND_API_KEY;

if (!apiKey) {
  throw new Error("❌ RESEND_API_KEY is missing in .env.local");
}

// ✅ Initialize Resend
const resend = new Resend(apiKey);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, email, subject, message } = body;

    // using resend to Send email
    const response = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: ["n.saivineeth1234@gmail.com"],
      subject: subject || "New Portfolio Message",
      replyTo: email,
      html: `
        <h2>New Message from Portfolio</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    console.log("Email sent:", response);

    return NextResponse.json({ success: true });

  } catch (error: any) {
    console.error("Email error:", error);

    return NextResponse.json(
      { success: false, error: "Failed to send email" },
      { status: 500 }
    );
  }
}