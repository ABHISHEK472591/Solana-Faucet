import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL, Connection } from "@solana/web3.js"; // Import LAMPORTS_PER_SOL

export function Airdrop() {
    const wallet = useWallet()
    const {connection}  = useConnection()

    async function requestairdrop() {
         const amount = parseFloat(document.getElementById("amount").value);
        await connection.requestAirdrop(wallet.publicKey, amount * LAMPORTS_PER_SOL);
        alert("Airdropped " + amount + " SOL to " + wallet.publicKey.toBase58());     }
  return (
    <div>
        <input type = "text" id = "amount" placeholder='Enter Amount' />
        <button onClick = {requestairdrop}>Request Airdrop</button>
    </div>
  )
}