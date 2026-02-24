# Technology Stack: Dual AI Chat

## Core Technologies
- **Language:** TypeScript
- **Frontend Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Tailwind CSS

## AI & Data
- **AI SDK:** Google Generative AI SDK (@google/genai)
- **API Support:** Native Gemini support and OpenAI-compatible endpoints via custom fetch.

## Utilities & Libraries
- **Markdown Processing:** marked (rendering), dompurify (sanitization)
- **Math Rendering:** katex
- **Icons:** lucide-react
- **Comparison:** diff (for notepad changes)

## Infrastructure
- **Development Server:** Vite dev server
- **Production Build:** Vite optimized build output

## Testing
- **Framework:** Vitest
- **Testing Library:** @testing-library/react (for component testing)
- **Environment:** jsdom

---
**2026-02-24:** Added Vitest and @testing-library/react to the tech stack to support the TDD workflow mandated in `workflow.md`.
