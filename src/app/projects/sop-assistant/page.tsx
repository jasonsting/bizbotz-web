import type { Metadata } from "next";
import { PageShell, Section, Step } from "@/components/lab";

export const metadata: Metadata = {
  title: "Distribution SOP Assistant — BizBotz Lab",
  description:
    "Retrieval-augmented assistant over pharmaceutical Good Distribution Practice guidance, with golden-set evaluation.",
};

export default function SopAssistant() {
  return (
    <PageShell
      title="Distribution SOP Assistant"
      status="in-build"
      lede="Ask questions about pharmaceutical Good Distribution Practice and get grounded answers with citations back to the source paragraph. If the corpus does not contain the answer, the assistant says so instead of guessing."
    >
      <Section heading="Why this exists">
        <p>
          Distribution and supply chain organizations run on controlled
          documents: SOPs, GDP guidelines, serialization requirements, cold
          chain procedures. The people who need answers are rarely the people
          who wrote the documents. A retrieval-augmented assistant closes that
          gap, but only if its answers are grounded and evaluated. An assistant
          that hallucinates a storage temperature is worse than no assistant.
        </p>
      </Section>

      <Section heading="Architecture">
        <Step n={1} title="Corpus">
          Public pharmaceutical distribution guidance (WHO and EU Good
          Distribution Practice documents). Public data only, no proprietary
          material.
        </Step>
        <Step n={2} title="Chunking and embedding">
          Documents split on structural boundaries with overlap, embedded with
          an Azure AI Foundry embedding model, indexed into Azure AI Search as
          vectors alongside the source text and citation metadata.
        </Step>
        <Step n={3} title="Retrieval and grounding">
          Hybrid search (vector similarity plus keyword) retrieves candidate
          passages; the chat model answers only from retrieved context, with
          inline citations to the source paragraph.
        </Step>
        <Step n={4} title="Refusal path">
          Questions outside the corpus trigger an explicit &quot;not in the
          source documents&quot; response. The refusal path is tested as
          rigorously as the answer path.
        </Step>
        <Step n={5} title="Evaluation">
          A golden set of question/answer/citation triples scores groundedness,
          citation accuracy, and refusal correctness on every corpus or prompt
          change. The scorecard is published on this page.
        </Step>
      </Section>

      <Section heading="Live demo">
        <p className="rounded-lg border border-amber-400/30 bg-amber-400/5 p-4 text-amber-200/80">
          Demo endpoint is being provisioned on Azure (Static Web Apps +
          Functions + AI Search + Foundry). It will be passcode-gated to keep
          the token budget honest. A recorded walkthrough will live here as
          fallback.
        </p>
      </Section>

      <Section heading="Where it breaks">
        <p>
          Honest limits, tracked as part of the build: retrieval quality
          degrades on questions that span multiple documents; tables and
          annexes chunk poorly without structure-aware parsing; and the golden
          set only protects what it covers, so coverage is reported with the
          score.
        </p>
      </Section>
    </PageShell>
  );
}
