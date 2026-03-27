import { Event } from "@/lib/types";

export const seededEvents: Event[] = [
  {
    id: "atlas-dinner",
    brand: "Atlas Capital",
    readinessScore: 82,
    intake: {
      eventName: "Atlas Founders Supper",
      type: "Executive networking dinner",
      date: "2026-05-21",
      location: "Soho House Toronto",
      format: "IRL",
      guestCount: 48,
      audienceType: "SaaS founders, operators, and select LPs",
      budgetRange: "$18,000 - $24,000",
      objective: "Deepen founder relationships and surface warm pipeline conversations.",
      businessOutcome:
        "Generate 8 qualified follow-up meetings with growth-stage founders within 3 weeks.",
      successMetric:
        "Confirmed attendance above 85%, 8 follow-up meetings, and positive host NPS.",
      constraints:
        "Small venue footprint, discreet brand presence, and dietary complexity across guests."
    },
    recommendationSet: {
      strategySummary:
        "Position the dinner as a high-trust salon, not a pitch event. The value comes from curation, intimacy, and sequencing conversations around shared operational challenges.",
      attendeeJourney: [
        "Arrival with quiet recognition and fast check-in",
        "Soft guided mingling with intentional host introductions",
        "Shared table conversation anchored by one sharp opening prompt",
        "Targeted post-dinner connection offers"
      ],
      keyMoments: [
        "First 12-minute arrival window",
        "Host welcome and framing",
        "Mid-meal cross-table prompt",
        "Curated closing follow-up invitation"
      ],
      interactionType: ["Networking", "Relationship building", "Pipeline development"],
      priorities: [
        "Reduce social friction on entry",
        "Protect intimacy and acoustics",
        "Give hosts clear prompting moments"
      ],
      risks: [
        "Guests cluster with familiar peers",
        "Room energy drops if the welcome runs long",
        "Dietary misses undermine premium feel"
      ],
      nextSteps: [
        "Finalize seating logic by founder stage and company category",
        "Lock discreet signage and menu cards",
        "Prepare 6 host conversation prompts"
      ],
      sensoryDirection: [
        "Warm candlelit confidence",
        "Private-club intimacy",
        "Low-volume jazz that allows conversation to lead"
      ],
      ambianceRecommendations: [
        "Use rich neutrals, soft linen, and one restrained branded touchpoint",
        "Keep floral elements sculptural rather than lush to preserve table sightlines"
      ],
      lightingSuggestions: [
        "Dim perimeter lighting to compress the room",
        "Use warm pin spots at the table center and entry touchpoint"
      ],
      stagingIdeas: [
        "Single host lectern-free welcome near the first pour",
        "Name cards with one conversation hook beneath each guest name"
      ],
      layoutGuidance: [
        "Create three conversation zones before seating opens",
        "Favor one long table over multiple rounds for shared energy"
      ],
      curatedExperienceIdeas: [
        "Offer a handwritten takeaway card with a founder quote and host note",
        "Design the dessert moment as the signal for cross-table follow-up"
      ]
    },
    tasks: [
      {
        id: "t1",
        title: "Finalize founder seating strategy",
        owner: "Amira",
        dueDate: "2026-04-18",
        status: "In progress",
        column: "strategy"
      },
      {
        id: "t2",
        title: "Source candles, linen, and low floral stems",
        owner: "Nina",
        dueDate: "2026-04-25",
        status: "Not started",
        column: "sourcing"
      },
      {
        id: "t3",
        title: "Confirm menu accommodations with venue",
        owner: "Julian",
        dueDate: "2026-04-22",
        status: "Blocked",
        column: "production"
      },
      {
        id: "t4",
        title: "Send priority guest reminder email",
        owner: "Maya",
        dueDate: "2026-05-08",
        status: "Not started",
        column: "guest comms"
      },
      {
        id: "t5",
        title: "Print name cards and host cue cards",
        owner: "Nina",
        dueDate: "2026-05-19",
        status: "Not started",
        column: "event day"
      },
      {
        id: "t6",
        title: "Draft post-dinner follow-up packet",
        owner: "Amira",
        dueDate: "2026-05-24",
        status: "Done",
        column: "follow-up"
      }
    ],
    guests: [
      {
        id: "g1",
        name: "Jordan Vale",
        email: "jordan@northstack.io",
        company: "Northstack",
        rsvpStatus: "Confirmed",
        tags: ["VIP", "Founder"]
      },
      {
        id: "g2",
        name: "Priya Raman",
        email: "priya@novaworks.com",
        company: "NovaWorks",
        rsvpStatus: "Registered",
        tags: ["Speaker", "Founder"]
      },
      {
        id: "g3",
        name: "Leah Mendez",
        email: "leah@operatorcircle.co",
        company: "Operator Circle",
        rsvpStatus: "Invited",
        tags: ["Community"]
      }
    ],
    updates: [
      {
        id: "u1",
        audience: "Client",
        format: "Email",
        subject: "Atlas Founders Supper weekly update",
        body:
          "The event strategy is locked around intimate founder relationship-building, with seating and host prompting now driving execution. Next up is sourcing table details and pushing priority RSVPs toward confirmed attendance."
      },
      {
        id: "u2",
        audience: "Internal",
        format: "Slack",
        subject: "Atlas dinner status",
        body:
          "Strategy is stable and the room concept is aligned with it. Biggest risk this week is dietary confirmation timing, so ops is prioritizing venue follow-up before guest reminder sends."
      }
    ],
    wrap: {
      rsvps: 52,
      attendance: 45,
      attendanceRate: 86,
      highlights: [
        "Strong dwell time before seating",
        "Hosts reported high-quality founder introductions",
        "Post-event follow-up requests exceeded target"
      ],
      insights: [
        "Conversation hooks on name cards reduced awkward openings",
        "The long-table format supported shared energy without feeling performative"
      ],
      recommendations: [
        "Keep guest list under 55 for this venue format",
        "Build follow-up asks into dessert service again"
      ],
      roiSummary:
        "The dinner exceeded the meeting-generation goal with 11 qualified follow-up conversations and strong qualitative feedback from top-tier founders."
    }
  },
  {
    id: "northstar-summit",
    brand: "Northstar Labs",
    readinessScore: 74,
    intake: {
      eventName: "Northstar Product Signal Summit",
      type: "Brand immersion + education summit",
      date: "2026-09-17",
      location: "Factory loft, New York",
      format: "Hybrid",
      guestCount: 120,
      audienceType: "Product leaders, buyers, ecosystem partners",
      budgetRange: "$65,000 - $80,000",
      objective:
        "Position Northstar as the clearest voice in AI product measurement and create conversion momentum.",
      businessOutcome:
        "Drive 20 product-qualified opportunities and strengthen sponsor renewal confidence.",
      successMetric:
        "120 RSVPs, 90 attendees, 20 opportunities, 2 sponsor renewal conversations initiated.",
      constraints:
        "Tight install window, hybrid broadcast needs, and multiple sponsor stakeholders."
    },
    recommendationSet: {
      strategySummary:
        "Treat the summit as a conviction-building experience. Use educational authority upfront, then convert interest through guided demos, sponsor moments, and a clear post-event follow-up funnel.",
      attendeeJourney: [
        "Arrival into a branded orientation zone",
        "High-clarity keynote and proof-led content blocks",
        "Breakout conversations around real use cases",
        "Conversion path into demos and follow-up"
      ],
      keyMoments: [
        "Opening keynote",
        "Live benchmark reveal",
        "Breakout room transitions",
        "Sponsor lounge demos"
      ],
      interactionType: ["Education", "Conversion", "Brand immersion"],
      priorities: [
        "Keep content pacing crisp",
        "Create sponsor visibility without clutter",
        "Give buyers clear next-step pathways"
      ],
      risks: [
        "Hybrid complexity distracts from in-room experience",
        "Sponsor asks overwhelm the event story",
        "Breakouts lose energy without strong transition cues"
      ],
      nextSteps: [
        "Build scene-by-scene run of show",
        "Lock sponsor integration rules",
        "Define demo-booking CTA moments"
      ],
      sensoryDirection: [
        "Confident futurism with warmth",
        "Gallery-like visual restraint",
        "Energetic but precise sonic palette"
      ],
      ambianceRecommendations: [
        "Use layered projection and sculptural signage instead of heavy branding",
        "Design food stations as intentional pauses, not crowd traps"
      ],
      lightingSuggestions: [
        "Cooler keynote lighting with warmer networking reset scenes",
        "Use aisle-edge practical lighting to guide movement"
      ],
      stagingIdeas: [
        "Immersive screen backdrop with modular breakout signage",
        "Broadcast position tucked away from main guest line of sight"
      ],
      layoutGuidance: [
        "Create 3 small conversation zones instead of one open networking floor",
        "Anchor sponsor demos on the route to refreshments rather than in the center"
      ],
      curatedExperienceIdeas: [
        "Reveal benchmark data through a timed sensory lighting change",
        "Issue tactile session cards that guide guests to relevant breakouts"
      ]
    },
    tasks: [
      {
        id: "n1",
        title: "Draft summit narrative arc",
        owner: "Jules",
        dueDate: "2026-06-18",
        status: "Done",
        column: "strategy"
      },
      {
        id: "n2",
        title: "Source scenic vendor and projection tests",
        owner: "Kai",
        dueDate: "2026-07-02",
        status: "In progress",
        column: "sourcing"
      },
      {
        id: "n3",
        title: "Finalize hybrid stream runbook",
        owner: "Morgan",
        dueDate: "2026-08-14",
        status: "Not started",
        column: "production"
      },
      {
        id: "n4",
        title: "Segment guest comms by buyer vs partner",
        owner: "Ari",
        dueDate: "2026-08-22",
        status: "Not started",
        column: "guest comms"
      },
      {
        id: "n5",
        title: "Train room captains on transitions",
        owner: "Jules",
        dueDate: "2026-09-14",
        status: "Not started",
        column: "event day"
      },
      {
        id: "n6",
        title: "Prepare sponsor recap deck",
        owner: "Ari",
        dueDate: "2026-09-25",
        status: "Not started",
        column: "follow-up"
      }
    ],
    guests: [
      {
        id: "n-g1",
        name: "Helena Park",
        email: "helena@brightfoundry.com",
        company: "Bright Foundry",
        rsvpStatus: "Confirmed",
        tags: ["VIP", "Buyer"]
      },
      {
        id: "n-g2",
        name: "Marcus Boyd",
        email: "marcus@signalhq.ai",
        company: "SignalHQ",
        rsvpStatus: "Registered",
        tags: ["Speaker"]
      },
      {
        id: "n-g3",
        name: "Amina Bell",
        email: "amina@fieldnotes.com",
        company: "Field Notes",
        rsvpStatus: "Declined",
        tags: ["Press"]
      }
    ],
    updates: [
      {
        id: "n-u1",
        audience: "Sponsor",
        format: "Executive Summary",
        subject: "Northstar Summit sponsor overview",
        body:
          "The summit concept has been structured around educational authority first, then sponsor visibility through high-intent touchpoints. Current focus is scenic sourcing and breakout flow so sponsor integrations feel valuable instead of intrusive."
      }
    ],
    wrap: {
      rsvps: 131,
      attendance: 94,
      attendanceRate: 72,
      highlights: [
        "Benchmark reveal created the strongest social lift",
        "Buyers spent significant time in sponsor-adjacent demo zones"
      ],
      insights: [
        "Smaller conversation pockets outperformed open networking space",
        "Attendees converted best when content and demo CTA were adjacent"
      ],
      recommendations: [
        "Shorten the second keynote block by 8 minutes",
        "Keep sponsor demos on the refreshment path in future formats"
      ],
      roiSummary:
        "The summit created 24 product-qualified opportunities and opened 3 sponsor renewal conversations, validating the event-led growth thesis."
    }
  }
];

export function getEventById(id: string) {
  return seededEvents.find((event) => event.id === id) ?? seededEvents[0];
}
