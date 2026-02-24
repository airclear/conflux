import React from 'react';
import {
  Globe,
  KeyRound,
  Cpu,
  Sparkles,
  CloudLightning,
  ShieldCheck,
  Info,
  Brain,
  Palette
} from 'lucide-react';

interface ModelSpecificSettingsProps {
  isLoading: boolean;

  // Cognito API Configuration
  cognitoApiProvider: 'default-gemini' | 'custom-gemini' | 'openai-compatible';
  setCognitoApiProvider: (provider: 'default-gemini' | 'custom-gemini' | 'openai-compatible') => void;
  cognitoCustomEndpoint: string;
  setCognitoCustomEndpoint: (endpoint: string) => void;
  cognitoCustomKey: string;
  setCognitoCustomKey: (key: string) => void;
  cognitoModelId: string;
  setCognitoModelId: (modelId: string) => void;

  // Muse API Configuration
  museApiProvider: 'default-gemini' | 'custom-gemini' | 'openai-compatible';
  setMuseApiProvider: (provider: 'default-gemini' | 'custom-gemini' | 'openai-compatible') => void;
  museCustomEndpoint: string;
  setMuseCustomEndpoint: (endpoint: string) => void;
  museCustomKey: string;
  setMuseCustomKey: (key: string) => void;
  museModelId: string;
  setMuseModelId: (modelId: string) => void;

  // OpenAI Compatible Configuration (shared)
  useOpenAiApiConfig: boolean;
  onUseOpenAiApiConfigChange: () => void;

  // Cognito OpenAI Configuration
  openAiCognitoApiBaseUrl: string;
  onOpenAiCognitoApiBaseUrlChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiCognitoApiKey: string;
  onOpenAiCognitoApiKeyChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiCognitoModelId: string;
  onOpenAiCognitoModelIdChange: (e: React.ChangeEvent<HTMLInputElement>) => void;

  // Muse OpenAI Configuration
  openAiMuseApiBaseUrl: string;
  onOpenAiMuseApiBaseUrlChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiMuseApiKey: string;
  onOpenAiMuseApiKeyChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  openAiMuseModelId: string;
  onOpenAiMuseModelIdChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Toggle = ({ checked, onChange, id }: { checked: boolean, onChange: () => void, id?: string }) => (
  <label htmlFor={id} className={`flex items-center cursor-pointer relative`}>
    <input type="checkbox" id={id} className="sr-only peer" checked={checked} onChange={onChange} />
    <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-sky-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-600"></div>
  </label>
);

interface AgentCardProps {
  agentName: string;
  agentRole: string;
  icon: React.ElementType;
  colorClass: string;
  isActive: boolean;
  onToggle: () => void;
  children?: React.ReactNode;
}

const AgentCard: React.FC<AgentCardProps> = ({
  agentName,
  agentRole,
  icon: Icon,
  colorClass,
  isActive,
  onToggle,
  children
}) => (
  <div className={`rounded-xl border-2 transition-all duration-200 ${isActive ? `border-${colorClass}-500 bg-${colorClass}-50/10` : 'border-slate-200 bg-white'}`}>
    <div className="flex items-center justify-between p-4 cursor-pointer" onClick={onToggle}>
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 p-2.5 rounded-xl ${isActive ? `bg-${colorClass}-100 text-${colorClass}-600` : 'bg-slate-100 text-slate-500'}`}>
          <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
        </div>
        <div>
          <h4 className={`text-base font-bold ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>{agentName}</h4>
          <p className="text-sm text-slate-500 mt-0.5">{agentRole}</p>
        </div>
      </div>
      <div className="flex-shrink-0 ml-4">
        <Toggle checked={isActive} onChange={onToggle} />
      </div>
    </div>

    {isActive && children && (
      <div className="px-4 pb-4 pt-0 animate-in fade-in slide-in-from-top-1 duration-200">
        <div className={`p-4 rounded-lg border border-${colorClass}-100 bg-white space-y-4`}>
          {children}
        </div>
      </div>
    )}
  </div>
);

interface InputGroupProps {
  label: string;
  icon: React.ElementType;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  disabled?: boolean;
  type?: string;
  helper?: string;
}

const InputGroup: React.FC<InputGroupProps> = ({
  label,
  icon: Icon,
  value,
  onChange,
  placeholder,
  disabled,
  type = "text",
  helper
}) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
    <div className="relative group">
      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-sky-500 transition-colors">
        <Icon size={16} />
      </div>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-sm text-slate-800 placeholder-slate-400 disabled:opacity-60"
        placeholder={placeholder}
        disabled={disabled}
      />
    </div>
    {helper && (
      <p className="text-[10px] text-slate-400 flex items-center gap-1">
        <Info size={10} />
        {helper}
      </p>
    )}
  </div>
);

