import { useState } from "react";
import WalletConnect from "@/components/WalletConnect";
import ChatInput from "@/components/ChatInput";
import { parseCommand } from "@/modules/nlp-agent";
import { swapToken } from "@/modules/story-api";

export default function Home() {
  const [txStatus, setTxStatus] = useState("");
  async function handleChat(input) {
    const cmd = parseCommand(input);
    if (cmd.intent === "swap") {
      setTxStatus("Memproses swap...");
      const tx = await swapToken(cmd);
      setTxStatus("Tx sent: " + tx.hash);
    } else {
      setTxStatus("Perintah tidak dikenal.");
    }
  }
  return (
    <div>
      <h1>AI Agent On-chain Story Protocol</h1>
      <WalletConnect />
      <ChatInput onSend={handleChat} />
      <div>{txStatus}</div>
    </div>
  );
}
