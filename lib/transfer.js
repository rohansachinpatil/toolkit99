const chunk = 2 * 1024 * 1024;

async function request(action, fields) {
  const response = await fetch("/api/transfer", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-toolkit": "file" },
    body: JSON.stringify({ action, ...fields }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw Error(data.error || "Transfer unavailable.");
  return data;
}

export async function transfer(input) {
  if (typeof input === "string") {
    const { id, count, name } = await request("claim", { code: input });
    const parts = await Promise.all(
      Array.from({ length: count }, async (_, index) => {
        const { data } = await request("read", { id, index });
        return Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
      }),
    );
    return new Response(new Blob(parts), {
      headers: { "x-name": encodeURIComponent(name) },
    });
  }
  const { id } = await request("start", { name: input.name, size: input.size });
  for (let offset = 0; offset < input.size; offset += chunk) {
    const bytes = new Uint8Array(
      await input.slice(offset, offset + chunk).arrayBuffer(),
    );
    let value = "";
    for (let i = 0; i < bytes.length; i += 8192)
      value += String.fromCharCode(...bytes.subarray(i, i + 8192));
    await request("write", { id, index: offset / chunk, data: btoa(value) });
  }
  const { code } = await request("finish", { id });
  return new Response(code);
}
