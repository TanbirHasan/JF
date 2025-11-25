/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/auth/social/route.ts
import { NextRequest, NextResponse } from "next/server";
import { firebaseAdmin } from "@/lib/firebase/server";
import axiosInstance from "@/lib/http/axios";

export async function POST(req: NextRequest) {
  try {
    const { idToken } = await req.json();

    // 1) Verify Firebase ID Token server-side
    const decoded = await firebaseAdmin.auth().verifyIdToken(idToken);

    const payload = {
      email: decoded.email,
      name: decoded.name,
      avatar: decoded.picture,
      firebase_uid: decoded.uid,
      provider: decoded.firebase?.sign_in_provider,
    };

    // 2) Send verified social identity to Django
    const djangoRes = await axiosInstance.post("/auth/social/", payload, {
      headers: {
        cookie: req.headers.get("cookie") || "",
      },
    });

    // 3) Prepare Next.js response
    const res = NextResponse.json(djangoRes.data, {
      status: djangoRes.status,
    });

    // 4) Forward cookies from Django → Browser
    const setCookieHeaders = djangoRes.headers["set-cookie"];
    if (setCookieHeaders) {
      (setCookieHeaders as string[]).forEach((cookie) =>
        res.headers.append("Set-Cookie", cookie)
      );
    }

    return res;
  } catch (error: any) {
    console.error("Social auth error:", error);
    return NextResponse.json(
      { message: "Social login failed" },
      { status: 401 }
    );
  }
}
