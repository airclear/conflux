<div align="center">
  <img width="120" height="120" alt="Conflux Logo" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Conflux

双 AI 对话系统 - 通过两个 AI 模型（Cognito 逻辑型 / Muse 创意型）的内部讨论，为用户提供更高质量的回答。

## 核心理念

Conflux（思想汇流）让两个 AI 模型在回答用户问题前进行内部讨论：

- **Cognito** - 逻辑型 AI，擅长分析、推理和结构化思考
- **Muse** - 创意型 AI，擅长发散、联想和创造性表达

两个模型各执一词，相互辩论，最终形成更全面、更平衡的回答。

## 截图

<div align="center">
  <img width="800" alt="Conflux Screenshot" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## 特性

- 🤖 **双 AI 讨论模式** - 逻辑与创意的碰撞
- 📝 **实时记事本** - 自动记录讨论结果
- 🔀 **多模型支持** - 支持 Gemini、OpenAI 兼容接口
- 🎨 **灵活布局** - 记事本可左可右，支持全屏模式
- 📱 **响应式设计** - 完美适配桌面和移动设备
- 🧠 **可配置思考** - 支持控制思考预算和级别

## 快速开始

### 前置条件

- Node.js (推荐 v18+)
- npm 或 pnpm

### 安装与启动

```bash
# 1. 安装依赖
npm install

# 2. 配置 API 密钥
# 方式 A: 环境变量（推荐）
# 在 .env.local 文件中设置：GEMINI_API_KEY=your_api_key

# 方式 B: 在应用设置中配置（支持自定义 API 端点）

# 3. 启动开发服务器
npm run dev

# 4. 构建生产版本
npm run build
```

## 架构

```
┌──────────────────────────────────────────────────────────────────┐
│                            Conflux                              │
│  ┌─────────────┐  ┌─────────────────┐  ┌─────────────────────┐  │
│  │   Header    │  │  ModelSelector  │  │  Settings (Modal)   │  │
│  └─────────────┘  └─────────────────┘  └─────────────────────┘  │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                   Resizable Split Panel                      │ │
│  │  ┌──────────────────┐  ┌──────────────────────────────────┐ │ │
│  │  │    Notepad       │  │            ChatPanel             │ │ │
│  │  │  (Markdown +     │  │  ┌────────────────────────────┐  │ │ │
│  │  │   Diff View)     │  │  │     MessageBubble(s)       │  │ │ │
│  │  │                  │  │  ├────────────────────────────┤  │ │ │
│  │  │  - Edit Mode     │  │  │        ChatInput           │  │ │ │
│  │  │  - Preview Mode  │  │  └────────────────────────────┘  │ │ │
│  │  │  - Diff Mode     │  │                                  │ │ │
│  │  └──────────────────┘  └──────────────────────────────────┘ │ │
└──────────────────────────────────────────────────────────────────┘
```

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19.1 + TypeScript |
| 构建 | Vite 6.2 |
| 测试 | Vitest 4.0 + Testing Library |
| UI | Tailwind CSS (CDN) + Lucide Icons |
| AI SDK | @google/genai |
| Markdown | marked + DOMPurify + KaTeX |

## 许可证

MIT License
