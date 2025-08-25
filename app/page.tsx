"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
  usePrimaryButton,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useState, useCallback } from "react";
import { AgentPromptInput } from "./components/AgentPromptInput";
import { OutputCard } from "./components/OutputCard";
import { MyOutputs } from "./components/MyOutputs";
import { Marketplace } from "./components/Marketplace";

type AppState = "prompt" | "generating" | "review" | "my-outputs" | "marketplace";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [appState, setAppState] = useState<AppState>("prompt");
  const [currentOutput, setCurrentOutput] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  // Primary button configuration based on app state
  usePrimaryButton(
    {
      text: appState === "prompt" ? "Generate AI Output" : 
            appState === "review" ? "Lock Output" :
            appState === "my-outputs" ? "Create New" :
            "Browse Marketplace"
    },
    () => {
      if (appState === "prompt") {
        // This will be handled by the AgentPromptInput component
      } else if (appState === "review") {
        handleLockOutput();
      } else if (appState === "my-outputs") {
        setAppState("prompt");
      } else {
        setAppState("marketplace");
      }
    }
  );

  const handleGenerateOutput = async (prompt: string) => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      
      const output = await response.json();
      setCurrentOutput(output);
      setAppState("review");
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLockOutput = async () => {
    if (!currentOutput) return;
    
    try {
      const response = await fetch('/api/lock-output', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ output: currentOutput }),
      });
      
      if (response.ok) {
        setAppState("my-outputs");
      }
    } catch (error) {
      console.error('Locking failed:', error);
    }
  };

  const saveFrameButton = context && !context.client.added ? (
    <button
      onClick={handleAddFrame}
      className="text-accent p-2 hover:bg-surface rounded-md transition-colors"
    >
      + Save
    </button>
  ) : frameAdded ? (
    <div className="flex items-center space-x-1 text-sm font-medium text-accent animate-fade-in">
      <span>✓ Saved</span>
    </div>
  ) : null;

  return (
    <div className="flex flex-col min-h-screen bg-bg text-text-primary">
      <div className="w-full max-w-md mx-auto px-4 py-3">
        <header className="flex justify-between items-center mb-6 h-11">
          <div className="flex items-center space-x-2">
            <Wallet className="z-10">
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          </div>
          <div>{saveFrameButton}</div>
        </header>

        <main className="flex-1">
          <div className="mb-6">
            <h1 className="display text-center mb-2">AgentLockr</h1>
            <p className="caption text-center">Lock, Trade, and Monetize Your AI Agent's Best Outputs</p>
          </div>

          <nav className="flex space-x-2 mb-6">
            <button
              onClick={() => setAppState("prompt")}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                appState === "prompt" ? "bg-primary text-white" : "bg-surface text-text-secondary hover:text-text-primary"
              }`}
            >
              Create
            </button>
            <button
              onClick={() => setAppState("my-outputs")}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                appState === "my-outputs" ? "bg-primary text-white" : "bg-surface text-text-secondary hover:text-text-primary"
              }`}
            >
              My Outputs
            </button>
            <button
              onClick={() => setAppState("marketplace")}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                appState === "marketplace" ? "bg-primary text-white" : "bg-surface text-text-secondary hover:text-text-primary"
              }`}
            >
              Marketplace
            </button>
          </nav>

          {appState === "prompt" && (
            <AgentPromptInput 
              onGenerate={handleGenerateOutput}
              isGenerating={isGenerating}
            />
          )}

          {appState === "generating" && (
            <div className="card text-center">
              <div className="animate-pulse">
                <div className="w-8 h-8 bg-accent rounded-full mx-auto mb-4"></div>
                <p className="body">Generating your AI output...</p>
              </div>
            </div>
          )}

          {appState === "review" && currentOutput && (
            <div className="space-y-4">
              <OutputCard output={currentOutput} variant="display" />
              <div className="flex space-x-3">
                <button
                  onClick={() => setAppState("prompt")}
                  className="flex-1 bg-surface hover:bg-surface/80 text-text-primary px-4 py-2 rounded-md transition-colors"
                >
                  Generate New
                </button>
                <button
                  onClick={handleLockOutput}
                  className="flex-1 btn-accent"
                >
                  Lock & Tokenize
                </button>
              </div>
            </div>
          )}

          {appState === "my-outputs" && <MyOutputs />}

          {appState === "marketplace" && <Marketplace />}
        </main>

        <footer className="mt-6 pt-4 flex justify-center">
          <button
            className="text-text-secondary text-xs hover:text-text-primary transition-colors"
            onClick={() => openUrl("https://base.org/builders/minikit")}
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </div>
  );
}
