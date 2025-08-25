"use client";

import { useState } from "react";

interface AgentPromptInputProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
}

export function AgentPromptInput({ onGenerate, isGenerating }: AgentPromptInputProps) {
  const [prompt, setPrompt] = useState("");
  const [agentType, setAgentType] = useState("text");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onGenerate(prompt);
    }
  };

  return (
    <div className="card animate-fade-in">
      <h2 className="heading mb-4">Create AI Output</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block caption mb-2">Agent Type</label>
          <select
            value={agentType}
            onChange={(e) => setAgentType(e.target.value)}
            className="w-full input-field"
          >
            <option value="text">Text Generation</option>
            <option value="image">Image Creation</option>
            <option value="code">Code Assistant</option>
            <option value="creative">Creative Writing</option>
          </select>
        </div>

        <div>
          <label className="block caption mb-2">Prompt</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what you want the AI to create..."
            className="w-full input-field h-24 resize-none"
            disabled={isGenerating}
          />
        </div>

        <button
          type="submit"
          disabled={!prompt.trim() || isGenerating}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? "Generating..." : "Generate Output"}
        </button>
      </form>

      <div className="mt-6 p-4 bg-surface/50 rounded-md">
        <h3 className="font-semibold mb-2">💡 Pro Tips</h3>
        <ul className="caption space-y-1">
          <li>• Be specific about style and format</li>
          <li>• Include context for better results</li>
          <li>• Try different agent types for variety</li>
        </ul>
      </div>
    </div>
  );
}
