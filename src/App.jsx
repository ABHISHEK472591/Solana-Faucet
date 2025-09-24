import React from 'react'
import './App.css'
import { ConnectionProvider,  WalletProvider } from '@solana/wallet-adapter-react'
import { WalletConnectButton, WalletDisconnectButton, WalletModalProvider, WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import '@solana/wallet-adapter-react-ui/styles.css'
import { Airdrop } from './Airdrop'
import { Balance } from './Balance'
import { SignMessage } from './SignMsg'


function App() {

  return (
    <ConnectionProvider endpoint = {'https://solana-devnet.g.alchemy.com/v2/9peudfZRYGh9HkUYZu66d'}>
      <WalletProvider wallets={ [] } autoConnect>
        <WalletModalProvider><div>
            <div style={{ display: 'flex', gap: '10px' }}>
            <WalletMultiButton />
            <WalletDisconnectButton />
          </div>

          <br />
          <h1>SOLANA FAUCET</h1>
          <p>Open the Solana faucet to get SOL deposited to your
testnet or devnet wallet instantly.</p>
        </div>
      <br></br>
        <div>
          <Airdrop />
          <Balance />
          <SignMessage />
        </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
    
      
    
  )
}

export default App
