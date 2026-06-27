import { NextResponse } from "next/server";
import { initialAlerts } from "@/utils/mockData";

export async function GET() {
  try {
    // To connect to database:
    // const alerts = await prisma.outbreakAlert.findMany({ where: { active: true } });
    return NextResponse.json({
      success: true,
      data: initialAlerts
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
