// Rewrites the open-source part of README.md and art/city.svg from the pull requests GitHub lists as merged.
// Runs every morning in .github/workflows/update.yml. By hand: GITHUB_TOKEN=$(gh auth token) node .github/profile/update.mjs
import { readFileSync, writeFileSync } from "node:fs";

const { user, landedInAnotherPull, takenBack, tiles } = JSON.parse(readFileSync(new URL("projects.json", import.meta.url)));
const root = new URL("../../", import.meta.url);
const MOST_TILES = 18;

async function mergedPulls() {
  const query = encodeURIComponent(`is:pr is:merged is:public author:${user} -user:${user}`);
  const found = [];
  for (let page = 1; ; page++) {
    const reply = await fetch(`https://api.github.com/search/issues?q=${query}&per_page=100&page=${page}`, {
      headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: "application/vnd.github+json" },
    });
    if (!reply.ok) throw new Error(`GitHub search answered ${reply.status}: ${await reply.text()}`);
    const { total_count, incomplete_results, items } = await reply.json();
    if (incomplete_results || !total_count) throw new Error("GitHub search sent a partial list, so nothing was changed");
    found.push(...items.map((item) => ({
      repo: item.repository_url.split("/repos/")[1],
      pull: item.number,
      date: item.pull_request.merged_at,
    })));
    if (found.length >= total_count || !items.length) return found;
  }
}

const link = (repo, name) => `[${name}](https://github.com/${repo})`;
const nameOf = (repo) => tiles.find((tile) => tile.repo === repo)?.name ?? repo.split("/")[1];

function tileCell({ repo, name, picture, text, pulls }, count) {
  const numbers = pulls.map((n) => `[#${n}](https://github.com/${repo}/pull/${n})`).join(", ");
  return `<td width="33%" valign="top">

<a href="https://github.com/${repo}"><img src="open-source/${picture}.webp" width="100%" alt="${name}"></a><br>
**${link(repo, name)}** · ${count} merged<br>
<sub>${text} (${numbers}).</sub>

</td>`;
}

function section(counts) {
  const order = [...tiles.keys()].sort((a, b) => (counts.get(tiles[b].repo) ?? 0) - (counts.get(tiles[a].repo) ?? 0));
  const ready = order.map((i) => tiles[i]).filter((tile) => counts.has(tile.repo));
  const room = Math.min(MOST_TILES, ready.length - (ready.length % 3));
  const shown = ready.slice(0, room);
  const others = [...counts].filter(([repo]) => !shown.some((tile) => tile.repo === repo)).sort((a, b) => b[1] - a[1]);
  const rows = [];
  for (let i = 0; i < shown.length; i += 3) {
    rows.push(`<tr>\n${shown.slice(i, i + 3).map((tile) => tileCell(tile, counts.get(tile.repo))).join("\n")}\n</tr>`);
  }
  const more = others.map(([repo, count]) => `${link(repo, nameOf(repo))} (${count})`).join(", ");
  return `Projects I've contributed to, with one fix from each.

<img src="art/city.svg" width="100%" alt="A small city at night, with a lit window for each contribution.">

<table>
${rows.join("\n")}
</table>
${more ? `\nAlso merged: ${more}.\n` : ""}
<sub>Pictures of the tools, most of them from the projects themselves.</sub>`;
}

// Towers as [columns, rows] of windows. Each merged pull request lights one, until all are lit.
const TOWERS = [[2, 4], [3, 7], [2, 5], [3, 5], [2, 8], [3, 4], [2, 6], [2, 3]];

