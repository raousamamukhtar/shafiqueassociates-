import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await initializeDatabase();
    
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get("status");
    
    let query = `SELECT cs.*, 
      (SELECT json_agg(json_build_object(
        'message', cr.message,
        'sentAt', cr.sent_at,
        'sentBy', cr.sent_by
      )) 
      FROM contact_replies cr 
      WHERE cr.submission_id = cs.id) as replies
      FROM contact_submissions cs`;
    
    if (status && status !== "all") {
      query += ` WHERE cs.status = $1`;
    }
    
    query += ` ORDER BY cs.submitted_at DESC`;

    const params = status && status !== "all" ? [status] : [];
    const result = await pool.query(query, params);
    
    // Transform the data to match expected format
    const submissions = result.rows.map((row) => ({
      _id: row.id.toString(),
      name: row.name,
      email: row.email,
      phone: row.phone,
      subject: row.subject,
      message: row.message,
      status: row.status,
      submittedAt: row.submitted_at,
      readAt: row.read_at,
      replies: row.replies || [],
    }));
    
    return NextResponse.json({ success: true, data: submissions });
  } catch (error: any) {
    console.error("Error fetching submissions:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}