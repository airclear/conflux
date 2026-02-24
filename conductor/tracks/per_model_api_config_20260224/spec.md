# Specification: Per-Model API Configuration

## Overview
Restructure the API settings UI so that each AI model (Cognito and Muse) has its own independent API provider configuration. This allows users to mix and match different providers for each agent.

## Current Problem
The current UI is organized by **API Provider**:
- Gemini Configuration → Shared by both Cognito and Muse
- OpenAI Configuration → Shared by both Cognito and Muse

This means if you want Cognito to use Gemini and Muse to use OpenAI, you cannot do that.

## Target Solution
The new UI will be organized by **AI Model/Agent**:
- Cognito (Logic) Configuration → Independent API provider selection
- Muse (Creativity) Configuration → Independent API provider selection

## Functional Requirements
1. Each agent (Cognito/Muse) should have its own:
   - API Provider selection (Default Gemini / Custom Gemini API / OpenAI-compatible)
   - API Endpoint (if using custom API)
   - API Key (if using custom API)
   - Model ID selection/input

2. The configuration should be stored independently in localStorage with separate keys for Cognito and Muse.

3. The `useSettings` hook should expose separate settings for each agent.

4. The services layer should accept agent-specific configuration when generating responses.

## Non-Functional Requirements
- Maintain backward compatibility with existing localStorage keys (migration strategy)
- UI should be intuitive and clearly indicate which settings belong to which agent
- Settings changes should take effect immediately

## Acceptance Criteria
- Users can configure Cognito to use Gemini API and Muse to use OpenAI API simultaneously
- Users can configure both agents to use the same provider if desired
- Each agent's configuration is persisted independently
- The chat logic correctly uses the appropriate configuration for each agent

## Out of Scope
- Adding support for additional AI providers beyond Gemini and OpenAI-compatible
- Changing the discussion loop logic or notepad functionality