const ModelSpecificSettings: React.FC<ModelSpecificSettingsProps> = ({
  isLoading,

  // Cognito
  cognitoApiProvider,
  setCognitoApiProvider,
  cognitoCustomEndpoint,
  setCognitoCustomEndpoint,
  cognitoCustomKey,
  setCognitoCustomKey,
  cognitoModelId,
  setCognitoModelId,

  // Muse
  museApiProvider,
  setMuseApiProvider,
  museCustomEndpoint,
  setMuseCustomEndpoint,
  museCustomKey,
  setMuseCustomKey,
  museModelId,
  setMuseModelId,

  // OpenAI Compatible
  useOpenAiApiConfig,
  onUseOpenAiApiConfigChange,

  // Cognito OpenAI Configuration
  openAiCognitoApiBaseUrl,
  onOpenAiCognitoApiBaseUrlChange,
  openAiCognitoApiKey,
  onOpenAiCognitoApiKeyChange,
  openAiCognitoModelId,
  onOpenAiCognitoModelIdChange,

  // Muse OpenAI Configuration
  openAiMuseApiBaseUrl,
  onOpenAiMuseApiBaseUrlChange,
  openAiMuseApiKey,
  onOpenAiMuseApiKeyChange,
  openAiMuseModelId,
  onOpenAiMuseModelIdChange,
}) => {

  // Helper to determine if OpenAI is active for an agent
  const isCognitoOpenAI = cognitoApiProvider === 'openai-compatible';
  const isMuseOpenAI = museApiProvider === 'openai-compatible';
  const isOpenAIActive = isCognitoOpenAI || isMuseOpenAI || useOpenAiApiConfig;

  // Handler for selecting OpenAI provider
  const handleCognitoOpenAISelect = () => {
    if (cognitoApiProvider !== 'openai-compatible') {
      setCognitoApiProvider('openai-compatible');
    }
  };

  const handleMuseOpenAISelect = () => {
    if (museApiProvider !== 'openai-compatible') {
      setMuseApiProvider('openai-compatible');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <KeyRound size={18} className="text-slate-400" />
        <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">API 配置</h4>
      </div>

      <p className="text-sm text-slate-600 mb-4">
        为每个 AI 模型配置独立的 API 提供程序。这样可以灵活地为不同任务使用不同的模型和服务。
      </p>

      {/* Cognito Configuration */}
      <section>
        <AgentCard
          agentName="Cognito"
          agentRole="逻辑与分析引擎"
          icon={Brain}
          colorClass="violet"
          isActive={cognitoApiProvider !== 'default-gemini'}
          onToggle={() => {
            if (cognitoApiProvider === 'default-gemini') {
              setCognitoApiProvider('custom-gemini');
            } else {
              setCognitoApiProvider('default-gemini');
            }
          }}
        >
          <div className="space-y-4">
            {/* Provider Selection */}
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-center gap-3">
                <CloudLightning size={18} className="text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-700">API 提供程序</p>
                  <p className="text-xs text-slate-500">
                    {cognitoApiProvider === 'default-gemini' && '使用标准 Google Gemini API'}
                    {cognitoApiProvider === 'custom-gemini' && '使用自定义 Gemini API 端点'}
                    {cognitoApiProvider === 'openai-compatible' && '使用 OpenAI 兼容接口'}
                  </p>
                </div>
              </div>
              <select
                value={cognitoApiProvider}
                onChange={(e) => setCognitoApiProvider(e.target.value as typeof cognitoApiProvider)}
                disabled={isLoading}
                className="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
              >
                <option value="default-gemini">标准 Gemini</option>
                <option value="custom-gemini">自定义 Gemini</option>
                <option value="openai-compatible">OpenAI 兼容</option>
              </select>
            </div>

            {/* Custom Gemini Settings */}
            {cognitoApiProvider === 'custom-gemini' && (
              <>
                <InputGroup
                  label="API 端点 (Base URL)"
                  icon={Globe}
                  value={cognitoCustomEndpoint}
                  onChange={(e) => setCognitoCustomEndpoint(e.target.value)}
                  placeholder="https://generativelanguage.googleapis.com"
                  disabled={isLoading}
                />
                <InputGroup
                  label="API 密钥"
                  icon={KeyRound}
                  value={cognitoCustomKey}
                  onChange={(e) => setCognitoCustomKey(e.target.value)}
                  placeholder="AIzaSy..."
                  type="password"
                  disabled={isLoading}
                />
              </>
            )}

            {/* OpenAI Compatible Settings */}
            {cognitoApiProvider === 'openai-compatible' && (
              <div className="space-y-3 pt-2">
                <InputGroup
                  label="API 基地址"
                  icon={Globe}
                  value={openAiCognitoApiBaseUrl}
                  onChange={onOpenAiCognitoApiBaseUrlChange}
                  placeholder="http://localhost:11434/v1"
                  disabled={isLoading}
                />
                <InputGroup
                  label="API 密钥"
                  icon={KeyRound}
                  value={openAiCognitoApiKey}
                  onChange={onOpenAiCognitoApiKeyChange}
                  placeholder="sk-..."
                  type="password"
                  disabled={isLoading}
                />
                <InputGroup
                  label="Cognito 模型 ID"
                  icon={Brain}
                  value={openAiCognitoModelId}
                  onChange={onOpenAiCognitoModelIdChange}
                  placeholder="gpt-4o, llama3, o4-mini"
                  disabled={isLoading}
                  helper="逻辑模型"
                />
              </div>
            )}
          </div>
        </AgentCard>
      </section>

      {/* Muse Configuration */}
      <section>
        <AgentCard
          agentName="Muse"
          agentRole="创意与质疑引擎"
          icon={Palette}
          colorClass="amber"
          isActive={museApiProvider !== 'default-gemini'}
          onToggle={() => {
            if (museApiProvider === 'default-gemini') {
              setMuseApiProvider('custom-gemini');
            } else {
              setMuseApiProvider('default-gemini');
            }
          }}
        >
          <div className="space-y-4">
            {/* Provider Selection */}
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-center gap-3">
                <CloudLightning size={18} className="text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-700">API 提供程序</p>
                  <p className="text-xs text-slate-500">
                    {museApiProvider === 'default-gemini' && '使用标准 Google Gemini API'}
                    {museApiProvider === 'custom-gemini' && '使用自定义 Gemini API 端点'}
                    {museApiProvider === 'openai-compatible' && '使用 OpenAI 兼容接口'}
                  </p>
                </div>
              </div>
              <select
                value={museApiProvider}
                onChange={(e) => setMuseApiProvider(e.target.value as typeof museApiProvider)}
                disabled={isLoading}
                className="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              >
                <option value="default-gemini">标准 Gemini</option>
                <option value="custom-gemini">自定义 Gemini</option>
                <option value="openai-compatible">OpenAI 兼容</option>
              </select>
            </div>

            {/* Custom Gemini Settings */}
            {museApiProvider === 'custom-gemini' && (
              <>
                <InputGroup
                  label="API 端点 (Base URL)"
                  icon={Globe}
                  value={museCustomEndpoint}
                  onChange={(e) => setMuseCustomEndpoint(e.target.value)}
                  placeholder="https://generativelanguage.googleapis.com"
                  disabled={isLoading}
                />
                <InputGroup
                  label="API 密钥"
                  icon={KeyRound}
                  value={museCustomKey}
                  onChange={(e) => setMuseCustomKey(e.target.value)}
                  placeholder="AIzaSy..."
                  type="password"
                  disabled={isLoading}
                />
              </>
            )}

            {/* OpenAI Compatible Settings */}
            {museApiProvider === 'openai-compatible' && (
              <div className="space-y-3 pt-2">
                <InputGroup
                  label="API 基地址"
                  icon={Globe}
                  value={openAiMuseApiBaseUrl}
                  onChange={onOpenAiMuseApiBaseUrlChange}
                  placeholder="http://localhost:11434/v1"
                  disabled={isLoading}
                />
                <InputGroup
                  label="API 密钥"
                  icon={KeyRound}
                  value={openAiMuseApiKey}
                  onChange={onOpenAiMuseApiKeyChange}
                  placeholder="sk-..."
                  type="password"
                  disabled={isLoading}
                />
                <InputGroup
                  label="Muse 模型 ID"
                  icon={Palette}
                  value={openAiMuseModelId}
                  onChange={onOpenAiMuseModelIdChange}
                  placeholder="gpt-3.5-turbo, claude-3"
                  disabled={isLoading}
                  helper="创意模型"
                />
              </div>
            )}
          </div>
        </AgentCard>
      </section>

      {/* Global OpenAI Fallback Section */}
      {!useOpenAiApiConfig && !isCognitoOpenAI && !isMuseOpenAI && (
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
          <div className="flex items-start gap-3">
            <Info size={20} className="text-slate-500 mt-0.5 flex-shrink-0" />
            <div>
              <h5 className="text-sm font-semibold text-slate-700">提示</h5>
              <p className="text-sm text-slate-600 mt-1">
                两个模型当前都使用标准 Google Gemini API。如果您需要使用 OpenAI 或其他兼容 API，
                可以在上方为每个模型单独选择 "OpenAI 兼容" 选项。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModelSpecificSettings;
