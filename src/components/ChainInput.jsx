import { useState } from "react";
export default function ChatInput({ onSend }) {
  const [input, setInput] = useState("");
  return (
    <form onSubmit={e => {e.preventDefault(); onSend(input); setInput("");}}>
      <input className="border rounded px-4 py-2 w-full" value={input} onChange={e => setInput(e.target.value)} placeholder="Ketik perintah, misal: Swap 10 USDC ke IP token" />
      <button className="bg-blue-500 text-white px-4 py-2 rounded ml-2">Kirim</button>
    </form>
  )
}
