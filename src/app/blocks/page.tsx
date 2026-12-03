"use client";

import { useAnimeComponents } from "@/components/AnimeLoader";
import { CodeBlock } from "@/components/CodeBlock";

export default function BlocksPage() {
  const ready = useAnimeComponents([
    "input",
    "password",
    "checkbox",
    "button",
    "select",
    "toggle",
    "slider",
    "rating",
    "toast",
    "stat",
    "chart",
  ]);

  const authCode = `<form class="anime-auth-card">
  <anime-input label="Email" placeholder="hero@studio.jp"></anime-input>
  <anime-password label="Password"></anime-password>
  <anime-checkbox>Keep me signed in</anime-checkbox>
  <anime-button type="submit">Enter Studio</anime-button>
</form>`;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 space-y-12">
      <header className="space-y-3 border-b border-[var(--border)] pb-8">
        <span className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-mono text-[var(--acc)]">
          UI Blocks
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
          Pre-built Compositions
        </h1>
        <p className="text-[var(--secondary)] max-w-2xl">
          See how multiple Anime UI components work together inside real application layouts.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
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
            <div className="text-xs font-mono text-[var(--mute)]">Loading block...</div>
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Authentication Card</h2>
          <p className="text-sm text-[var(--secondary)]">
            Combines <code>&lt;anime-input&gt;</code>, <code>&lt;anime-password&gt;</code>, <code>&lt;anime-checkbox&gt;</code>, and <code>&lt;anime-button&gt;</code>. All values participate natively in <code>FormData</code>.
          </p>
          <CodeBlock code={authCode} language="html" />
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-8 border-t border-[var(--border)]">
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
            <div className="text-xs font-mono text-[var(--mute)]">Loading block...</div>
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Studio Control Panel</h2>
          <p className="text-sm text-[var(--secondary)]">
            A compact settings card pairing <code>&lt;anime-toggle&gt;</code>, <code>&lt;anime-select&gt;</code>, <code>&lt;anime-slider&gt;</code>, and <code>&lt;anime-rating&gt;</code>.
          </p>
          <CodeBlock
            code={`npx anime-ui add toggle select slider rating button`}
            language="bash"
          />
        </div>
      </section>
    </div>
  );
}
