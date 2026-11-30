import { PrivacyContent } from "@/lib/privacy";
import { PageHero } from "../../_components/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy",
  path: "/privacy",
  description: "How we handle your data.",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy" />
      <section className="section">
        <div className="wrap wrap-narrow">
          <PrivacyContent />
        </div>
      </section>
    </>
  );
}
