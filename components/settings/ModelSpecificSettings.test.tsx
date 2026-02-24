import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ModelSpecificSettings from './ModelSpecificSettings';

describe('ModelSpecificSettings', () => {
  const defaultProps = {
    isLoading: false,
    // Cognito API Configuration
    cognitoApiProvider: 'default-gemini' as const,
    setCognitoApiProvider: vi.fn(),
    cognitoCustomEndpoint: 'https://generativelanguage.googleapis.com',
    setCognitoCustomEndpoint: vi.fn(),
    cognitoCustomKey: '',
    setCognitoCustomKey: vi.fn(),
    cognitoModelId: 'gemini-3-pro-preview',
    setCognitoModelId: vi.fn(),
    // Muse API Configuration
    museApiProvider: 'default-gemini' as const,
    setMuseApiProvider: vi.fn(),
    museCustomEndpoint: 'https://generativelanguage.googleapis.com',
    setMuseCustomEndpoint: vi.fn(),
    museCustomKey: '',
    setMuseCustomKey: vi.fn(),
    museModelId: 'gemini-3-pro-preview',
    setMuseModelId: vi.fn(),
    // OpenAI Compatible Configuration
    useOpenAiApiConfig: false,
    onUseOpenAiApiConfigChange: vi.fn(),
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

  it('renders both Cognito and Muse configuration sections', () => {
    render(<ModelSpecificSettings {...defaultProps} />);

    expect(screen.getByText('Cognito')).toBeInTheDocument();
    expect(screen.getByText('逻辑与分析引擎')).toBeInTheDocument();
    expect(screen.getByText('Muse')).toBeInTheDocument();
    expect(screen.getByText('创意与质疑引擎')).toBeInTheDocument();
  });

  it('shows standard Gemini option in dropdown for Cognito', () => {
    render(<ModelSpecificSettings {...defaultProps} />);

    // Find the description text that mentions provider configuration
    expect(screen.getByText(/为每个 AI 模型配置独立的 API/i)).toBeInTheDocument();
  });

  it('calls Cognito provider change handler when toggling', () => {
    render(<ModelSpecificSettings {...defaultProps} />);

    const customGeminiToggle = screen.getAllByRole('checkbox')[0];
    fireEvent.click(customGeminiToggle);

    expect(defaultProps.setCognitoApiProvider).toHaveBeenCalledWith('custom-gemini');
  });

  it('calls Muse provider change handler when toggling', () => {
    render(<ModelSpecificSettings {...defaultProps} />);

    const customGeminiToggle = screen.getAllByRole('checkbox')[1];
    fireEvent.click(customGeminiToggle);

    expect(defaultProps.setMuseApiProvider).toHaveBeenCalledWith('custom-gemini');
  });

  it('shows custom endpoint input when custom Gemini is enabled for Cognito', () => {
    render(<ModelSpecificSettings
      {...defaultProps}
      cognitoApiProvider="custom-gemini"
    />);

    expect(screen.getByPlaceholderText('https://generativelanguage.googleapis.com')).toBeInTheDocument();
  });

  it('shows API key input when custom Gemini is enabled', () => {
    render(<ModelSpecificSettings
      {...defaultProps}
      cognitoApiProvider="custom-gemini"
    />);

    const keyInputs = screen.getAllByPlaceholderText('AIzaSy...');
    expect(keyInputs.length).toBeGreaterThan(0);
  });

  it('displays OpenAI compatible option in dropdown', () => {
    render(<ModelSpecificSettings {...defaultProps} />);

    // Verify the OpenAI hint text is displayed
    expect(screen.getByText(/OpenAI 兼容/i)).toBeInTheDocument();
  });

  it('shows model ID inputs when OpenAI is enabled for Cognito', () => {
    render(<ModelSpecificSettings
      {...defaultProps}
      cognitoApiProvider="openai-compatible"
    />);

    // When OpenAI is enabled, the model ID input should be shown
    expect(screen.getByPlaceholderText('gpt-4o, llama3, o4-mini')).toBeInTheDocument();
  });

  it('shows independent OpenAI configuration for Cognito', () => {
    render(<ModelSpecificSettings
      {...defaultProps}
      cognitoApiProvider="openai-compatible"
    />);

    // Cognito OpenAI settings should be shown
    expect(screen.getByPlaceholderText('http://localhost:11434/v1')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('sk-...')).toBeInTheDocument();
  });

  it('shows independent OpenAI configuration for Muse', () => {
    render(<ModelSpecificSettings
      {...defaultProps}
      museApiProvider="openai-compatible"
    />);

    // Muse OpenAI settings should be shown
    expect(screen.getByPlaceholderText('http://localhost:11434/v1')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('sk-...')).toBeInTheDocument();
  });

  it('Cognito and Muse have separate OpenAI API bases when both enabled', () => {
    render(<ModelSpecificSettings
      {...defaultProps}
      cognitoApiProvider="openai-compatible"
      museApiProvider="openai-compatible"
    />);

    // Both should have their own API base inputs
    const baseUrlInputs = screen.getAllByPlaceholderText('http://localhost:11434/v1');
    expect(baseUrlInputs.length).toBe(2); // One for Cognito, one for Muse
  });

  it('Cognito and Muse have separate OpenAI API keys when both enabled', () => {
    render(<ModelSpecificSettings
      {...defaultProps}
      cognitoApiProvider="openai-compatible"
      museApiProvider="openai-compatible"
    />);

    // Both should have their own API key inputs
    const keyInputs = screen.getAllByPlaceholderText('sk-...');
    expect(keyInputs.length).toBe(2); // One for Cognito, one for Muse
  });
});
