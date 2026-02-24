import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useSettings } from './useSettings';
import {
  CUSTOM_API_ENDPOINT_STORAGE_KEY,
  CUSTOM_API_KEY_STORAGE_KEY,
  USE_CUSTOM_API_CONFIG_STORAGE_KEY,
  USE_OPENAI_API_CONFIG_STORAGE_KEY,
  OPENAI_API_BASE_URL_STORAGE_KEY,
  OPENAI_API_KEY_STORAGE_KEY,
  OPENAI_COGNITO_MODEL_ID_STORAGE_KEY,
  OPENAI_MUSE_MODEL_ID_STORAGE_KEY,
  DEFAULT_OPENAI_API_BASE_URL,
  DEFAULT_OPENAI_COGNITO_MODEL_ID,
  DEFAULT_OPENAI_MUSE_MODEL_ID,
  // Per-Model API Configuration Keys
  COGNITO_API_PROVIDER_STORAGE_KEY,
  COGNITO_CUSTOM_ENDPOINT_STORAGE_KEY,
  COGNITO_CUSTOM_KEY_STORAGE_KEY,
  MUSE_API_PROVIDER_STORAGE_KEY,
  MUSE_CUSTOM_ENDPOINT_STORAGE_KEY,
  MUSE_CUSTOM_KEY_STORAGE_KEY,
  LEGACY_API_PROVIDER_STORAGE_KEY,
  LEGACY_CUSTOM_ENDPOINT_STORAGE_KEY,
  LEGACY_CUSTOM_KEY_STORAGE_KEY,
} from '../constants';

// Mock localStorage
let mockStore: Record<string, string> = {};

const localStorageMock = {
  getItem: vi.fn((key: string) => mockStore[key] || null),
  setItem: vi.fn((key: string, value: string) => {
    mockStore[key] = value.toString();
  }),
  removeItem: vi.fn((key: string) => {
    delete mockStore[key];
  }),
  clear: vi.fn(() => {
    mockStore = {};
  }),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true,
});

