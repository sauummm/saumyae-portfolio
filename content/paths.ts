/**
 * The two blueprints the site offers, and everything the page says that
 * differs between them. Plain words on purpose: this is what the work does
 * for a business, not how it is built. The how lives in the services and
 * the projects, which both paths share.
 */

export type PathId = 'software' | 'agentic';

export interface PathStep {
  title: string;
  text: string;
  get: string;
}

export interface PathContent {
  id: PathId;
  /** In the URL: /?for=apps or /?for=ai. */
  slug: string;
  /** The sheet this path is drawn on: paper (light) or cobalt (the classic blueprint). */
  sheet: 'paper' | 'cobalt';
  name: string;
  /** The name inside a sentence. */
  phrase: string;
  kicker: string;
  pitch: string;
  cta: string;
  /** The diagram on the first screen: what the finished thing does for you, in four stops. */
  diagram: {
    loop: boolean;
    loopLabel?: string;
    nodes: { icon: 'search' | 'screens' | 'book' | 'bell' | 'inbox' | 'bot' | 'approve' | 'done'; title: string; note: string }[];
  };
  how: string;
  pains: { pain: string; fix: string }[];
  painsTitle: string;
  journeyTitle: string;
  steps: PathStep[];
  brief: { subject: string; project: string; questions: string };
}

export const PATHS: Record<PathId, PathContent> = {
  software: {
    id: 'software',
    slug: 'apps',
    sheet: 'paper',
    name: 'Websites & apps',
    phrase: 'websites & apps',
    kicker: 'For when your business needs to be found, booked or bought from.',
    pitch:
      'Tell us what your business does and what your customers need. We draw the blueprint, every page and every button, then build it and put it live.',
    cta: 'Build my website or app',
    diagram: {
      loop: false,
      nodes: [
        { icon: 'search', title: 'Customers find you', note: 'On Google, on maps, from a link' },
        { icon: 'screens', title: 'Your site or app', note: 'Clear, fast, made for phones' },
        { icon: 'book', title: 'They book or buy', note: 'Or ask, in a few taps, at any hour' },
        { icon: 'bell', title: 'You get the order', note: 'Straight to your phone or inbox' },
      ],
    },
    how: 'Your blueprint shows every page before we build a thing, so you know what you are getting and what it costs.',
    painsTitle: 'Sound *familiar?*',
    pains: [
      { pain: 'People search for what you do and find someone else.', fix: 'A site built to show up on Google and maps, with your name on it.' },
      { pain: 'Bookings arrive by phone, on paper, and some get lost.', fix: 'Online booking and payments, with reminders sent for you.' },
      { pain: 'It looks fine on a laptop and falls apart on a phone.', fix: 'Designed for the phone first, where most of your customers are.' },
      { pain: 'Changing one line means waiting on someone.', fix: 'Pages you can edit yourself, and us on call for the rest.' },
    ],
    journeyTitle: 'How your website *comes to life*',
    steps: [
      {
        title: 'You tell us',
        text: 'What your business does, who your customers are, and what they should be able to do: call, book, buy, sign up.',
        get: 'A one-page brief, in your words',
      },
      {
        title: 'We draw the blueprint',
        text: 'Every page, what it says and how it looks on a phone, drawn before any code. You change it until it is right.',
        get: 'A plan you can click through, and a fixed price',
      },
      {
        title: 'We build it',
        text: 'Design, words, photos, forms, bookings and payments, with a preview link every week so nothing is a surprise.',
        get: 'A working site to try while it grows',
      },
      {
        title: 'We launch it',
        text: 'On your own name.com, quick to load, set up to be found on Google and maps, with visitor numbers you can read.',
        get: 'Your site, live',
      },
      {
        title: 'We stay on',
        text: 'Changes, new pages, fixes and updates as the business grows. One message and it is handled.',
        get: 'Someone to call',
      },
    ],
    brief: {
      subject: 'My website blueprint',
      project: 'Your website or app',
      questions: 'What my business does:\n\nWho my customers are:\n\nWhat they should be able to do on the site:\n\n',
    },
  },

  agentic: {
    id: 'agentic',
    slug: 'ai',
    sheet: 'cobalt',
    name: 'AI workflows',
    phrase: 'AI workflows',
    kicker: 'For when the same work eats your team’s day.',
    pitch:
      'Show us the tasks you repeat. We draw the blueprint, what the AI does and where it asks you first, then build an agent that does the work, day and night.',
    cta: 'Automate my workflow',
    diagram: {
      loop: true,
      loopLabel: 'Every day, around the clock',
      nodes: [
        { icon: 'inbox', title: 'Work comes in', note: 'Emails, forms, invoices, messages' },
        { icon: 'bot', title: 'Your agent works it', note: 'Reads, sorts, drafts, updates' },
        { icon: 'approve', title: 'You approve', note: 'Anything that matters waits for your OK' },
        { icon: 'done', title: 'Done, and on record', note: 'Replied, filed, followed up' },
      ],
    },
    how: 'Your blueprint shows each step the agent takes and every point where it stops for you, before we build a thing.',
    painsTitle: 'Sound *familiar?*',
    pains: [
      { pain: 'Answering the inbox is someone’s whole day.', fix: 'An agent sorts every message and drafts the replies; you send them.' },
      { pain: 'The same data gets copied from one sheet into another.', fix: 'It moves the data between your tools, checks it, and keeps a log.' },
      { pain: 'Leads go cold because nobody follows up in time.', fix: 'A follow-up goes out within minutes, in your words.' },
      { pain: 'The answer is in a document somewhere. Nobody can find it.', fix: 'An assistant that has read your documents and shows where it found the answer.' },
    ],
    journeyTitle: 'How your AI workflow *comes to life*',
    steps: [
      {
        title: 'Show us the work',
        text: 'Walk us through a normal day: the emails, the spreadsheets, the copy and paste, the follow-ups nobody gets to.',
        get: 'A map of the hours going into repeat work',
      },
      {
        title: 'We draw the blueprint',
        text: 'What the agent does, which of your tools it uses, and exactly where it stops and asks you.',
        get: 'A plan you approve, with the time it should save',
      },
      {
        title: 'We build it and teach it',
        text: 'It learns from your documents and your rules, and we test it on real past cases before it touches live work.',
        get: 'An agent that works the way you do',
      },
      {
        title: 'It goes to work',
        text: 'It runs beside your team, day and night. Anything that matters waits for your OK.',
        get: 'Hours back, every week',
      },
      {
        title: 'We watch and improve',
        text: 'A short report on what it did and what it saved, and tuning as your work changes.',
        get: 'Proof it is working',
      },
    ],
    brief: {
      subject: 'My AI workflow blueprint',
      project: 'Your AI workflow',
      questions: 'What my business does:\n\nThe work we repeat every day or week:\n\nThe tools we use for it (email, sheets, a CRM...):\n\n',
    },
  },
};

export const pathFromSlug = (slug: string | null): PathId | null =>
  slug === PATHS.software.slug ? 'software' : slug === PATHS.agentic.slug ? 'agentic' : null;

export const otherPath = (id: PathId): PathId => (id === 'software' ? 'agentic' : 'software');
