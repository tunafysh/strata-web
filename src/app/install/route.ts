
import { NextRequest, NextResponse } from "next/server";

export function GET(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") ?? "";

  let installer: string;

  if (/Windows/i.test(userAgent)) {
    installer = "install.ps1";
  } else if (/Macintosh|Mac OS X/i.test(userAgent)) {
    installer = "install.sh";
  } else if (/Linux|X11/i.test(userAgent)) {
    installer = "install.sh";
  } else {
    // Default to the Unix installer
    installer = "install.sh";
  }

  return NextResponse.redirect(
    `https://raw.githubusercontent.com/tunafysh/strata/refs/heads/main/${installer}`,
    302
  );
}
