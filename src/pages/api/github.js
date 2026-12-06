const GITHUB_USERNAME = "Tanmsyffa";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "sultanmsyffa-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        signal: AbortSignal.timeout(6000),
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100&type=owner`,
        { headers, signal: AbortSignal.timeout(6000) }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return res.status(502).json({ error: "GitHub API unavailable" });
    }

    const user = await userRes.json();
    const repos = await reposRes.json();
    const ownedRepos = Array.isArray(repos)
      ? repos.filter((repo) => !repo.fork)
      : [];

    const totalStars = ownedRepos.reduce(
      (sum, repo) => sum + (repo.stargazers_count || 0),
      0
    );

    const langCounts = {};
    for (const repo of ownedRepos) {
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    }

    const totalWithLang = Object.values(langCounts).reduce((a, b) => a + b, 0);
    const topLanguages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        percent: totalWithLang > 0 ? Math.round((count / totalWithLang) * 100) : 0,
      }));

    const recentRepos = ownedRepos.slice(0, 4).map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description || null,
      language: repo.language || null,
      stars: repo.stargazers_count || 0,
      pushedAt: repo.pushed_at,
      htmlUrl: repo.html_url,
    }));

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400"
    );

    return res.status(200).json({
      username: user.login || GITHUB_USERNAME,
      profileUrl: user.html_url || `https://github.com/${GITHUB_USERNAME}`,
      publicRepos: typeof user.public_repos === "number" ? user.public_repos : ownedRepos.length,
      totalStars,
      topLanguages,
      recentRepos,
      fetchedAt: new Date().toISOString(),
    });
  } catch {
    return res.status(502).json({ error: "Failed to fetch GitHub activity" });
  }
}
