export function parseCommand(input) {
  if (input.toLowerCase().includes("swap")) {
    const match = input.match(/swap\s+(\d+)\s+(\w+).*?(\w+)/i);
    if (match) {
      return { intent: "swap", amount: match[1], from: match[2], to: match[3] };
    }
  }
  return { intent: "unknown" };
}
