# Specification: Flexible API Settings

## Overview
The goal of this track is to implement more flexible API settings within the Dual AI Chat application. This will allow users to have greater control and customization over how they connect to the AI models (Gemini and OpenAI-compatible endpoints).

## Functional Requirements
- Expand the existing API settings form to accommodate more flexible configurations.
- Support customization of endpoints, API keys, and potentially model-specific overrides per agent.
- Ensure the changes are seamlessly integrated with the existing `services/geminiService.ts` and `services/openaiService.ts`.

## Non-Functional Requirements
- The new settings UI should be intuitive and match the existing Tailwind CSS design system.
- API settings must be securely stored and accessed within the application state/local storage.

## Acceptance Criteria
- Users can successfully input and save custom API endpoints and keys.
- Both Cognito (Logic) and Muse (Creativity) agents can use the newly configured flexible API settings to generate responses.
- Appropriate error messages are displayed if an API connection fails due to misconfiguration.

## Out of Scope
- Adding support for entirely new, completely different model providers outside the scope of Google/OpenAI compatibility.