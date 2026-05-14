import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  return NextResponse.json({ ok: true, message: "Solicitud recibida", data });
}
