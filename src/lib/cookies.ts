import Cookies from "js-cookie";

export const COOKIE_GCLID = "gclid";
export const COOKIE_CONSENT = "cookie_consent";

export const setCookie = (name: string, value: string, days = 30) => {
  Cookies.set(name, value, {
    expires: days,
    secure: true,
    sameSite: "Lax",
    path: "/",
  });
};

export const getCookie = (name: string) => {
  return Cookies.get(name);
};

export const deleteCookie = (name: string) => {
  Cookies.remove(name);
};
