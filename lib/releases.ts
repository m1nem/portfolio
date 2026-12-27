const GITHUB_REPO = "m1nem/aurora-desktop";

export const AURORA_REPO_URL = `https://github.com/${GITHUB_REPO}`;
export const AURORA_RELEASES_URL = `${AURORA_REPO_URL}/releases/latest`;
export const FALLBACK_AURORA_VERSION = "1.6.0";

export interface AuroraRelease {
  version: string;
  releaseUrl: string;
}

const FALLBACK_RELEASE: AuroraRelease = {
  version: FALLBACK_AURORA_VERSION,
  releaseUrl: AURORA_RELEASES_URL,
};

export async function getAuroraRelease(): Promise<AuroraRelease> {
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return FALLBACK_RELEASE;

    const data: unknown = await res.json();
    if (!data || typeof data !== "object") return FALLBACK_RELEASE;

    const { tag_name, html_url } = data as { tag_name?: unknown; html_url?: unknown };
    const tag = typeof tag_name === "string" ? tag_name.trim() : "";
    const version = tag.replace(/^v/i, "");
    if (!version) return FALLBACK_RELEASE;

    const releaseUrl =
      typeof html_url === "string" && /^https:\/\/github\.com\//.test(html_url)
        ? html_url
        : AURORA_RELEASES_URL;

    return { version, releaseUrl };
  } catch {
    return FALLBACK_RELEASE;
  }
}
