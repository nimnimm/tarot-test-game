"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { getLogPage, logPageView, logSessionStart } from "@/lib/logEvent";

export default function EventLogger() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    logSessionStart();
  }, []);

  useEffect(() => {
    logPageView(getLogPage(pathname, searchParams));
  }, [pathname, searchParams]);

  return null;
}
