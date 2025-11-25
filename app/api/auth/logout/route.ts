import { NextRequest, NextResponse } from "next/server";
import axios from "@/lib/http/axios";

export async function POST(req: NextRequest) {
  try {
    const djangoRes = await axios.post(
      "/auth/logout/",
      {},
      {
        headers: {
          cookie: req.headers.get("cookie") || "",
        },
      }
    );

    const res = NextResponse.json(djangoRes.data ?? { success: true }, {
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
    const status = error.response?.status ?? 500;
    const data = error.response?.data;
    const message =
      (typeof data === "string" ? data : data?.detail || data?.message) ||
      "Logout failed";

    return NextResponse.json({ message }, { status });
  }
}
