# rival-portfolio

Portfolio site. React 19 + Vite 8, Tailwind CSS 4, framer-motion, react-router-dom 7.

## Commands

- `npm run dev` — dev server
- `npm run build` — production build
- `npm run lint` — ESLint

## Structure

- `src/components/sections/` — page sections (Hero, Projects, Experience, ...)
- `src/components/ui/` — reusable UI primitives (ProjectCard, Reveal, GlowButton, ...)
- `src/components/layout/` — Navbar, Footer
- `src/data/` — portfolio content; English copy lives in `portfolioData.en.js`
- `src/context/` — `LanguageContext` (i18n), `ThemeContext`
- `src/i18n/translations.js` — translation strings

## Rules

- New copy goes through `src/data/` and `src/i18n/translations.js`; keep both languages in sync.
- Reuse an existing primitive in `src/components/ui/` before adding a new one.

<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, or code comments work, read the core and then the skill for the task (installed globally for OpenCode):
- Core: `C:\Users\LENOVO\.config\opencode\skills\antislop\SKILL.md`
- UI / visual: `C:\Users\LENOVO\.config\opencode\skills\antislop-ui\SKILL.md`
- Copy & text: `C:\Users\LENOVO\.config\opencode\skills\antislop-copywriting\SKILL.md`
- People: `C:\Users\LENOVO\.config\opencode\skills\antislop-human\SKILL.md`
- Mobile / responsive: `C:\Users\LENOVO\.config\opencode\skills\antislop-layoutmobile\SKILL.md`
- Code comments: `C:\Users\LENOVO\.config\opencode\skills\antislop-code\SKILL.md`
Before starting, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice.

Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.

If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.

To update antislop later: run `npx antislop-ai --update`, or re-sync the skill folders in `C:\Users\LENOVO\.config\opencode\skills\`.
<!-- antislop:end -->
