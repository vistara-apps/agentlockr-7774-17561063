
import { Output, TokenizedOutput, User } from '../types';

// Mock storage - in production, use a database or Redis
const storage = {
  users: new Map<string, User>(),
  outputs: new Map<string, Output>(),
  tokenizedOutputs: new Map<string, TokenizedOutput>(),
};

export function createUser(farcasterId: string): User {
  const user: User = {
    farcasterId,
    createdOutputs: [],
  };
  storage.users.set(farcasterId, user);
  return user;
}

export function getUser(farcasterId: string): User | undefined {
  return storage.users.get(farcasterId);
}

export function createOutput(output: Omit<Output, 'outputId' | 'createdAt'>): Output {
  const outputId = `output_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  const newOutput: Output = {
    ...output,
    outputId,
    createdAt: new Date(),
  };
  
  storage.outputs.set(outputId, newOutput);
  
  // Add to user's outputs
  const user = storage.users.get(output.userId);
  if (user) {
    user.createdOutputs.push(outputId);
  }
  
  return newOutput;
}

export function getOutput(outputId: string): Output | undefined {
  return storage.outputs.get(outputId);
}

export function getUserOutputs(userId: string): Output[] {
  const user = storage.users.get(userId);
  if (!user) return [];
  
  return user.createdOutputs
    .map(id => storage.outputs.get(id))
    .filter(Boolean) as Output[];
}

export function updateOutput(outputId: string, updates: Partial<Output>): Output | undefined {
  const output = storage.outputs.get(outputId);
  if (!output) return undefined;
  
  const updatedOutput = { ...output, ...updates };
  storage.outputs.set(outputId, updatedOutput);
  return updatedOutput;
}

export function createTokenizedOutput(tokenizedOutput: TokenizedOutput): TokenizedOutput {
  storage.tokenizedOutputs.set(tokenizedOutput.tokenId, tokenizedOutput);
  return tokenizedOutput;
}

export function getTokenizedOutput(tokenId: string): TokenizedOutput | undefined {
  return storage.tokenizedOutputs.get(tokenId);
}

export function getMarketplaceListings(): TokenizedOutput[] {
  return Array.from(storage.tokenizedOutputs.values())
    .filter(output => output.isForSale);
}
