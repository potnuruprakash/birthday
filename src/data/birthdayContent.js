/**
 * Central configuration file for "A Little World for You".
 * Edit the recipient's name, sender's name, birthday messages, letter,
 * special reasons, constellation wishes, and optional background music here
 * without modifying any React components.
 */

export const birthdayContent = {
  // General Identity
  siteTitle: "A Little World for You",
  tagline: "For the girl who makes life brighter.",
  recipientName: "Pretty Girl",
  senderName: "Your Forever Friend",

  // Personal portrait photograph (placed in public/images/bestie-portrait.jpg)
  portraitImage: "/images/bestie-portrait.jpg",
  portraitAlt: "Portrait of my best friend smiling warmly",

  // Optional local audio file in /public (e.g. "/music/dilruba-dilnasheen.wav").
  // Leave as null or empty string to use the built-in gentle Web Audio ambient chime.
  musicSrc: "/music/dilruba-dilnasheen.wav",
  musicLabel: "Dilruba Dilnasheen",

  // Section 1: Mysterious Welcome Screen
  welcome: {
    introLine: "Today, the universe celebrates YOU.",
    revealLine: "A little world made especially for you.",
    ctaLabel: "Open Your Surprise ✨",
  },

  // Section 2: Birthday Surprise & Greeting
  gift: {
    prompt: "A little surprise is waiting...",
    tapHint: "Tap the gift to unwrap it",
    mainGreeting: "HAPPY BIRTHDAY, BEAUTIFUL SOUL!",
    subheading: "Today is your day. Keep smiling and shining.",
    scrollHint: "Scroll gently to continue",
  },

  // Dedicated Portrait Section
  portraitSection: {
    sectionLabel: "A Moment of Light",
    sectionTitle: "A face full of sunshine.",
    message:
      "Some people make the world brighter simply by being themselves. You are one of those people.",
  },

  // Section 3: Personal Birthday Letter
  letter: {
    sectionLabel: "A Letter From My Heart",
    sectionTitle: "Words I Wanted You to Keep",
    envelopePrompt: "Tap the seal to open your letter",
    skipTypingLabel: "Read full letter",
    paperTitle: "For You, Always",
    body: `Dear Pretty Girl,

Some people enter our lives and make ordinary days feel special. You are one of those people.

Your smile, your kindness, your laughter and the little things that make you who you are deserve to be celebrated.

I hope this new chapter brings you endless happiness, beautiful opportunities, unexpected adventures and all the things your heart wishes for.

Never doubt how special you are.

Keep smiling, keep shining and never change the beautiful person you are.

Happy Birthday, Pretty Girl! ❤️`,
    signature: "With all my love, always",
  },

  // Section 4: Seven Reasons You Are Special
  reasonsSection: {
    sectionLabel: "Seven Little Truths",
    sectionTitle: "Reasons You Are Special",
    subtitle: "Tap each card to uncover a little reminder.",
    reasons: [
      {
        id: 1,
        title: "Your beautiful smile.",
        message:
          "It has this effortless magic that softens heavy days and makes every room feel warmer the second you walk in.",
      },
      {
        id: 2,
        title: "Your kind heart.",
        message:
          "You care so deeply and genuinely. The gentleness you show to the people around you is one of the rarest gifts in this world.",
      },
      {
        id: 3,
        title: "Your positive energy.",
        message:
          "Even when life gets chaotic, your presence feels like a breath of fresh night air—calm, bright, and endlessly comforting.",
      },
      {
        id: 4,
        title: "Your crazy sense of humour.",
        message:
          "Nobody else can turn the most random moment into an unforgettable inside joke and have me laughing until my cheeks hurt.",
      },
      {
        id: 5,
        title: "The happiness you spread.",
        message:
          "You leave little sparks of joy everywhere you go, often without even realizing how much brighter you just made someone's day.",
      },
      {
        id: 6,
        title: "Your unique personality.",
        message:
          "Your quirks, your thoughts, your dreams, your chaotic brilliance—everything that makes you, you, is completely irreplaceable.",
      },
      {
        id: 7,
        title: "Simply being YOU.",
        message:
          "You don't ever have to try to be anything more. Just existing as the exact person you are is more than enough to be deeply loved.",
      },
    ],
  },

  // Section 5: Our Little Universe (Interactive Constellation)
  universe: {
    sectionLabel: "Our Little Universe",
    sectionTitle: "Written in the Stars",
    quote:
      "If I could give you one thing, it would be the ability to see yourself through the eyes of the people who love you.",
    instruction: "Tap any glowing star to reveal a birthday wish",
    stars: [
      {
        id: "star-1",
        x: 16,
        y: 26,
        size: 1.15,
        label: "Joy",
        wish: "May your mornings begin with peace and your nights end with a heart full of gratitude.",
      },
      {
        id: "star-2",
        x: 34,
        y: 17,
        size: 0.95,
        label: "Wonder",
        wish: "May this year surprise you with adventures that take your breath away and memories you'll keep forever.",
      },
      {
        id: "star-3",
        x: 52,
        y: 30,
        size: 1.3,
        label: "Light",
        wish: "May you always see your own worth as clearly as everyone who adores you already does.",
      },
      {
        id: "star-4",
        x: 72,
        y: 20,
        size: 1.0,
        label: "Laughter",
        wish: "May you never run out of reasons to laugh until you can't breathe, surrounded by people who treasure you.",
      },
      {
        id: "star-5",
        x: 84,
        y: 44,
        size: 1.15,
        label: "Courage",
        wish: "May every dream you've quietly whispered to the universe find its way to your doorstep.",
      },
      {
        id: "star-6",
        x: 64,
        y: 64,
        size: 1.05,
        label: "Warmth",
        wish: "May you always feel safe, cherished, and deeply understood in every season of life.",
      },
      {
        id: "star-7",
        x: 36,
        y: 68,
        size: 1.2,
        label: "Magic",
        wish: "May ordinary Tuesdays turn into sweet stories and small moments glow with quiet magic.",
      },
      {
        id: "star-8",
        x: 18,
        y: 56,
        size: 0.95,
        label: "Always",
        wish: "No matter where life takes us, you'll always have me cheering the loudest in your corner.",
      },
    ],
    // Constellation line pairs referencing star indices
    connections: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 0],
      [2, 6],
      [2, 5],
    ],
  },

  // Section 6: Final Birthday Celebration & Cake
  celebration: {
    sectionLabel: "Make a Wish",
    sectionTitle: "A Candlelit Wish for You",
    beforeBlowHint: "Close your eyes, make a silent wish, and blow out the candles.",
    blowButtonLabel: "Blow Out the Candles ✨",
    afterBlowHeading: "Wish Sent to the Stars",
    finalLines: [
      "Never stop smiling.",
      "Never stop being the beautiful person you are.",
      "The world is brighter with you in it.",
    ],
    finalHeadline: "HAPPY BIRTHDAY, KUMARI! ❤️",
    restartButtonLabel: "Experience the Surprise Again",
  },
};
