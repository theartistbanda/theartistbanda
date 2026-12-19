# Project architecture
- Use TanStack Start file-based routes and semantic design tokens in src/styles.css to keep routing and visual styling consistent.
- Keep sourced portfolio summaries in src/lib/portfolio.ts and the fixed case-study content in separate src/lib modules; CaseStudy and PageFooter provide shared layouts, and ProjectLink maps local and original case-study addresses to same-window TanStack navigation. This keeps page content split and all entry points consistent.
- Story section versions are chosen by STORY_VERSION in src/components/story-version.ts; add a new version beside the others instead of rewriting one, so earlier versions can be switched back.
