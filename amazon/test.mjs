import test from "node:test";
import assert from "node:assert/strict";
import worker, { match, refresh } from "./worker.mjs";
import products from "./products.json" with { type: "json" };
const p = { ...products[0], asin: "B000000001" };
const item = {
  asin: p.asin,
  detailPageURL: "https://www.amazon.com/dp/B000000001?tag=everydayt0f9a-20",
  images: {
    primary: {
      large: { url: "https://m.media-amazon.com/images/I/example.jpg" },
    },
  },
};
test("40 distinct entries and strict matches", () => {
  assert.equal(new Set(products.map((p) => p.id)).size, 40);
  assert.equal(match(p, item).link, item.detailPageURL);
  for (const patch of [
    { asin: "B000000002" },
    { images: null },
    { detailPageURL: item.detailPageURL + "x" },
    {
      detailPageURL: item.detailPageURL.replace(
        "www.amazon.com",
        "example.org",
      ),
    },
    { detailPageURL: item.detailPageURL.replace("001", "002") },
  ])
    assert.equal(match(p, { ...item, ...patch }), undefined);
});
test("scheduled refresh handles reordered responses and never stores credentials", async (t) => {
  let stored;
  const env = {
    CLIENT_ID: "test",
    CLIENT_SECRET: "fake-secret",
    FEED: {
      put: (key, data) => (stored = data),
      get: () => ({ ...JSON.parse(stored), expires: 0 }),
    },
  };
  t.mock.method(globalThis, "fetch", async (url, opts) => {
    if (url.includes("/auth/"))
      return Response.json({ access_token: "fake-token" });
    assert.equal(opts.headers.Authorization, "Bearer fake-token");
    return Response.json({ itemResults: { items: [item] } });
  });
  await refresh(env, [{ id: 1, asin: "B000000002" }, p]);
  assert.equal(JSON.parse(stored).rows[0].id, p.id);
  assert.ok(!stored.includes("fake-"));
  const request = new Request("https://example.org/photos", {
    headers: { Origin: "https://murphfamcali-hub.github.io" },
  });
  assert.deepEqual((await (await worker.fetch(request, env)).json()).rows, []);
  assert.equal((await worker.fetch(new Request(request.url), env)).status, 403);
});
