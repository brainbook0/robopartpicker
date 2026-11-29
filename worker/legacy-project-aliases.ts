// Duplicate and legacy project URLs, 301-redirected to their canonical slug.
//
// The catalogue imported the same repository in two waves (2026-08-13 and 2026-08-17), so 19 repos
// ended up with two public project rows each, at two different slugs. Both rows are `published` and
// `public`, so both were advertised in sitemap.xml and linked from the app — a duplicate-content
// pair pointing at one repository. Measured against production D1 on 2026-11-29:
//
//   SELECT lower(repository_url), GROUP_CONCAT(slug) FROM projects
//   WHERE visibility='public' AND status='published' AND deleted_at IS NULL
//   GROUP BY lower(repository_url) HAVING COUNT(*) > 1;
//
// The later (2026-08-17) import is the canonical side in every pair: it carries the owner-prefixed
// slug, the human-readable "Owner/Repo" name and the corrected `project_kind` (the earlier import
// left many rows `unknown` or mis-sorted into `robotics_software`). Scoring each row on
// kind + canonical name + indexed files + description length picks the owner-prefixed row in all 19
// pairs, which also matches the site's existing alias convention (`/projects/so-101` and
// `/projects/so-arm100` already 301 to the owner-prefixed `/projects/therobotstudio-so-arm100`).
//
// This list is the single source of truth for both the router (the 301s) and sitemap.xml (which
// drops the redirect sources, so a 301 is never advertised as a canonical URL). Reversible: delete
// an entry to restore the earlier slug.
export const LEGACY_PROJECT_ALIASES: ReadonlyArray<readonly [string, string]> = [
  ["/projects/servoproject", "/projects/adamb314-servoproject"],
  ["/projects/evoarm", "/projects/alishug-evoarm"],
  ["/projects/thor", "/projects/angellm-thor"],
  ["/projects/zerobug", "/projects/coretechr-zerobug"],
  ["/projects/metalhead", "/projects/inspirai-metalhead"],
  ["/projects/mars-rover", "/projects/jakkra-mars-rover"],
  ["/projects/b-robot-jjrobots", "/projects/jjrobots-b-robot"],
  ["/projects/hexapod-ros", "/projects/kevinochs-hexapod-ros"],
  ["/projects/mearm", "/projects/mearm-mearm"],
  ["/projects/stanforddoggoproject", "/projects/nate711-stanforddoggoproject"],
  ["/projects/hyperdog-ros2", "/projects/ndhana94-hyperdog-ros2"],
  ["/projects/tienkung-lab", "/projects/open-x-humanoid-tienkung-lab"],
  ["/projects/plen2", "/projects/plenprojectcompany-plen2"],
  ["/projects/so-arm100-101-parallel-gripper", "/projects/roboninecom-so-arm100-101-parallel-gripper"],
  ["/projects/edulite-a3", "/projects/robstride-edulite-a3"],
  ["/projects/sawppy-rover", "/projects/roger-random-sawppy-rover"],
  ["/projects/ssg-48-adaptive-electric-gripper", "/projects/source-robotics-ssg-48-adaptive-electric-gripper"],
  ["/projects/quadruped-robot", "/projects/tophillrobotics-quadruped-robot"],
  ["/projects/underwater-vehicle", "/projects/zengwangfa-underwater-vehicle"],
];

// The redirect *sources* (project slugs only). sitemap.xml keeps the canonical target and drops
// these, so the crawler is never told two URLs are canonical for one repository.
export const LEGACY_PROJECT_ALIAS_SOURCE_SLUGS: ReadonlySet<string> = new Set(
  LEGACY_PROJECT_ALIASES.map(([from]) => from.slice("/projects/".length)),
);
