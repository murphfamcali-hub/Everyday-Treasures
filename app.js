const $ = (s) => document.querySelector(s);
const cats = CATEGORIES.map(([name]) => name);
const icons = ["blocks", "gift", "wrench", "headphones", "house", "paw-print"];
const guides = [
  [
    "Toys for Christmas morning",
    "For a short activity, try modeling dough. For builds that can stay out over winter break, consider bricks. Check age labels and small parts, especially with younger siblings around.",
  ],
  [
    "Family gift trends to explore",
    "Instant prints and screen-free game nights make shared gifts. Budget for film with a camera. Choose UNO for short rounds or Ticket to Ride if you have a table and a longer evening.",
  ],
  [
    "Useful garage gifts",
    "A scanner helps investigate warning lights. A socket set is for hands-on repairs. Before gifting either, check the vehicle year, diagnostic protocol and fastener sizes.",
  ],
  [
    "Tech that works together",
    "For a streaming stick, check for a free HDMI port, nearby power and support for the household’s streaming apps. For a mouse, check Bluetooth or room for a USB receiver.",
  ],
  [
    "Kitchen essentials for hosting",
    "Measure clearance under cabinets before choosing a cooker. For holiday leftovers, compare nesting containers for compact storage with stackable ones for a crowded fridge.",
  ],
  [
    "Stocking stuffers for pets",
    "For supervised indoor enrichment, try a fillable toy. For outdoor fetch, choose a ball too large to swallow. Match rubber firmness to chewing strength and replace damaged toys.",
  ],
];
const featured = [12, 44, 10, 37, 7, 30, 11, 32, 23, 27];
// Photo IDs map to the item shown, a buying tip and an optional photo caption.
const models = {
  3: [
    "MAGNA-TILES magnetic building tiles",
    "Compare the shapes in each box. Long builds use many squares. Follow the age label and discard tiles with cracks or exposed magnets.",
    "A boat built from magnetic tiles",
  ],
  9: [
    "LEGO Technic Bugatti Chiron",
    "Check the set number and whether the box contains the whole car. Search results can include separate lighting kits and display cases.",
    "The assembled blue model on display",
  ],
  13: [
    "JBL Clip 5 Bluetooth speaker",
    "The clip is part of the speaker. Check that it fits your bag strap and compare the charging cable with the one you carry.",
    "A clip-on speaker for music on the go",
  ],
  14: [
    "YETI Rambler stainless steel tumbler",
    "Check the base against your cup holder and look for the lid style you want. A splash-resistant lid can still leak in a backpack.",
    "A steel tumbler without a handle",
  ],
  16: [
    "Adult mandala coloring books",
    "Look for single-sided pages if you use markers. Check paper thickness and whether colored pencils are included. Designs vary by book.",
    "An open book with a detailed circular design",
  ],
  17: [
    "Trefl 1000-piece jigsaw puzzles",
    "Check the finished dimensions against your table or puzzle mat. Choose distinct landmarks for beginners or repeating patterns for an extra challenge.",
    "Several boxed designs from the Trefl range",
  ],
  20: [
    "NOCO Boost Plus GB40 jump starter",
    "Confirm battery chemistry, voltage and engine size against the manufacturer’s compatibility chart. Check which clamps and charging accessories are included.",
    "A portable 12-volt battery booster",
  ],
  24: [
    "Digital torque wrench",
    "Match the drive size to your sockets and the rated range to the work. Check the units on the display and whether the seller provides a calibration certificate.",
    "A ratcheting wrench with a digital readout",
  ],
  28: [
    "Anker 511 Nano 3 USB-C charger",
    "Look for the 30W model. Other 511 versions have different outputs. Verify your device’s charging requirements and whether a cable comes in the box.",
    "Anker 511 on the right, Apple adapter on the left for scale",
  ],
  29: [
    "Anker PowerCore 5000 power bank",
    "Check the charging ports, included cable and model number. Compare capacity with the device you carry and check Anker’s current recall list before purchase.",
    "The red cylindrical 5,000 mAh model",
  ],
  38: [
    "Lodge 12-inch cast iron skillet",
    "Measure both your burner and your storage space. The rim diameter differs from the flat cooking area, and the handle adds to the overall length.",
    "The 12-inch skillet with a helper handle",
  ],
  39: [
    "Brita water filter pitcher",
    "Measure the height of your fridge shelf and check the compatible filter type. Compare replacement filter costs as well as pitcher capacity.",
    "A white-lidded Brita pitcher",
  ],
  40: [
    "Rubbermaid Easy Find Lids glass containers",
    "Count containers separately from lids when comparing sets. Check the instructions for lids and glass bases separately before reheating.",
    "Glass containers with red stacking lids",
  ],
  48: [
    "Soft gray cat tunnel",
    "Compare the opening to your cat’s shoulder width. Check the floor space when extended and inspect the fabric for exposed wire before play.",
    "A cat peeking out of a fabric play tunnel",
  ],
  51: [
    "Automatic dry food pet feeder",
    "Match the kibble size to the dispenser. Look for battery backup and removable bowls, and test portions at home before relying on a schedule.",
    "A cat using a hopper-style feeder",
  ],
  34: [
    "USB-C charging cables",
    "Connector close-up only. Check both ends, cable length and wattage. The connector shape alone does not establish speed.",
  ],
  35: [
    "Apple AirTag Bluetooth tracker",
    "Setup shown with an iPhone, sold separately. Check Find My compatibility and whether you need a key ring holder.",
  ],
  12: [
    "Fujifilm Instax Mini 8",
    "Uses Instax Mini film. Check for batteries and film in the bundle.",
  ],
  44: [
    "KONG Classic red dog toy",
    "Choose size by weight and chewing strength. The red Classic differs from the black Extreme.",
  ],
  10: [
    "Ticket to Ride board game",
    "Look for the original North America map. Some expansions require a base game.",
  ],
  37: [
    "Instant Pot multicooker",
    "Compare capacity and lid clearance. Control panels vary by generation.",
  ],
  7: [
    "Play-Doh orange modeling compound",
    "Check the tub weight and color. Tools may be sold separately.",
  ],
  30: [
    "Logitech MX Master wireless mouse",
    "The original MX Master has a right-handed shape. Check receiver compatibility before buying used.",
  ],
  11: [
    "UNO card game",
    "Check the card language and house rules. Specialty editions can change the deck.",
  ],
  32: [
    "Fire TV Stick (3rd generation)",
    "Check remote inclusion and HDMI access. For 4K playback, choose a 4K model instead.",
  ],
  23: [
    "MaxScan OE509 OBD2 scanner",
    "Check your car’s protocol. A basic engine code reader may lack ABS or airbag coverage.",
  ],
  27: [
    "Blue microfiber cloth",
    "Check the weave and edge seams before using on paint. Keep wheel and body cloths separate.",
  ],
};
items.forEach((p, i) => {
  p.id = i;
  if (models[i]) {
    const [name, tip, description] = models[i];
    Object.assign(p, { name, tip, description: description ?? p.description });
  }
});
let saved = [];
try {
  saved = JSON.parse(localStorage.getItem("favorites") || "[]").filter(
    (i) => items[i],
  );
} catch {}
let onlySaved = false,
  selection = [];
