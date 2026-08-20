import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("server-renders the Viva Party Co. lead-generation homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Viva Party Co\. \| Frozen Drink Machine Rentals DFW<\/title>/i);
  assert.match(html, /Make Your Next Party/);
  assert.match(html, /tel:8174542860/);
  assert.match(html, /sms:8174542860/);
  assert.match(html, /id="availability"/);
  assert.match(html, /Check Availability/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  assert.doesNotMatch(html, /five star|customer testimonial/i);
});

test("server-renders the focused Google Ads route with local SEO metadata", async () => {
  const response = await render("/margarita-machine-rental");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Margarita Machine Rental DFW &amp; Fort Worth/);
  assert.match(html, /Margarita &amp; Frozen Drink Machine Rentals in DFW/);
  assert.match(html, /canonical/);
  assert.match(html, /Equipment rental only/);
});
