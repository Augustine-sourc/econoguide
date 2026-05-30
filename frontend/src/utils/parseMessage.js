// Splits an AI message into plain text and optional chartData
export function parseMessage(content) {
  // match both ```json and plain ``` code blocks
  const codeBlockRegex = /```(?:json)?\s*([\s\S]*?)\s*```/;
  const match = content.match(codeBlockRegex);

  if (!match) return { text: content, chartData: null };

  try {
    const parsed = JSON.parse(match[1]);
    const chartData = parsed?.chartData ?? null;
    if (!chartData) return { text: content, chartData: null };
    const text = content.replace(codeBlockRegex, '').trim();
    return { text, chartData };
  } catch {
    return { text: content, chartData: null };
  }
}
