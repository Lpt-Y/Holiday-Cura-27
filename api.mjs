import { getStore } from "@netlify/blobs";

const MAG = new Set(["plekken", "tips", "fotos", "namen"]);
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { "Content-Type": "application/json" } });
const nieuwId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export default async (req) => {
  const url = new URL(req.url);
  const data = getStore({ name: "curacao-data", consistency: "strong" });
  const fotos = getStore("curacao-fotos");

  // Foto ophalen: /_blob/<id> wordt doorgestuurd naar /api?blob=<id>
  const blobId = url.searchParams.get("blob");
  if (blobId) {
    const r = await fotos.getWithMetadata(blobId, { type: "arrayBuffer" });
    if (!r) return new Response("Niet gevonden", { status: 404 });
    return new Response(r.data, { headers: { "Content-Type": r.metadata?.type || "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" } });
  }
  // Vanaf hier alleen met de juiste familiecode (foto's ophalen kan alleen met hun willekeurige id)
  // Familiecode: zet in Netlify bij Environment variables FAMILIECODE
  const code = Netlify.env.get("FAMILIECODE");
  const gegeven = req.headers.get("x-familiecode") || url.searchParams.get("code");
  if (!code || gegeven !== code) return json({ error: "Geen toegang" }, 401);
  // Foto uploaden (max 8 MB, alleen afbeeldingen)
  if (url.searchParams.get("upload") && req.method === "POST") {
    const type = req.headers.get("content-type") || "";
    if (!type.startsWith("image/")) return json({ error: "Alleen foto's" }, 400);
    const buf = await req.arrayBuffer();
    if (buf.byteLength > 8e6) return json({ error: "Foto te groot" }, 413);
    const id = nieuwId();
    await fotos.set(id, buf, { metadata: { type } });
    return json({ id, url: "/_blob/" + id });
  }

  const c = url.searchParams.get("c");
  if (!MAG.has(c)) return json({ error: "Onbekende lijst" }, 400);
  const id = url.searchParams.get("id");

  if (req.method === "GET") {
    const { blobs } = await data.list({ prefix: c + "/" });
    const rows = await Promise.all(blobs.map(async (b) => ({ id: b.key.slice(c.length + 1), data: await data.get(b.key, { type: "json" }) })));
    return json(rows.filter((r) => r.data).sort((a, b) => (b.data.at || 0) - (a.data.at || 0)));
  }
  if (req.method === "POST" || req.method === "PUT") {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object" || JSON.stringify(body).length > 5000) return json({ error: "Ongeldig" }, 400);
    const key = c + "/" + (req.method === "PUT" && id ? id.replace(/[^\w-]/g, "") : nieuwId());
    await data.setJSON(key, body);
    return json({ id: key.split("/")[1] });
  }
  if (req.method === "DELETE" && id) {
    await data.delete(c + "/" + id.replace(/[^\w-]/g, ""));
    return json({ ok: true });
  }
  return json({ error: "Niet toegestaan" }, 405);
};

export const config = { path: "/api" };
