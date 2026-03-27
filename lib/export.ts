import { Event, EventPhase, Guest, StakeholderUpdate, Task } from "@/lib/types";
import { slugify } from "@/lib/utils";

type ExportPayload = {
  event: Event;
  phase: EventPhase;
  tasks?: Task[];
  guests?: Guest[];
  updates?: StakeholderUpdate[];
  wrapOverride?: Event["wrap"];
};

const stageTitles: Record<EventPhase, string> = {
  creation: "Event Brief / Proposal",
  strategy: "Event Strategy Document",
  design: "Creative Direction / Event Design Document",
  operations: "Execution Plan / Run of Show",
  guests: "Guest Management Summary",
  updates: "Stakeholder Communication Pack",
  wrap: "Post-Event Report"
};

export function exportStageDocument(payload: ExportPayload) {
  if (typeof window === "undefined") {
    return;
  }

  const html = buildExportHtml(payload);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${slugify(payload.event.intake.eventName)}-${payload.phase}.html`;
  link.click();
  URL.revokeObjectURL(url);
}

function section(title: string, content: string) {
  return `<section><h2>${title}</h2>${content}</section>`;
}

function list(items: string[]) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function field(label: string, value: string | number) {
  return `<div class="field"><span>${label}</span><strong>${value}</strong></div>`;
}

export function buildExportHtml({
  event,
  phase,
  tasks = event.tasks,
  guests = event.guests,
  updates = event.updates,
  wrapOverride = event.wrap
}: ExportPayload) {
  const { intake, recommendationSet } = event;
  const title = stageTitles[phase];

  const creationBody = `
    ${section(
      "Event overview",
      `<div class="grid">${[
        field("Event", intake.eventName),
        field("Type", intake.type),
        field("Date", intake.date),
        field("Location", intake.location),
        field("Format", intake.format),
        field("Guests", intake.guestCount),
        field("Audience", intake.audienceType),
        field("Budget", intake.budgetRange)
      ].join("")}</div>`
    )}
    ${section("Objective", `<p>${intake.objective}</p>`)}
    ${section("Business outcome", `<p>${intake.businessOutcome}</p>`)}
    ${section("Success metric", `<p>${intake.successMetric}</p>`)}
    ${section("Constraints", `<p>${intake.constraints}</p>`)}
  `;

  const strategyBody = `
    ${section("Strategy summary", `<p>${recommendationSet.strategySummary}</p>`)}
    ${section("Attendee journey", list(recommendationSet.attendeeJourney))}
    ${section("Key moments", list(recommendationSet.keyMoments))}
    ${section("Interaction type", list(recommendationSet.interactionType))}
    ${section("Priorities", list(recommendationSet.priorities))}
    ${section("Risks", list(recommendationSet.risks))}
    ${section("Next steps", list(recommendationSet.nextSteps))}
  `;

  const designBody = `
    ${section("Sensory direction", list(recommendationSet.sensoryDirection))}
    ${section("Ambiance recommendations", list(recommendationSet.ambianceRecommendations))}
    ${section("Lighting suggestions", list(recommendationSet.lightingSuggestions))}
    ${section("Staging ideas", list(recommendationSet.stagingIdeas))}
    ${section("Layout guidance", list(recommendationSet.layoutGuidance))}
    ${section("Curated experience ideas", list(recommendationSet.curatedExperienceIdeas))}
  `;

  const operationsBody = `
    ${section(
      "Execution plan",
      `<table><thead><tr><th>Task</th><th>Column</th><th>Owner</th><th>Status</th><th>Due</th></tr></thead><tbody>${tasks
        .map(
          (task) =>
            `<tr><td>${task.title}</td><td>${task.column}</td><td>${task.owner}</td><td>${task.status}</td><td>${task.dueDate}</td></tr>`
        )
        .join("")}</tbody></table>`
    )}
  `;

  const guestBody = `
    ${section(
      "Guest summary",
      `<table><thead><tr><th>Name</th><th>Email</th><th>Company</th><th>RSVP</th><th>Tags</th></tr></thead><tbody>${guests
        .map(
          (guest) =>
            `<tr><td>${guest.name}</td><td>${guest.email}</td><td>${guest.company}</td><td>${guest.rsvpStatus}</td><td>${guest.tags.join(", ")}</td></tr>`
        )
        .join("")}</tbody></table>`
    )}
  `;

  const updatesBody = `
    ${updates
      .map(
        (update) =>
          section(
            `${update.audience} · ${update.format}`,
            `<p><strong>${update.subject}</strong></p><p>${update.body}</p>`
          )
      )
      .join("")}
  `;

  const wrapBody = `
    ${section(
      "Event performance",
      `<div class="grid">${[
        field("RSVPs", wrapOverride.rsvps),
        field("Attendance", wrapOverride.attendance),
        field("Attendance rate", `${wrapOverride.attendanceRate}%`)
      ].join("")}</div>`
    )}
    ${section("Highlights", list(wrapOverride.highlights))}
    ${section("Insights", list(wrapOverride.insights))}
    ${section("Recommendations", list(wrapOverride.recommendations))}
    ${section("ROI summary", `<p>${wrapOverride.roiSummary}</p>`)}
  `;

  const bodies: Record<EventPhase, string> = {
    creation: creationBody,
    strategy: strategyBody,
    design: designBody,
    operations: operationsBody,
    guests: guestBody,
    updates: updatesBody,
    wrap: wrapBody
  };

  return `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${title}</title>
      <style>
        body { font-family: "Avenir Next", "Segoe UI", sans-serif; margin: 0; padding: 48px; color: #1f1b16; background: #fbf7f1; }
        header { border-bottom: 1px solid #ddd1c4; padding-bottom: 24px; margin-bottom: 28px; }
        h1 { font-family: Georgia, serif; font-size: 40px; margin: 0 0 8px; }
        h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.2em; color: #6f665c; margin-bottom: 14px; }
        p { line-height: 1.7; margin: 0 0 12px; }
        section { margin-bottom: 28px; padding: 28px; border: 1px solid #ddd1c4; border-radius: 24px; background: white; }
        .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
        .field { padding: 16px; border-radius: 18px; background: #f4efe7; }
        .field span { display: block; font-size: 12px; text-transform: uppercase; letter-spacing: 0.18em; color: #6f665c; margin-bottom: 8px; }
        .field strong { font-size: 16px; }
        ul { margin: 0; padding-left: 18px; }
        li { margin-bottom: 10px; line-height: 1.6; }
        table { width: 100%; border-collapse: collapse; font-size: 14px; }
        th, td { padding: 12px 10px; border-bottom: 1px solid #ece2d6; text-align: left; }
        th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.18em; color: #6f665c; }
      </style>
    </head>
    <body>
      <header>
        <p style="text-transform: uppercase; letter-spacing: 0.24em; font-size: 12px; color: #6f665c;">Gatherwise export</p>
        <h1>${title}</h1>
        <p>${event.intake.eventName} · ${event.brand}</p>
      </header>
      ${bodies[phase]}
    </body>
  </html>`;
}
