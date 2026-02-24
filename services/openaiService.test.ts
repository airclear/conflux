
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateOpenAiResponse } from './openaiService';

// Mock fetch
const globalFetch = global.fetch;
beforeEach(() => {
  global.fetch = vi.fn();
});

afterEach(() => {
  global.fetch = globalFetch;
});

describe('openaiService', () => {
  it('should support positional arguments', async () => {
    (global.fetch as any).mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: 'Mocked OpenAI response' } }]
      })
    });

    await generateOpenAiResponse(
      'Hello',
      'gpt-3.5-turbo',
      'sk-test',
      'https://api.openai.com/v1'
    );

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('https://api.openai.com/v1'),
      expect.objectContaining({
        headers: expect.objectContaining({
          'Authorization': 'Bearer sk-test'
        })
      })
    );
  });

  it('should support the new configuration object interface', async () => {
    (global.fetch as any).mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: 'Mocked OpenAI response' } }]
      })
    });

    const config = {
      apiKey: 'new-sk',
      baseUrl: 'https://new.api/v1',
      modelId: 'gpt-4'
    };

    await generateOpenAiResponse(
      'Hello',
      config
    );

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining(config.baseUrl),
      expect.objectContaining({
        headers: expect.objectContaining({
          'Authorization': `Bearer ${config.apiKey}`
        })
      })
    );
  });

  it('should handle abort signal correctly', async () => {
    // Create an already aborted controller
    const controller = new AbortController();
    controller.abort();

    // Don't even call fetch when aborted - the service should handle it before fetch
    (global.fetch as any).mockImplementation(() => {
      throw new Error('fetch should not be called when aborted');
    });

    const result = await generateOpenAiResponse(
      'Hello',
      'gpt-3.5-turbo',
      'sk-test',
      'https://api.openai.com/v1',
      undefined,
      undefined,
      controller.signal
    );

    // The service should catch the abort and return a user-friendly message
    expect(result.text).toContain('取消');
  });

  it('should return error for invalid API response structure', async () => {
    (global.fetch as any).mockResolvedValue({
      ok: true,
      json: async () => ({ choices: [] })
    });

    const result = await generateOpenAiResponse(
      'Hello',
      'gpt-3.5-turbo',
      'sk-test',
      'https://api.openai.com/v1'
    );

    expect(result.error).toBe('Invalid response structure');
    expect(result.text).toContain('响应格式无效');
  });
});
