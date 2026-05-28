import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECIPIENT = "kissanperforators1@rediffmail.com";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();

    const companyName          = (form.get("companyName")          as string) ?? "";
    const contactPerson        = (form.get("contactPerson")        as string) ?? "";
    const email                = (form.get("email")                as string) ?? "";
    const phone                = (form.get("phone")                as string) ?? "";
    const city                 = (form.get("city")                 as string) ?? "";
    const productCategory      = (form.get("productCategory")      as string) ?? "";
    const material             = (form.get("material")             as string) ?? "";
    const thickness            = (form.get("thickness")            as string) ?? "";
    const sheetSize            = (form.get("sheetSize")            as string) ?? "";
    const holePattern          = (form.get("holePattern")          as string) ?? "";
    const quantity             = (form.get("quantity")             as string) ?? "";
    const unit                 = (form.get("unit")                 as string) ?? "";
    const applicationIndustry  = (form.get("applicationIndustry")  as string) ?? "";
    const additionalRequirements = (form.get("additionalRequirements") as string) ?? "";
    const drawingFile          = form.get("drawingFile") as File | null;

    if (!companyName || !contactPerson || !email || !phone || !productCategory || !quantity) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #e2e8f0; padding: 32px; border-radius: 8px;">
        <div style="background: linear-gradient(135deg, #ea580c, #c2410c); padding: 20px 24px; border-radius: 6px; margin-bottom: 24px;">
          <h1 style="margin: 0; font-size: 22px; color: #ffffff;">New Enquiry — Kissan Perforators</h1>
          <p style="margin: 4px 0 0; color: #fed7aa; font-size: 14px;">Submitted via website enquiry form</p>
        </div>

        <h2 style="color: #fb923c; font-size: 15px; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.05em;">Contact Information</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px; width: 40%;">Company Name</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px; font-weight: 600;">${companyName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px;">Contact Person</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px;">${contactPerson}</td>
          </tr>
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px;">Email</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px;"><a href="mailto:${email}" style="color: #fb923c;">${email}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px;">Phone</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px;"><a href="tel:${phone}" style="color: #fb923c;">${phone}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px;">City / Location</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px;">${city || "—"}</td>
          </tr>
        </table>

        <h2 style="color: #fb923c; font-size: 15px; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.05em;">Product Specifications</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px; width: 40%;">Product Category</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px; font-weight: 600;">${productCategory || "—"}</td>
          </tr>
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px;">Material</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px;">${material || "—"}</td>
          </tr>
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px;">Thickness</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px;">${thickness || "—"}</td>
          </tr>
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px;">Sheet Size</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px;">${sheetSize || "—"}</td>
          </tr>
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px;">Hole Pattern</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px;">${holePattern || "—"}</td>
          </tr>
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px;">Quantity</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px; font-weight: 600;">${quantity} ${unit}</td>
          </tr>
          <tr style="border-bottom: 1px solid #1e293b;">
            <td style="padding: 10px 0; color: #94a3b8; font-size: 13px;">Industry / Application</td>
            <td style="padding: 10px 0; color: #f1f5f9; font-size: 14px;">${applicationIndustry || "—"}</td>
          </tr>
        </table>

        ${additionalRequirements ? `
        <h2 style="color: #fb923c; font-size: 15px; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.05em;">Additional Requirements</h2>
        <p style="background: #1e293b; border-left: 3px solid #ea580c; padding: 12px 16px; border-radius: 0 4px 4px 0; color: #cbd5e1; font-size: 14px; line-height: 1.6; margin: 0 0 24px;">${additionalRequirements}</p>
        ` : ""}

        ${drawingFile ? `
        <p style="color: #64748b; font-size: 13px; margin: 0 0 24px;">
          📎 Drawing attached: <strong style="color: #94a3b8;">${drawingFile.name}</strong>
        </p>
        ` : ""}

        <div style="border-top: 1px solid #1e293b; padding-top: 16px; color: #475569; font-size: 12px; text-align: center;">
          Kissan Perforators · Kissan Vatika, Konsiwas Road, Rewari 123401 Haryana
        </div>
      </div>
    `;

    // Build attachment list if a file was uploaded
    const attachments: nodemailer.SendMailOptions["attachments"] = [];
    if (drawingFile && drawingFile.size > 0) {
      const buffer = Buffer.from(await drawingFile.arrayBuffer());
      attachments.push({
        filename: drawingFile.name,
        content: buffer,
        contentType: drawingFile.type || "application/octet-stream",
      });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Kissan Perforators Enquiry" <${process.env.GMAIL_USER}>`,
      to: RECIPIENT,
      replyTo: email,
      subject: `New Enquiry: ${productCategory || "General"} — ${companyName}`,
      html: htmlBody,
      attachments,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "An unexpected error occurred.";
    console.error("Enquiry API error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
