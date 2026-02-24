# Implementation Plan: Per-Model API Configuration

## Phase 1: State Layer Refactoring
- [x] Task: Update `constants.ts` to add new storage keys for per-model API configuration `aad3104`
    - [x] Add COGNITO_* and MUSE_* prefixed storage keys for API provider, endpoint, and key
    - [x] Keep legacy keys for backward compatibility
- [x] Task: Refactor `hooks/useSettings.ts` to support per-model configuration `aad3104`
    - [x] Write failing unit tests for per-model state management
    - [x] Implement independent state for Cognito and Muse API configurations
    - [x] Add migration logic for backward compatibility
- [x] Task: Create `components/settings/ModelSpecificSettings.tsx` for per-model UI `69df580`
    - [x] Write failing component tests
    - [x] Implement per-agent configuration UI with provider cards
    - [x] Add visual distinction between Cognito and Muse settings
- [x] Task: Update `components/settings/ApiSettings.tsx` to use new per-model structure `69df580`
    - [x] Deprecate provider-centric view
    - [x] Implement agent-centric view
- [x] Task: Update `components/SettingsModal.tsx` to pass per-model props `69df580`
- [x] Task: Update `components/AppSettingsDialog.tsx` to pass per-model props `69df580`
- [x] Task: Conductor - User Manual Verification 'Phase 1: State Layer Refactoring' (Protocol in workflow.md)
    - [x] All 73 tests passing
    - [x] UI verified with per-model configuration sections

## Phase 2: Service Layer Updates
- [x] Task: Update `services/geminiService.ts` to accept agent identifier `69df580`
    - [x] Import `AgentId` type from `types.ts`
    - [x] Update `generateResponse` function signature with optional `agentId` parameter
    - [x] Pass `agentId` to `createGoogleAIClient` for logging/debugging
- [x] Task: Update `services/openaiService.ts` to accept agent identifier `69df580`
    - [x] Import `AgentId` type from `types.ts`
    - [x] Update `generateOpenAiResponse` function signature with optional `agentId` parameter
    - [x] Include `agentId` in request body for tracking
- [x] Task: Update `hooks/useStepExecutor.ts` to pass agent identifier to services `088e78d`
    - [x] Derive `agentId` from `MessageSender` (Cognito='cognito', Muse='muse')
    - [x] Pass `agentId` to both `generateOpenAiResponse` and `generateGeminiResponse`
    - [x] Note: `useChatLogic.ts` uses `useStepExecutor` internally, so no direct changes needed
- [x] Task: Conductor - User Manual Verification 'Phase 2: Service Layer Updates' (Protocol in workflow.md) `088e78d`
    - [x] All 73 tests passing
    - [x] Phase checkpoint commit created with verification report

## Phase 3: UI Restructuring [checkpoint: 088e78d]
- [x] Task: Create new `components/settings/ModelSpecificSettings.tsx` component `69df580`
    - [x] Write failing component tests
    - [x] Implement per-agent configuration UI with provider cards
    - [x] Add visual distinction between Cognito and Muse settings
    - [x] Note: This task was completed in Phase 1; re-verified in Phase 3
- [x] Task: Update `components/settings/ApiSettings.tsx` to use new per-model structure `69df580`
    - [x] Deprecate provider-centric view
    - [x] Implement agent-centric view
    - [x] Note: This task was completed in Phase 1; re-verified in Phase 3
- [x] Task: Conductor - User Manual Verification 'Phase 3: UI Restructuring' (Protocol in workflow.md) `088e78d`
    - [x] All 73 tests passing
    - [x] UI verified with per-model configuration sections
    - [x] Note: Phase 3 tasks were completed in Phase 1; Phase 3 serving as verification checkpoint
