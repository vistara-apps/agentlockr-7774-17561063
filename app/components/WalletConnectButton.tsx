
"use client";

import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";

export function WalletConnectButton() {
  return (
    <Wallet className="z-10">
      <ConnectWallet className="btn-primary">
        <span className="text-body">Connect Wallet</span>
      </ConnectWallet>
      
      <WalletDropdown>
        <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
          <Avatar />
          <Name className="text-textPrimary" />
          <Address className="text-textSecondary" />
          <EthBalance className="text-textSecondary" />
        </Identity>
        
        <WalletDropdownDisconnect className="text-red-400 hover:text-red-300" />
      </WalletDropdown>
    </Wallet>
  );
}
