import type { Metadata } from "next";
import { PageShell, Section, Step } from "@/components/lab";

export const metadata: Metadata = {
  title: "Data Standardization Pipeline — BizBotz Lab",
  description:
    "Messy synthetic distribution data in, standardized records and an exception report out, built with gen-AI-assisted development.",
};

export default function DataStandardization() {
  return (
    <PageShell
      title="Data Standardization Pipeline"
      status="in-build"
      lede="Ten thousand synthetic order records with inconsistent units, SKU formats, date conventions, and duplicate entities go in. Standardized records, a validation report, and a worked exception queue come out."
    >
      <Section heading="Why this exists">
        <p>
          Every operations organization has this problem and calls it something
          different: data standardization, reconciliation, exception
          management, master data hygiene. The pattern is constant — high
          transaction volume, multiple upstream formats, and a downstream
          process that breaks quietly when a unit of measure or an identifier
          drifts. The interesting part is not the cleanup code; it is the
          validation rules and the exception path.
        </p>
      </Section>

      <Section heading="Build method">
        <Step n={1} title="Synthetic corpus generation">
          A generator produces realistic mess: mixed date formats, unit
          variants (EA/each/EACH), SKU aliases, near-duplicate customer
          records. Synthetic by construction, so every error is known and
          the pipeline can be scored against ground truth.
        </Step>
        <Step n={2} title="Gen-AI-assisted pipeline development">
          The Python and SQL are written in an agentic development loop:
          specify the rule, generate the transform, generate the tests,
          run, inspect failures, iterate. The commit history preserves the
          loop as evidence of the method.
        </Step>
        <Step n={3} title="Validation rules as first-class artifacts">
          Each standardization rule ships with its rationale, its test cases,
          and its failure behavior (auto-correct, flag, or reject to the
          exception queue). Rules are documentation, not tribal knowledge.
        </Step>
        <Step n={4} title="Exception report">
          Records that fail validation land in a worked exception report:
          what failed, why, suggested resolution, confidence. The report is
          the deliverable an operations team actually uses.
        </Step>
      </Section>

      <Section heading="Scorecard">
        <p>
          Because the corpus is synthetic, precision and recall against known
          errors are measurable, not estimated. Published here when the build
          completes: catch rate by error class, false-positive rate, and
          exception-queue volume.
        </p>
      </Section>

      <Section heading="Where it breaks">
        <p>
          Synthetic data flatters pipelines: real upstream systems invent new
          error classes weekly. The honest claim is the method — rules with
          tests and an exception path — not any fixed catch rate.
        </p>
      </Section>
    </PageShell>
  );
}
