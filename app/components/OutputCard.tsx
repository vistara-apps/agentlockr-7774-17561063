"use client";

interface Output {
  id: string;
  prompt: string;
  content: string;
  agentType: string;
  timestamp: string;
  isLocked?: boolean;
  tokenId?: string;
  price?: string;
}

interface OutputCardProps {
  output: Output;
  variant?: "display" | "compact" | "locked";
  onLock?: () => void;
  onList?: () => void;
  onBuy?: () => void;
}

export function OutputCard({ 
  output, 
  variant = "display", 
  onLock, 
  onList, 
  onBuy 
}: OutputCardProps) {
  const isCompact = variant === "compact";
  const isLocked = variant === "locked" || output.isLocked;

  return (
    <div className={`card animate-slide-up ${isCompact ? "p-4" : ""}`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-md font-medium">
            {output.agentType}
          </span>
          {isLocked && (
            <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-md font-medium">
              🔒 Locked
            </span>
          )}
        </div>
        <span className="caption">{new Date(output.timestamp).toLocaleDateString()}</span>
      </div>

      {!isCompact && (
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Prompt:</h3>
          <p className="caption bg-surface/50 p-3 rounded-md">{output.prompt}</p>
        </div>
      )}

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Generated Output:</h3>
        <div className="bg-surface/50 p-3 rounded-md">
          <p className="body whitespace-pre-wrap">{output.content}</p>
        </div>
      </div>

      {output.price && (
        <div className="mb-4 p-3 bg-accent/10 rounded-md">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Price:</span>
            <span className="text-accent font-bold">{output.price} USDC</span>
          </div>
        </div>
      )}

      <div className="flex space-x-2">
        {!isLocked && onLock && (
          <button onClick={onLock} className="flex-1 btn-accent">
            Lock & Tokenize
          </button>
        )}
        
        {isLocked && onList && (
          <button onClick={onList} className="flex-1 btn-primary">
            List for Sale
          </button>
        )}
        
        {output.price && onBuy && (
          <button onClick={onBuy} className="flex-1 btn-accent">
            Buy Now
          </button>
        )}
      </div>
    </div>
  );
}
