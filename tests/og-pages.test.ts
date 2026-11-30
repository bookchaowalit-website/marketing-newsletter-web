import { describe, expect, it } from "vitest";
import { ISSUES } from "@/lib/newsletter";
import { OG_IMAGE } from "@/lib/social-card";
import { generateMetadata } from "../app/issues/[id]/page";

describe("issue pages share their own card", () => {
  it("gives every issue its own Open Graph url, title and text plus the card image", async () => {
    for (const issue of ISSUES) {
      const meta = await generateMetadata({ params: Promise.resolve({ id: issue.id }) });
      expect(meta.openGraph).toMatchObject({ url: `/issues/${issue.id}`, title: `${issue.title} | The Letter`, description: issue.dek, images: [OG_IMAGE] });
      expect(meta.twitter).toMatchObject({ card: "summary_large_image" });
      expect(meta.twitter).not.toHaveProperty("title");
    }
  });

  it("returns no metadata for an unknown issue", async () => {
    expect(await generateMetadata({ params: Promise.resolve({ id: "missing" }) })).toEqual({});
  });
});
