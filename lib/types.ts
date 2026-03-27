export type EventFormat = "IRL" | "Virtual" | "Hybrid";

export type EventPhase =
  | "creation"
  | "strategy"
  | "design"
  | "operations"
  | "guests"
  | "updates"
  | "wrap";

export type TaskColumn =
  | "strategy"
  | "sourcing"
  | "production"
  | "guest comms"
  | "event day"
  | "follow-up";

export interface IntakeResponse {
  eventName: string;
  type: string;
  date: string;
  location: string;
  format: EventFormat;
  guestCount: number;
  audienceType: string;
  budgetRange: string;
  objective: string;
  businessOutcome: string;
  successMetric: string;
  constraints: string;
}

export interface RecommendationSet {
  strategySummary: string;
  attendeeJourney: string[];
  keyMoments: string[];
  interactionType: string[];
  priorities: string[];
  risks: string[];
  nextSteps: string[];
  sensoryDirection: string[];
  ambianceRecommendations: string[];
  lightingSuggestions: string[];
  stagingIdeas: string[];
  layoutGuidance: string[];
  curatedExperienceIdeas: string[];
}

export interface Task {
  id: string;
  title: string;
  owner: string;
  dueDate: string;
  status: "Not started" | "In progress" | "Blocked" | "Done";
  column: TaskColumn;
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  company: string;
  rsvpStatus: "Invited" | "Registered" | "Confirmed" | "Attended" | "Declined";
  tags: string[];
}

export interface StakeholderUpdate {
  id: string;
  audience: "Client" | "Internal" | "Sponsor";
  format: "Email" | "Slack" | "Bullets" | "Executive Summary";
  subject: string;
  body: string;
}

export interface EventWrap {
  rsvps: number;
  attendance: number;
  attendanceRate: number;
  highlights: string[];
  insights: string[];
  recommendations: string[];
  roiSummary: string;
}

export interface Event {
  id: string;
  brand: string;
  readinessScore: number;
  intake: IntakeResponse;
  recommendationSet: RecommendationSet;
  tasks: Task[];
  guests: Guest[];
  updates: StakeholderUpdate[];
  wrap: EventWrap;
}
