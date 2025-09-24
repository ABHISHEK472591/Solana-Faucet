import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { LAMPORTS_PER_SOL } from '@solana/web3.js';

export function Balance () {
     const wallet = useWallet()
     const {connection}  = useConnection()

     async function getBalance() {
       if (wallet.connected) {
        const balanace = await connection.getBalance(wallet.publicKey);
        document.getElementById('balance').innerHTML = balanace / LAMPORTS_PER_SOL;
     }
    }
   
getBalance();

return (
    <div>
        <h2> SOL Balance</h2> <b><p id = "balance">0</p></b>
    </div>
);
}