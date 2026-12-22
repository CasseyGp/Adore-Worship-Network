import { series } from "./events";
import type { EventDetails, FaqItem, NavItem, Pillar } from "./types";

export const site = {
  name: "Adore Worship Movement",
  shortName: "Adore",
  tagline: "Empower, Elevate, Transform",
  description:
    "A global family of worshipers, creatives, and kingdom stewards, ushering people into intimate, transformative worship.",
  /** Supplied by Adore as the team inbox (also the server-side submissions recipient). */
  contactEmail: "adoreglobalnetwork@gmail.com" as string | null,
  paymentSupportEmail: null as string | null,
  socials: [] as { label: string; href: string }[],
};

/** Every page of the site, in one place so links never drift from the routes. */
export const routes = {
  home: "/",
  events: "/events",
  about: "/about",
  experience: "/experience",
  theragist: "/theragist",
  outreach: "/outreach",
  support: "/support",
  faq: "/faq",
  register: "/register",
} as const;

export const nav: NavItem[] = [
  { label: "About", href: routes.about },
  { label: "Events", href: routes.events },
  { label: "The Experience", href: routes.experience },
  { label: "Theragist", href: routes.theragist },
  { label: "Outreach", href: routes.outreach },
  { label: "Support", href: routes.support },
  { label: "FAQ", href: routes.faq },
];

export const about = {
  lead: "For close to a decade, Adore has carried one hunger: to usher people into intimate, transformative worship —",
  leadEmphasis: "patterned after the way worship is done in Heaven.",
  points: [
    {
      title: "Who we are",
      body: "A family of worshipers, creatives, and kingdom stewards — a global vision received from God and birthed by the Holy Spirit.",
    },
    {
      title: "What we carry",
      body: "A mandate to raise a Davidic people and awaken nations, with every member an active participant in ministry and service.",
    },
    {
      title: "Why this evening",
      body: "Worship Therapy carries that same hunger into a quieter room — space to slow down, reflect, and be cared for.",
    },
  ],
};

export const pillars: Pillar[] = [
  {
    numeral: "I",
    title: "Deep Worship",
    body: "An atmosphere of intimate worship and music — reflection and spiritual connection, unhurried.",
  },
  {
    numeral: "II",
    title: "Reflection & Renewal",
    body: "Space to pause, to be honest with yourself, and to attend to your emotional well-being.",
  },
  {
    numeral: "III",
    title: "Therapeutic Support",
    body: "Supportive therapeutic sessions through Theragist, within the event’s confirmed arrangements.",
  },
];

export const partnership = {
  summary:
    "Theragist connects people with certified and professional therapists. Its involvement brings a professional emotional and mental well-being dimension into an evening of worship.",
  roles: [
    { who: "Adore leads", what: "The worship vision and the spiritual experience." },
    {
      who: "Theragist contributes",
      what: "Professional therapeutic connection and support, within the confirmed scope.",
    },
  ],
  careNote:
    "Worship and professional care complement one another; neither replaces the other. Worship Therapy is not a substitute for therapy, diagnosis, or treatment.",
  crisisNote:
    "If you are in crisis or need urgent help, please contact local emergency services rather than waiting for the event.",
};

/** FAQ answers about dates and places follow the gathering that is open for registration, if any. */
export function getFaqs(next: EventDetails | null): FaqItem[] {
  const when = next
    ? {
        question: "When is the next gathering?",
        answer: `${next.dateLabel}, at ${[next.timeLabel, next.timeNote.toLowerCase()].filter(Boolean).join(" ")} (West Africa Time)${next.timeNote ? " — the evening begins on time" : ""}. The full programme will be shared once confirmed.`,
      }
    : {
        question: "When is the next gathering?",
        answer: `The next ${series.name} gathering hasn’t been announced yet. New dates appear on the events page as soon as they’re confirmed, along with every past gathering.`,
        link: { href: routes.events, label: "See upcoming and past events" },
      };
  return [
    {
      question: "What is Worship Therapy?",
      answer:
        "An exclusive evening of deep music, healing, renewal, and therapeutic sessions, presented by Adore Worship Movement in collaboration with Theragist.",
    },
    when,
    ...(next
      ? [
          {
            question: "Where is it held?",
            answer: next.venue ? [next.venue, next.address?.full].filter(Boolean).join(" — ") : "The venue will be announced to registered guests by email once confirmed.",
          },
          {
            question: "How do I reserve my place?",
            answer: "Worship Therapy is by invitation. Enter the invite code from your invitation — or open your personal invitation link — on the registration page, then add your name, email address and phone number. If you were expecting an invitation but don’t have a code, email the team.",
            link: { href: routes.register, label: "Go to event registration" },
          },
        ]
      : [
          {
            question: "How do I reserve my place?",
            answer:
              "Registration opens on this site whenever a new gathering is announced. In the meantime, you can join Adore as a member to hear about it first.",
            link: { href: routes.outreach, label: "Join as a member" },
          },
        ]),
    {
      question: "Is giving compulsory?",
      answer:
        "No. Giving is entirely voluntary and separate from event registration — you can reserve your place and attend without giving.",
    },
    {
      question: "How can I contact the team?",
      answer: "Email the Adore Worship Movement team at adoreglobalnetwork@gmail.com.",
      link: { href: "mailto:adoreglobalnetwork@gmail.com", label: "Send an email" },
    },
    {
      question: "How does the Theragist partnership work?",
      answer:
        "Adore Worship Movement leads the worship vision and spiritual experience. Theragist, which connects people with certified and professional therapists, contributes professional therapeutic connection and support within the event’s confirmed scope.",
    },
    {
      question: "Do I need to join an outreach to attend?",
      answer:
        "No. Member registration and outreach deployment is a separate form for those who feel called to serve with Adore. You don’t need it to attend Worship Therapy.",
    },
  ];
}
