"use client";

import { useAnimeComponents } from "@/components/AnimeLoader";
import { CodeBlock } from "@/components/CodeBlock";
import { DemoStatus } from "@/components/DemoStatus";

const BLOCK_ANCHORS = [
  { id: "login", label: "Login" },
  { id: "signup", label: "Sign Up" },
  { id: "sidebar", label: "Sidebar Shell" },
  { id: "analytics", label: "Analytics" },
  { id: "settings", label: "Settings" },
  { id: "billing", label: "Billing" },
  { id: "upload", label: "Asset Upload" },
  { id: "empty", label: "Empty State" },
];

export default function BlocksPage() {
  const { ready, error: loadError, retry: retryLoad } = useAnimeComponents([
    "input",
    "password",
    "checkbox",
    "button",
    "select",
    "toggle",
    "slider",
    "rating",
    "otp",
    "sidebar",
    "breadcrumb",
    "avatar",
    "badge",
    "stat",
    "tabs",
    "chart",
    "meter",
    "radio",
    "cardinput",
    "file",
    "tags",
    "textarea",
  ]);

  const loginCode = `<form class="anime-auth-card">
  <anime-input label="Email" placeholder="animator@sakuga.dev"></anime-input>
  <anime-password label="Passcode"></anime-password>
  <anime-checkbox>Remember session</anime-checkbox>
  <anime-button type="submit">Sign In</anime-button>
</form>`;

  const signupCode = `<form class="anime-signup-card">
  <anime-input label="Full Name" placeholder="Yutaka Nakamura"></anime-input>
  <anime-input label="Work Email" placeholder="team@studio.jp"></anime-input>
  <anime-select label="Role" placeholder="Select role">
    <option value="animator">Key Animator</option>
    <option value="director">Director</option>
    <option value="engineer">UI Engineer</option>
  </anime-select>
  <anime-password label="Create Password"></anime-password>
  <anime-otp length="4" label="Invite PIN"></anime-otp>
  <anime-checkbox>I accept the studio terms</anime-checkbox>
  <anime-button type="submit">Create Account</anime-button>
</form>`;

  const sidebarCode = `<div class="anime-app-shell">
  <anime-sidebar></anime-sidebar>
  <div class="anime-main">
    <header>
      <anime-breadcrumb>
        <option>Studio</option>
        <option>Workspace</option>
        <option>Overview</option>
      </anime-breadcrumb>
      <anime-badge label="Alerts" count="3"></anime-badge>
      <anime-avatar initials="YN" name="Yutaka"></anime-avatar>
    </header>
    <anime-stat label="Keyframes Drawn" value="2480" delta="+24%"></anime-stat>
  </div>
</div>`;

  const analyticsCode = `<div class="anime-analytics">
  <anime-tabs label="Range">
    <option selected>7 Days</option>
    <option>30 Days</option>
    <option>Quarter</option>
  </anime-tabs>
  <anime-stat label="Render FPS" value="60" unit="fps" delta="+4%"></anime-stat>
  <anime-meter value="6"></anime-meter>
  <anime-chart></anime-chart>
</div>`;

  const settingsCode = `npx --yes anime-ui-kit add toggle select slider rating button`;

  const billingCode = `<form class="anime-checkout">
  <anime-radio label="Billing Cycle">
    <option value="monthly" selected>Monthly ($19/mo)</option>
    <option value="yearly">Annual ($15/mo)</option>
  </anime-radio>
  <anime-cardinput></anime-cardinput>
  <anime-button type="submit">Upgrade Plan</anime-button>
</form>`;

  const uploadCode = `<form class="anime-upload-form">
  <anime-file label="Drop keyframe or click"></anime-file>
  <anime-tags value="sakuga,impact,smear" placeholder="Add tag..."></anime-tags>
  <anime-textarea label="Notes" maxlength="120" placeholder="Frame timing notes..."></anime-textarea>
  <anime-button type="submit">Submit Shot</anime-button>
</form>`;

  const emptyCode = `<div class="empty-state">
  <div class="empty-art" aria-hidden="true">
    <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="7" y="12" width="34" height="24" rx="4" />
      <path d="M14 19h6M28 19h6M14 25h20M14 31h12" />
    </svg>
  </div>
  <h2>No shots in this scene</h2>
  <p>Drop a keyframe or start from a blank timeline. Nothing renders until you add the first shot.</p>
  <div class="empty-actions">
    <anime-button>Import keyframe</anime-button>
    <a href="#upload">See upload block</a>
  </div>
  <p class="empty-tip">Tip: keep one clear action and one quiet escape hatch.</p>
</div>`;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 space-y-14">
      <header className="space-y-4 border-b border-[var(--border)] pb-8">
        <span className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-mono text-[var(--acc)]">
          UI Blocks
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
          Compositions
        </h1>
        <p className="text-[var(--secondary)] max-w-2xl">
          Examples combining multiple components in auth flows, sidebar shells, analytics panels, checkout cards, upload forms, and empty states.
        </p>

        <nav aria-label="Block sections" className="flex flex-wrap gap-2 pt-2">
          {BLOCK_ANCHORS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex min-h-9 items-center rounded-lg border border-[var(--border)] bg-[var(--surface)]/60 hover:bg-[var(--surface)] hover:border-[var(--acc)]/50 px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      {/* 1. Login Card */}
      <section id="login" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-dot-grid p-5 sm:p-8 flex justify-center overflow-x-auto">
          {ready ? (
            <div className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 space-y-4 shadow-xl">
              <div>
                <h2 className="text-lg font-display font-bold">Studio Sign In</h2>
                <p className="text-xs text-[var(--mute)]">
                  Form-associated controls via ElementInternals
                </p>
              </div>
              <anime-input label="Email" placeholder="animator@sakuga.dev" />
              <anime-password label="Passcode" />
              <anime-checkbox>Remember session</anime-checkbox>
              <div className="pt-2">
                <anime-button>Sign In</anime-button>
              </div>
            </div>
          ) : (
            <DemoStatus label="block preview" error={loadError} onRetry={retryLoad} />
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Login Card</h2>
          <p className="text-sm text-[var(--secondary)]">
            Combines <code>&lt;anime-input&gt;</code>, <code>&lt;anime-password&gt;</code>, <code>&lt;anime-checkbox&gt;</code>, and <code>&lt;anime-button&gt;</code>. All values participate natively in <code>FormData</code>.
          </p>
          <CodeBlock code={loginCode} language="html" />
        </div>
      </section>

      {/* 2. Sign Up & Verification Form */}
      <section id="signup" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-10 border-t border-[var(--border)]">
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-dot-grid p-5 sm:p-8 flex justify-center overflow-x-auto">
          {ready ? (
            <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 space-y-4 shadow-xl">
              <div>
                <h2 className="text-lg font-display font-bold">Create Studio Account</h2>
                <p className="text-xs text-[var(--mute)]">
                  Registration with role select and invite PIN
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <anime-input label="Full Name" placeholder="Yutaka Nakamura" />
                <anime-input label="Work Email" placeholder="team@studio.jp" />
              </div>
              <anime-select label="Role" placeholder="Select role">
                <option value="animator">Key Animator</option>
                <option value="director">Director</option>
                <option value="engineer">UI Engineer</option>
              </anime-select>
              <anime-password label="Create Password" />
              <anime-otp length="4" label="Invite PIN" />
              <anime-checkbox>I accept the studio terms</anime-checkbox>
              <div className="pt-1">
                <anime-button>Create Account</anime-button>
              </div>
            </div>
          ) : (
            <DemoStatus label="block preview" error={loadError} onRetry={retryLoad} />
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Sign Up &amp; Verification Form</h2>
          <p className="text-sm text-[var(--secondary)]">
            Multi-field onboarding form pairing <code>&lt;anime-input&gt;</code>, <code>&lt;anime-select&gt;</code>, <code>&lt;anime-password&gt;</code>, and <code>&lt;anime-otp&gt;</code>.
          </p>
          <CodeBlock code={signupCode} language="html" />
        </div>
      </section>

      {/* 3. App Shell & Collapsible Sidebar */}
      <section id="sidebar" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-10 border-t border-[var(--border)]">
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-dot-grid p-5 sm:p-8 flex justify-center overflow-x-auto">
          {ready ? (
            <div className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5 shadow-xl flex flex-col sm:flex-row gap-4">
              <div className="shrink-0">
                <anime-sidebar />
              </div>
              <div className="flex-1 min-w-0 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                  <anime-breadcrumb>
                    <option>Studio</option>
                    <option>Workspace</option>
                    <option>Overview</option>
                  </anime-breadcrumb>
                  <div className="flex items-center gap-3">
                    <anime-badge label="Alerts" count="3" />
                    <anime-avatar initials="YN" name="Yutaka" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <anime-stat label="Keyframes" value="2480" delta="+24%" />
                  <anime-stat label="Active Shots" value="18" delta="+3" />
                </div>
              </div>
            </div>
          ) : (
            <DemoStatus label="block preview" error={loadError} onRetry={retryLoad} />
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">App Shell &amp; Collapsible Sidebar</h2>
          <p className="text-sm text-[var(--secondary)]">
            Dashboard workspace layout combining <code>&lt;anime-sidebar&gt;</code> with <code>&lt;anime-breadcrumb&gt;</code>, <code>&lt;anime-badge&gt;</code>, <code>&lt;anime-avatar&gt;</code>, and <code>&lt;anime-stat&gt;</code>.
          </p>
          <CodeBlock code={sidebarCode} language="html" />
        </div>
      </section>

      {/* 4. Analytics & Telemetry Panel */}
      <section id="analytics" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-10 border-t border-[var(--border)]">
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-dot-grid p-5 sm:p-8 flex justify-center overflow-x-auto">
          {ready ? (
            <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 space-y-5 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-display font-bold">Engine Telemetry</h2>
                <anime-tabs label="Range">
                  <option>7 Days</option>
                  <option>30 Days</option>
                  <option>Quarter</option>
                </anime-tabs>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <anime-stat label="Render FPS" value="60" unit="fps" delta="+4%" />
                <div className="space-y-1.5">
                  <span className="text-xs font-mono text-[var(--mute)]">GPU Budget</span>
                  <anime-meter value="6" />
                </div>
              </div>
              <anime-chart />
            </div>
          ) : (
            <DemoStatus label="block preview" error={loadError} onRetry={retryLoad} />
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Analytics &amp; Telemetry Panel</h2>
          <p className="text-sm text-[var(--secondary)]">
            Time-range switcher and live metrics combining <code>&lt;anime-tabs&gt;</code>, <code>&lt;anime-stat&gt;</code>, <code>&lt;anime-meter&gt;</code>, and <code>&lt;anime-chart&gt;</code>.
          </p>
          <CodeBlock code={analyticsCode} language="html" />
        </div>
      </section>

      {/* 5. Studio Control Panel */}
      <section id="settings" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-10 border-t border-[var(--border)]">
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-dot-grid p-5 sm:p-8 flex justify-center overflow-x-auto">
          {ready ? (
            <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 space-y-5 shadow-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-display font-bold">Render Settings</h2>
                <anime-toggle label="60fps" />
              </div>
              <anime-select label="VFX Preset" placeholder="Choose preset">
                <option value="impact">Impact Frame</option>
                <option value="slash">Crescent Slash</option>
              </anime-select>
              <anime-slider value="75" label="Particle Density" />
              <div className="flex items-center justify-between pt-2">
                <anime-rating value="5" label="Quality" />
                <anime-button variant="secondary">Save</anime-button>
              </div>
            </div>
          ) : (
            <DemoStatus label="block preview" error={loadError} onRetry={retryLoad} />
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Studio Control Panel</h2>
          <p className="text-sm text-[var(--secondary)]">
            A compact settings card pairing <code>&lt;anime-toggle&gt;</code>, <code>&lt;anime-select&gt;</code>, <code>&lt;anime-slider&gt;</code>, and <code>&lt;anime-rating&gt;</code>.
          </p>
          <CodeBlock code={settingsCode} language="bash" />
        </div>
      </section>

      {/* 6. Checkout & Billing Card */}
      <section id="billing" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-10 border-t border-[var(--border)]">
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-dot-grid p-5 sm:p-8 flex justify-center overflow-x-auto">
          {ready ? (
            <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 space-y-5 shadow-xl">
              <div>
                <h2 className="text-lg font-display font-bold">Pro Studio Plan</h2>
                <p className="text-xs text-[var(--mute)]">
                  Select billing cycle and enter card details
                </p>
              </div>
              <anime-radio label="Billing Cycle" value="monthly">
                <option value="monthly">Monthly ($19/mo)</option>
                <option value="yearly">Annual ($15/mo)</option>
              </anime-radio>
              <anime-cardinput />
              <div className="pt-1">
                <anime-button>Upgrade Plan</anime-button>
              </div>
            </div>
          ) : (
            <DemoStatus label="block preview" error={loadError} onRetry={retryLoad} />
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Checkout &amp; Billing Card</h2>
          <p className="text-sm text-[var(--secondary)]">
            Subscription checkout flow with <code>&lt;anime-radio&gt;</code>, the 3D-flipping <code>&lt;anime-cardinput&gt;</code>, and <code>&lt;anime-button&gt;</code>.
          </p>
          <CodeBlock code={billingCode} language="html" />
        </div>
      </section>

      {/* 7. Asset Upload & Tagging Form */}
      <section id="upload" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-10 border-t border-[var(--border)]">
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-dot-grid p-5 sm:p-8 flex justify-center overflow-x-auto">
          {ready ? (
            <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 space-y-4 shadow-xl">
              <div>
                <h2 className="text-lg font-display font-bold">Submit Keyframe</h2>
                <p className="text-xs text-[var(--mute)]">
                  Attach artwork, tag frames, and add timing notes
                </p>
              </div>
              <anime-file label="Drop keyframe or click" />
              <anime-tags value="sakuga,impact,smear" placeholder="Add tag..." />
              <anime-textarea label="Notes" maxlength="120" placeholder="Frame timing notes..." />
              <div className="pt-1">
                <anime-button>Submit Shot</anime-button>
              </div>
            </div>
          ) : (
            <DemoStatus label="block preview" error={loadError} onRetry={retryLoad} />
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Asset Upload &amp; Tagging Form</h2>
          <p className="text-sm text-[var(--secondary)]">
            Combines <code>&lt;anime-file&gt;</code> dropzone, <code>&lt;anime-tags&gt;</code> chips, and <code>&lt;anime-textarea&gt;</code> with character limits.
          </p>
          <CodeBlock code={uploadCode} language="html" />
        </div>
      </section>

      {/* 8. Empty State */}
      <section id="empty" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-10 border-t border-[var(--border)]">
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-dot-grid p-5 sm:p-8 flex justify-center overflow-x-auto">
          {ready ? (
            <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-7 sm:p-8 text-center shadow-xl">
              <div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--surface)]/50 text-[var(--acc)]">
                <svg
                  viewBox="0 0 48 48"
                  className="h-10 w-10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="7" y="12" width="34" height="24" rx="4" />
                  <path d="M14 19h6M28 19h6M14 25h20M14 31h12" />
                </svg>
              </div>
              <h2 className="text-lg font-display font-bold">No shots in this scene</h2>
              <p className="mx-auto mt-1.5 max-w-xs text-sm text-[var(--secondary)]">
                Drop a keyframe or start from a blank timeline. Nothing renders until you add the first shot.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <anime-button>Import keyframe</anime-button>
                <a
                  href="#upload"
                  className="inline-flex min-h-10 items-center rounded-xl border border-[var(--border)] px-4 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--acc)]/60"
                >
                  See upload block
                </a>
              </div>
              <p className="mt-4 text-xs text-[var(--mute)]">
                Tip: keep one clear action and one quiet escape hatch.
              </p>
            </div>
          ) : (
            <DemoStatus label="block preview" error={loadError} onRetry={retryLoad} />
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Empty State</h2>
          <p className="text-sm text-[var(--secondary)]">
            A zero-result panel for scenes, searches, and new workspaces. One primary <code>&lt;anime-button&gt;</code>, one quiet secondary link, and copy that explains what happens next.
          </p>
          <CodeBlock code={emptyCode} language="html" />
        </div>
      </section>
    </div>
  );
}
