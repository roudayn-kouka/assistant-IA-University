export function splitTextIntoChunks(text, minSize = 500, maxSize = 1000) {
  const chunks = [];
  let start = 0;
  while (start < text.length) {
    let end = start + maxSize;
    if (end >= text.length) {
      chunks.push(text.slice(start).trim());
      break;
    }
    let slice = text.slice(start, end);
    let lastDot = slice.lastIndexOf('. ');
    let lastNewLine = slice.lastIndexOf('\n');
    let cutPos = Math.max(lastDot + 1, lastNewLine + 1);
    if (cutPos === 0 || cutPos < minSize) cutPos = maxSize;
    chunks.push(text.slice(start, start + cutPos).trim());
    start += cutPos;
  }
  return chunks;
}