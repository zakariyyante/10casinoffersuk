export interface Partner {
  id: string;
  name: string;
  logo: string;
  bonusText: string;
  partnerUrl: string;
  isMobile: boolean;
  order: number;
  rating?: number;
  isBonusTextOverridden?: boolean;
  overrideBonusText?: string;
  overrideLink?: string;
}

export const mockPartners: Partner[] = [
  {
    id: "1",
    name: "BlueFox Casino",
    logo: "BlueFox_Casino.max-600x340.webp",
    bonusText: "WELCOME PACKAGE UP TO £1000 + 100 FREE SPINS",
    partnerUrl: "https://track-otn.com/trk.php?t=1643&c=2712&",
    isMobile: false,
    order: 1,
    rating: 9.8,
  },
  {
    id: "2",
    name: "MogoBet",
    logo: "mogobet.webp",
    bonusText: "100% UP TO £200 + 20 FREE SPINS",
    partnerUrl: "https://track-otn.com/trk.php?t=1641&c=2713&",
    isMobile: false,
    order: 2,
    rating: 9.5,
  }
];

export const gameTypes = [
  { id: "slots", name: "Slots", icon: "🎰" },
  { id: "live", name: "Live Casino", icon: "🃏" },
  { id: "table", name: "Table Games", icon: "🎲" },
  { id: "jackpots", name: "Jackpots", icon: "💰" },
];

export const mockLandingPage = {
  id: "mock-lp-1",
  isActive: true,
  order: 1,
  headText: "Best UK Online Casinos 2026",
  headParagraph: "Compare the top-rated licensed online casinos in the UK. Get exclusive bonuses, fast payouts, and secure gaming environments.",
  pageTitle: "10 Casino Offers UK - Top Rated Online Casinos 2026",
};
