import type { GameKey } from "./worlds";

const icons = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/checkin/*/*.png",
  { eager: true },
);

export interface Reward {
  name: string;
  amount: number;
  icon: ImageMetadata;
}

const reward = (game: GameKey, name: string, amount: number): Reward => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { name, amount, icon: icons[`../assets/checkin/${game}/${slug}.png`].default };
};

// Days 5 to 8 of the December 2026 HoYoLAB check-in calendars, icons included.
export const CALENDAR: Record<GameKey, Reward[]> = {
  genshin: [
    reward("genshin", "Sweet Madame", 3),
    reward("genshin", "Adventurer's Experience", 2),
    reward("genshin", "Mora", 8000),
    reward("genshin", "Adventurer's Experience", 3),
  ],
  hsr: [
    reward("hsr", "Stellar Jade", 20),
    reward("hsr", "Adventure Log", 2),
    reward("hsr", "Condensed Aether", 1),
    reward("hsr", "Lost Gold Fragment", 1),
  ],
  zzz: [
    reward("zzz", "Polychromes", 20),
    reward("zzz", "Official Investigator Logs", 2),
    reward("zzz", "W-Engine Power Supplies", 3),
    reward("zzz", "Bangboo Algorithm Modules", 1),
  ],
  honkai: [
    reward("honkai", "AE Imaginon", 1),
    reward("honkai", "Asterite", 200),
    reward("honkai", "Coin", 30000),
    reward("honkai", "Crystal", 10),
  ],
  tot: [
    reward("tot", "S-Chip", 20),
    reward("tot", "Logic Impression II", 2),
    reward("tot", "Stellin", 2000),
    reward("tot", "Home Deco Voucher", 100),
  ],
  planet: [
    reward("planet", "Broken Wood", 5),
    reward("planet", "Blue Sparkler", 1),
    reward("planet", "Dough", 50),
    reward("planet", "Grain Porridge", 1),
  ],
};

// The premium-currency day of the same calendars, for the overnight check-in DM.
export const CURRENCY_DAY: Record<GameKey, Reward> = {
  genshin: reward("genshin", "Primogem", 20),
  hsr: reward("hsr", "Stellar Jade", 20),
  zzz: reward("zzz", "Polychromes", 20),
  honkai: reward("honkai", "Crystal", 10),
  tot: reward("tot", "S-Chip", 20),
  planet: reward("planet", "Lucasprout", 5),
};
