import { projects } from "../../data/portfolioData";

const ALLOWED_URLS = new Set(
  projects.map((p) => p.link).filter((url) => typeof url === "string" && url.startsWith("https://"))
);

function isFramingBlocked(headers) {
  const xfo = (headers.get("x-frame-options") || "").toUpperCase();
  if (xfo.includes("DENY") || xfo.includes("SAMEORIGIN")) {
    return true;
  }

  const csp = headers.get("content-security-policy") || "";
  const match = csp.match(/frame-ancestors\s+([^;]+)/i);
  if (match) {
    const directive = match[1].trim().toLowerCase();
    if (directive.includes("'none'") || directive === "'self'") {
      return true;
    }
    if (!directive.includes("*") && !directive.includes("sultanmsyffa.my.id")) {
      return true;
    }
  }

  return false;
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const url = typeof req.query.url === "string" ? req.query.url : "";
  if (!ALLOWED_URLS.has(url)) {
    return res.status(400).json({ embeddable: false, reachable: false, reason: "invalid_url" });
  }

  try {
    let response = await fetch(url, {
      method: "HEAD",
      // Keep redirects disabled: following a project URL could turn this
      // server-side check into a request to an unrelated or private host.
      redirect: "manual",
      headers: { "User-Agent": "sultanmsyffa-portfolio-embed-check" },
      signal: AbortSignal.timeout(6000),
    });

    if (response.status === 405 || response.status === 501) {
      response = await fetch(url, {
        method: "GET",
        redirect: "manual",
        headers: { "User-Agent": "sultanmsyffa-portfolio-embed-check" },
        signal: AbortSignal.timeout(6000),
      });
    }

    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");

    if (!response.ok) {
      return res.status(200).json({
        embeddable: false,
        reachable: false,
        reason: "unreachable",
      });
    }

    if (isFramingBlocked(response.headers)) {
      return res.status(200).json({
        embeddable: false,
        reachable: true,
        reason: "blocked_by_headers",
      });
    }

    return res.status(200).json({
      embeddable: true,
      reachable: true,
      reason: "ok",
    });
  } catch {
    return res.status(200).json({
      embeddable: false,
      reachable: false,
      reason: "unreachable",
    });
  }
}
