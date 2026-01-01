import { NextApiRequest, NextApiResponse } from "next";
import { NextRequest, NextResponse } from "next/server";
import { mailOptions, transporter } from "@/app/config/nodmailer";
import { pool, initializeDatabase } from "@/lib/db";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

// Define the interface for the expected shape of the data object
interface ContactData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const CONTACT_MESSAGE_FIELDS: Record<keyof ContactData, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone Number",
  subject: "Subject",
  message: "Message",
};

const generateEmailContent = (data: ContactData) => {
  const stringData = Object.entries(data).reduce(
    (str, [key, val]) =>
    (str += `${CONTACT_MESSAGE_FIELDS[key as keyof ContactData]
      }: \n${val} \n \n`),
    ""
  );
  const htmlData = Object.entries(data).reduce(
    (str, [key, val]) =>
    (str += `<h3 class="form-heading" align="left">${CONTACT_MESSAGE_FIELDS[key as keyof ContactData]
      }</h3><p class="form-answer" align="left">${val}</p>`),
    ""
  );

  return {
    text: stringData,
    html: `<!DOCTYPE html><html> <head> <title></title> <meta charset="utf-8"/> <meta name="viewport" content="width=device-width, initial-scale=1"/> <meta http-equiv="X-UA-Compatible" content="IE=edge"/> <style type="text/css"> body, table, td, a{-webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;}table{border-collapse: collapse !important;}body{height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important;}@media screen and (max-width: 525px){.wrapper{width: 100% !important; max-width: 100% !important;}.responsive-table{width: 100% !important;}.padding{padding: 10px 5% 15px 5% !important;}.section-padding{padding: 0 15px 50px 15px !important;}}.form-container{margin-bottom: 24px; padding: 20px; border: 1px dashed #ccc;}.form-heading{color: #2a2a2a; font-family: "Helvetica Neue", "Helvetica", "Arial", sans-serif; font-weight: 400; text-align: left; line-height: 20px; font-size: 18px; margin: 0 0 8px; padding: 0;}.form-answer{color: #2a2a2a; font-family: "Helvetica Neue", "Helvetica", "Arial", sans-serif; font-weight: 300; text-align: left; line-height: 20px; font-size: 16px; margin: 0 0 24px; padding: 0;}div[style*="margin: 16px 0;"]{margin: 0 !important;}</style> </head> <body style="margin: 0 !important; padding: 0 !important; background: #fff"> <div style=" display: none; font-size: 1px; color: #fefefe; line-height: 1px;  max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden; " ></div><table border="0" cellpadding="0" cellspacing="0" width="100%"> <tr> <td bgcolor="#ffffff" align="center" style="padding: 10px 15px 30px 15px" class="section-padding" > <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 500px" class="responsive-table" > <tr> <td> <table width="100%" border="0" cellspacing="0" cellpadding="0"> <tr> <td> <table width="100%" border="0" cellspacing="0" cellpadding="0" > <tr> <td style=" padding: 0 0 0 0; font-size: 16px; line-height: 25px; color: #232323; " class="padding message-content" > <h2>New Contact Message</h2> <div class="form-container">${htmlData}</div></td></tr></table> </td></tr></table> </td></tr></table> </td></tr></table> </body></html>`,
  };
};

export const POST = async (request: NextRequest) => {
  try {
    const data = await request.json();
    
    // Validate required fields
    if (!data || !data.name || !data.email || !data.phone || !data.subject || !data.message) {
      console.error("Missing required fields:", data);
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // Check database connection
    if (!process.env.DATABASE_URL) {
      console.error("❌ DATABASE_URL environment variable is not set!");
      return NextResponse.json(
        { message: "Database configuration error. Please check server logs." },
        { status: 500 }
      );
    }

    // Initialize database on first request
    console.log("🔄 Initializing database...");
    await initializeDatabase();
    console.log("✅ Database initialized");

    // Check if there's an existing unread submission for this email
    // A submission is considered unread if read_at IS NULL (not marked as read)
    const existingSubmission = await pool.query(
      `SELECT id, subject, submitted_at, read_at, status
       FROM contact_submissions 
       WHERE email = $1 AND read_at IS NULL
       ORDER BY submitted_at DESC 
       LIMIT 1`,
      [data.email]
    );

    if (existingSubmission.rows.length > 0) {
      const existing = existingSubmission.rows[0];
      const submittedDate = new Date(existing.submitted_at).toLocaleDateString();
      console.log(`⚠️ Unread submission found for ${data.email} (ID: ${existing.id})`);
      
      return NextResponse.json(
        { 
          message: `You have an existing unread inquiry from ${submittedDate}. Please wait until your previous inquiry is reviewed before submitting a new one.`,
          code: 'DUPLICATE_SUBMISSION',
          existingSubmissionId: existing.id
        },
        { status: 409 } // 409 Conflict
      );
    }

    // Save to PostgreSQL
    const result = await pool.query(
      `INSERT INTO contact_submissions (name, email, phone, subject, message, status, submitted_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())
       RETURNING id`,
      [data.name, data.email, data.phone, data.subject, data.message, 'new']
    );

    const submissionId = result.rows[0].id;
    console.log("✅ Submission saved to PostgreSQL with ID:", submissionId);

    // Try to send email notification (don't fail if email fails)
    try {
      if (process.env.EMAIL) {
        await transporter.sendMail({
          from: data.email,
          to: process.env.EMAIL,
          ...generateEmailContent(data),
          subject: data.subject,
        });
        console.log("✅ Email notification sent");
      } else {
        console.warn("⚠️ EMAIL environment variable not set, skipping email notification");
      }
    } catch (emailError: any) {
      console.error("⚠️ Failed to send email notification:", emailError);
      // Don't fail the request if email fails
    }
    
    return NextResponse.json({ 
      success: true, 
      id: submissionId,
      message: "Contact form submitted successfully" 
    });
  } catch (err: any) {
    console.error("❌ Error processing contact form:", err);
    console.error("Error details:", {
      message: err.message,
      stack: err.stack,
      code: err.code
    });
    return NextResponse.json({ 
      message: err.message || "Failed to process contact form. Please try again later." 
    }, { status: 500 });
  }
};