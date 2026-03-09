import { NextRequest, NextResponse } from "next/server";

type Operation = "add" | "subtract" | "multiply" | "divide";

interface CalculateRequest {
  a: number;
  b: number;
  operation: Operation;
}

export async function POST(req: NextRequest) {
  try {
    const body: CalculateRequest = await req.json();
    const { a, b, operation } = body;

    if (typeof a !== "number" || typeof b !== "number") {
      return NextResponse.json({ error: "Invalid numbers provided" }, { status: 400 });
    }

    let result: number;

    switch (operation) {
      case "add":
        result = a + b;
        break;
      case "subtract":
        result = a - b;
        break;
      case "multiply":
        result = a * b;
        break;
      case "divide":
        if (b === 0) {
          return NextResponse.json({ error: "Division by zero" }, { status: 400 });
        }
        result = a / b;
        break;
      default:
        return NextResponse.json({ error: "Invalid operation" }, { status: 400 });
    }

    return NextResponse.json({ result, a, b, operation });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
