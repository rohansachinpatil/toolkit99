import { randomBytes, randomInt, createHash } from "node:crypto";

const chunk = 2 * 1024 * 1024;
async function redis(...command) {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!token || !url) throw Error("Missing storage");
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(12000),
  });
  const result = await response.json();
  if (!response.ok || result.error) throw Error("Storage unavailable");
  return result.result;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  const fail = (status, error) => res.status(status).json({ error });
  if (req.method !== "POST" || req.headers["x-toolkit"] !== "file")
    return fail(400, "Invalid request.");
  const { action, id, size, name, index, data, code } = req.body || {};
  const missing = () => fail(404, "Invalid or expired transfer.");
  try {
    const ip =
      req.headers["x-vercel-forwarded-for"] ||
      req.headers["x-forwarded-for"] ||
      "local";
    const bucket = createHash("sha256").update(ip).digest("hex");
    const group = ["start", "claim"].includes(action) ? action : "part";
    const rateKey =
      "tk:rate:" + bucket + ":" + group + ":" + Math.floor(Date.now() / 60000);
    const hits = await redis("INCR", rateKey);
    if (hits === 1) await redis("EXPIRE", rateKey, 120);
    if (hits > { start: 5, claim: 10, part: 70 }[group])
      return fail(429, "Too many attempts. Try again in a minute.");
    if (action === "start") {
      if (
        !Number.isInteger(size) ||
        size < 1 ||
        size > chunk * 5 ||
        typeof name !== "string" ||
        !name ||
        name.length > 255 ||
        /[\\/\x00-\x1f]/.test(name)
      )
        return fail(400, "Choose a valid file up to 10 MB.");
      const id = randomBytes(24).toString("hex");
      await redis(
        "SET",
        "tk:upload:" + id,
        JSON.stringify({ name, size, count: Math.ceil(size / chunk) }),
        "EX",
        300,
      );
      return res.json({ id });
    }
    if (action === "claim") {
      if (typeof code !== "string" || !/^\d{6}$/.test(code)) return missing();
      const record = await redis("GETDEL", "tk:code:" + code);
      if (!record) return missing();
      const meta = JSON.parse(record);
      const ticket = randomBytes(24).toString("hex");
      await redis("SET", "tk:ticket:" + ticket, meta.id, "EX", 90);
      return res.json({ ...meta, id: ticket });
    }
    if (typeof id !== "string" || !/^[a-f0-9]{48}$/.test(id)) return missing();
    const key = "tk:upload:" + id;
    const part = (i) => "tk:part:" + id + ":" + i;
    if (action === "finish") {
      const meta = JSON.parse(await redis("GETDEL", key));
      if (!meta) return missing();
      const keys = Array.from({ length: meta.count }, (_, i) => part(i));
      if ((await redis("EXISTS", ...keys)) !== meta.count) return missing();
      for (let i = 0; i < 8; i++) {
        const code = String(randomInt(100000, 1000000));
        if (
          await redis(
            "SET",
            "tk:code:" + code,
            JSON.stringify({ id, ...meta }),
            "NX",
            "EX",
            600,
          )
        )
          return res.json({ code });
      }
      return fail(503, "Please try again.");
    }
    if (!Number.isInteger(index) || index < 0 || index >= 5) return missing();
    if (action === "write") {
      const meta = JSON.parse(await redis("GET", key));
      if (
        !meta ||
        index >= meta.count ||
        typeof data !== "string" ||
        Buffer.from(data, "base64").length !==
          Math.min(chunk, meta.size - index * chunk) ||
        data.length > Math.ceil(chunk / 3) * 4
      )
        return missing();
      await redis("SET", part(index), data, "NX", "EX", 910);
      return res.json({ ok: true });
    }
    if (action === "read") {
      const source = await redis("GET", "tk:ticket:" + id);
      if (!source) return missing();
      const value = await redis("GETDEL", "tk:part:" + source + ":" + index);
      return value ? res.json({ data: value }) : missing();
    }
    return missing();
  } catch {
    return fail(503, "File transfer is unavailable. Please try again later.");
  }
}
