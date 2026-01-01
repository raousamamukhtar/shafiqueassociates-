import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function PATCH(request: NextRequest) {
  try {
    await initializeDatabase();
    
    const { id, status, readAt } = await request.json();
    
    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    let query = `UPDATE contact_submissions SET status = $1, updated_at = NOW()`;
    const params: any[] = [status];
    let paramIndex = 2;

    if (status === "read" && readAt !== undefined) {
      query += `, read_at = $${paramIndex}`;
      params.push(readAt);
      paramIndex++;
    } else if (status === "read") {
      query += `, read_at = NOW()`;
    }

    query += ` WHERE id = $${paramIndex}`;
    params.push(parseInt(id));

    await pool.query(query, params);
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error updating status:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}