import { NextRequest, NextResponse } from "next/server";
import { predictImage } from "@/utils/mockData";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { scanType } = body;

    if (!scanType) {
      return NextResponse.json(
        { error: "scanType is required" },
        { status: 400 }
      );
    }

    // Simulate AI model inference latency (1.5 seconds)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const prediction = predictImage(scanType);

    // To connect to a real FastAPI CNN backend in the future:
    // 1. Convert client image to FormData:
    //    const formData = new FormData();
    //    formData.append("file", imageFile);
    // 2. Call FastAPI endpoint:
    //    const response = await fetch("http://localhost:8000/predict", {
    //      method: "POST",
    //      body: formData
    //    });
    //    const data = await response.json();
    // 3. Return the actual data instead of this mock.

    return NextResponse.json({
      success: true,
      data: {
        id: `DX-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toISOString(),
        ...prediction
      }
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