const dialog = $("dialog"),
  filter = $("#filter"),
  query = $("#query"),
  search = $("#search"),
  sort = $("#sort");
cats.forEach((c, i) => {
  filter.add(new Option(c, c));
  $("#cats").insertAdjacentHTML(
    "beforeend",
    `<button data-cat="${i}"><img src="images/${icons[i]}.svg" alt="">${c}</button>`,
  );
  $("#tips").insertAdjacentHTML(
    "beforeend",
    `<details><summary>${guides[i][0]}</summary><p>${guides[i][1]}</p><button data-cat="${i}">Explore ${c} →</button></details>`,
  );
});
function photo(p) {
  return models[p.id]
    ? `<img class="photo product-${p.id}" loading="lazy" src="images/${p.id}.webp" alt="${p.name}">`
    : "";
}
function heart(p) {
  return `<button class="heart" data-save="${p.id}" aria-label="Save ${p.name}" aria-pressed="${saved.includes(p.id)}">${saved.includes(p.id) ? "♥" : "♡"}</button>`;
}
function card(p, rank) {
  return `<article>${heart(p)}${amazonImage(p)}<a href="#find-${p.id}">${photo(p)}${rank ? `<b>#${rank}</b>` : ""}<div class="body"><small>${p.category}</small><h3>${p.name}</h3><p>${p.description}</p></div></a><label><input type="checkbox" data-pick="${p.id}" ${selection.includes(p.id) ? "checked" : ""}> Compare</label><a class="more" href="#find-${p.id}">Details →</a></article>`;
}
function render() {
  $("#saved span").textContent = saved.length;
  $("#heading").textContent = onlySaved ? "Saved finds" : "All finds";
  $("#featured").innerHTML = featured
    .map((i, j) => card(items[i], j + 1))
    .join("");
  const found = [
    ...featured,
    ...items
      .map((p) => p.id)
      .filter((i) => !featured.includes(i))
      .sort((a, b) => Number(!!models[b]) - Number(!!models[a])),
  ]
    .map((i) => items[i])
    .filter(
      (p) =>
        (!onlySaved || saved.includes(p.id)) &&
        (!$("#photos").checked || models[p.id] || amazonPhotos.has(p.id)) &&
        (!filter.value || filter.value === p.category) &&
        query.value
          .trim()
          .toLowerCase()
          .split(/\s+/)
          .every((w) =>
            [p.name, p.description, p.category]
              .join(" ")
              .toLowerCase()
              .includes(w),
          ),
    );
  if (sort.selectedIndex)
    found.sort(
      (a, b) =>
        a.name.localeCompare(b.name) * (sort.selectedIndex === 1 ? 1 : -1),
    );
  $("#count").textContent = found.length
    ? found.length +
      " finds · Photos shown where verified. Select up to three to compare."
    : "No matches. Reset filters or save a find using the heart.";
  $("#catalog").innerHTML = found.map((p) => card(p)).join("");
  sync();
}
function sync() {
  $("#compare").textContent = "Compare (" + selection.length + ")";
  document.querySelectorAll("[data-pick]").forEach((x) => {
    x.checked = selection.includes(+x.dataset.pick);
    x.disabled = !x.checked && selection.length >= 3;
  });
}
function browse(category = "", favorites = false, term = "") {
  filter.value = category;
  onlySaved = favorites;
  query.value = search.value = term;
  sort.selectedIndex = 0;
  $("#photos").checked = false;
  render();
  location.hash = "shop";
  $("#shop").scrollIntoView();
}
$("form").onsubmit = (e) => {
  e.preventDefault();
  browse("", false, search.value);
};
query.oninput = () => {
  search.value = query.value;
  render();
};
filter.onchange = sort.onchange = $("#photos").onchange = render;
$("#saved").onclick = () => browse("", true);
document.addEventListener("click", (e) => {
  const el = e.target.closest("button,input,a");
  if (!el) return;
  const d = el.dataset;
  if ("cat" in d) browse(cats[d.cat]);
  if ("all" in d) browse();
  if ("pick" in d) {
    selection = el.checked
      ? [...selection, +d.pick]
      : selection.filter((i) => i !== +d.pick);
    sync();
  }
  if ("save" in d) {
    const i = +d.save;
    saved = saved.includes(i) ? saved.filter((n) => n !== i) : [...saved, i];
    try {
      localStorage.setItem("favorites", JSON.stringify(saved));
    } catch {}
    const parent = el.closest("section");
    render();
    parent?.querySelector(`[data-save="${i}"]`)?.focus({ preventScroll: true });
  }
});
document.querySelectorAll(".arrow").forEach(
  (b, i) =>
    (b.onclick = () =>
      $("#featured").scrollBy({
        left: (i ? 1 : -1) * ($("#featured article").offsetWidth + 18),
        behavior: "smooth",
      })),
);
function show(title, body) {
  $("#content").innerHTML = `<h2 id="title">${title}</h2>${body}`;
  dialog.dataset.hash = location.hash;
  dialog.showModal();
  dialog.scrollTop = 0;
}
function detail(p) {
  if (amazonPhotos.has(p.id))
    return `${amazonImage(p)}<p>${p.description}</p><strong>Before you buy</strong><p>${p.tip}</p>`;

  return `${photo(p)}<p>${p.description}</p><strong>Before you buy</strong><p>${p.tip}</p><a class="cta" href="${link(p)}" target="_blank" rel="sponsored noopener">Search Amazon ↗</a><p>Paid link · Results may include other versions.</p>`;
}
function route() {
  const m = location.hash.match(/^#find-(\d+)$/),
    p = m && items[+m[1]];
  if (dialog.open) dialog.close();
  if (p) {
    show(
      p.name,
      detail(p) +
        `<details><summary>${guides[cats.indexOf(p.category)][0]}</summary><p>${guides[cats.indexOf(p.category)][1]}</p></details>`,
    );
  }
}
$("#compare").onclick = () =>
  show(
    "Compare finds",
    selection.length < 2
      ? "Select two or three finds using the Compare boxes."
      : `<div class="comparison">${selection.map((i) => `<div><h3>${items[i].name}</h3>${detail(items[i])}</div>`).join("")}</div>`,
  );
$("#close").onclick = () => dialog.close();
dialog.onclose = () => {
  if (
    !dialog.open &&
    dialog.dataset.hash === location.hash &&
    location.hash.startsWith("#find-")
  )
    history.replaceState(null, "", location.pathname + location.search);
};
window.onhashchange = route;
render();
route();

loadPhotos().catch(() => {
  /* Keep editorial cards and search links offline. */
});
