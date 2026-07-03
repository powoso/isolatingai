import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Privacy — isolating.ai",
  description:
    "How isolating.ai handles (and deliberately does not keep) your data.",
};

export default function PrivacyPage() {
  return (
    <PageShell
      title="Privacy"
      intro="Anonymity isn't a feature here — it's the whole point. This is placeholder copy; replace it with a reviewed policy before launch."
    >
      <h2>No identity required</h2>
      <p>
        You don&rsquo;t create an account tied to your real name to use
        isolating.ai. We don&rsquo;t ask for your identity, and we don&rsquo;t
        try to infer it.
      </p>

      <h2>What we don&rsquo;t keep</h2>
      <p>
        Void posts are never stored. Timed burns are removed once their window
        closes. Voice drops are deleted after they play. Deletion is meant to
        be permanent, not a soft hide.
      </p>

      <h2>What we necessarily process</h2>
      <p>
        To run the service and prevent abuse, our infrastructure may briefly
        handle technical data (such as IP address and request metadata). We aim
        to minimize what we retain and for how long.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy can go to{" "}
        <a href="mailto:privacy@isolating.ai">privacy@isolating.ai</a>.
      </p>
    </PageShell>
  );
}
