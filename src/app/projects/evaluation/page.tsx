import type { Metadata } from "next";
import { PageShell, Section, Step } from "@/components/lab";

export const metadata: Metadata = {
  title: "Agent Evaluation, Shown — BizBotz Lab",
  description:
    "How agent output gets validated for accuracy, security, privacy, and suitability before anyone relies on it.",
};

export default function Evaluation() {
  return (
    <PageShell
      title="Agent Evaluation, Shown"
      status="in-build"
      lede="A demo shows an agent answering one question well. An evaluation shows how often it answers a hundred questions well, and what happens when it should not answer at all. This page documents the harness pattern used across every project in this lab."
    >
      <Section heading="The discipline">
        <p>
          Most AI assistants ship on vibes: someone asks a few questions,
          the answers look right, it goes live. The alternative is boring and
          decisive — a golden set, scored dimensions, and a gate. Nothing in
          this lab is labeled live until its scorecard is published beside it.
        </p>
      </Section>

      <Section heading="The harness pattern">
        <Step n={1} title="Golden set">
          Question, expected answer, expected citation, and expected refusals
          — including questions the corpus cannot answer. The refusal cases
          are the ones that protect users.
        </Step>
        <Step n={2} title="Scored dimensions">
          Groundedness (does the answer trace to retrieved source),
          citation accuracy, refusal correctness, and suitability (tone,
          scope, safety of the response for its audience).
        </Step>
        <Step n={3} title="Regression gate">
          Every corpus change, prompt change, or model version bump reruns
          the set. Score drops block the change. Evaluation is a gate, not
          a report.
        </Step>
        <Step n={4} title="Drift watch">
          Live-traffic questions are periodically sampled into the golden
          set so the evaluation grows toward what users actually ask, not
          what the builder imagined they would ask.
        </Step>
      </Section>

      <Section heading="Why it is the differentiator">
        <p>
          Building an assistant takes a day. Knowing whether it works takes a
          discipline. In regulated environments — healthcare, pharma
          distribution, financial services — the evaluation is not overhead on
          the solution; it is the reason the solution is allowed to exist.
        </p>
      </Section>
    </PageShell>
  );
}
