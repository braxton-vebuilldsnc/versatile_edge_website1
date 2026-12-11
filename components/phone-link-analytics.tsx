"use client";

import { useEffect } from "react";

export function PhoneLinkAnalytics() {
  useEffect(() => {
    const measurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
    if (!measurementId || window.location.hostname !== "versatileedgellc.com") return;

    function trackPhoneClick(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href^="tel:"]')) {
        window.gtag?.("event", "click_to_call", { send_to: measurementId });
      }
    }

    document.addEventListener("click", trackPhoneClick);
    return () => document.removeEventListener("click", trackPhoneClick);
  }, []);

  return null;
}
