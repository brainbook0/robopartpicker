import { env, exports } from "cloudflare:workers";
import { beforeAll, describe, expect, it } from "vitest";

const origin = "https://example.com";
const now = "2026-11-29T00:00:00.000Z";

// The catalogue imported the same repository twice (2026-08-13 and 2026-08-17), so 19 repos have
// two public project rows at two slugs. The router 301s the earlier slug to the canonical
// owner-prefixed one, and sitemap.xml drops the redirect source. These surfaces must drop it too:
// /all-projects (the server-rendered link hub), /feed.xml and /llms.txt. Otherwise the crawler is
// pointed at a URL that immediately redirects and one repository is advertised twice.
//
// `plen2` -> `plenprojectcompany-plen2` is one of the 19 pairs in worker/legacy-project-aliases.ts.
const legacySlug = "plen2";
const canonicalSlug = "plenprojectcompany-plen2";

beforeAll(async () => {
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO "user" (id, name, email, emailVerified, createdAt, updatedAt)
      VALUES ('u-dup', 'Dup Test', 'dup@example.com', 1, ?1, ?1)`).bind(now),
    // Earlier import wave: the slug that 301s.
    env.DB.prepare(`INSERT INTO projects
      (id, slug, name, summary, owner_user_id, visibility, status, is_demo, version, project_kind, github_stars, created_at, updated_at)
      VALUES ('p-dup-legacy', ?1, 'PLEN2', 'Duplicate import row.', 'u-dup', 'public', 'published', 0, 1, 'robotics_software', 9000000, ?2, ?2)`)
      .bind(legacySlug, now),
    // 2026-08-17 wave: the canonical owner-prefixed row.
    env.DB.prepare(`INSERT INTO projects
      (id, slug, name, summary, owner_user_id, visibility, status, is_demo, version, project_kind, github_stars, created_at, updated_at)
      VALUES ('p-dup-canon', ?1, 'PLEN Project Company/PLEN2', 'Canonical import row.', 'u-dup', 'public', 'published', 0, 1, 'robotics_software', 9000000, ?2, ?2)`)
      .bind(canonicalSlug, now),
  ]);
});

describe("legacy (301'd) project slugs are kept out of the project link surfaces", () => {
  it("/all-projects links the canonical slug but not the redirect source", async () => {
    const res = await exports.default.fetch(`${origin}/all-projects`);
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain(`/projects/${canonicalSlug}`);
    expect(html).not.toContain(`/projects/${legacySlug}"`);
  });

  it("/feed.xml never emits an item pointing at the redirect source", async () => {
    const res = await exports.default.fetch(`${origin}/feed.xml`);
    expect(res.status).toBe(200);
    const xml = await res.text();
    expect(xml).toContain(`/projects/${canonicalSlug}`);
    expect(xml).not.toContain(`/projects/${legacySlug}<`);
    expect(xml).not.toContain(`/projects/${legacySlug}</guid>`);
  });

  it("/llms.txt lists the canonical slug but not the redirect source", async () => {
    const res = await exports.default.fetch(`${origin}/llms.txt`);
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).toContain(`/projects/${canonicalSlug}`);
    expect(text).not.toContain(`/projects/${legacySlug})`);
  });
});