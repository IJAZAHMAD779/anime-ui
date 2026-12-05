# anime-ui-kit

Official installer for [Anime UI](https://animeui-kit.vercel.app) — 102 zero-dependency, spring-physics Web Components.

```bash
npx --yes anime-ui-kit init
npx --yes anime-ui-kit add button toggle modal
npx --yes anime-ui-kit list
```

The `--yes` flag skips npm's interactive install prompt, so the same commands work in CI, coding agents, and other non-interactive shells.

## Commands

| Command | What it does |
| :--- | :--- |
| `anime-ui-kit init [--dir <path>]` | Copies `core.js` into the project and writes `anime-ui.json`. |
| `anime-ui-kit add <name...>` | Copies one or more component scripts (and their required assets). |
| `anime-ui-kit list` | Prints all components grouped by category. |
| `anime-ui-kit --help` | Shows usage. |
| `anime-ui-kit --version` | Prints the installed CLI version. |

After the first `init`, `add` can be run without repeating `--dir`; the CLI reads `outDir` from `anime-ui.json`.

## Offline by default

The npm tarball bundles:

- `registry/` — all component metadata and source files
- `anime-ui/core.js`
- `anime-ui/toggle-sheet.webp`

`init`, `add`, and `list` therefore need no network access once the package is installed. This matters in sandboxed agents and CI runners that block outbound requests after dependency installation.

If the bundled files are missing (for example, when running the CLI directly from a source checkout), it falls back to `public/` in the repository. A remote registry is available as a last resort.

## Registry override

```bash
ANIME_UI_REGISTRY=https://example.com/registry npx --yes anime-ui-kit list
```

`ANIME_UI_REGISTRY` must point at a directory containing `index.json` and `<slug>.json` files in the same format as [`public/registry`](https://github.com/IJAZAHMAD779/anime-ui/tree/main/public/registry).

## Why not `npx anime-ui`?

The `anime-ui` name on npm belongs to an unrelated package, and it has no executable. `npx anime-ui init` therefore fails with:

```text
npm error could not determine executable to run
```

The official command is **`npx anime-ui-kit`**. Do not use `anime-ui-cli` either — that package belongs to a different project.

## Requirements

- Node.js 18 or newer.

## License

MIT — see [LICENSE](./LICENSE).
