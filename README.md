# Everyday Treasures

Static GitHub Pages storefront. Serve the repository root with `python3 -m http.server 3000` and open http://localhost:3000/. No build step, API keys or paid hosting required.

## Editorial maintenance

- Keep the 52 entries in catalog.js in order. Their positions identify saved items, photos and shareable detail URLs such as `#find-12`. Append new entries and update the homepage count when expanding.
- The models map in app.js refines catalog entries to match the photographed items. The ten featured IDs are editorial Christmas picks. The remaining 25 unphotographed ideas still need original or licensed product photography. Verify the model, record the license in credits.html, add images/ID.webp and remove the corresponding row from amazon/products.json.
- Amazon links are paid searches with the existing tracking ID. Verify exact listings and Special Links in Amazon Associates before switching to direct links. Check Associates site registration and review privacy and contact information before release.
- The seasonal hero is decorative. Photo attribution and licenses are in credits.html. Lucide icons are licensed under images/LICENSE.

## Review

Test narrow phones, tablets and desktops. Check category changes after searching, saved items after reload, the photo filter (27 results), up to three comparison choices, detail links and keyboard dismissal. Check all six guides and confirm the disclosure and tag on outbound links. Merge only after review.

## Optional Amazon photo integration

Disabled by default. No account, Worker or credentials are required to run the existing store. See [Amazon’s prerequisites](https://affiliate-program.amazon.com/creatorsapi/docs/en-us/introduction) and [US authentication instructions](https://affiliate-program.amazon.com/creatorsapi/docs/en-us/get-started/using-curl). This adapter targets North American v3.1 credentials.

After eligibility and site approval

1. Review the exact US listing, variant and image for each entry in amazon/products.json. Enter only the matching ten-character ASIN. Leave ambiguous products blank. Keep IDs and names synchronized with catalog.js. Never automatically publish the first search result.
2. For the proposed Cloudflare Worker, create a KV namespace and set its ID in amazon/wrangler.toml. From amazon/ run `npx wrangler deploy`, then use `npx wrangler secret put CLIENT_ID` and `npx wrangler secret put CLIENT_SECRET` at the private prompts. Never paste secrets into the repository, client code or chat.
3. The scheduled job requests up to ten ASINs per batch every six hours. It stores only a temporary feed of URLs and identifiers for up to 23 hours. Amazon serves image bytes directly. Test /photos with the Origin header https://murphfamcali-hub.github.io after a successful run. Check the returned matches against the listings before setting photoEndpoint in amazon/photos.js to the HTTPS Worker URL ending in /photos. Redeploy the Worker after mapping changes.
4. Verify the affiliate tag, exact variant, image, disclosure, applicable terms and privacy notice before merging. Test with `node --test amazon/test.mjs` on Node 22.12+ and run a live check once eligible. Removing the endpoint restores the static experience.

## Photography and promotion

See the [photo checklist](PHOTO-CHECKLIST.md) for the remaining assets and the [Facebook launch kit](facebook/README.md) for the profile, cover, captions and posting plan. The family game comparison is a standalone HTML page with its own link preview. The homepage and guide use absolute Open Graph URLs for the current project Pages domain. Update these URLs and sitemap.xml together if the domain changes.

Run `node --test amazon/test.mjs` after changing photos. The catalog test checks that the remaining Amazon mapping rows correspond to items without local photos.
