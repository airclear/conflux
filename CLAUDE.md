# Conflux

双 AI 对话系统 - 通过两个 AI 模型（Cognito 逻辑型 / Muse 创意型）的内部讨论，为用户提供更高质量的回答。

## 项目愿景

提供一个创新的对话界面，让两个 AI 模型在回答用户问题前进行内部讨论，从而产生更全面、更平衡的回答。同时提供记事本功能，自动记录和整理讨论结果。

## 架构总览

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
│  └─────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

### 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19.1 + TypeScript |
| 构建 | Vite 6.2 |
| 测试 | Vitest 4.0 + Testing Library |
| UI | Tailwind CSS (CDN) + Lucide Icons |
| AI SDK | @google/genai |
| Markdown | marked + DOMPurify + KaTeX |

## ✨ 模块结构图

```mermaid
graph TD
    A["(根) conflux"] --> B["components"];
    A --> C["hooks"];
    A --> D["utils"];
    A --> E["test"];

    B --> B1["ChatPanel"];
    B --> B2["Notepad"];
    B --> B3["MessageBubble"];
    B --> B4["ChatInput"];
    B --> B5["Header"];
    B --> B6["ModelSelector"];
    B --> B7["SettingsModal"];
    B --> B8["settings/*"];

    C --> C1["useAppController"];
    C --> C2["useChatLogic"];
    C --> C3["useNotepadLogic"];
    C --> C4["useSettings"];
    C --> C5["useAppUI"];

    D --> D1["appUtils"];
    D --> D2["markdownUtils"];
    D --> D3["aiResponseParser"];
    D --> D4["promptBuilder"];

    click B1 "./components/ChatPanel.tsx" "查看 ChatPanel 组件"
    click B2 "./components/Notepad.tsx" "查看 Notepad 组件"
    click C1 "./hooks/useAppController.ts" "查看主控制器 Hook"
    click D1 "./utils/appUtils.ts" "查看工具函数"
```

## 模块索引

| 模块 | 路径 | 职责简述 |
|------|------|----------|
| 根模块 | `.` | React + Vite 主应用入口 |
| 组件 | `components/` | UI 组件库（聊天、记事本、设置等） |
| 钩子 | `hooks/` | React Hooks 业务逻辑封装 |
| 工具 | `utils/` | 通用工具函数（Markdown、AI 响应解析等） |
| 测试 | `test/` | 测试配置和测试用例 |

## 运行与开发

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

# 5. 运行测试
npm run test
```

### 目录结构

```
conflux/
├── index.html           # HTML 入口（含 CDN 资源）
├── index.tsx            # React 入口
├── App.tsx              # 主应用组件
├── package.json         # 依赖配置
├── vite.config.ts       # Vite 配置
├── tsconfig.json        # TypeScript 配置
├── types.ts             # 类型定义
├── constants.ts         # 常量定义
├── components/          # UI 组件
│   ├── ChatPanel.tsx    # 聊天面板
│   ├── Notepad.tsx      # 记事本（支持 Markdown/Diff）
│   ├── MessageBubble.tsx # 消息气泡
│   ├── ChatInput.tsx    # 输入框
│   ├── Header.tsx       # 头部工具栏
│   ├── ModelSelector.tsx # 模型选择器
│   ├── SettingsModal.tsx # 设置模态框
│   └── settings/        # 设置子组件
│       ├── ApiSettings.tsx      # API 配置
│       ├── AppearanceSettings.tsx # 外观设置
│       ├── DiscussionSettings.tsx # 讨论设置
│       ├── PersonaSettings.tsx  # 人设设置
│       ├── ThinkingControl.tsx  # 思考控制
│       └── AboutSettings.tsx    # 关于页面
├── hooks/               # React Hooks
│   ├── useAppController.ts    # 主控制器
│   ├── useChatLogic.ts        # 聊天逻辑
│   ├── useNotepadLogic.ts     # 记事本逻辑
│   ├── useSettings.ts         # 设置管理
│   ├── useAppUI.ts            # UI 状态
│   └── ...
├── utils/               # 工具函数
│   ├── appUtils.ts      # 通用应用工具
│   ├── markdownUtils.ts # Markdown 渲染
│   ├── aiResponseParser.ts # AI 响应解析
│   ├── promptBuilder.ts # 提示词构建
│   └── ...
└── test/                # 测试
    └── setup.ts         # 测试配置
```

## 测试策略

项目使用 Vitest + Testing Library 进行测试：

- **单元测试**: 针对工具函数和 Hook
- **组件测试**: 针对 UI 组件的交互和渲染

示例测试文件：
- `components/settings/ApiSettings.test.tsx` - API 设置组件测试
- `hooks/useSettings.test.ts` - 设置 Hook 测试

## 编码规范

### TypeScript

- 使用严格模式，所有变量和函数需明确类型
- 使用 ES2022 标准
- 启用 `experimentalDecorators`

### React

- 使用函数组件 + Hooks
- 使用 `React.StrictMode`
- 组件文件使用 `.tsx` 扩展名

### 代码风格

- 使用 ESLint（如配置）进行代码检查
- 使用 Prettier 进行格式化（如配置）

## AI 使用指引

### 双 AI 讨论模式

系统支持两种讨论模式：

1. **固定轮次模式 (FixedTurns)**: 预设讨论轮次
2. **AI 驱动模式 (AI-driven)**: 由 AI 决定何时结束讨论

### 模型配置

支持三种 API 配置方式：

1. **标准 Google Gemini**: 使用环境变量 `GEMINI_API_KEY`
2. **自定义 Gemini API**: 支持自定义端点和密钥
3. **OpenAI 兼容接口**: 支持 Ollama、LM Studio 等

### 思考功能

支持配置模型的思考预算和级别：
- `thinkingBudget`: 思考步数限制
- `thinkingLevel`: 'LOW' | 'HIGH'

## 变更记录 (Changelog)

| 日期 | 变更 |
|------|------|
| 2026-02-24 | 初始 AI 上下文文档生成 |

---

*本文档由 AI 自动生成，最后更新时间：2026-02-24*
