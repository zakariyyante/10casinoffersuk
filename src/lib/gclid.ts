import { getCookie, setCookie, COOKIE_GCLID } from "./cookies";

export function handleGclidCapture() {
  if (typeof window === "undefined") return;
  
  const urlParams = new URLSearchParams(window.location.search);
  const gclid = urlParams.get("gclid");
  
  if (gclid) {
    setCookie(COOKIE_GCLID, gclid);
    document.body.setAttribute("data-click-id", gclid);
  } else {
    const storedGclid = getCookie(COOKIE_GCLID);
    if (storedGclid) {
      document.body.setAttribute("data-click-id", storedGclid);
    }
  }
}

export function getStoredGclid(): string | undefined {
  return getCookie(COOKIE_GCLID);
}

export function appendGclidToUrl(url: string, gclid: string | undefined): string {
  if (!gclid) return url;
  // All affiliate URLs are structured so their last query param ends with =
  return `${url}${gclid}`;
}
