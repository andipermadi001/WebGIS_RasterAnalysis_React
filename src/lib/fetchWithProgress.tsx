export async function fetchWithProgress(
  url: string,
  onProgress: (percent: number) => void
): Promise<Blob> {
  const response = await fetch(url);

  if (!response.ok || !response.body) {
    throw new Error("Failed to fetch or stream not supported");
  }

  const contentLength = response.headers.get("Content-Length");

  // Kalau tidak ada Content-Length, fallback ke fetch biasa
  if (!contentLength) {
    console.warn("⚠️ Content-Length header missing, fallback to simple fetch");
    return await response.blob();
  }

  const total = parseInt(contentLength, 10);
  const reader = response.body.getReader();
  let received = 0;
  const chunks: BlobPart[] = [];

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      const buffer = value.buffer.slice(0);
      chunks.push(buffer);
      received += value.length;
      onProgress(Math.round((received / total) * 100));
    }
  }

  return new Blob(chunks);
}
