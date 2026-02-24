# Utils 模块

[根目录](../CLAUDE.md) > [components](./components/CLAUDE.md) > **utils**

## 模块职责

提供通用工具函数，支持 Markdown 渲染、AI 响应解析、提示词构建等功能。

## 工具函数清单

| 模块 | 文件 | 职责 |
|------|------|------|
| appUtils | `appUtils.ts` | 通用应用工具（ID 生成、欢迎消息等） |
| markdownUtils | `markdownUtils.ts` | Markdown 渲染配置 |
| aiResponseParser | `aiResponseParser.ts` | AI 响应解析（提取文本、记事本更新） |
| promptBuilder | `promptBuilder.ts` | 提示词构建 |
| messageUtils | `messageUtils.ts` | 消息工具 |
| notepadUtils | `notepadUtils.ts` | 记事本工具 |
| commonUtils | `commonUtils.ts` | 通用工具 |

## 依赖关系图

```mermaid
graph TD
    appUtils --> commonUtils
    appUtils --> markdownUtils
    aiResponseParser --> notepadUtils
    promptBuilder --> commonUtils
```

## 核心函数说明

### appUtils

- `generateUniqueId()`: 生成唯一 ID
- `getWelcomeMessageText()`: 生成欢迎消息
- `renderMarkdown()`: 渲染 Markdown 内容

### aiResponseParser

- 解析 AI 响应中的 JSON 格式记事本更新
- 提取 spokenText 和 notepadUpdate
- 支持多种 JSON 格式容错

### promptBuilder

- 构建双 AI 对话的系统提示词
- 支持思考功能配置
- 支持图片输入

## 测试与质量

- 纯函数测试优先
- 使用 Vitest 进行测试

## 变更记录

| 日期 | 变更 |
|------|------|
| 2026-02-24 | 初始模块文档生成 |
