
"use client";

import { TokenizedOutput } from "../types";

interface MarketplaceListingProps {
  listing: TokenizedOutput;
  variant?: "default" | "soldout";
  onPurchase?: (listing: TokenizedOutput) => void;
}

export function MarketplaceListing({ 
  listing, 
  variant = "default", 
  onPurchase 
}: MarketplaceListingProps) {
  const isSoldOut = variant === "soldout";

  return (
    <div className={`card ${isSoldOut ? 'opacity-60' : ''}`}>
      <div className="flex justify-between items-start mb-md">
        <div>
          <h3 className="text-heading text-textPrimary">Token #{listing.tokenId}</h3>
          <p className="text-caption text-textSecondary">
            Contract: {listing.collectionContractAddress.slice(0, 8)}...
          </p>
        </div>
        
        {listing.remixRightsEnabled && (
          <span className="text-caption bg-accent/20 text-accent px-2 py-1 rounded-sm border border-accent/30">
            🎨 Remix Rights
          </span>
        )}
      </div>

      <div className="bg-bg rounded-md p-md border border-white/10 mb-md">
        <p className="text-body text-textPrimary">
          AI-generated content preview...
        </p>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-heading text-textPrimary">
            {listing.price ? `${listing.price} USDC` : 'Price not set'}
          </p>
          <p className="text-caption text-textSecondary">
            Owner: {listing.ownerAddress.slice(0, 8)}...
          </p>
        </div>

        {listing.isForSale && !isSoldOut && onPurchase && (
          <button
            onClick={() => onPurchase(listing)}
            className="btn-accent"
          >
            💳 Buy Now
          </button>
        )}

        {isSoldOut && (
          <span className="text-caption bg-red-500/20 text-red-400 px-3 py-2 rounded-md">
            Sold Out
          </span>
        )}
      </div>
    </div>
  );
}
