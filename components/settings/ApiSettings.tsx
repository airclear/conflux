import React from 'react';
import ModelSpecificSettings from './ModelSpecificSettings';

interface ApiSettingsProps {
  isLoading: boolean;

  // Legacy Gemini Custom API Config (kept for backward compatibility)
  useCustomApiConfig: boolean;
  onUseCustomApiConfigChange: () => void;
  customApiEndpoint: string;
  onCustomApiEndpointChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  customApiKey: string;
  onCustomApiKeyChange: (e: React.ChangeEvent<HTMLInputElement>) => void;

  // Legacy OpenAI-Compatible API Config (kept for backward compatibility)
  useOpenAiApiConfig: boolean;
  onUseOpenAiApiConfigChange: () => void;
  openAiApiBaseUrl: string;
  onOpenAiApiBaseUrlChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiApiKey: string;
  onOpenAiApiKeyChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiCognitoModelId: string;
  onOpenAiCognitoModelIdChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiMuseModelId: string;
  onOpenAiMuseModelIdChange: (e: React.ChangeEvent<HTMLInputElement>) => void;

  // Per-Model API Configuration (New Architecture)
  // Cognito
  cognitoApiProvider: 'default-gemini' | 'custom-gemini' | 'openai-compatible';
  setCognitoApiProvider: (provider: 'default-gemini' | 'custom-gemini' | 'openai-compatible') => void;
  cognitoCustomEndpoint: string;
  setCognitoCustomEndpoint: (endpoint: string) => void;
  cognitoCustomKey: string;
  setCognitoCustomKey: (key: string) => void;
  cognitoModelId: string;
  setCognitoModelId: (modelId: string) => void;

  // Muse
  museApiProvider: 'default-gemini' | 'custom-gemini' | 'openai-compatible';
  setMuseApiProvider: (provider: 'default-gemini' | 'custom-gemini' | 'openai-compatible') => void;
  museCustomEndpoint: string;
  setMuseCustomEndpoint: (endpoint: string) => void;
  museCustomKey: string;
  setMuseCustomKey: (key: string) => void;
  museModelId: string;
  setMuseModelId: (modelId: string) => void;

  // Per-Model OpenAI Configuration (New Architecture - Independent for each agent)
  // Cognito OpenAI
  openAiCognitoApiBaseUrl: string;
  onOpenAiCognitoApiBaseUrlChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiCognitoApiKey: string;
  onOpenAiCognitoApiKeyChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiCognitoModelId: string;
  onOpenAiCognitoModelIdChange: (e: React.ChangeEvent<HTMLInputElement>) => void;

  // Muse OpenAI
  openAiMuseApiBaseUrl: string;
  onOpenAiMuseApiBaseUrlChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiMuseApiKey: string;
  onOpenAiMuseApiKeyChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiMuseModelId: string;
  onOpenAiMuseModelIdChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * ApiSettings Component - Per-Model API Configuration
 *
 * This component now delegates to ModelSpecificSettings for the new per-model architecture.
 * Legacy props are kept for backward compatibility but will be phased out.
 */
const ApiSettings: React.FC<ApiSettingsProps> = ({
  isLoading,

  // Legacy props (kept for backward compatibility)
  useCustomApiConfig,
  onUseCustomApiConfigChange,
  customApiEndpoint,
  onCustomApiEndpointChange,
  customApiKey,
  onCustomApiKeyChange,

  useOpenAiApiConfig,
  onUseOpenAiApiConfigChange,
  openAiApiBaseUrl,
  onOpenAiApiBaseUrlChange,
  openAiApiKey,
  onOpenAiApiKeyChange,
  // Note: OpenAI model IDs are now per-agent in new architecture

  // Per-model configuration
  cognitoApiProvider,
  setCognitoApiProvider,
  cognitoCustomEndpoint,
  setCognitoCustomEndpoint,
  cognitoCustomKey,
  setCognitoCustomKey,
  cognitoModelId,
  setCognitoModelId,

  museApiProvider,
  setMuseApiProvider,
  museCustomEndpoint,
  setMuseCustomEndpoint,
  museCustomKey,
  setMuseCustomKey,
  museModelId,
  setMuseModelId,

  // Per-Model OpenAI Configuration (Independent)
  openAiCognitoApiBaseUrl,
  onOpenAiCognitoApiBaseUrlChange,
  openAiCognitoApiKey,
  onOpenAiCognitoApiKeyChange,
  openAiCognitoModelId,
  onOpenAiCognitoModelIdChange,

  openAiMuseApiBaseUrl,
  onOpenAiMuseApiBaseUrlChange,
  openAiMuseApiKey,
  onOpenAiMuseApiKeyChange,
  openAiMuseModelId,
  onOpenAiMuseModelIdChange,
}) => {
  return (
    <ModelSpecificSettings
      isLoading={isLoading}

      // Cognito API Configuration
      cognitoApiProvider={cognitoApiProvider}
      setCognitoApiProvider={setCognitoApiProvider}
      cognitoCustomEndpoint={cognitoCustomEndpoint}
      setCognitoCustomEndpoint={setCognitoCustomEndpoint}
      cognitoCustomKey={cognitoCustomKey}
      setCognitoCustomKey={setCognitoCustomKey}
      cognitoModelId={cognitoModelId}
      setCognitoModelId={setCognitoModelId}

      // Muse API Configuration
      museApiProvider={museApiProvider}
      setMuseApiProvider={setMuseApiProvider}
      museCustomEndpoint={museCustomEndpoint}
      setMuseCustomEndpoint={setMuseCustomEndpoint}
      museCustomKey={museCustomKey}
      setMuseCustomKey={setMuseCustomKey}
      museModelId={museModelId}
      setMuseModelId={setMuseModelId}

      // OpenAI Compatible Configuration (per-agent)
      useOpenAiApiConfig={useOpenAiApiConfig}
      onUseOpenAiApiConfigChange={onUseOpenAiApiConfigChange}

      // Cognito OpenAI Configuration (independent)
      openAiCognitoApiBaseUrl={openAiCognitoApiBaseUrl}
      onOpenAiCognitoApiBaseUrlChange={onOpenAiCognitoApiBaseUrlChange}
      openAiCognitoApiKey={openAiCognitoApiKey}
      onOpenAiCognitoApiKeyChange={onOpenAiCognitoApiKeyChange}
      openAiCognitoModelId={openAiCognitoModelId}
      onOpenAiCognitoModelIdChange={onOpenAiCognitoModelIdChange}

      // Muse OpenAI Configuration (independent)
      openAiMuseApiBaseUrl={openAiMuseApiBaseUrl}
      onOpenAiMuseApiBaseUrlChange={onOpenAiMuseApiBaseUrlChange}
      openAiMuseApiKey={openAiMuseApiKey}
      onOpenAiMuseApiKeyChange={onOpenAiMuseApiKeyChange}
      openAiMuseModelId={openAiMuseModelId}
      onOpenAiMuseModelIdChange={onOpenAiMuseModelIdChange}
    />
  );
};

export default ApiSettings;
