import { env } from "cloudflare:workers";
import { beforeAll, describe, expect, it } from "vitest";
import { resolveSeoDocument } from "../../worker/services/seo";

const origin = "https://example.com";
const now = "2026-11-01T00:00:00.000Z";

const insertProject = (id: string, slug: string, name: string) =>
  env.DB.prepare(`INSERT INTO projects
    (id, slug, name, summary, owner_user_id, visibility, status, is_demo, version, created_at, updated_at)
    VALUES (?1, ?2, ?3, ?4, 'u-seo-editorial', 'public', 'published', 0, 1, ?5, ?5)`)
    .bind(id, slug, name, `${name} is a robotics project with a published source repository.`, now);

beforeAll(async () => {
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO "user" (id, name, email, emailVerified, createdAt, updatedAt)
      VALUES ('u-seo-editorial', 'SEO Editorial', 'seo-editorial@example.com', 1, ?1, ?1)`).bind(now),
    insertProject("p-so101", "therobotstudio-so-arm100", "SO-101 Robot Arms"),
    insertProject("p-mobile-aloha", "mobile-aloha", "Mobile ALOHA"),
    insertProject("p-osr", "nasa-jpl-open-source-rover", "JPL Open Source Rover"),
    insertProject("p-openbot", "openbot", "OpenBot"),
    insertProject("p-openmower", "openmower", "OpenMower"),
    insertProject("p-opencat", "opencat-quadruped-robot", "OpenCat"),
    insertProject("p-donkeycar", "donkeycar", "Donkeycar"),
    insertProject("p-stanford-doggo", "nate711-stanforddoggoproject", "Stanford Doggo"),
    insertProject("p-koch", "koch-v1-1", "Koch v1.1"),
    insertProject("p-parol6", "parol6-desktop-robot-arm", "PAROL6 Desktop Robot Arm"),
    insertProject("p-other", "some-other-robot", "Some Other Robot"),
  ]);
});

describe("curated project editorial section", () => {
  it("injects the source-backed SO-101 build notes for that project's page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/therobotstudio-so-arm100", origin);
    // The section the ranking page lacked: what the arm is, arm choice, gearing, cost, printing, assembly.
    expect(doc.bodyHtml).toContain("SO-101 at a glance");
    expect(doc.bodyHtml).toContain("Motors by arm and gear");
    expect(doc.bodyHtml).toContain("1/345 gear (C001)");
    expect(doc.bodyHtml).toContain("1/191 (C044)");
    expect(doc.bodyHtml).toContain("1/147 (C046)");
    expect(doc.bodyHtml).toContain("US$229.88");
    expect(doc.bodyHtml).toContain("US$121.94");
    expect(doc.bodyHtml).toContain("3D printing the frame");
    expect(doc.bodyHtml).toContain("huggingface.co/docs/lerobot/so101");
    // The guide is attributed to the upstream repository, not asserted as our own claim.
    expect(doc.bodyHtml).toContain("github.com/TheRobotStudio/SO-ARM100");
    expect(doc.robots).toMatch(/^index,follow/u);
  });

  it("does not inject the SO-101 notes into an unrelated project page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/some-other-robot", origin);
    expect(doc.bodyHtml).not.toContain("SO-101 at a glance");
    expect(doc.bodyHtml).toContain("Project facts");
  });

  it("injects the Mobile ALOHA hardware notes on its project page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/mobile-aloha", origin);
    expect(doc.bodyHtml).toContain("What Mobile ALOHA is");
    expect(doc.bodyHtml).toContain("Hardware the project uses (from its README)");
    expect(doc.bodyHtml).toContain("XM430-W350");
    expect(doc.bodyHtml).toContain("AgileX Tracer");
    expect(doc.bodyHtml).toContain("github.com/MarkFzp/mobile-aloha");
    expect(doc.robots).toMatch(/^index,follow/u);
  });

  it("injects the JPL Open Source Rover build notes on its project page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/nasa-jpl-open-source-rover", origin);
    expect(doc.bodyHtml).toContain("The JPL Open Source Rover at a glance");
    expect(doc.bodyHtml).toContain("Rocker-Bogie suspension");
    expect(doc.bodyHtml).toContain("US$1,600");
    expect(doc.bodyHtml).toContain("no less than 100 person-hours");
    expect(doc.bodyHtml).toContain("github.com/nasa-jpl/osr-rover-code");
    expect(doc.robots).toMatch(/^index,follow/u);
  });

  it("injects the OpenBot build notes on its project page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/openbot", origin);
    expect(doc.bodyHtml).toContain("OpenBot at a glance");
    expect(doc.bodyHtml).toContain("The body options");
    expect(doc.bodyHtml).toContain("The software stack");
    expect(doc.bodyHtml).toContain("about US$50");
    expect(doc.bodyHtml).toContain("github.com/ob-f/OpenBot");
    expect(doc.robots).toMatch(/^index,follow/u);
  });

  it("injects the OpenMower build notes on its project page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/openmower", origin);
    expect(doc.bodyHtml).toContain("OpenMower at a glance");
    expect(doc.bodyHtml).toContain("How it works");
    expect(doc.bodyHtml).toContain("The repositories");
    // The project's own build-guide figure, as written upstream.
    expect(doc.bodyHtml).toContain("€700");
    expect(doc.bodyHtml).toContain("github.com/ClemensElflein/OpenMower");
    expect(doc.robots).toMatch(/^index,follow/u);
  });

  it("injects the OpenCat build notes on its project page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/opencat-quadruped-robot", origin);
    expect(doc.bodyHtml).toContain("OpenCat at a glance");
    expect(doc.bodyHtml).toContain("The hardware it runs on");
    expect(doc.bodyHtml).toContain("30,000+ robots shipped");
    expect(doc.bodyHtml).toContain("NyBoard");
    expect(doc.bodyHtml).toContain("github.com/PetoiCamp/OpenCat-Quadruped-Robot");
    expect(doc.robots).toMatch(/^index,follow/u);
  });

  it("injects the Donkeycar build notes on its project page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/donkeycar", origin);
    expect(doc.bodyHtml).toContain("Donkeycar at a glance");
    expect(doc.bodyHtml).toContain("A car is a pipeline of parts");
    expect(doc.bodyHtml).toContain("The three autopilots");
    expect(doc.bodyHtml).toContain("TensorFlow Lite");
    expect(doc.bodyHtml).toContain("github.com/autorope/donkeycar");
    expect(doc.robots).toMatch(/^index,follow/u);
  });

  it("injects the Stanford Doggo build notes on its project page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/nate711-stanforddoggoproject", origin);
    expect(doc.bodyHtml).toContain("Stanford Doggo at a glance");
    expect(doc.bodyHtml).toContain("The electronics");
    expect(doc.bodyHtml).toContain("TMotor MN5212");
    expect(doc.bodyHtml).toContain("ODrive v3.5");
    expect(doc.bodyHtml).toContain("US$1000");
    expect(doc.bodyHtml).toContain("github.com/Nate711/StanfordDoggoProject");
    expect(doc.robots).toMatch(/^index,follow/u);
  });

  it("injects the Koch v1.1 build notes on its project page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/koch-v1-1", origin);
    expect(doc.bodyHtml).toContain("Koch v1.1 at a glance");
    expect(doc.bodyHtml).toContain("The two arms and their motors");
    expect(doc.bodyHtml).toContain("What the repository says it costs");
    expect(doc.bodyHtml).toContain("Dynamixel XL330-M077-T");
    expect(doc.bodyHtml).toContain("US$199");
    expect(doc.bodyHtml).toContain("github.com/jess-moss/koch-v1-1");
    expect(doc.robots).toMatch(/^index,follow/u);
  });

  it("injects the PAROL6 build notes on its project page", async () => {
    const doc = await resolveSeoDocument(env.DB, "/projects/parol6-desktop-robot-arm", origin);
    expect(doc.bodyHtml).toContain("PAROL6 at a glance");
    expect(doc.bodyHtml).toContain("The specifications the repository quotes");
    expect(doc.bodyHtml).toContain("408 mm reach");
    expect(doc.bodyHtml).toContain("0.1 mm repeatability");
    expect(doc.bodyHtml).toContain("CERN-OHL-S-2.0");
    // The guide is attributed to the upstream repository, not asserted as our own claim.
    expect(doc.bodyHtml).toContain("github.com/source-robotics/parol6-desktop-robot-arm");
    expect(doc.robots).toMatch(/^index,follow/u);
  });
});
