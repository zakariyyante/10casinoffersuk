import { Partner, mockPartners, mockLandingPage } from "./mockDev";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.mtd-api.com";
const ACCOUNT_ID = process.env.ACCOUNT_ID;

export interface ApiLandingPage {
  id: string;
  isActive: boolean;
  order: number;
  headText: string;
  headParagraph: string;
  pageTitle: string;
}

export interface ApiPageBrand {
  id: string;
  brand: {
    id: string;
    name: string;
    logo: string;
    bonusText: string;
    link: string;
  };
  isMobile: boolean;
  order: number;
  isBonusTextOverridden?: boolean;
  overrideBonusText?: string;
  overrideLink?: string;
  rating?: number;
}

export async function fetchLandingPageData(): Promise<ApiLandingPage | null> {
  try {
    const res = await fetch(`${API_URL}/public/landing-pages/account/${ACCOUNT_ID}`, {
      next: { revalidate: 0 },
    });
    if (!res.ok) throw new Error("Failed to fetch landing page data");
    const data: ApiLandingPage[] = await res.json();
    
    const activePages = data.filter((p) => p.isActive);
    return activePages.find((p) => p.order === 1) || activePages[0] || mockLandingPage;
  } catch (error) {
    console.error("Error fetching landing page data:", error);
    return mockLandingPage;
  }
}

export async function fetchPartners(landingPageId: string, isMobile: boolean, hasGclid: boolean): Promise<Partner[]> {
  // Prioritize mock data as requested
  return mockPartners;
}
