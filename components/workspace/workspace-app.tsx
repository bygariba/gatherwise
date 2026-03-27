"use client";

import { useMemo, useState } from "react";
import Papa from "papaparse";
import {
  ArrowLeft,
  ArrowRight,
  CalendarRange,
  CircleDashed,
  ClipboardCheck,
  Download,
  FileUp,
  Mail,
  Search,
  Sparkles,
  Users
} from "lucide-react";
import { seededEvents } from "@/lib/mock-data";
import {
  Event,
  EventPhase,
  Guest,
  StakeholderUpdate,
  Task,
  TaskColumn
} from "@/lib/types";
import { exportStageDocument } from "@/lib/export";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const phaseList: { id: EventPhase; label: string; short: string }[] = [
  { id: "creation", label: "Event Creation", short: "Brief" },
  { id: "strategy", label: "Event Strategy", short: "Strategy" },
  { id: "design", label: "Event Design", short: "Design" },
  { id: "operations", label: "Operations", short: "Ops" },
  { id: "guests", label: "Guest Management", short: "Guests" },
  { id: "updates", label: "Stakeholder Updates", short: "Updates" },
  { id: "wrap", label: "Event Wrap", short: "Wrap" }
];

const taskColumns: TaskColumn[] = [
  "strategy",
  "sourcing",
  "production",
  "guest comms",
  "event day",
  "follow-up"
];

const creationSteps = [
  {
    title: "Event frame",
    fields: ["eventName", "type", "date", "location", "format"] as const
  },
  {
    title: "Audience and resourcing",
    fields: ["guestCount", "audienceType", "budgetRange"] as const
  },
  {
    title: "Outcome and guardrails",
    fields: [
      "objective",
      "businessOutcome",
      "successMetric",
      "constraints"
    ] as const
  }
];

type UpdateFormat = StakeholderUpdate["format"];
type UpdateAudience = StakeholderUpdate["audience"];

