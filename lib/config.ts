export const siteConfig = {
  name: "m1nem",
  role: "Developer",
  url: "https://m1nem.dev",
  email: "m1nem.dev@proton.me",
  discordHandle: "m1nemx",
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
