
"use client";

import { useState } from "react";
import { Output } from "../types";

interface TokenMintButtonProps {
  output: Output;
  variant?: "primary" | "disabled";
  onMint: (output: Output) => Promise<void>;
}

export function TokenMintButton({ output, variant = "primary", onMint }: TokenMintButtonProps) {
  const [isMinting, setIsMinting] = useState(false);

  const handleMint = async () => {
    setIsMinting(true);
    try {
      await onMint(output);
    } catch (error) {
      console.error("Minting failed:", error);
    } finally {
      setIsMinting(false);
    }
  };

  return (
    <button
      onClick={handleMint}
      disabled={isMinting || variant === "disabled"}
      className={`
        w-full py-3 px-4 rounded-md font-semibold transition-all duration-200
        ${variant === "disabled" 
          ? 'bg-gray-500 text-gray-300 cursor-not-allowed' 
          : 'btn-primary hover:shadow-lg transform hover:scale-105'
        }
        ${isMinting ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      {isMinting ? (
        <span className="flex items-center justify-center gap-2">
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          Minting...
        </span>
      ) : (
        "🪙 Mint as NFT"
      )}
    </button>
  );
}
