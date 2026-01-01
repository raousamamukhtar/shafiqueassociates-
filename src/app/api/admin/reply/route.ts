import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";
import { transporter } from "@/app/config/nodmailer";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    await initializeDatabase();
    
    const { id, replyMessage, recipientEmail, recipientName, subject } = await request.json();
    
    if (!id || !replyMessage || !recipientEmail) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Get the submission
    const submissionResult = await pool.query(
      'SELECT * FROM contact_submissions WHERE id = $1',
      [parseInt(id)]
    );

    if (submissionResult.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Submission not found" },
        { status: 404 }
      );
    }

    const submission = submissionResult.rows[0];
    
    // Send email reply
    const emailContent = `
      <div style="padding: 20px; font-family: Arial, sans-serif;">
        <h2 style="color: #333;">Reply to your inquiry</h2>
        <p>Dear ${recipientName},</p>
        <p>${replyMessage}</p>
        <hr style="border: 1px solid #ddd; margin: 20px 0;">
        <p style="color: #666; font-size: 12px;">Original message:</p>
        <p style="color: #666;">${submission.message}</p>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: recipientEmail,
      subject: `Re: ${subject || submission.subject}`,
      html: emailContent,
    });

    // Save reply to database
    await pool.query(
      `INSERT INTO contact_replies (submission_id, message, sent_at, sent_by)
       VALUES ($1, $2, NOW(), 'Admin')`,
      [parseInt(id), replyMessage]
    );

    // Update submission status to replied
    await pool.query(
      `UPDATE contact_submissions SET status = 'replied', updated_at = NOW() WHERE id = $1`,
      [parseInt(id)]
    );
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error sending reply:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}