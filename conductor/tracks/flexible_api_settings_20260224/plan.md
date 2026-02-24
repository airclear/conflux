# Implementation Plan: Flexible API Settings

## Phase 1: Service Layer Updates [checkpoint: 1d4a0fc]
- [x] Task: Update `services/geminiService.ts` to accept flexible configuration `61e84ae`
    - [x] Write failing unit tests for new configuration logic
    - [x] Implement configuration parsing and application
- [x] Task: Update `services/openaiService.ts` to accept flexible configuration `61e84ae`
    - [x] Write failing unit tests for new configuration logic
    - [x] Implement configuration parsing and application
- [x] Task: Conductor - User Manual Verification 'Phase 1: Service Layer Updates' (Protocol in workflow.md) `4014482`

## Phase 2: State and Storage Management [checkpoint: 499df10]
- [x] Task: Update application state (`hooks/useSettings.ts` or similar) to store new settings `58d6bf4`
    - [x] Write failing unit tests for state management
    - [x] Implement state updates and local storage persistence
- [x] Task: Conductor - User Manual Verification 'Phase 2: State and Storage Management' (Protocol in workflow.md)

## Phase 3: UI Implementation [checkpoint: 35b50c4]
- [x] Task: Expand API settings form (`components/settings/ApiSettings.tsx`) `ff7baa8`
    - [x] Write failing component tests for the new form fields
    - [x] Implement the UI changes using Tailwind CSS
- [x] Task: Conductor - User Manual Verification 'Phase 3: UI Implementation' (Protocol in workflow.md)