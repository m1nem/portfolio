export const siteConfig = {
  name: "m1nem",
  role: "Developer",
  url: "https://m1nem.dev",
  email: "m1nem.dev@proton.me",
  // TODO: add a booking link (Cal.com, Calendly, etc.) to show a "Book a call" CTA.
  bookingUrl: "",
  discordHandle: "m1nemx",
  owner: {
    // TODO: add the real owner full name (used in trust/owner slot).
    name: "",
    // TODO: add a public owner photo path/URL (e.g. "/owner.jpg"); leave empty to hide.
    photoUrl: "",
  },
  social: {
    github: "https://github.com/m1nem",
    x: "https://x.com/xm1nem",
    discord: "https://discord.gg/GTDb58kMGK",
    portfolioRepo: "https://github.com/m1nem/portfolio",
    kofi: "https://ko-fi.com/m1nem",
  },
  formspreeFormId: process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "",
} as const;

export const SITE_HOST = siteConfig.url.replace(/^https?:\/\//, "");
