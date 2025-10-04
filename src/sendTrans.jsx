import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { LAMPORTS_PER_SOL, SystemProgram, Transaction, PublicKey, Keypair } from '@solana/web3.js'

export function SendTrans() {
    const { connection } = useConnection();
    const  wallet  = useWallet();
     

    async function sendTransaction() {
        const to = document.getElementById("to").value;
        const amount = document.getElementById("amount").value;

        if (!wallet.publicKey) {
            alert("Please connect your wallet!");
        }
        const transcation = new Transaction();
        transcation.add(
            SystemProgram.transfer({
                fromPubkey: wallet.publicKey,
                toPubkey: new PublicKey(to),
                lamports: amount * LAMPORTS_PER_SOL,
            })             
         );
         await wallet.sendTransaction(transcation, connection);
         alert("Transaction sent!");
    }
    return (
        <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            maxWidth: 300, 
            margin: '20px auto',
            gap: 8 
        }}>
            <input type = "text" placeholder= "to" id= "to" /> 
            <input type = "number" placeholder= "amount" id= "amount" /> 
            <button onClick={sendTransaction}>Send Transaction</button>
        </div>
    )
}
    