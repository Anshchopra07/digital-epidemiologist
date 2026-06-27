import { NextResponse } from "next/server";
import { initialStats } from "@/utils/mockData";

export async function GET() {
  try {
    // To connect to real data:
    // Fetch and aggregate stats dynamically from the database (e.g., using Prisma GroupBy / Count)
    return NextResponse.json({
      success: true,
      data: initialStats
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
