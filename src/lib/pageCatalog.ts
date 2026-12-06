export type PageCategory =
  | "Authentication"
  | "Workspace"
  | "Content"
  | "System"
  | "Email";

export type PageTemplateMeta = {
  slug: string;
  name: string;
  category: PageCategory;
  summary: string;
  description: string;
  tags: string[];
};

export const PAGE_CATALOG: PageTemplateMeta[] = [
  {
    slug: "login",
    name: "Login",
    category: "Authentication",
    summary: "A split-screen sign-in with an illustrated studio panel.",
    description:
      "A complete sign-in screen with email and password fields, remember-me control, recovery link, and a cinematic art panel. Built with form-associated Anime UI controls.",
    tags: ["Form", "Auth", "Split layout"],
  },
  {
    slug: "signup",
    name: "Sign Up",
    category: "Authentication",
    summary: "A two-column registration form for new studio members.",
    description:
      "Account creation with name, email, password, role selection, terms consent, and a clear next step. The form stacks cleanly on small screens.",
    tags: ["Form", "Auth", "Onboarding"],
  },
  {
    slug: "verify-email",
    name: "Verify Email",
    category: "Authentication",
    summary: "A focused inbox-check screen with a four-digit code field.",
    description:
      "Ask for the verification code sent to an email address, with resend affordance, support note, and a single primary action.",
    tags: ["OTP", "Auth", "Email"],
  },
  {
    slug: "verify-otp",
    name: "Verify OTP",
    category: "Authentication",
    summary: "A two-step security checkpoint for sensitive actions.",
    description:
      "A one-time-passcode challenge with trusted-device consent and a recovery-code escape hatch. Uses the animated Anime UI OTP input.",
    tags: ["OTP", "Security", "Auth"],
  },
  {
    slug: "forgot-password",
    name: "Forgot Password",
    category: "Authentication",
    summary: "A calm password-recovery screen with one clear task.",
    description:
      "Request a reset link with a single email field, helpful context, and a quiet route back to sign-in.",
    tags: ["Form", "Recovery", "Auth"],
  },
  {
    slug: "sidebar",
    name: "Sidebar Shell",
    category: "Workspace",
    summary: "An app shell with a persistent rail, stats, and recent shots.",
    description:
      "A full workspace frame pairing a collapsible-style navigation rail with breadcrumbs, identity, metric cards, and a recent-activity table.",
    tags: ["Dashboard", "Navigation", "Shell"],
  },
  {
    slug: "analytics",
    name: "Analytics",
    category: "Workspace",
    summary: "A telemetry dashboard with range tabs, meters, and a live chart.",
    description:
      "Engine performance at a glance: three metric cards, a GPU budget meter, a range switcher, and an interactive chart.",
    tags: ["Dashboard", "Charts", "Telemetry"],
  },
  {
    slug: "settings",
    name: "Settings",
    category: "Workspace",
    summary: "A studio control panel for render and quality preferences.",
    description:
      "A settings page with grouped navigation, frame-rate toggle, VFX preset select, particle density slider, quality rating, and save action.",
    tags: ["Form", "Preferences", "Controls"],
  },
  {
    slug: "billing",
    name: "Billing",
    category: "Workspace",
    summary: "A plan upgrade screen with cycle selection and card entry.",
    description:
      "A checkout page with a plan summary, monthly or annual billing radio group, the 3D card input, and a single upgrade action.",
    tags: ["Checkout", "Plan", "Payments"],
  },
  {
    slug: "upload",
    name: "Asset Upload",
    category: "Content",
    summary: "A keyframe submission form with dropzone, tags, and notes.",
    description:
      "Upload artwork, tag the frame, and leave timing notes. Pairs the animated file dropzone with tag chips and a character-limited textarea.",
    tags: ["Upload", "Form", "Assets"],
  },
  {
    slug: "empty",
    name: "Empty State",
    category: "Content",
    summary: "A zero-shot workspace with one clear next action.",
    description:
      "A calm empty scene for new projects, searches, and workspaces. One primary action, one quiet escape hatch, and copy that explains what happens next.",
    tags: ["Empty", "Onboarding", "Workspace"],
  },
  {
    slug: "404",
    name: "404",
    category: "System",
    summary: "A playful off-the-timeline error page with a way forward.",
    description:
      "A full-bleed 404 composition with oversized lettering, a sketched mascot, speed lines, and two recovery actions.",
    tags: ["Error", "Empty", "Illustration"],
  },
  {
    slug: "email-template",
    name: "Email Template",
    category: "Email",
    summary: "A responsive editorial email with a hero and CTA.",
    description:
      "A production-shaped email template with an inbox preview frame, brand header, feature story, compact digest rows, and a clear call to action.",
    tags: ["Email", "Marketing", "Responsive"],
  },
];

export function getPageBySlug(slug: string) {
  return PAGE_CATALOG.find((page) => page.slug === slug);
}

export function getAdjacentPages(slug: string) {
  const index = PAGE_CATALOG.findIndex((page) => page.slug === slug);
  return {
    prev: index > 0 ? PAGE_CATALOG[index - 1] : null,
    next: index >= 0 && index < PAGE_CATALOG.length - 1 ? PAGE_CATALOG[index + 1] : null,
  };
}
