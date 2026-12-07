// GitHub star counts for the repos listed under Code, keyed by "owner/repo".
// Fetched once per build. If GitHub can't be reached, the counts are left out.
import elsewhere from "./elsewhere.json" with { type: "json" };

export default async function () {
  const repos = elsewhere.code
    .map((c) => c.url.match(/github\.com\/([^/]+\/[^/#?]+)/)?.[1])
    .filter(Boolean);
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "quentin-anthony.github.io" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const stars = {};
  await Promise.all(repos.map(async (repo) => {
    try {
      const r = await fetch(`https://api.github.com/repos/${repo}`, { headers, signal: AbortSignal.timeout(5000) });
      if (r.ok) stars[repo] = (await r.json()).stargazers_count;
    } catch (e) { /* offline or rate-limited: no count for this repo */ }
  }));
  return stars;
}
