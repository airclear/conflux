# Components 模块

[根目录](../CLAUDE.md) > **components**

## 模块职责

包含所有 React UI 组件，采用组合式架构，支持聊天界面、记事本、设置模态框等功能。

## 组件清单

### 核心组件

| 组件 | 文件 | 职责 |
|------|------|------|
| App | `App.tsx` | 主应用组件，组装所有子组件 |
| ChatPanel | `ChatPanel.tsx` | 聊天面板，包含消息列表和输入框 |
| Notepad | `Notepad.tsx` | 记事本，支持编辑/预览/Diff 三种模式 |
| MessageBubble | `MessageBubble.tsx` | 消息气泡，渲染单条消息 |
| ChatInput | `ChatInput.tsx` | 聊天输入框，支持文本和图片上传 |
| Header | `Header.tsx` | 应用头部，包含工具栏和模型选择器 |
| ModelSelector | `ModelSelector.tsx` | 双模型选择器 |
| SettingsModal | `SettingsModal.tsx` | 设置模态框容器 |

### 设置子组件 (`settings/`)

| 组件 | 文件 | 职责 |
|------|------|------|
| ApiSettings | `ApiSettings.tsx` | API 配置（支持三种 Provider） |
| AppearanceSettings | `AppearanceSettings.tsx` | 外观设置 |
| DiscussionSettings | `DiscussionSettings.tsx` | 讨论模式设置 |
| PersonaSettings | `PersonaSettings.tsx` | AI 人设设置 |
| ThinkingControl | `ThinkingControl.tsx` | 思考功能控制 |
| AboutSettings | `AboutSettings.tsx` | 关于页面 |

### 其他组件

| 组件 | 文件 | 职责 |
|------|------|------|
| ResizeHandle | `ResizeHandle.tsx` | 可拖动调整大小的分隔条 |
| AlertBanner | `AlertBanner.tsx` | 顶部警告横幅 |
| AppSettingsDialog | `AppSettingsDialog.tsx` | 完整设置对话框 |

## 组件关系图

```mermaid
graph TD
    App[App.tsx] --> Header[Header.tsx]
    App --> ChatPanel[ChatPanel.tsx]
    App --> Notepad[Notepad.tsx]
    App --> AlertBanner[AlertBanner.tsx]
    App --> AppSettingsDialog[AppSettingsDialog.tsx]

    ChatPanel --> MessageBubble[MessageBubble.tsx]
    ChatPanel --> ChatInput[ChatInput.tsx]

    Header --> ModelSelector[ModelSelector.tsx]
    Header --> SettingsModal[SettingsModal.tsx]

    AppSettingsDialog --> ApiSettings[ApiSettings.tsx]
    AppSettingsDialog --> AppearanceSettings[AppearanceSettings.tsx]
    AppSettingsDialog --> DiscussionSettings[DiscussionSettings.tsx]
    AppSettingsDialog --> PersonaSettings[PersonaSettings.tsx]
    AppSettingsDialog --> ThinkingControl[ThinkingControl.tsx]
    AppSettingsDialog --> AboutSettings[AboutSettings.tsx]
```

## 关键依赖

- React 19.1
- Lucide React (图标库)
- Tailwind CSS (样式)
- marked + DOMPurify + KaTeX (Markdown 渲染)

## 测试与质量

- `ApiSettings.test.tsx` - API 设置组件的完整测试用例
- 使用 Vitest + Testing Library

## 变更记录

| 日期 | 变更 |
|------|------|
| 2026-02-24 | 初始模块文档生成 |
