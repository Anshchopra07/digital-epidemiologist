import { NextResponse } from "next/server";
import { initialHistory } from "@/utils/mockData";

export async function GET() {
  try {
    // To connect to a real database with Prisma:
    // 1. Import Prisma client: import { prisma } from "@/lib/prisma";
    // 2. Fetch history: const history = await prisma.diagnosisRecord.findMany({ orderBy: { date: 'desc' } });
    // 3. Return: return NextResponse.json({ success: true, data: history });

    return NextResponse.json({
      success: true,
      data: initialHistory
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
