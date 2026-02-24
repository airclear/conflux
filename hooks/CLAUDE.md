# Hooks 模块

[根目录](../CLAUDE.md) > [components](./components/CLAUDE.md) > **hooks**

## 模块职责

封装所有 React Hooks，实现业务逻辑与 UI 组件的分离。

## Hook 清单

| Hook | 文件 | 职责 |
|------|------|------|
| useAppController | `useAppController.ts` | 主控制器，协调所有子 Hook |
| useAppUI | `useAppUI.ts` | UI 状态管理（面板宽度、全屏、移动端等） |
| useSettings | `useSettings.ts` | 设置管理（API、外观、讨论模式等） |
| useChatLogic | `useChatLogic.ts` | 聊天核心逻辑 |
| useChatProcessing | `useChatProcessing.ts` | 聊天处理流程 |
| useChatState | `useChatState.ts` | 聊天状态管理 |
| useDiscussionLoop | `useDiscussionLoop.ts` | 双 AI 讨论循环逻辑 |
| useNotepadLogic | `useNotepadLogic.ts` | 记事本逻辑（编辑、撤销/重做） |
| useRetryLogic | `useRetryLogic.ts` | 重试逻辑 |
| useStepExecutor | `useStepExecutor.ts` | 步骤执行器 |

## 调用关系图

```mermaid
graph TD
    useAppController --> useAppUI
    useAppController --> useSettings
    useAppController --> useNotepadLogic
    useAppController --> useChatLogic

    useChatLogic --> useDiscussionLoop
    useChatLogic --> useChatProcessing
    useChatLogic --> useChatState
    useChatLogic --> useStepExecutor
    useChatLogic --> useRetryLogic
```

## 核心 Hook 说明

### useAppController

主控制器 Hook，负责：
- 消息状态管理（localStorage 持久化）
- API 密钥状态管理
- 协调所有子 Hook
- 提供统一的 action 接口

### useSettings

设置管理 Hook，支持：
- API 配置（三种 Provider）
- 外观设置（主题、记事本对齐方式）
- 讨论模式（固定轮次 / AI 驱动）
- 模型配置（Cognito / Muse）
- 思考功能配置

### useNotepadLogic

记事本逻辑 Hook，支持：
- 内容编辑
- 撤销/重做（历史栈）
- Markdown 预览
- Diff 对比

## 测试与质量

- `useSettings.test.ts` - 设置 Hook 测试

## 变更记录

| 日期 | 变更 |
|------|------|
| 2026-02-24 | 初始模块文档生成 |
