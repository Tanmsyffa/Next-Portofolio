import { projects } from "../../data/portfolioData";

const ALLOWED_REPOS = new Set(
  projects
    .map((p) => p.github)
    .filter((url) => typeof url === "string")
    .map((url) => {
      const match = url.match(/^https:\/\/github\.com\/([^/]+\/[^/]+?)(?:\/)?$/i);
      return match ? match[1] : null;
    })
    .filter(Boolean)
);

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const repo = typeof req.query.repo === "string" ? req.query.repo : "";
  if (!ALLOWED_REPOS.has(repo)) {
    return res.status(400).json({ error: "Repository not allowed" });
  }

  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "sultanmsyffa-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers,
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) {
      return res.status(502).json({ error: "GitHub API unavailable" });
    }

    const data = await response.json();

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400"
    );

    return res.status(200).json({
      fullName: data.full_name,
      language: data.language || null,
      stars: data.stargazers_count || 0,
      forks: data.forks_count || 0,
      license: data.license?.spdx_id && data.license.spdx_id !== "NOASSERTION" ? data.license.spdx_id : null,
      defaultBranch: data.default_branch || "main",
      pushedAt: data.pushed_at || null,
      topics: Array.isArray(data.topics) ? data.topics.slice(0, 4) : [],
      htmlUrl: data.html_url,
    });
  } catch {
    return res.status(502).json({ error: "Failed to fetch repository metadata" });
  }
}
