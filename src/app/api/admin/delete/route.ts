import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function DELETE(request: NextRequest) {
  try {
    await initializeDatabase();
    
    const { id } = await request.json();
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing submission ID" },
        { status: 400 }
      );
    }

    // Delete the submission (CASCADE will also delete related replies)
    const result = await pool.query(
      'DELETE FROM contact_submissions WHERE id = $1 RETURNING id',
      [parseInt(id)]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Submission not found" },
        { status: 404 }
      );
    }

    console.log(`✅ Submission ${id} deleted successfully`);
    
    return NextResponse.json({ 
      success: true,
      message: "Submission deleted successfully" 
    });
  } catch (error: any) {
    console.error("Error deleting submission:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

