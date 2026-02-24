
import type { NotepadAction, NotepadUpdatePayload, ParsedAIResponse } from '../types';

export type { ParsedAIResponse };

/**
 * 尝试修复常见的 JSON 格式问题
 * - 修复单身引号为双引号
 * - 修复尾随逗号
 * - 修复未转义的换行符
 * - 修复不规范的布尔值和null
 */
const trySalvageJson = (jsonStr: string): string | null => {
  if (!jsonStr || jsonStr.trim().length === 0) {
    return null;
  }

  let cleaned = jsonStr;

  // 1. 修复单身引号（仅在值部分）
  // 将 'key': 'value' 转换为 "key": "value"
  // 先处理键
  cleaned = cleaned.replace(/(['"])?([a-zA-Z0-9_]+)\1\s*:/g, '"$2":');
  // 再处理值 - 简单的字符串值
  cleaned = cleaned.replace(/:\s*'([^']*)'/g, '("$1")');
  cleaned = cleaned.replace(/:\s*'([']*?)'/g, (match, p1) => {
    // 转换单引号字符串为双引号，处理转义
    const escaped = p1.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    return `:"${escaped}"`;
  });

  // 2. 修复尾随逗号（在 } 或 ] 之前）
  cleaned = cleaned.replace(/,\s*}/g, '}');
  cleaned = cleaned.replace(/,\s*\]/g, ']');

  // 3. 修复不规范的布尔值（yes/no, true/false 大小写不一致）
  cleaned = cleaned.replace(/\btrue\b/g, 'true');
  cleaned = cleaned.replace(/\bfalse\b/g, 'false');
  cleaned = cleaned.replace(/\byes\b/g, 'true');
  cleaned = cleaned.replace(/\bno\b/g, 'false');

  // 4. 修复 null 的各种形式
  cleaned = cleaned.replace(/\bnull\b/g, 'null');

  // 5. 移除注释（// 和 # 开头的行）
  cleaned = cleaned.replace(/\/\/[^\n]*/g, '');
  cleaned = cleaned.replace(/#[^\n]*/g, '');

  // 6. 简单的 Unicode 转义修复
  cleaned = cleaned.replace(/\\u([0-9a-fA-F]{4})/g, (match, p1) => {
    try {
      return String.fromCharCode(parseInt(p1, 16));
    } catch {
      return match;
    }
  });

  return cleaned;
};

export const parseAIResponse = (responseText: string): ParsedAIResponse => {
  let spokenText = responseText;
  let notepadModifications: NotepadAction[] = [];
  let discussionShouldEnd = false;
  let parsingError: string | undefined = undefined;

  // Regex to find a JSON block enclosed in ```json ... ``` or just ``` ... ``` at the end of the text
  // We use dotAll (s) and case insensitive (i) flags. We try to capture the last code block.
  const jsonBlockRegex = /```(?:json)?\s*([\s\S]*?)\s*```/gi;

  // Find all matches, take the last one as it is likely the instructions block
  const matches = [...responseText.matchAll(jsonBlockRegex)];

  if (matches.length > 0) {
    const lastMatch = matches[matches.length - 1];
    const rawJson = lastMatch[1];
    const fullMatchString = lastMatch[0];

    try {
      // Clean up potential trailing commas or formatting issues if strict parsing fails
      // For now, assume standard JSON.
      const parsed = JSON.parse(rawJson);

      // Validate structure
      if (typeof parsed === 'object' && parsed !== null) {
        if (Array.isArray(parsed.notepad_modifications)) {
          notepadModifications = parsed.notepad_modifications;
        }
        if (typeof parsed.discussion_complete === 'boolean') {
          discussionShouldEnd = parsed.discussion_complete;
        }
      }

      // Remove the JSON block from the spoken text
      spokenText = responseText.replace(fullMatchString, '').trim();

    } catch (e) {
      console.error("JSON Parsing failed:", e);
      console.error("Raw JSON that failed to parse:", rawJson.substring(0, 500) + (rawJson.length > 500 ? "..." : ""));
      parsingError = "Failed to parse AI JSON response.";
      // Fallback: If parsing fails, leave text as is, but maybe mark error

      // Try to salvage partial data by attempting to fix common JSON issues
      const salvaged = trySalvageJson(rawJson);
      if (salvaged) {
        try {
          const parsed = JSON.parse(salvaged);
          if (typeof parsed === 'object' && parsed !== null) {
            if (Array.isArray(parsed.notepad_modifications)) {
              notepadModifications = parsed.notepad_modifications;
            }
            if (typeof parsed.discussion_complete === 'boolean') {
              discussionShouldEnd = parsed.discussion_complete;
            }
          }
          parsingError = undefined; // Parsing succeeded with salvage
          spokenText = responseText.replace(fullMatchString, '').trim();
        } catch (e2) {
          console.error("JSON Salvage also failed:", e2);
          console.error("Salvaged JSON:", salvaged.substring(0, 500) + (salvaged.length > 500 ? "..." : ""));
        }
      }
    }
  } else {
    // Fallback strategy: Check if the text *ends* with a JSON-like structure not in code blocks
    // This is riskier but handles cases where AI forgets the code fences.
    const lastOpenBrace = responseText.lastIndexOf('{');
    const lastCloseBrace = responseText.lastIndexOf('}');
    
    if (lastOpenBrace !== -1 && lastCloseBrace !== -1 && lastCloseBrace > lastOpenBrace) {
      const potentialJson = responseText.substring(lastOpenBrace, lastCloseBrace + 1);
      // Heuristic: Check if it looks like our schema keys
      if (potentialJson.includes('"notepad_modifications"') || potentialJson.includes('"discussion_complete"')) {
         try {
            const parsed = JSON.parse(potentialJson);
             if (Array.isArray(parsed.notepad_modifications)) {
              notepadModifications = parsed.notepad_modifications;
            }
            if (typeof parsed.discussion_complete === 'boolean') {
              discussionShouldEnd = parsed.discussion_complete;
            }
             // Remove the JSON part
             spokenText = responseText.substring(0, lastOpenBrace).trim();
         } catch (e) {
           // Ignore parsing errors for heuristic fallback
           console.error("Fallback JSON parsing failed:", e);
         }
      }
    }
  }

  // Construct status text for the UI based on actions found
  let notepadActionText = notepadModifications.length > 0 ? `修改了记事本 (${notepadModifications.length} 项操作)` : "";
  let discussionActionText = discussionShouldEnd ? "建议结束讨论" : "";

  // Handle empty spoken text scenarios (AI only performed actions)
  if (!spokenText.trim()) {
    if (notepadActionText && discussionActionText) {
      spokenText = `(AI ${notepadActionText}并${discussionActionText})`;
    } else if (notepadActionText) {
      spokenText = `(AI ${notepadActionText})`;
    } else if (discussionActionText) {
      spokenText = `(AI ${discussionActionText})`;
    } else if (!parsingError) {
       spokenText = "(AI 未提供额外文本回复)";
    }
  }

  const notepadUpdate: NotepadUpdatePayload = notepadModifications.length > 0 || parsingError
    ? { modifications: notepadModifications.length > 0 ? notepadModifications : undefined, error: parsingError }
    : null;

  return { spokenText, notepadUpdate, discussionShouldEnd };
};
