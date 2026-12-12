import products from "./products.json" with { type: "json" };
const origin = "https://murphfamcali-hub.github.io";
const tag = "everydayt0f9a-20";
const marketplace = "www.amazon.com";
const lifetime = 23 * 3600;
async function post(url, data, headers = {}) {
  const response = await fetch(url, {
    method: "POST",
    redirect: "error",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw Error("Amazon API HTTP " + response.status);
  return response.json();
}
export function match(product, item) {
  if (
    !product ||
    !item ||
    !/^[A-Z0-9]{10}$/.test(product.asin) ||
    item.asin !== product.asin
  )
    return;
  try {
    const image = new URL(item.images.primary.large.url);
    const link = new URL(item.detailPageURL);
    if (
      image.origin !== "https://m.media-amazon.com" ||
      !image.pathname.startsWith("/images/I/") ||
      link.origin !== "https://www.amazon.com" ||
      link.pathname !== "/dp/" + product.asin ||
      link.searchParams.getAll("tag").join() !== tag ||
      image.username ||
      link.username
    )
      return;
    return { ...product, image: image.href, link: link.href };
  } catch {
    return;
  }
}
export async function refresh(env, list = products) {
  const approved = list.filter((p) => p.asin);
  if (!approved.length) return;
  if (!env.CLIENT_ID || !env.CLIENT_SECRET)
    throw Error("Missing Worker secrets");
  const { access_token } = await post("https://api.amazon.com/auth/o2/token", {
    grant_type: "client_credentials",
    client_id: env.CLIENT_ID,
    client_secret: env.CLIENT_SECRET,
    scope: "creatorsapi::default",
  });
  if (!access_token) throw Error("Token unavailable");
  const expires = Date.now() + lifetime * 1000;
  const rows = [];
  for (let i = 0; i < approved.length; i += 10) {
    if (i) await new Promise((resolve) => setTimeout(resolve, 1100));
    const batch = approved.slice(i, i + 10);
    const result = await post(
      "https://creatorsapi.amazon/catalog/v1/getItems",
      {
        itemIds: batch.map((p) => p.asin),
        itemIdType: "ASIN",
        marketplace,
        partnerTag: tag,
        resources: ["images.primary.large"],
      },
      { Authorization: "Bearer " + access_token, "x-marketplace": marketplace },
    );
    for (const item of result.itemResults?.items ?? []) {
      const row = match(
        batch.find((p) => p.asin === item.asin),
        item,
      );
      if (row) rows.push(row);
    }
  }
  await env.FEED.put("catalog", JSON.stringify({ rows, expires }), {
    expiration: Math.floor(expires / 1000),
  });
}
export default {
  async scheduled(event, env) {
    await refresh(env);
  },
  async fetch(request, env) {
    if (
      request.method !== "GET" ||
      new URL(request.url).pathname !== "/photos" ||
      request.headers.get("Origin") !== origin
    )
      return new Response(null, { status: 403 });
    const feed = await env.FEED.get("catalog", "json");
    const rows =
      feed?.expires > Date.now()
        ? feed.rows.filter((r) =>
            products.some(
              (p) =>
                p.id === r.id &&
                p.name === r.name &&
                p.asin === r.asin &&
                p.asin,
            ),
          )
        : [];
    return Response.json(
      { rows, expires: feed?.expires ?? 0 },
      {
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Cache-Control": "no-store",
        },
      },
    );
  },
};
