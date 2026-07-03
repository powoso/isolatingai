import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About — isolating.ai",
  description:
    "Why this quiet space exists, and the belief that none of us are meant to carry everything alone.",
};

export default function AboutPage() {
  return (
    <PageShell
      title="Read my story"
      intro="There is a reason this space exists."
    >
      <p>
        I built isolating.ai for the version of me that once had a lot to say
        and no safe place to say it. Not a diary, not a support group, not a
        feed asking me to perform — just somewhere to set something down and
        walk away lighter.
      </p>
      <p>
        Behind the void is a quiet belief that none of us are meant to carry
        everything alone. Sometimes you don&rsquo;t need advice or a reply. You
        just need to say the true thing, once, into the dark, and know it left
        your body.
      </p>

      <h2>What this is</h2>
      <p>
        A place to let go, anonymously. Write it, speak it, or send it into the
        void. Nothing here is tied to who you are, and nothing is kept longer
        than it needs to be.
      </p>

      <h2>What this isn&rsquo;t</h2>
      <p>
        This is not a crisis service. If you&rsquo;re in danger or thinking
        about harming yourself, please reach out to a local emergency line or a
        trained professional right now — you deserve a real person on the other
        end.
      </p>
    </PageShell>
  );
}