export function WorkspaceApp() {
  const [events, setEvents] = useState<Event[]>(seededEvents);
  const [selectedEventId, setSelectedEventId] = useState(seededEvents[0].id);
  const [activePhase, setActivePhase] = useState<EventPhase>("creation");
  const [creationStep, setCreationStep] = useState(0);
  const [guestSearch, setGuestSearch] = useState("");
  const [guestFilter, setGuestFilter] = useState("All");
  const [updateAudience, setUpdateAudience] = useState<UpdateAudience>("Client");
  const [updateFormat, setUpdateFormat] = useState<UpdateFormat>("Email");

  const selectedEvent =
    events.find((event) => event.id === selectedEventId) ?? events[0];

  const updateSelectedEvent = (updater: (event: Event) => Event) => {
    setEvents((current) =>
      current.map((event) =>
        event.id === selectedEventId ? updater(event) : event
      )
    );
  };

  const completionStats = useMemo(() => {
    const taskDone = selectedEvent.tasks.filter((task) => task.status === "Done").length;
    const confirmedGuests = selectedEvent.guests.filter(
      (guest) => guest.rsvpStatus === "Confirmed" || guest.rsvpStatus === "Attended"
    ).length;
    return {
      taskProgress: (taskDone / selectedEvent.tasks.length) * 100,
      guestConfidence: Math.min(
        100,
        (confirmedGuests / Math.max(selectedEvent.intake.guestCount, 1)) * 100 * 1.8
      )
    };
  }, [selectedEvent]);

  const readinessNarrative =
    selectedEvent.readinessScore > 80
      ? "This event has strong strategic clarity and is moving into execution with confidence."
      : "The foundation is solid, with a few dependencies still standing between planning and confident execution.";

  const filteredGuests = selectedEvent.guests.filter((guest) => {
    const matchesSearch =
      guest.name.toLowerCase().includes(guestSearch.toLowerCase()) ||
      guest.email.toLowerCase().includes(guestSearch.toLowerCase()) ||
      guest.company.toLowerCase().includes(guestSearch.toLowerCase());
    const matchesFilter =
      guestFilter === "All" ||
      guest.rsvpStatus === guestFilter ||
      guest.tags.includes(guestFilter);
    return matchesSearch && matchesFilter;
  });

  const currentUpdate = useMemo(() => {
    const match = selectedEvent.updates.find(
      (item) => item.audience === updateAudience && item.format === updateFormat
    );

    if (match) {
      return match;
    }

    return {
      id: "generated",
      audience: updateAudience,
      format: updateFormat,
      subject: `${selectedEvent.intake.eventName} ${updateFormat.toLowerCase()}`,
      body: generateUpdateBody(selectedEvent, updateAudience, updateFormat)
    } satisfies StakeholderUpdate;
  }, [selectedEvent, updateAudience, updateFormat]);

  const wrapMetrics = selectedEvent.wrap;

  function handleTaskMove(taskId: string, direction: "left" | "right") {
    updateSelectedEvent((event) => {
      const nextTasks = event.tasks.map((task) => {
        if (task.id !== taskId) {
          return task;
        }
        const index = taskColumns.indexOf(task.column);
        const nextIndex =
          direction === "left"
            ? Math.max(index - 1, 0)
            : Math.min(index + 1, taskColumns.length - 1);
        return {
          ...task,
          column: taskColumns[nextIndex],
          status: direction === "right" && nextIndex === taskColumns.length - 1
            ? "Done"
            : direction === "right"
              ? "In progress"
              : task.status
        };
      });
      return { ...event, tasks: nextTasks };
    });
  }

  function handleGuestCsv(file: File) {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        const parsedGuests = (results.data as Record<string, string>[]).map(
          (row, index) => ({
            id: `csv-${index}-${row.email}`,
            name: row.name ?? "",
            email: row.email ?? "",
            company: row.company ?? "",
            rsvpStatus: (row.rsvpStatus as Guest["rsvpStatus"]) ?? "Invited",
            tags: (row.tags ?? "")
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
          })
        );

        updateSelectedEvent((event) => ({
          ...event,
          guests: [...event.guests, ...parsedGuests]
        }));
      }
    });
  }

  function handleLumaCsv(file: File) {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        const rows = results.data as Record<string, string>[];
        const attendance = rows.filter(
          (row) => row.attended?.toLowerCase() === "yes"
        ).length;
        const rsvps = rows.length;
        const attendanceRate = rsvps ? Math.round((attendance / rsvps) * 100) : 0;

        updateSelectedEvent((event) => ({
          ...event,
          wrap: {
            ...event.wrap,
            rsvps,
            attendance,
            attendanceRate,
            highlights: [
              `${attendance} attendees checked in across ${rsvps} RSVPs`,
              "Live import refreshed the performance summary from CSV data",
              event.wrap.highlights[0]
            ],
            insights: [
              "Attendance tracking now reflects uploaded event data",
              ...event.wrap.insights.slice(0, 1)
            ]
          }
        }));
      }
    });
  }

  return (
    <main className="min-h-screen px-5 py-6 md:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="overflow-hidden bg-paper">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <Badge>Gatherwise workspace</Badge>
                <h1 className="editorial-title mt-5 text-4xl leading-tight md:text-5xl">
                  Event-led growth, planned with calm precision.
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                  Move from event brief to strategy, curated experience design,
                  execution, guest communication, and reporting with one
                  structured companion.
                </p>
              </div>

              <div className="min-w-[260px] rounded-[1.5rem] border border-line/80 bg-white/75 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-muted">
                  Active event
                </p>
                <Select
                  className="mt-3"
                  value={selectedEventId}
                  onChange={(event) => setSelectedEventId(event.target.value)}
                >
                  {events.map((event) => (
                    <option key={event.id} value={event.id}>
                      {event.intake.eventName}
                    </option>
                  ))}
                </Select>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted">Readiness score</span>
                  <span className="font-medium text-ink">
                    {selectedEvent.readinessScore}/100
                  </span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white">
                  <div
                    className="h-2 rounded-full bg-sage"
                    style={{ width: `${selectedEvent.readinessScore}%` }}
                  />
                </div>
                <p className="mt-4 text-sm leading-6 text-muted">
                  {readinessNarrative}
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-ink text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-white/70">
              Assistant panel
            </p>
            <div className="mt-5 space-y-5">
              <div>
                <p className="text-sm text-white/60">What should I do next?</p>
                <p className="mt-2 text-sm leading-7">
                  {selectedEvent.recommendationSet.nextSteps[0]}
                </p>
              </div>
              <div>
                <p className="text-sm text-white/60">What am I missing?</p>
                <p className="mt-2 text-sm leading-7">
                  {selectedEvent.recommendationSet.risks[0]}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/60">
                  Snapshot
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-white/55">Format</p>
                    <p>{selectedEvent.intake.format}</p>
                  </div>
                  <div>
                    <p className="text-white/55">Guest target</p>
                    <p>{selectedEvent.intake.guestCount}</p>
                  </div>
                  <div>
                    <p className="text-white/55">Date</p>
                    <p>{selectedEvent.intake.date}</p>
                  </div>
                  <div>
                    <p className="text-white/55">Primary mode</p>
                    <p>{selectedEvent.recommendationSet.interactionType[0]}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </header>

        <section className="grid gap-6 lg:grid-cols-[250px_1fr]">
          <Card className="h-fit bg-white/65 p-3">
            <div className="space-y-2">
              {phaseList.map((phase, index) => (
                <button
                  key={phase.id}
                  className={cn(
                    "flex w-full items-center justify-between rounded-[1.25rem] px-4 py-3 text-left transition",
                    activePhase === phase.id
                      ? "bg-ink text-white"
                      : "bg-transparent text-muted hover:bg-white/70 hover:text-ink"
                  )}
                  onClick={() => setActivePhase(phase.id)}
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] opacity-70">
                      0{index + 1}
                    </p>
                    <p className="mt-1 text-sm">{phase.label}</p>
                  </div>
                  <span className="text-xs">{phase.short}</span>
                </button>
              ))}
            </div>
          </Card>

          <div className="space-y-6">
            {activePhase === "creation" ? (
              <CreationPhase
                event={selectedEvent}
                step={creationStep}
                setStep={setCreationStep}
                onChange={(nextIntake) =>
                  updateSelectedEvent((event) => ({ ...event, intake: nextIntake }))
                }
                onExport={() =>
                  exportStageDocument({ event: selectedEvent, phase: "creation" })
                }
              />
            ) : null}

            {activePhase === "strategy" ? (
              <StrategyPhase
                event={selectedEvent}
                onExport={() =>
                  exportStageDocument({ event: selectedEvent, phase: "strategy" })
                }
              />
            ) : null}

            {activePhase === "design" ? (
              <DesignPhase
                event={selectedEvent}
                onExport={() =>
                  exportStageDocument({ event: selectedEvent, phase: "design" })
                }
              />
            ) : null}

            {activePhase === "operations" ? (
              <OperationsPhase
                event={selectedEvent}
                taskProgress={completionStats.taskProgress}
                onMoveTask={handleTaskMove}
                onExport={() =>
                  exportStageDocument({
                    event: selectedEvent,
                    phase: "operations",
                    tasks: selectedEvent.tasks
                  })
                }
              />
            ) : null}

            {activePhase === "guests" ? (
              <GuestsPhase
                event={selectedEvent}
                guestFilter={guestFilter}
                guestSearch={guestSearch}
                guests={filteredGuests}
                guestConfidence={completionStats.guestConfidence}
                onGuestFilterChange={setGuestFilter}
                onGuestSearchChange={setGuestSearch}
                onGuestCsv={handleGuestCsv}
                onExport={() =>
                  exportStageDocument({
                    event: selectedEvent,
                    phase: "guests",
                    guests: filteredGuests
                  })
                }
              />
            ) : null}

            {activePhase === "updates" ? (
              <UpdatesPhase
                event={selectedEvent}
                currentUpdate={currentUpdate}
                updateAudience={updateAudience}
                updateFormat={updateFormat}
                onAudienceChange={setUpdateAudience}
                onFormatChange={setUpdateFormat}
                onRegenerate={() =>
                  updateSelectedEvent((event) => ({
                    ...event,
                    updates: [
                      ...event.updates.filter(
                        (item) =>
                          !(
                            item.audience === updateAudience &&
                            item.format === updateFormat
                          )
                      ),
                      {
                        id: `${updateAudience}-${updateFormat}-${Date.now()}`,
                        audience: updateAudience,
                        format: updateFormat,
                        subject: `${event.intake.eventName} ${updateFormat.toLowerCase()}`,
                        body: generateUpdateBody(
                          event,
                          updateAudience,
                          updateFormat,
                          true
                        )
                      }
                    ]
                  }))
                }
                onCopy={async () => {
                  await navigator.clipboard.writeText(
                    `${currentUpdate.subject}\n\n${currentUpdate.body}`
                  );
                }}
                onExport={() =>
                  exportStageDocument({
                    event: selectedEvent,
                    phase: "updates",
                    updates: [currentUpdate]
                  })
                }
              />
            ) : null}

            {activePhase === "wrap" ? (
              <WrapPhase
                event={selectedEvent}
                wrap={wrapMetrics}
                onLumaCsv={handleLumaCsv}
                onExport={() =>
                  exportStageDocument({
                    event: selectedEvent,
                    phase: "wrap",
                    wrapOverride: wrapMetrics
                  })
                }
              />
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}

function SectionHeader({
  eyebrow,
  title,
  body,
  action
}: {
  eyebrow: string;
  title: string;
  body: string;
  action: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-muted">{eyebrow}</p>
        <h2 className="editorial-title mt-2 text-4xl text-ink">{title}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{body}</p>
      </div>
      <div>{action}</div>
    </div>
  );
}

function CreationPhase({
  event,
  step,
  setStep,
  onChange,
  onExport
}: {
  event: Event;
  step: number;
  setStep: (value: number) => void;
  onChange: (event: Event["intake"]) => void;
  onExport: () => void;
}) {
  const progress = ((step + 1) / creationSteps.length) * 100;

  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader
          eyebrow="01 · Proposal layer"
          title="Build the event brief"
          body="Capture the shape of the event in a way that feels motivating, not administrative. This proposal layer becomes the anchor for every phase that follows."
          action={
            <Button onClick={onExport}>
              <Download className="mr-2 h-4 w-4" />
              Export Event Brief
            </Button>
          }
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-6 rounded-[1.75rem] border border-line bg-white/80 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted">
                  Step {step + 1}
                </p>
                <p className="mt-1 text-lg text-ink">{creationSteps[step].title}</p>
              </div>
              <Progress value={progress} />
            </div>

            <div className="grid gap-4">
              <Field label="Event name">
                <Input
                  value={event.intake.eventName}
                  onChange={(e) =>
                    onChange({ ...event.intake, eventName: e.target.value })
                  }
                />
              </Field>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Type">
                  <Input
                    value={event.intake.type}
                    onChange={(e) =>
                      onChange({ ...event.intake, type: e.target.value })
                    }
                  />
                </Field>
                <Field label="Date">
                  <Input
                    type="date"
                    value={event.intake.date}
                    onChange={(e) =>
                      onChange({ ...event.intake, date: e.target.value })
                    }
                  />
                </Field>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Location">
                  <Input
                    value={event.intake.location}
                    onChange={(e) =>
                      onChange({ ...event.intake, location: e.target.value })
                    }
                  />
                </Field>
                <Field label="Format">
                  <Select
                    value={event.intake.format}
                    onChange={(e) =>
                      onChange({
                        ...event.intake,
                        format: e.target.value as Event["intake"]["format"]
                      })
                    }
                  >
                    <option>IRL</option>
                    <option>Virtual</option>
                    <option>Hybrid</option>
                  </Select>
                </Field>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Guest count">
                  <Input
                    type="number"
                    value={event.intake.guestCount}
                    onChange={(e) =>
                      onChange({
                        ...event.intake,
                        guestCount: Number(e.target.value)
                      })
                    }
                  />
                </Field>
                <Field label="Budget range">
                  <Input
                    value={event.intake.budgetRange}
                    onChange={(e) =>
                      onChange({
                        ...event.intake,
                        budgetRange: e.target.value
                      })
                    }
                  />
                </Field>
              </div>
              <Field label="Audience type">
                <Input
                  value={event.intake.audienceType}
                  onChange={(e) =>
                    onChange({
                      ...event.intake,
                      audienceType: e.target.value
                    })
                  }
                />
              </Field>
              <Field label="Objective">
                <Textarea
                  value={event.intake.objective}
                  onChange={(e) =>
                    onChange({ ...event.intake, objective: e.target.value })
                  }
                />
              </Field>
              <Field label="Business outcome">
                <Textarea
                  value={event.intake.businessOutcome}
                  onChange={(e) =>
                    onChange({
                      ...event.intake,
                      businessOutcome: e.target.value
                    })
                  }
                />
              </Field>
              <Field label="Success metric">
                <Textarea
                  value={event.intake.successMetric}
                  onChange={(e) =>
                    onChange({
                      ...event.intake,
                      successMetric: e.target.value
                    })
                  }
                />
              </Field>
              <Field label="Constraints">
                <Textarea
                  value={event.intake.constraints}
                  onChange={(e) =>
                    onChange({
                      ...event.intake,
                      constraints: e.target.value
                    })
                  }
                />
              </Field>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button
                variant="ghost"
                onClick={() => setStep(Math.max(step - 1, 0))}
                disabled={step === 0}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={() =>
                  setStep(Math.min(step + 1, creationSteps.length - 1))
                }
              >
                Next section
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <Card className="bg-ink text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-white/60">
              Proposal preview
            </p>
            <h3 className="editorial-title mt-4 text-3xl">
              {event.intake.eventName}
            </h3>
            <p className="mt-2 text-sm text-white/70">{event.intake.type}</p>
            <div className="mt-6 space-y-4">
              {[
                {
                  label: "Format",
                  value: `${event.intake.format} · ${event.intake.location}`
                },
                {
                  label: "Goal",
                  value: event.intake.objective
                },
                {
                  label: "Business outcome",
                  value: event.intake.businessOutcome
                },
                {
                  label: "Success metric",
                  value: event.intake.successMetric
                }
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.4rem] border border-white/10 bg-white/10 p-4"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm leading-7">{item.value}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Card>
    </div>
  );
}

function StrategyPhase({
  event,
  onExport
}: {
  event: Event;
  onExport: () => void;
}) {
  const strategy = event.recommendationSet;
  return (
    <Card>
      <SectionHeader
        eyebrow="02 · How it works"
        title="Clarify the event strategy"
        body="Define how this event creates a business outcome. Strategy sits between the brief and the creative direction so design choices stay purposeful."
        action={
          <Button onClick={onExport}>
            <Download className="mr-2 h-4 w-4" />
            Export Strategy Doc
          </Button>
        }
      />

      <div className="mt-8 grid gap-4 xl:grid-cols-2">
        <Card className="bg-white/70">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">
            Strategy summary
          </p>
          <p className="mt-4 text-sm leading-8 text-ink">
            {strategy.strategySummary}
          </p>
        </Card>

        <Card className="bg-[#f5efe8]">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">
            Success looks like
          </p>
          <p className="mt-4 text-sm leading-8 text-ink">
            {event.intake.successMetric}
          </p>
        </Card>

        <InsightList
          title="Attendee journey"
          items={strategy.attendeeJourney}
          icon={<Users className="h-4 w-4 text-accent" />}
        />
        <InsightList
          title="Key moments"
          items={strategy.keyMoments}
          icon={<CalendarRange className="h-4 w-4 text-accent" />}
        />
        <InsightList
          title="Priorities"
          items={strategy.priorities}
          icon={<ClipboardCheck className="h-4 w-4 text-accent" />}
        />
        <InsightList
          title="Risks and follow-up"
          items={[...strategy.risks, ...strategy.nextSteps]}
          icon={<CircleDashed className="h-4 w-4 text-accent" />}
        />
      </div>
    </Card>
  );
}

function DesignPhase({
  event,
  onExport
}: {
  event: Event;
  onExport: () => void;
}) {
  const design = event.recommendationSet;
  return (
    <Card>
      <SectionHeader
        eyebrow="03 · How it feels"
        title="Translate strategy into sensory design"
        body="The design layer turns the strategy into atmosphere, guest flow, and emotional texture. Every creative recommendation here supports the event's stated outcome."
        action={
          <Button onClick={onExport}>
            <Download className="mr-2 h-4 w-4" />
            Export Design Doc
          </Button>
        }
      />

      <div className="mt-8 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="bg-ink text-white">
          <p className="text-xs uppercase tracking-[0.24em] text-white/60">
            Sensory direction
          </p>
          <div className="mt-5 space-y-3">
            {design.sensoryDirection.map((item) => (
              <div
                key={item}
                className="rounded-[1.35rem] border border-white/10 bg-white/10 p-4"
              >
                <p className="text-sm leading-7">{item}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-white/75">
          <p className="text-xs uppercase tracking-[0.24em] text-muted">
            Design supports strategy
          </p>
          <p className="mt-4 text-sm leading-8 text-ink">
            Because this event is optimized for{" "}
            <strong>{event.recommendationSet.interactionType.join(", ").toLowerCase()}</strong>,
            the recommended design choices favor flow, cohesion, and moments
            that reinforce the desired guest behavior.
          </p>
        </Card>

        <InsightList
          title="Ambiance and lighting"
          items={[
            ...design.ambianceRecommendations,
            ...design.lightingSuggestions
          ]}
          icon={<Sparkles className="h-4 w-4 text-accent" />}
        />
        <InsightList
          title="Staging and layout"
          items={[...design.stagingIdeas, ...design.layoutGuidance]}
          icon={<ClipboardCheck className="h-4 w-4 text-accent" />}
        />
      </div>

      <Card className="mt-4 bg-[#efe4d7]">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">
          Curated experience ideas
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {design.curatedExperienceIdeas.map((item) => (
            <div key={item} className="rounded-[1.4rem] bg-white/75 p-5">
              <p className="text-sm leading-7 text-ink">{item}</p>
            </div>
          ))}
        </div>
      </Card>
    </Card>
  );
}

function OperationsPhase({
  event,
  taskProgress,
  onMoveTask,
  onExport
}: {
  event: Event;
  taskProgress: number;
  onMoveTask: (taskId: string, direction: "left" | "right") => void;
  onExport: () => void;
}) {
  return (
    <Card>
      <SectionHeader
        eyebrow="04 · Execution"
        title="Turn the plan into motion"
        body="The operations layer bridges strategy and design into concrete action. Tasks are pre-seeded around the event lifecycle so the next move is always visible."
        action={
          <Button onClick={onExport}>
            <Download className="mr-2 h-4 w-4" />
            Export Run of Show
          </Button>
        }
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[300px_1fr]">
        <Card className="h-fit bg-white/75">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">
            Workflow health
          </p>
          <div className="mt-4 space-y-5">
            <Progress value={taskProgress} label="Tasks complete" />
            <div className="rounded-[1.4rem] bg-[#f4efe7] p-4">
              <p className="text-sm leading-7 text-muted">
                Auto-generated tasks align to strategy, sourcing, production,
                guest comms, event day, and follow-up.
              </p>
            </div>
          </div>
        </Card>

        <div className="grid gap-4 xl:grid-cols-3">
          {taskColumns.map((column) => (
            <div
              key={column}
              className="rounded-[1.65rem] border border-line bg-white/75 p-4"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-muted">
                {column}
              </p>
              <div className="mt-4 space-y-3">
                {event.tasks
                  .filter((task) => task.column === column)
                  .map((task) => (
                    <div
                      key={task.id}
                      className="rounded-[1.25rem] border border-line/80 bg-panel p-4"
                    >
                      <p className="text-sm font-medium text-ink">{task.title}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">
                        {task.owner} · {task.dueDate}
                      </p>
                      <p className="mt-2 text-sm text-muted">{task.status}</p>
                      <div className="mt-4 flex gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onMoveTask(task.id, "left")}
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => onMoveTask(task.id, "right")}
                        >
                          Move forward
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function GuestsPhase({
  event,
  guests,
  guestSearch,
  guestFilter,
  guestConfidence,
  onGuestSearchChange,
  onGuestFilterChange,
  onGuestCsv,
  onExport
}: {
  event: Event;
  guests: Guest[];
  guestSearch: string;
  guestFilter: string;
  guestConfidence: number;
  onGuestSearchChange: (value: string) => void;
  onGuestFilterChange: (value: string) => void;
  onGuestCsv: (file: File) => void;
  onExport: () => void;
}) {
  const summary = {
    invited: event.guests.length,
    confirmed: event.guests.filter((guest) => guest.rsvpStatus === "Confirmed").length,
    attended: event.guests.filter((guest) => guest.rsvpStatus === "Attended").length
  };

  return (
    <Card>
      <SectionHeader
        eyebrow="05 · Guests"
        title="Manage the guest experience"
        body="Track invitees, tags, RSVP status, and attendance signals in one calm table. CSV import is included for fast population from an external list."
        action={
          <Button onClick={onExport}>
            <Download className="mr-2 h-4 w-4" />
            Export Guest Summary
          </Button>
        }
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <Card className="h-fit bg-white/80">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">
            Attendance summary
          </p>
          <div className="mt-4 space-y-4">
            <Progress value={guestConfidence} label="Guest confidence" />
            {[
              ["Invited", summary.invited],
              ["Confirmed", summary.confirmed],
              ["Attended", summary.attended]
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-[1.25rem] bg-[#f4efe7] px-4 py-3 text-sm"
              >
                <span className="text-muted">{label}</span>
                <span className="text-ink">{value}</span>
              </div>
            ))}
            <label className="block rounded-[1.35rem] border border-dashed border-line bg-panel p-4 text-sm text-muted">
              <div className="flex items-center gap-2 text-ink">
                <FileUp className="h-4 w-4 text-accent" />
                Import guest CSV
              </div>
              <p className="mt-2 text-xs">
                Use columns: `name`, `email`, `company`, `rsvpStatus`, `tags`
              </p>
              <input
                type="file"
                accept=".csv"
                className="mt-3 text-xs"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) onGuestCsv(file);
                }}
              />
            </label>
          </div>
        </Card>

        <div className="rounded-[1.75rem] border border-line bg-white/75 p-5">
          <div className="mb-4 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input
                className="pl-10"
                placeholder="Search guests, companies, or email"
                value={guestSearch}
                onChange={(event) => onGuestSearchChange(event.target.value)}
              />
            </div>
            <Select
              value={guestFilter}
              onChange={(event) => onGuestFilterChange(event.target.value)}
              className="md:max-w-[220px]"
            >
              {["All", "Invited", "Registered", "Confirmed", "Attended", "Declined", "VIP", "Speaker"].map((option) => (
                <option key={option}>{option}</option>
              ))}
            </Select>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.22em] text-muted">
                <tr>
                  <th className="pb-4">Name</th>
                  <th className="pb-4">Email</th>
                  <th className="pb-4">Company</th>
                  <th className="pb-4">RSVP</th>
                  <th className="pb-4">Tags</th>
                </tr>
              </thead>
              <tbody>
                {guests.map((guest) => (
                  <tr key={guest.id} className="border-t border-line/60">
                    <td className="py-4">{guest.name}</td>
                    <td className="py-4 text-muted">{guest.email}</td>
                    <td className="py-4">{guest.company}</td>
                    <td className="py-4">{guest.rsvpStatus}</td>
                    <td className="py-4">{guest.tags.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Card>
  );
}

function UpdatesPhase({
  event,
  currentUpdate,
  updateAudience,
  updateFormat,
  onAudienceChange,
  onFormatChange,
  onRegenerate,
  onCopy,
  onExport
}: {
  event: Event;
  currentUpdate: StakeholderUpdate;
  updateAudience: UpdateAudience;
  updateFormat: UpdateFormat;
  onAudienceChange: (value: UpdateAudience) => void;
  onFormatChange: (value: UpdateFormat) => void;
  onRegenerate: () => void;
  onCopy: () => Promise<void>;
  onExport: () => void;
}) {
  return (
    <Card>
      <SectionHeader
        eyebrow="06 · Communication"
        title="Generate stakeholder-ready updates"
        body="Turn current event data into clear updates for clients, sponsors, or internal teams. Outputs stay grounded in the actual planning state rather than generic status language."
        action={
          <Button onClick={onExport}>
            <Download className="mr-2 h-4 w-4" />
            Export Update Pack
          </Button>
        }
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card className="h-fit bg-white/80">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">
            Update controls
          </p>
          <div className="mt-4 space-y-4">
            <Field label="Audience">
              <Select
                value={updateAudience}
                onChange={(event) =>
                  onAudienceChange(event.target.value as UpdateAudience)
                }
              >
                <option>Client</option>
                <option>Internal</option>
                <option>Sponsor</option>
              </Select>
            </Field>
            <Field label="Format">
              <Select
                value={updateFormat}
                onChange={(event) =>
                  onFormatChange(event.target.value as UpdateFormat)
                }
              >
                <option>Email</option>
                <option>Slack</option>
                <option>Bullets</option>
                <option>Executive Summary</option>
              </Select>
            </Field>
            <Button variant="secondary" onClick={onRegenerate}>
              <Sparkles className="mr-2 h-4 w-4" />
              Regenerate
            </Button>
            <Button variant="ghost" onClick={onCopy}>
              <Mail className="mr-2 h-4 w-4" />
              Copy output
            </Button>
          </div>
        </Card>

        <Card className="bg-ink text-white">
          <p className="text-xs uppercase tracking-[0.24em] text-white/60">
            {currentUpdate.audience} · {currentUpdate.format}
          </p>
          <h3 className="mt-4 text-2xl">{currentUpdate.subject}</h3>
          <p className="mt-5 whitespace-pre-line text-sm leading-8 text-white/86">
            {currentUpdate.body}
          </p>
          <div className="mt-8 rounded-[1.4rem] border border-white/10 bg-white/10 p-4 text-sm text-white/74">
            Grounded in {event.intake.eventName}, current readiness score{" "}
            {event.readinessScore}, and live task + guest data.
          </div>
        </Card>
      </div>
    </Card>
  );
}

function WrapPhase({
  event,
  wrap,
  onLumaCsv,
  onExport
}: {
  event: Event;
  wrap: Event["wrap"];
  onLumaCsv: (file: File) => void;
  onExport: () => void;
}) {
  return (
    <Card>
      <SectionHeader
        eyebrow="07 · Reporting"
        title="Close the loop with a post-event wrap"
        body="Pull in Luma-style attendance data, summarize performance, and package the outcome into a clean report with practical next recommendations."
        action={
          <Button onClick={onExport}>
            <Download className="mr-2 h-4 w-4" />
            Export Event Report
          </Button>
        }
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card className="h-fit bg-white/80">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">
            Upload attendance data
          </p>
          <label className="mt-4 block rounded-[1.35rem] border border-dashed border-line bg-panel p-4 text-sm text-muted">
            <div className="flex items-center gap-2 text-ink">
              <FileUp className="h-4 w-4 text-accent" />
              Upload Luma CSV
            </div>
            <p className="mt-2 text-xs">
              A sample file is included at `/public/sample-luma.csv`.
            </p>
            <input
              type="file"
              accept=".csv"
              className="mt-3 text-xs"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) onLumaCsv(file);
              }}
            />
          </label>
          <div className="mt-5 grid gap-3">
            {[
              ["RSVPs", wrap.rsvps],
              ["Attendance", wrap.attendance],
              ["Attendance rate", `${wrap.attendanceRate}%`]
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-[1.25rem] bg-[#f4efe7] px-4 py-3 text-sm"
              >
                <span className="text-muted">{label}</span>
                <span className="text-ink">{value}</span>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <InsightList
              title="Highlights"
              items={wrap.highlights}
              icon={<Sparkles className="h-4 w-4 text-accent" />}
            />
            <InsightList
              title="Insights"
              items={wrap.insights}
              icon={<ClipboardCheck className="h-4 w-4 text-accent" />}
            />
          </div>
          <Card className="bg-[#efe4d7]">
            <p className="text-xs uppercase tracking-[0.22em] text-muted">
              Recommendations
            </p>
            <div className="mt-4 grid gap-3">
              {wrap.recommendations.map((item) => (
                <div key={item} className="rounded-[1.35rem] bg-white/75 p-4">
                  <p className="text-sm leading-7">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-[1.35rem] bg-ink p-5 text-white">
              <p className="text-xs uppercase tracking-[0.22em] text-white/60">
                ROI summary
              </p>
              <p className="mt-3 text-sm leading-7">{wrap.roiSummary}</p>
            </div>
          </Card>
        </div>
      </div>
    </Card>
  );
}

function InsightList({
  title,
  items,
  icon
}: {
  title: string;
  items: string[];
  icon: React.ReactNode;
}) {
  return (
    <Card className="bg-white/75">
      <div className="flex items-center gap-3">
        {icon}
        <p className="text-xs uppercase tracking-[0.22em] text-muted">{title}</p>
      </div>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <div key={item} className="rounded-[1.35rem] bg-[#f4efe7] p-4">
            <p className="text-sm leading-7 text-ink">{item}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function generateUpdateBody(
  event: Event,
  audience: UpdateAudience,
  format: UpdateFormat,
  alternate = false
) {
  const opener = alternate
    ? `This week, ${event.intake.eventName} moved closer to execution with clearer choices around strategy, design, and stakeholder alignment.`
    : `${event.intake.eventName} is currently tracking against its core objective: ${event.intake.objective}`;

  if (format === "Slack") {
    return `${opener}\n\nTop focus: ${event.recommendationSet.nextSteps[0]}.\nWatchout: ${event.recommendationSet.risks[0]}.\nBusiness lens: ${event.intake.businessOutcome}`;
  }

  if (format === "Bullets") {
    return `- Strategy is centered on ${event.recommendationSet.interactionType[0].toLowerCase()} and guest flow.\n- Current priority: ${event.recommendationSet.priorities[0]}.\n- Main risk: ${event.recommendationSet.risks[0]}.\n- Next action: ${event.recommendationSet.nextSteps[0]}.`;
  }

  if (format === "Executive Summary") {
    return `${opener}\n\nThe event is being shaped to deliver ${event.intake.businessOutcome}. The current plan prioritizes ${event.recommendationSet.priorities[0].toLowerCase()}, while the team is actively managing ${event.recommendationSet.risks[0].toLowerCase()}. Immediate next step: ${event.recommendationSet.nextSteps[0].toLowerCase()}. This summary is tailored for ${audience.toLowerCase()} stakeholders who need a concise view of progress and key dependencies.`;
  }

  return `${opener}\n\nWe have aligned the strategy around ${event.recommendationSet.interactionType.join(", ").toLowerCase()} and translated that into a concrete plan for execution. Right now the team is prioritizing ${event.recommendationSet.priorities[0].toLowerCase()} while keeping a close eye on ${event.recommendationSet.risks[0].toLowerCase()}.\n\nNext, we will ${event.recommendationSet.nextSteps[0].toLowerCase()}. This keeps the event on track to achieve ${event.intake.businessOutcome.toLowerCase()}.`;
}
