// Enable only after deploying the Worker and reviewing the ASIN list.
const photoEndpoint = "";
const amazonPhotos = new Map();
const escapeUrl = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
function amazonImage(p) {
  const row = amazonPhotos.get(p.id);
  if (!row) return "";
  return `<a class="amazon" href="${escapeUrl(row.link)}" target="_blank" rel="sponsored noopener"><img class="photo" loading="lazy" src="${escapeUrl(row.image)}" alt="${p.name}"><span>View on Amazon ↗ · Paid link</span></a>`;
}
async function loadPhotos() {
  if (!photoEndpoint) return;
  const get = async (url) => {
    const response = await fetch(url, {
      credentials: "omit",
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw Error("Feed unavailable");
    return response.json();
  };
  const [approved, { rows, expires }] = await Promise.all([
    get("amazon/products.json"),
    get(photoEndpoint),
  ]);
  const ttl = expires - Date.now();
  if (!Number.isFinite(expires) || ttl <= 0 || ttl > 86400000) return;
  for (const row of rows) {
    try {
      const { id, asin, name } = row;
      if (
        !approved.some(
          (p) => p.id === id && p.asin === asin && p.name === name,
        ) ||
        items[id]?.name !== name ||
        models[id] ||
        !/^[A-Z0-9]{10}$/.test(asin)
      )
        continue;
      const url = new URL(row.link),
        image = new URL(row.image);
      if (
        url.origin !== "https://www.amazon.com" ||
        url.pathname !== "/dp/" + asin ||
        url.searchParams.getAll("tag").join() !== TAG ||
        image.origin !== "https://m.media-amazon.com" ||
        !image.pathname.startsWith("/images/I/") ||
        url.username ||
        image.username
      )
        continue;
      amazonPhotos.set(id, { link: url.href, image: image.href });
    } catch {
      continue;
    }
  }
  if (!amazonPhotos.size) return;
  const expire = () => {
    if (Date.now() < expires) return;
    amazonPhotos.clear();
    if (dialog.open) dialog.close();
    document.querySelector("#content").replaceChildren();
    render();
    document.removeEventListener("visibilitychange", expire);
  };
  setTimeout(expire, ttl + 100);
  document.addEventListener("visibilitychange", expire);
  render();
  if (dialog.open && location.hash.startsWith("#find-")) route();
}
