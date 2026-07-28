export interface NavItem {
  label: string;
  href: string;
}

/** Primary navigation used in the header, mobile menu, and footer. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Services & Pricing", href: "/services" },
  { label: "For Contractors", href: "/contractors" },
  { label: "Support", href: "/support" },
];

export const SOCIAL_LINKS: NavItem[] = [
  { label: "Telegram", href: "https://t.me/bitcoinheats" },
  { label: "X", href: "https://x.com/BitcoinHeats" },
];

/** External Zaprite contribution link used on the Support page. */
export const SUPPORT_URL = "https://pay.zaprite.com/pl_lk4hubxoYB";