describe('useSettings', () => {
  beforeEach(() => {
    mockStore = {};
    vi.clearAllMocks();
    localStorageMock.getItem.mockImplementation((key: string) => mockStore[key] || null);
  });

  describe('Gemini Custom API Config', () => {
    it('should initialize with default values when no localStorage data', () => {
      const { result } = renderHook(() => useSettings());

      expect(result.current.useCustomApiConfig).toBe(false);
      expect(result.current.customApiEndpoint).toBe('https://generativelanguage.googleapis.com');
      expect(result.current.customApiKey).toBe('');
    });

    it('should load Gemini custom API config from localStorage', () => {
      mockStore[USE_CUSTOM_API_CONFIG_STORAGE_KEY] = 'true';
      mockStore[CUSTOM_API_ENDPOINT_STORAGE_KEY] = 'https://custom.endpoint';
      mockStore[CUSTOM_API_KEY_STORAGE_KEY] = 'test-key';

      const { result } = renderHook(() => useSettings());

      expect(result.current.useCustomApiConfig).toBe(true);
      expect(result.current.customApiEndpoint).toBe('https://custom.endpoint');
      expect(result.current.customApiKey).toBe('test-key');
    });

    it('should update Gemini custom API endpoint and persist to localStorage', () => {
      const { result } = renderHook(() => useSettings());

      act(() => {
        result.current.setCustomApiEndpoint('https://new.endpoint');
      });

      expect(result.current.customApiEndpoint).toBe('https://new.endpoint');
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        CUSTOM_API_ENDPOINT_STORAGE_KEY,
        'https://new.endpoint'
      );
    });

    it('should update Gemini custom API key and persist to localStorage', () => {
      const { result } = renderHook(() => useSettings());

      act(() => {
        result.current.setCustomApiKey('new-test-key');
      });

      expect(result.current.customApiKey).toBe('new-test-key');
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        CUSTOM_API_KEY_STORAGE_KEY,
        'new-test-key'
      );
    });

    it('should toggle useCustomApiConfig and persist to localStorage', () => {
      const { result } = renderHook(() => useSettings());

      act(() => {
        result.current.handleUseCustomGeminiApiConfigChange();
      });

      expect(result.current.useCustomApiConfig).toBe(true);
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        USE_CUSTOM_API_CONFIG_STORAGE_KEY,
        'true'
      );
    });

    it('should disable useOpenAiApiConfig when enabling useCustomApiConfig', () => {
      // Start with OpenAI config enabled
      mockStore[USE_OPENAI_API_CONFIG_STORAGE_KEY] = 'true';

      const { result } = renderHook(() => useSettings());

      expect(result.current.useOpenAiApiConfig).toBe(true);
      expect(result.current.useCustomApiConfig).toBe(false);

      act(() => {
        result.current.handleUseCustomGeminiApiConfigChange();
      });

      expect(result.current.useCustomApiConfig).toBe(true);
      expect(result.current.useOpenAiApiConfig).toBe(false);
    });
  });

  describe('OpenAI-Compatible API Config', () => {
    it('should initialize with default values when no localStorage data', () => {
      const { result } = renderHook(() => useSettings());

      expect(result.current.useOpenAiApiConfig).toBe(false);
      expect(result.current.openAiApiBaseUrl).toBe(DEFAULT_OPENAI_API_BASE_URL);
      expect(result.current.openAiApiKey).toBe('');
      expect(result.current.openAiCognitoModelId).toBe(DEFAULT_OPENAI_COGNITO_MODEL_ID);
      expect(result.current.openAiMuseModelId).toBe(DEFAULT_OPENAI_MUSE_MODEL_ID);
    });

    it('should load OpenAI config from localStorage', () => {
      mockStore[USE_OPENAI_API_CONFIG_STORAGE_KEY] = 'true';
      mockStore[OPENAI_API_BASE_URL_STORAGE_KEY] = 'https://custom.openai.endpoint';
      mockStore[OPENAI_API_KEY_STORAGE_KEY] = 'openai-test-key';
      mockStore[OPENAI_COGNITO_MODEL_ID_STORAGE_KEY] = 'gpt-4';
      mockStore[OPENAI_MUSE_MODEL_ID_STORAGE_KEY] = 'gpt-3.5-turbo';

      const { result } = renderHook(() => useSettings());

      expect(result.current.useOpenAiApiConfig).toBe(true);
      expect(result.current.openAiApiBaseUrl).toBe('https://custom.openai.endpoint');
      expect(result.current.openAiApiKey).toBe('openai-test-key');
      expect(result.current.openAiCognitoModelId).toBe('gpt-4');
      expect(result.current.openAiMuseModelId).toBe('gpt-3.5-turbo');
    });

    it('should update OpenAI base URL and persist to localStorage', () => {
      const { result } = renderHook(() => useSettings());

      act(() => {
        result.current.setOpenAiApiBaseUrl('https://new.openai.endpoint');
      });

      expect(result.current.openAiApiBaseUrl).toBe('https://new.openai.endpoint');
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        OPENAI_API_BASE_URL_STORAGE_KEY,
        'https://new.openai.endpoint'
      );
    });

    it('should update OpenAI API key and persist to localStorage', () => {
      const { result } = renderHook(() => useSettings());

      act(() => {
        result.current.setOpenAiApiKey('new-openai-key');
      });

      expect(result.current.openAiApiKey).toBe('new-openai-key');
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        OPENAI_API_KEY_STORAGE_KEY,
        'new-openai-key'
      );
    });

    it('should update OpenAI Cognito model ID and persist to localStorage', () => {
      const { result } = renderHook(() => useSettings());

      act(() => {
        result.current.setOpenAiCognitoModelId('llama-3');
      });

      expect(result.current.openAiCognitoModelId).toBe('llama-3');
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        OPENAI_COGNITO_MODEL_ID_STORAGE_KEY,
        'llama-3'
      );
    });

    it('should update OpenAI Muse model ID and persist to localStorage', () => {
      const { result } = renderHook(() => useSettings());

      act(() => {
        result.current.setOpenAiMuseModelId('claude-3');
      });

      expect(result.current.openAiMuseModelId).toBe('claude-3');
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        OPENAI_MUSE_MODEL_ID_STORAGE_KEY,
        'claude-3'
      );
    });

    it('should toggle useOpenAiApiConfig and persist to localStorage', () => {
      const { result } = renderHook(() => useSettings());

      act(() => {
        result.current.handleUseOpenAiApiConfigChange();
      });

      expect(result.current.useOpenAiApiConfig).toBe(true);
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        USE_OPENAI_API_CONFIG_STORAGE_KEY,
        'true'
      );
    });

    it('should disable useCustomApiConfig when enabling useOpenAiApiConfig', () => {
      // Start with Gemini custom config enabled
      mockStore[USE_CUSTOM_API_CONFIG_STORAGE_KEY] = 'true';

      const { result } = renderHook(() => useSettings());

      expect(result.current.useCustomApiConfig).toBe(true);
      expect(result.current.useOpenAiApiConfig).toBe(false);

      act(() => {
        result.current.handleUseOpenAiApiConfigChange();
      });

      expect(result.current.useOpenAiApiConfig).toBe(true);
      expect(result.current.useCustomApiConfig).toBe(false);
    });
  });

  describe('Derived State', () => {
    it('should return actualCognitoModelDetails based on OpenAI config', () => {
      mockStore[USE_OPENAI_API_CONFIG_STORAGE_KEY] = 'true';
      mockStore[OPENAI_COGNITO_MODEL_ID_STORAGE_KEY] = 'custom-model';

      const { result } = renderHook(() => useSettings());

      expect(result.current.actualCognitoModelDetails).toEqual(
        expect.objectContaining({
          id: 'openai-cognito',
          name: 'OpenAI Cognito: custom-model',
          apiName: 'custom-model',
          supportsThinkingConfig: false,
          supportsSystemInstruction: true,
        })
      );
    });

    it('should return actualMuseModelDetails based on OpenAI config', () => {
      mockStore[USE_OPENAI_API_CONFIG_STORAGE_KEY] = 'true';
      mockStore[OPENAI_MUSE_MODEL_ID_STORAGE_KEY] = 'muse-custom-model';

      const { result } = renderHook(() => useSettings());

      expect(result.current.actualMuseModelDetails).toEqual(
        expect.objectContaining({
          id: 'openai-muse',
          name: 'OpenAI Muse: muse-custom-model',
          apiName: 'muse-custom-model',
          supportsThinkingConfig: false,
          supportsSystemInstruction: true,
        })
      );
    });

    it('should return actualCognitoModelDetails from MODELS when using default Gemini', () => {
      const { result } = renderHook(() => useSettings());

      expect(result.current.actualCognitoModelDetails).toEqual(
        expect.objectContaining({
          id: 'gemini-3-pro',
          name: 'Gemini 3.0 Pro',
          supportsThinkingConfig: true,
          supportsSystemInstruction: true,
        })
      );
    });
  });

  describe('Per-Model API Configuration', () => {
    describe('Cognito API Config', () => {
      it('should initialize with default Gemini provider when no localStorage data', () => {
        const { result } = renderHook(() => useSettings());

        expect(result.current.cognitoApiProvider).toBe('default-gemini');
        expect(result.current.cognitoCustomEndpoint).toBe('https://generativelanguage.googleapis.com');
        expect(result.current.cognitoCustomKey).toBe('');
      });

      it('should load Cognito API config from localStorage', () => {
        mockStore[COGNITO_API_PROVIDER_STORAGE_KEY] = 'custom-gemini';
        mockStore[COGNITO_CUSTOM_ENDPOINT_STORAGE_KEY] = 'https://cognito.custom.endpoint';
        mockStore[COGNITO_CUSTOM_KEY_STORAGE_KEY] = 'cognito-test-key';

        const { result } = renderHook(() => useSettings());

        expect(result.current.cognitoApiProvider).toBe('custom-gemini');
        expect(result.current.cognitoCustomEndpoint).toBe('https://cognito.custom.endpoint');
        expect(result.current.cognitoCustomKey).toBe('cognito-test-key');
      });

      it('should update Cognito API provider and persist to localStorage', () => {
        const { result } = renderHook(() => useSettings());

        act(() => {
          result.current.setCognitoApiProvider('openai-compatible');
        });

        expect(result.current.cognitoApiProvider).toBe('openai-compatible');
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          COGNITO_API_PROVIDER_STORAGE_KEY,
          'openai-compatible'
        );
      });

      it('should update Cognito custom endpoint and persist to localStorage', () => {
        const { result } = renderHook(() => useSettings());

        act(() => {
          result.current.setCognitoCustomEndpoint('https://new.cognito.endpoint');
        });

        expect(result.current.cognitoCustomEndpoint).toBe('https://new.cognito.endpoint');
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          COGNITO_CUSTOM_ENDPOINT_STORAGE_KEY,
          'https://new.cognito.endpoint'
        );
      });

      it('should update Cognito custom key and persist to localStorage', () => {
        const { result } = renderHook(() => useSettings());

        act(() => {
          result.current.setCognitoCustomKey('new-cognito-key');
        });

        expect(result.current.cognitoCustomKey).toBe('new-cognito-key');
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          COGNITO_CUSTOM_KEY_STORAGE_KEY,
          'new-cognito-key'
        );
      });

      it('should migrate from legacy API provider key', () => {
        mockStore[LEGACY_API_PROVIDER_STORAGE_KEY] = 'openai-compatible';

        const { result } = renderHook(() => useSettings());

        expect(result.current.cognitoApiProvider).toBe('openai-compatible');
      });

      it('should migrate from legacy custom endpoint key', () => {
        mockStore[LEGACY_CUSTOM_ENDPOINT_STORAGE_KEY] = 'https://legacy.endpoint';

        const { result } = renderHook(() => useSettings());

        expect(result.current.cognitoCustomEndpoint).toBe('https://legacy.endpoint');
      });

      it('should migrate from legacy custom key key', () => {
        mockStore[LEGACY_CUSTOM_KEY_STORAGE_KEY] = 'legacy-key';

        const { result } = renderHook(() => useSettings());

        expect(result.current.cognitoCustomKey).toBe('legacy-key');
      });
    });

    describe('Muse API Config', () => {
      it('should initialize with default Gemini provider when no localStorage data', () => {
        const { result } = renderHook(() => useSettings());

        expect(result.current.museApiProvider).toBe('default-gemini');
        expect(result.current.museCustomEndpoint).toBe('https://generativelanguage.googleapis.com');
        expect(result.current.museCustomKey).toBe('');
      });

      it('should load Muse API config from localStorage', () => {
        mockStore[MUSE_API_PROVIDER_STORAGE_KEY] = 'custom-gemini';
        mockStore[MUSE_CUSTOM_ENDPOINT_STORAGE_KEY] = 'https://muse.custom.endpoint';
        mockStore[MUSE_CUSTOM_KEY_STORAGE_KEY] = 'muse-test-key';

        const { result } = renderHook(() => useSettings());

        expect(result.current.museApiProvider).toBe('custom-gemini');
        expect(result.current.museCustomEndpoint).toBe('https://muse.custom.endpoint');
        expect(result.current.museCustomKey).toBe('muse-test-key');
      });

      it('should update Muse API provider and persist to localStorage', () => {
        const { result } = renderHook(() => useSettings());

        act(() => {
          result.current.setMuseApiProvider('openai-compatible');
        });

        expect(result.current.museApiProvider).toBe('openai-compatible');
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          MUSE_API_PROVIDER_STORAGE_KEY,
          'openai-compatible'
        );
      });

      it('should update Muse custom endpoint and persist to localStorage', () => {
        const { result } = renderHook(() => useSettings());

        act(() => {
          result.current.setMuseCustomEndpoint('https://new.muse.endpoint');
        });

        expect(result.current.museCustomEndpoint).toBe('https://new.muse.endpoint');
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          MUSE_CUSTOM_ENDPOINT_STORAGE_KEY,
          'https://new.muse.endpoint'
        );
      });

      it('should update Muse custom key and persist to localStorage', () => {
        const { result } = renderHook(() => useSettings());

        act(() => {
          result.current.setMuseCustomKey('new-muse-key');
        });

        expect(result.current.museCustomKey).toBe('new-muse-key');
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          MUSE_CUSTOM_KEY_STORAGE_KEY,
          'new-muse-key'
        );
      });

      it('should migrate from legacy API provider key for Muse', () => {
        mockStore[LEGACY_API_PROVIDER_STORAGE_KEY] = 'custom-gemini';

        const { result } = renderHook(() => useSettings());

        expect(result.current.museApiProvider).toBe('custom-gemini');
      });
    });

    describe('Independent Configuration', () => {
      it('should allow Cognito and Muse to have different API providers', () => {
        mockStore[COGNITO_API_PROVIDER_STORAGE_KEY] = 'default-gemini';
        mockStore[MUSE_API_PROVIDER_STORAGE_KEY] = 'openai-compatible';

        const { result } = renderHook(() => useSettings());

        expect(result.current.cognitoApiProvider).toBe('default-gemini');
        expect(result.current.museApiProvider).toBe('openai-compatible');
      });

      it('should allow Cognito and Muse to have different custom endpoints', () => {
        mockStore[COGNITO_CUSTOM_ENDPOINT_STORAGE_KEY] = 'https://cognito.endpoint';
        mockStore[MUSE_CUSTOM_ENDPOINT_STORAGE_KEY] = 'https://muse.endpoint';

        const { result } = renderHook(() => useSettings());

        expect(result.current.cognitoCustomEndpoint).toBe('https://cognito.endpoint');
        expect(result.current.museCustomEndpoint).toBe('https://muse.endpoint');
      });

      it('should allow Cognito and Muse to have different custom keys', () => {
        mockStore[COGNITO_CUSTOM_KEY_STORAGE_KEY] = 'cognito-key';
        mockStore[MUSE_CUSTOM_KEY_STORAGE_KEY] = 'muse-key';

        const { result } = renderHook(() => useSettings());

        expect(result.current.cognitoCustomKey).toBe('cognito-key');
        expect(result.current.museCustomKey).toBe('muse-key');
      });
    });
  });
});
