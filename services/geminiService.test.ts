import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateResponse } from './geminiService';
import { GoogleGenAI } from '@google/genai';

// Mock the @google/genai module
const generateContentMock = vi.fn().mockResolvedValue({
  candidates: [
    {
      content: {
        parts: [{ text: 'Mocked response' }]
      }
    }
  ],
  text: () => 'Mocked response'
});

vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: vi.fn().mockImplementation(function() {
      return {
        models: {
          generateContent: generateContentMock
        }
      };
    })
  };
});

describe('geminiService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should use the provided custom API key and endpoint', async () => {
    const customKey = 'test-key';
    const customEndpoint = 'https://custom.endpoint/v1';
    
    await generateResponse(
      'Hello',
      'gemini-pro',
      true, // useCustomConfig
      customKey,
      customEndpoint
    );

    expect(GoogleGenAI).toHaveBeenCalledWith(expect.objectContaining({
      apiKey: customKey
    }));
    
    // The createGoogleAIClient internal function in geminiService.ts 
    // sets a 'fetch' property on the client options if a custom endpoint is provided.
    const clientOptions = (GoogleGenAI as any).mock.calls[0][0];
    expect(clientOptions.fetch).toBeDefined();
  });

  it('should fallback to environment variable if useCustomConfig is false', async () => {
    // Mock process.env
    const originalEnv = process.env;
    process.env = { ...originalEnv, API_KEY: 'env-key' };

    await generateResponse(
      'Hello',
      'gemini-pro',
      false // useCustomConfig
    );

    expect(GoogleGenAI).toHaveBeenCalledWith(expect.objectContaining({
      apiKey: 'env-key'
    }));

    process.env = originalEnv;
  });

  it('should return an error message if API key is missing', async () => {
    const result = await generateResponse(
      'Hello',
      'gemini-pro',
      true,
      '', // empty custom key
      ''
    );

    expect(result.error).toBe('API key not configured');
    expect(result.text).toContain('自定义API密钥未在设置中提供');
  });

  it('should support the new configuration object interface', async () => {
    const config = {
      apiKey: 'new-key',
      apiEndpoint: 'https://new.endpoint',
      useCustom: true
    };

    await generateResponse(
      'Hello',
      'gemini-pro',
      config
    );

    expect(GoogleGenAI).toHaveBeenCalledWith(expect.objectContaining({
      apiKey: config.apiKey
    }));

    // Verify custom endpoint is used
    const clientOptions = (GoogleGenAI as any).mock.calls[0][0];
    expect(clientOptions.fetch).toBeDefined();
  });

  it('should use default Google endpoint when useCustom is false in config object', async () => {
    const config = {
      apiKey: 'test-key',
      useCustom: false,
      apiEndpoint: 'https://should.not.be.used'
    };

    // Mock process.env for this test
    const originalEnv = process.env;
    process.env = { ...originalEnv, API_KEY: 'env-key' };

    await generateResponse(
      'Hello',
      'gemini-pro',
      config
    );

    // When useCustom is false, it should use process.env.API_KEY instead of config.apiKey
    expect(GoogleGenAI).toHaveBeenCalledWith(expect.objectContaining({
      apiKey: 'env-key'
    }));

    // Verify no custom fetch is set when useCustom is false
    const clientOptions = (GoogleGenAI as any).mock.calls[0][0];
    expect(clientOptions.fetch).toBeUndefined();

    process.env = originalEnv;
  });

  it('should handle thinking configuration in generateResponse', async () => {
    const config = {
      apiKey: 'test-key',
      useCustom: true
    };

    generateContentMock.mockResolvedValue({
      candidates: [{
        content: { parts: [{ text: 'Response with thinking' }] }
      }],
      text: () => 'Response with thinking'
    });

    await generateResponse(
      'Hello',
      'gemini-pro',
      config,
      undefined,
      undefined,
      'Test system instruction',
      undefined,
      { thinkingBudget: 1024, thinkingLevel: 'HIGH' }
    );

    expect(generateContentMock).toHaveBeenCalledWith(
      expect.objectContaining({
        config: expect.objectContaining({
          systemInstruction: 'Test system instruction',
          thinkingConfig: { thinkingBudget: 1024, thinkingLevel: 'HIGH' }
        })
      })
    );
  });
});
