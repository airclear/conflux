import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ApiSettings from './ApiSettings';

describe('ApiSettings', () => {
  const defaultProps = {
    isLoading: false,

    // Legacy Gemini Custom API Config
    useCustomApiConfig: false,
    onUseCustomApiConfigChange: vi.fn(),
    customApiEndpoint: 'https://generativelanguage.googleapis.com',
    onCustomApiEndpointChange: vi.fn(),
    customApiKey: '',
    onCustomApiKeyChange: vi.fn(),

    // Legacy OpenAI-Compatible API Config
    useOpenAiApiConfig: false,
    onUseOpenAiApiConfigChange: vi.fn(),
    openAiApiBaseUrl: 'https://api.openai.com/v1',
    onOpenAiApiBaseUrlChange: vi.fn(),
    openAiApiKey: '',
    onOpenAiApiKeyChange: vi.fn(),
    openAiCognitoModelId: 'o4-mini',
    onOpenAiCognitoModelIdChange: vi.fn(),
    openAiMuseModelId: 'o4-mini',
    onOpenAiMuseModelIdChange: vi.fn(),

    // Per-Model API Configuration (New Architecture)
    // Cognito
    cognitoApiProvider: 'default-gemini' as const,
    setCognitoApiProvider: vi.fn(),
    cognitoCustomEndpoint: 'https://generativelanguage.googleapis.com',
    setCognitoCustomEndpoint: vi.fn(),
    cognitoCustomKey: '',
    setCognitoCustomKey: vi.fn(),
    cognitoModelId: 'gemini-3-pro-preview',
    setCognitoModelId: vi.fn(),

    // Muse
    museApiProvider: 'default-gemini' as const,
    setMuseApiProvider: vi.fn(),
    museCustomEndpoint: 'https://generativelanguage.googleapis.com',
    setMuseCustomEndpoint: vi.fn(),
    museCustomKey: '',
    setMuseCustomKey: vi.fn(),
    museModelId: 'gemini-3-pro-preview',
    setMuseModelId: vi.fn(),

    // Per-Agent OpenAI Configuration (New Architecture - Independent)
    // Cognito OpenAI
    openAiCognitoApiBaseUrl: 'https://api.openai.com/v1',
    onOpenAiCognitoApiBaseUrlChange: vi.fn(),
    openAiCognitoApiKey: '',
    onOpenAiCognitoApiKeyChange: vi.fn(),
    openAiCognitoModelId: 'o4-mini',
    onOpenAiCognitoModelIdChange: vi.fn(),
    // Muse OpenAI
    openAiMuseApiBaseUrl: 'https://api.openai.com/v1',
    onOpenAiMuseApiBaseUrlChange: vi.fn(),
    openAiMuseApiKey: '',
    onOpenAiMuseApiKeyChange: vi.fn(),
    openAiMuseModelId: 'o4-mini',
    onOpenAiMuseModelIdChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render API configuration header', () => {
      render(<ApiSettings {...defaultProps} />);
      expect(screen.getByText('API 配置')).toBeInTheDocument();
    });

    it('should render description text about per-model configuration', () => {
      render(<ApiSettings {...defaultProps} />);
      expect(screen.getByText(/为每个 AI 模型配置独立的 API/i)).toBeInTheDocument();
    });

    it('should render both Cognito and Muse configuration sections', () => {
      render(<ApiSettings {...defaultProps} />);
      expect(screen.getByText('Cognito')).toBeInTheDocument();
      expect(screen.getByText('逻辑与分析引擎')).toBeInTheDocument();
      expect(screen.getByText('Muse')).toBeInTheDocument();
      expect(screen.getByText('创意与质疑引擎')).toBeInTheDocument();
    });
  });

  describe('Cognito Configuration', () => {
    it('should show provider select for Cognito when card is expanded', () => {
      render(<ApiSettings {...defaultProps} cognitoApiProvider="custom-gemini" />);
      const selects = screen.getAllByRole('combobox');
      expect(selects.length).toBeGreaterThanOrEqual(1);
    });

    it('should call setCognitoApiProvider when provider is changed', () => {
      render(<ApiSettings {...defaultProps} cognitoApiProvider="custom-gemini" />);
      const providerSelect = screen.getAllByRole('combobox')[0];
      fireEvent.change(providerSelect, { target: { value: 'openai-compatible' } });
      expect(defaultProps.setCognitoApiProvider).toHaveBeenCalledWith('openai-compatible');
    });

    it('should show custom endpoint input when custom Gemini is selected for Cognito', () => {
      render(<ApiSettings {...defaultProps} cognitoApiProvider="custom-gemini" />);
      expect(screen.getByPlaceholderText('https://generativelanguage.googleapis.com')).toBeInTheDocument();
    });

    it('should call setCognitoCustomEndpoint when endpoint changes', () => {
      render(<ApiSettings {...defaultProps} cognitoApiProvider="custom-gemini" cognitoCustomEndpoint="https://custom.endpoint" />);
      const endpointInput = screen.getByPlaceholderText('https://generativelanguage.googleapis.com') as HTMLInputElement;
      fireEvent.change(endpointInput, { target: { value: 'https://new.endpoint' } });
      expect(defaultProps.setCognitoCustomEndpoint).toHaveBeenCalledWith('https://new.endpoint');
    });

    it('should call setCognitoCustomKey when API key changes', () => {
      render(<ApiSettings {...defaultProps} cognitoApiProvider="custom-gemini" cognitoCustomKey="test-key" />);
      const keyInput = screen.getByPlaceholderText('AIzaSy...') as HTMLInputElement;
      fireEvent.change(keyInput, { target: { value: 'new-key' } });
      expect(defaultProps.setCognitoCustomKey).toHaveBeenCalledWith('new-key');
    });
  });

  describe('Muse Configuration', () => {
    it('should show provider select for Muse when card is expanded', () => {
      render(<ApiSettings {...defaultProps} museApiProvider="custom-gemini" />);
      const selects = screen.getAllByRole('combobox');
      expect(selects.length).toBeGreaterThanOrEqual(1);
    });

    it('should call setMuseApiProvider when provider is changed', () => {
      render(<ApiSettings {...defaultProps} museApiProvider="custom-gemini" />);
      const providerSelects = screen.getAllByRole('combobox');
      const museSelectIndex = providerSelects.length > 1 ? 1 : 0;
      fireEvent.change(providerSelects[museSelectIndex], { target: { value: 'openai-compatible' } });
      expect(defaultProps.setMuseApiProvider).toHaveBeenCalledWith('openai-compatible');
    });

    it('should show custom endpoint input when custom Gemini is selected for Muse', () => {
      render(<ApiSettings {...defaultProps} museApiProvider="custom-gemini" />);
      const endpointInputs = screen.getAllByPlaceholderText('https://generativelanguage.googleapis.com');
      expect(endpointInputs.length).toBeGreaterThanOrEqual(1);
    });

    it('should show API key input when custom Gemini is selected for Muse', () => {
      render(<ApiSettings {...defaultProps} museApiProvider="custom-gemini" />);
      const keyInputs = screen.getAllByPlaceholderText('AIzaSy...');
      expect(keyInputs.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('OpenAI Compatible Configuration', () => {
    it('should show OpenAI compatible option in dropdowns', () => {
      render(<ApiSettings {...defaultProps} />);
      expect(screen.getByText(/OpenAI 兼容/i)).toBeInTheDocument();
    });

    it('should show Cognito OpenAI settings when Cognito uses OpenAI', () => {
      render(<ApiSettings {...defaultProps} cognitoApiProvider="openai-compatible" />);
      expect(screen.getByPlaceholderText('http://localhost:11434/v1')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('sk-...')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('gpt-4o, llama3, o4-mini')).toBeInTheDocument();
    });

    it('should show Muse OpenAI settings when Muse uses OpenAI', () => {
      render(<ApiSettings {...defaultProps} museApiProvider="openai-compatible" />);
      expect(screen.getByPlaceholderText('http://localhost:11434/v1')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('sk-...')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('gpt-3.5-turbo, claude-3')).toBeInTheDocument();
    });

    it('should have independent Cognito and Muse OpenAI base URLs', () => {
      render(<ApiSettings {...defaultProps} cognitoApiProvider="openai-compatible" museApiProvider="openai-compatible" />);
      const baseUrlInputs = screen.getAllByPlaceholderText('http://localhost:11434/v1');
      expect(baseUrlInputs.length).toBe(2); // One for Cognito, one for Muse
    });

    it('should have independent Cognito and Muse OpenAI API keys', () => {
      render(<ApiSettings {...defaultProps} cognitoApiProvider="openai-compatible" museApiProvider="openai-compatible" />);
      const keyInputs = screen.getAllByPlaceholderText('sk-...');
      expect(keyInputs.length).toBe(2); // One for Cognito, one for Muse
    });

    it('should call onOpenAiCognitoApiBaseUrlChange when Cognito base URL changes', () => {
      render(<ApiSettings {...defaultProps} cognitoApiProvider="openai-compatible" />);
      const baseUrlInput = screen.getAllByPlaceholderText('http://localhost:11434/v1')[0] as HTMLInputElement;
      fireEvent.change(baseUrlInput, { target: { value: 'https://cognito.new.url' } });
      expect(defaultProps.onOpenAiCognitoApiBaseUrlChange).toHaveBeenCalled();
    });

    it('should call onOpenAiMuseApiBaseUrlChange when Muse base URL changes', () => {
      render(<ApiSettings {...defaultProps} museApiProvider="openai-compatible" />);
      const baseUrlInputs = screen.getAllByPlaceholderText('http://localhost:11434/v1');
      // Muse OpenAI settings should be displayed
      expect(baseUrlInputs.length).toBe(1); // Only Muse when Cognito is not openai-compatible
      fireEvent.change(baseUrlInputs[0], { target: { value: 'https://muse.new.url' } });
      expect(defaultProps.onOpenAiMuseApiBaseUrlChange).toHaveBeenCalled();
    });

    it('should call onOpenAiCognitoApiKeyChange when Cognito API key changes', () => {
      render(<ApiSettings {...defaultProps} cognitoApiProvider="openai-compatible" />);
      const keyInput = screen.getAllByPlaceholderText('sk-...')[0] as HTMLInputElement;
      fireEvent.change(keyInput, { target: { value: 'sk-cognito-new-key' } });
      expect(defaultProps.onOpenAiCognitoApiKeyChange).toHaveBeenCalled();
    });

    it('should call onOpenAiMuseApiKeyChange when Muse API key changes', () => {
      render(<ApiSettings {...defaultProps} museApiProvider="openai-compatible" />);
      const keyInputs = screen.getAllByPlaceholderText('sk-...');
      // Muse OpenAI settings should be displayed
      expect(keyInputs.length).toBe(1); // Only Muse when Cognito is not openai-compatible
      fireEvent.change(keyInputs[0], { target: { value: 'sk-muse-new-key' } });
      expect(defaultProps.onOpenAiMuseApiKeyChange).toHaveBeenCalled();
    });

    it('should disable all OpenAI inputs when isLoading is true', () => {
      render(<ApiSettings {...defaultProps} isLoading={true} cognitoApiProvider="openai-compatible" />);
      const baseUrlInput = screen.getByPlaceholderText('http://localhost:11434/v1');
      const keyInput = screen.getByPlaceholderText('sk-...');
      expect(baseUrlInput).toBeDisabled();
      expect(keyInput).toBeDisabled();
    });
  });

  describe('Disabled State', () => {
    it('should disable inputs when isLoading is true', () => {
      render(<ApiSettings {...defaultProps} isLoading={true} cognitoApiProvider="custom-gemini" />);
      const endpointInput = screen.getByPlaceholderText('https://generativelanguage.googleapis.com');
      expect(endpointInput).toBeDisabled();
    });

    it('should disable inputs when isLoading is true for OpenAI', () => {
      render(<ApiSettings {...defaultProps} isLoading={true} cognitoApiProvider="openai-compatible" />);
      const baseUrlInput = screen.getByPlaceholderText('http://localhost:11434/v1');
      expect(baseUrlInput).toBeDisabled();
    });
  });

  describe('Hint Section', () => {
    it('should show hint when both agents use default Gemini', () => {
      render(<ApiSettings {...defaultProps} />);
      expect(screen.getByText('提示')).toBeInTheDocument();
      expect(screen.getByText(/两个模型当前都使用标准 Google Gemini API/i)).toBeInTheDocument();
    });
  });
});
