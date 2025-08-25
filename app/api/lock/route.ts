
import { NextRequest, NextResponse } from 'next/server';
import { getOutput, updateOutput, createTokenizedOutput } from '../../lib/storage';

export async function POST(request: NextRequest) {
  try {
    const { outputId, walletAddress } = await request.json();

    if (!outputId || !walletAddress) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const output = getOutput(outputId);
    if (!output) {
      return NextResponse.json(
        { error: 'Output not found' },
        { status: 404 }
      );
    }

    if (output.isLocked) {
      return NextResponse.json(
        { error: 'Output already locked' },
        { status: 400 }
      );
    }

    // Mock NFT minting - in production, interact with smart contracts
    const tokenId = `token_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const contractAddress = "0x1234567890123456789012345678901234567890"; // Mock contract

    // Update output as locked
    const updatedOutput = updateOutput(outputId, {
      isLocked: true,
      tokenId,
      collectionContractAddress: contractAddress,
    });

    // Create tokenized output record
    const tokenizedOutput = createTokenizedOutput({
      tokenId,
      collectionContractAddress: contractAddress,
      outputId,
      ownerAddress: walletAddress,
      isForSale: false,
      remixRightsEnabled: false,
    });

    return NextResponse.json({
      success: true,
      output: updatedOutput,
      tokenizedOutput,
      transactionHash: `0x${Math.random().toString(16).substring(2, 66)}`, // Mock hash
    });

  } catch (error) {
    console.error('Lock error:', error);
    return NextResponse.json(
      { error: 'Failed to lock output' },
      { status: 500 }
    );
  }
}
