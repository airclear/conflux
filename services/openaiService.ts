
import { AiResponsePayload, AgentId } from "../types";

export interface OpenAiApiConfig {
  apiKey: string;
  baseUrl: string;
  modelId: string;
}

interface OpenAiMessageContentPartText {
  type: 'text';
  text: string;
}
interface OpenAiMessageContentPartImage {
  type: 'image_url';
  image_url: {
    url: string;
    detail?: 'low' | 'high' | 'auto';
  };
}
type OpenAiMessageContentPart = OpenAiMessageContentPartText | OpenAiMessageContentPartImage;


interface OpenAiChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string | Array<OpenAiMessageContentPart>;
}

export const generateOpenAiResponse = async (
  prompt: string, // This will be the main user content for the 'user' role message
  modelIdOrConfig: string | OpenAiApiConfig,
  apiKey?: string,
  baseUrl?: string,
  systemInstruction?: string,
  imagePart?: { mimeType: string; data: string }, // Base64 data and mimeType
  signal?: AbortSignal,
  agentId?: AgentId // Per-agent identifier for logging/config purposes
): Promise<AiResponsePayload> => {
  const startTime = performance.now();
  
  // Normalize configuration
  let actualModelId: string;
  let actualApiKey: string;
  let actualBaseUrl: string;

  if (typeof modelIdOrConfig === 'object') {
    actualModelId = modelIdOrConfig.modelId;
    actualApiKey = modelIdOrConfig.apiKey;
    actualBaseUrl = modelIdOrConfig.baseUrl;
  } else {
    actualModelId = modelIdOrConfig;
    actualApiKey = apiKey || '';
    actualBaseUrl = baseUrl || '';
  }

  const messages: OpenAiChatMessage[] = [];

  if (systemInstruction) {
    messages.push({ role: 'system', content: systemInstruction });
  }

  let userMessageContent: string | Array<OpenAiMessageContentPart>;
  if (imagePart && imagePart.data) {
    userMessageContent = [
      { type: 'text', text: prompt },
      {
        type: 'image_url',
        image_url: {
          url: `data:${imagePart.mimeType};base64,${imagePart.data}`,
          // detail: 'auto' // Optional: you can add detail if needed
        },
      },
    ];
  } else {
    userMessageContent = prompt;
  }
  messages.push({ role: 'user', content: userMessageContent });

  const requestBody: any = {
    model: actualModelId,
    messages: messages,
    // max_tokens: 1024, // Optional: Set a default or make it configurable
    // temperature: 0.7, // Optional
  };

  // Add agentId for logging/tracking purposes if provided
  if (agentId) {
    requestBody.agentId = agentId;
  }

  try {
    // Check if already aborted before fetching
    if (signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
    }

    // 代理配置：如果 baseUrl 包含 dashscope，则使用代理路径 /v1
    const isDashScope = actualBaseUrl.includes('dashscope');

    // 构建请求 URL
    let requestUrl: string;
    if (isDashScope) {
        // DashScope 使用 Vite 代理，代理路径为 /v1
        // DashScope 的完整 API 路径是 /v1/chat/completions，所以 proxyPath 已经包含 /v1
        requestUrl = '/v1/chat/completions';
    } else {
        // 其他 OpenAI 兼容 API，使用原始 baseUrl
        // baseUrl 可能已经包含 /v1，所以需要避免重复添加
        const cleanBaseUrl = actualBaseUrl.replace(/\/+$/, ''); // 移除结尾的斜杠
        requestUrl = `${cleanBaseUrl}/chat/completions`;
    }

    const response = await fetch(requestUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${actualApiKey}`,
        // 对于 DashScope，通过自定义请求头传递 API key 给代理
        'x-api-key': isDashScope ? actualApiKey : undefined,
      },
      body: JSON.stringify(requestBody),
      signal,
    });

    const durationMs = performance.now() - startTime;

    if (!response.ok) {
      let errorBody;
      try {
        errorBody = await response.json();
      } catch (e) {
        // If parsing error body fails, use status text
      }
      const errorMessage =
        errorBody?.error?.message ||
        response.statusText ||
        `请求失败，状态码: ${response.status}`;
        
      let errorType = "OpenAI API error";
      if (response.status === 401 || response.status === 403) {
        errorType = "API key invalid or permission denied";
      } else if (response.status === 429) {
        errorType = "Quota exceeded";
      }
      console.error("OpenAI API Error:", errorMessage, "Status:", response.status, "Body:", errorBody);
      return { text: errorMessage, durationMs, error: errorType };
    }

    const data = await response.json();

    if (!data.choices || data.choices.length === 0 || !data.choices[0].message || !data.choices[0].message.content) {
      console.error("OpenAI API: 无效的响应结构", data);
      return { text: "AI响应格式无效。", durationMs, error: "Invalid response structure" };
    }

    return { text: data.choices[0].message.content, durationMs };

  } catch (error) {
    const isAbortError = error?.name === 'AbortError' || (error instanceof Error && error.message.includes('Aborted')) || (typeof error === 'object' && error !== null && error.message?.includes('Aborted'));

    if (isAbortError) {
      const durationMs = performance.now() - startTime;
      return { text: "用户取消操作", durationMs, error: "AbortError" };
    }

    console.error("调用OpenAI API时出错:", error);
    const durationMs = performance.now() - startTime;
    let errorMessage = "与AI通信时发生未知错误。";
    let errorType = "Unknown AI error";
    if (error instanceof Error) {
      errorMessage = `与AI通信时出错: ${error.message}`;
      errorType = error.name;
    }
    return { text: errorMessage, durationMs, error: errorType };
  }
};
