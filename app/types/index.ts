
export interface User {
  farcasterId: string;
  connectedWalletAddress?: string;
  createdOutputs: string[];
}

export interface Output {
  outputId: string;
  userId: string;
  prompt: string;
  agentType: string;
  generatedContentUrl?: string;
  metadataUrl?: string;
  isLocked: boolean;
  tokenId?: string;
  collectionContractAddress?: string;
  originalPrompt: string;
  resultVersion: number;
  createdAt: Date;
}

export interface TokenizedOutput {
  tokenId: string;
  collectionContractAddress: string;
  outputId: string;
  ownerAddress: string;
  price?: string;
  isForSale: boolean;
  remixRightsEnabled: boolean;
}

export type AgentType = "text" | "image" | "code" | "creative";

export interface AIGenerationRequest {
  prompt: string;
  agentType: AgentType;
}

export interface AIGenerationResponse {
  content: string;
  metadata: {
    model: string;
    timestamp: string;
    promptHash: string;
  };
}
