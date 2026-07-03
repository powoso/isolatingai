import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Terms — isolating.ai",
  description: "The simple terms for using isolating.ai.",
};

export default function TermsPage() {
  return (
    <PageShell
      title="Terms"
      intro="Plain terms for a quiet space. This is placeholder copy; replace it with reviewed terms before launch."
    >
      <h2>Use it kindly</h2>
      <p>
        isolating.ai is for personal emotional release. Don&rsquo;t use it to
        harass, threaten, or harm anyone, and don&rsquo;t post content that is
        illegal or targets others.
      </p>

      <h2>Not a crisis service</h2>
      <p>
        This space is not a substitute for professional help. If you are in
        crisis or thinking about harming yourself or others, contact a local
        emergency line or a trained professional immediately.
      </p>

      <h2>No guarantees</h2>
      <p>
        The service is provided &ldquo;as is,&rdquo; without warranties of any
        kind. Because content here is designed to disappear, we can&rsquo;t
        recover anything once it&rsquo;s gone.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms as the service evolves. Continued use after a
        change means you accept the updated terms.
      </p>
    </PageShell>
  );
}
