import { NextRequest, NextResponse } from "next/server";
import axios from "@/lib/http/axios";

export async function GET(req: NextRequest) {
  try {
    const djangoRes = await axios.get("/auth/me/", {
      headers: {
        cookie: req.headers.get("cookie") || "",
      },
    });

    return NextResponse.json(djangoRes.data, {
      status: 200,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    const status = error.response?.status ?? 401;

    return NextResponse.json(
      { message: "Unauthenticated", user: null },
      { status }
    );
  }
}
