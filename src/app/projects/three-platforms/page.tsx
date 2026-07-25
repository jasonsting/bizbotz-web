import type { Metadata } from "next";
import { PageShell, Section, Step } from "@/components/lab";

export const metadata: Metadata = {
  title: "One Use Case, Three Platforms — BizBotz Lab",
  description:
    "The same assistant built as an OpenAI Custom GPT, a Copilot Studio agent, and an Azure AI Foundry deployment.",
};

export default function ThreePlatforms() {
  return (
    <PageShell
      title="One Use Case, Three Platforms"
      status="in-build"
      lede="The Distribution SOP Assistant, built three ways. Same corpus, same questions, three platforms. This page is the argument that platform choice should be an output of a working proof, not an input to a slide deck."
    >
      <Section heading="The premise">
        <p>
          The Microsoft-ecosystem AI stack offers three destinations: M365
          Copilot you buy, Copilot Studio you make, Azure AI Foundry you build.
          Most enterprises pick one before they know whether the use case
          works. Building the proof first inverts that: a validated prototype
          reveals which constraints actually bind — data isolation, model
          choice, surface, cost model — and the platform decision follows.
        </p>
      </Section>

      <Section heading="The three builds">
        <Step n={1} title="OpenAI Custom GPT">
          Fastest to stand up: upload corpus, write instructions, share a link.
          The ceiling arrives just as fast: no evaluation harness, limited
          retrieval control, data leaves the tenant boundary.
        </Step>
        <Step n={2} title="Copilot Studio agent">
          The make tier. Knowledge sources, topic control, and enterprise
          guardrails inherited from the Power Platform envelope; publishes to
          Teams, M365, or this web page. The agent will be embedded here via
          its web channel.
        </Step>
        <Step n={3} title="Azure AI Foundry">
          The build tier: model choice per task, tuned hybrid retrieval, a real
          evaluation loop, network isolation options, and token-level cost
          control. Full accountability in exchange for full control. This is
          the build from the SOP Assistant project.
        </Step>
      </Section>

      <Section heading="What the comparison measures">
        <p>
          Identical golden-set questions run against all three. Scored on
          groundedness, citation quality, refusal correctness, setup time,
          and cost per hundred questions. Published here as a scorecard when
          the three builds are live.
        </p>
      </Section>

      <Section heading="Where it breaks">
        <p>
          The comparison is honest about scope: one corpus, one use case shape
          (document Q&amp;A). Platform strengths that this use case does not
          exercise — Copilot Studio&apos;s connector catalog, Foundry&apos;s
          multi-agent orchestration — are noted but not scored.
        </p>
      </Section>
    </PageShell>
  );
}
