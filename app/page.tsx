import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  LayoutTemplate,
  Lightbulb,
  Radar,
  Sparkles
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const phases = [
  "Event Creation",
  "Event Strategy",
  "Event Design",
  "Operations",
  "Guest Management",
  "Stakeholder Updates",
  "Event Wrap"
];

export default function HomePage() {
  return (
    <main className="grain">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-16 pt-8 lg:px-10">
        <div className="mb-12 flex items-center justify-between rounded-full border border-line/70 bg-white/55 px-5 py-3 backdrop-blur">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-muted">
              Gatherwise
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted">
            <span>AI-assisted event-led growth</span>
            <Link href="/workspace">
              <Button size="sm">Open MVP</Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
          <div className="rounded-[2rem] border border-line/80 bg-paper p-8 shadow-card md:p-12">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm text-accent">
              <Sparkles className="h-4 w-4" />
              Calm structure for high-stakes events
            </div>

            <h1 className="editorial-title max-w-4xl text-5xl leading-[0.92] text-ink md:text-7xl">
              A planning companion for events that need taste, clarity, and
              outcomes.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Gatherwise helps teams move from event brief to strategy, curated
              experience design, execution, stakeholder updates, and reporting
              without losing creative momentum.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/workspace">
                <Button className="min-w-[190px]">
                  Explore the workspace
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href="#flow">
                <Button variant="secondary" className="min-w-[190px]">
                  See the product flow
                </Button>
              </a>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Guided, not gimmicky",
                  body: "Every phase makes the next decision clearer, from proposal framing to post-event recommendations."
                },
                {
                  title: "Strategy before aesthetics",
                  body: "The experience design layer is intentionally downstream from outcomes, audience, and attendee flow."
                },
                {
                  title: "Client-ready exports",
                  body: "Each stage can become a premium printable document for alignment, handoff, or executive review."
                }
              ].map((item) => (
                <Card key={item.title} className="bg-white/70">
                  <p className="text-sm uppercase tracking-[0.24em] text-muted">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-ink">{item.body}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <Card className="overflow-hidden bg-ink text-white">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-accent via-[#8a5a42] to-dusk p-7">
                <p className="text-xs uppercase tracking-[0.28em] text-white/70">
                  Premium MVP
                </p>
                <p className="editorial-title mt-3 text-3xl">
                  Seven phases. One clear rhythm.
                </p>
                <div className="mt-6 space-y-3">
                  {phases.map((phase, index) => (
                    <div
                      key={phase}
                      className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3"
                    >
                      <span className="text-sm text-white/75">0{index + 1}</span>
                      <span className="text-sm">{phase}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="bg-white/75">
              <div className="flex items-start gap-4">
                <Lightbulb className="mt-1 h-5 w-5 text-accent" />
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-muted">
                    Built for event-led growth
                  </p>
                  <p className="mt-3 text-sm leading-7 text-ink">
                    The app does not try to replace event teams with AI. It
                    gives them sharper structure, better recommendations, and a
                    calmer operating surface.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section id="flow" className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Product flow
            </p>
            <h2 className="editorial-title mt-2 text-4xl">
              Structured like a great event team thinks
            </h2>
          </div>
          <Link href="/workspace">
            <Button variant="secondary">Launch workspace</Button>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              icon: LayoutTemplate,
              title: "Proposal Builder",
              body: "A motivating multi-step intake that turns event goals into a brief.",
              accent: "Creation"
            },
            {
              icon: Radar,
              title: "Strategy Layer",
              body: "Success definitions, key moments, attendee journey, priorities, and ROI logic.",
              accent: "Strategy"
            },
            {
              icon: Sparkles,
              title: "Design Studio",
              body: "Look, sound, flow, taste, atmosphere, and emotional direction tied back to strategy.",
              accent: "Design"
            },
            {
              icon: CheckCircle2,
              title: "Execution + Wrap",
              body: "Kanban planning, guest management, stakeholder updates, and post-event reporting.",
              accent: "Operations"
            }
          ].map((item) => (
            <Card key={item.title} className="bg-white/70">
              <item.icon className="h-5 w-5 text-accent" />
              <p className="mt-5 text-xs uppercase tracking-[0.24em] text-muted">
                {item.accent}
              </p>
              <h3 className="mt-2 text-xl text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.body}</p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
