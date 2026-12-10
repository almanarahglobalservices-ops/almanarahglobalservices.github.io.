// Dynamic sitemap: the site's own pages + every approved store and product,
// so Google can find and index each store and product page. Falls back to the static sitemap.xml on any error.
const SB = "https://rcioefzhysholnfogljy.supabase.co";
const KEY = "sb_publishable_ziTls2YuI4JKUqno8BQyQg_-We_mL49"; // public key (safe), data protected by Row Level Security
const H = { apikey: KEY, Authorization: `Bearer ${KEY}` };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function onRequestGet(ctx) {
  const res = await ctx.next();
  try {
    if (res.status !== 200) return res;
    const base = await res.text();
    const origin = new URL(ctx.request.url).origin;
    const [st, pr] = await Promise.all([
      fetch(`${SB}/rest/v1/stores?status=eq.approved&select=slug&limit=5000`, { headers: H }).then(r => r.ok ? r.json() : []).catch(() => []),
      fetch(`${SB}/rest/v1/products?status=eq.approved&select=id&order=created_at.desc&limit=20000`, { headers: H }).then(r => r.ok ? r.json() : []).catch(() => [])
    ]);
    const urls = [];
    (st || []).forEach(s => { if (s && s.slug) urls.push(`  <url><loc>${esc(origin + "/" + s.slug)}</loc><priority>0.8</priority></url>`); });
    (pr || []).forEach(p => { if (p && p.id) urls.push(`  <url><loc>${esc(origin + "/product?id=" + p.id)}</loc><priority>0.6</priority></url>`); });
    const xml = base.replace("</urlset>", (urls.length ? urls.join("\n") + "\n" : "") + "</urlset>");
    return new Response(xml, { status: 200, headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
  } catch (e) {
    return res;
  }
}
