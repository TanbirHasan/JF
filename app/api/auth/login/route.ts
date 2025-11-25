import { NextRequest, NextResponse } from "next/server";
import axios from "@/lib/http/axios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const djangoRes = await axios.post("/auth/login/", body, {
      headers: {
        cookie: req.headers.get("cookie") || "",
      },
    });

    const res = NextResponse.json(djangoRes.data, {
      status: djangoRes.status,
    });

    const setCookieHeaders = djangoRes.headers["set-cookie"];
    if (setCookieHeaders) {
      (setCookieHeaders as string[]).forEach((cookie) =>
        res.headers.append("Set-Cookie", cookie)
      );
    }

    return res;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log("error", error);
    const status = error.response?.status ?? 500;
    const data = error.response?.data;
    const message =
      (typeof data === "string" ? data : data?.detail || data?.message) ||
      "Login failed";

    return NextResponse.json({ message }, { status });
  }
}