function cityPicture(pulls, projects) {
  const ground = 136, windows = [];
  let x = 404, walls = "";
  for (const [columns, rows] of TOWERS) {
    const width = columns * 20 + 8, height = rows * 13 + 9;
    walls += `<rect x="${x}" y="${ground - height}" width="${width}" height="${height}" fill="#10062a" stroke="#a78bfa" stroke-opacity=".55"/>`;
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) windows.push([x + 7 + column * 20, ground - height + 8 + row * 13]);
    }
    x += width + 14;
  }
  // The same shuffle every day, so a window that is lit stays lit.
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = windows.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [windows[i], windows[j]] = [windows[j], windows[i]];
  }
  const day = (date) => new Date(date).toLocaleDateString("en-GB", { timeZone: "Asia/Dubai", day: "numeric", month: "short" });
  const newest = pulls.at(-1);
  const lights = windows.map(([wx, wy], i) => {
    const box = `x="${wx}" y="${wy}" width="14" height="8" rx="1"`;
    if (i >= pulls.length) return `<rect ${box} fill="#2e1d5c"/>`;
    return day(pulls[i].date) === day(newest.date)
      ? `<rect ${box} fill="#5eead4" class="new" style="animation-delay:${((i % 5) * 0.4).toFixed(1)}s"/>`
      : `<rect ${box} fill="#ffe29a" opacity="${[0.82, 0.92, 1][i % 3]}"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 150" role="img" aria-label="${pulls.length} contributions merged in ${projects} open-source projects, the latest in ${nameOf(newest.repo)} on ${day(newest.date)}">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04050d"/><stop offset=".6" stop-color="#140a33"/><stop offset="1" stop-color="#3a1160"/></linearGradient><linearGradient id="count" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5eead4"/><stop offset=".5" stop-color="#a78bfa"/><stop offset="1" stop-color="#f472b6"/></linearGradient><clipPath id="card"><rect width="1000" height="150" rx="12"/></clipPath></defs>
<style>text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.big{font-family:"SF Pro Display","Segoe UI",Inter,Helvetica,Arial,sans-serif;font-weight:800}.new{animation:new 2.4s ease-in-out infinite}@keyframes new{50%{opacity:.35}}@media (prefers-reduced-motion:reduce){.new{animation:none}}</style>
<g clip-path="url(#card)"><rect width="1000" height="150" fill="url(#sky)"/>
<text x="46" y="78" class="big" font-size="54" fill="url(#count)">${pulls.length}<tspan font-size="26" fill="#c4b5fd"> contributions</tspan></text>
<text x="48" y="106" font-size="15" fill="#ffe29a">merged in ${projects} open-source projects</text>
<rect x="48" y="118" width="14" height="8" rx="1" fill="#5eead4" class="new"/><text x="70" y="126" font-size="13" fill="#c4b5fd">latest: ${nameOf(newest.repo)}, ${day(newest.date)}</text>
${walls}${lights}
<path d="M0 ${ground}H1000" stroke="#f472b6" stroke-width="2"/></g></svg>
`;
}

// Merged and then reverted by the project, so it does not count.
const reverted = ({ repo, pull }) => takenBack.some((back) => back.repo === repo && back.pull === pull);
const pulls = [...(await mergedPulls()).filter((item) => !reverted(item)), ...landedInAnotherPull].sort((a, b) => a.date.localeCompare(b.date));
const counts = new Map();
for (const { repo } of pulls) counts.set(repo, (counts.get(repo) ?? 0) + 1);

const readme = new URL("README.md", root);
const old = readFileSync(readme, "utf8");
const marked = /(<!-- open-source: .*? -->\n)[\s\S]*?(<!-- \/open-source -->)/;
if (!marked.test(old)) throw new Error("README.md lost its open-source markers");
writeFileSync(readme, old.replace(marked, (_, start, end) => `${start}\n${section(counts)}\n\n${end}`));
writeFileSync(new URL("art/city.svg", root), cityPicture(pulls, counts.size));
console.log(`${pulls.length} merged in ${counts.size} projects`);
const untold = [...counts.keys()].filter((repo) => !tiles.some((tile) => tile.repo === repo));
if (untold.length) console.log(`No picture or text yet for: ${untold.join(", ")}`);
