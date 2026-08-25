import { CITIES } from "../data/cities.js";

function cityFromHost(host) {
  const match = host.match(/^([a-z-]+)\.ie\.careerguidanceadvice\.com$/i);
  return match ? match[1].toLowerCase() : null;
}

function renderCityPage(slug, city, host) {
  const others = Object.keys(CITIES).filter((s) => s !== slug);

  const items = city.services
    .map((service, i) => {
      const rank = i + 1;
      const tag = service.tag ? `<span class="tag">${service.tag}</span>` : "";
      return `
        <div class="listicle-item">
          <div class="rank${rank === 1 ? " first" : ""}">${rank}</div>
          <div>
            <h3><a href="${service.url}" rel="noopener" target="_blank">${service.name}</a>${tag}</h3>
            <p>${service.summary}</p>
          </div>
        </div>`;
    })
    .join("\n");

  const otherLinks = others
    .map((s) => `<a href="https://${s}.ie.careerguidanceadvice.com/">${CITIES[s].name}</a>`)
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Best Career Guidance Services in ${city.name} | Career Guidance Advice</title>
<meta name="description" content="A guide to the best career guidance and coaching services in ${city.name}, Ireland." />
<link rel="stylesheet" href="/style.css" />
</head>
<body>
<header class="site">
  <div class="wrap">
    <a class="brand" href="https://careerguidanceadvice.com/">Career<span>Guidance</span>Advice</a>
    <nav class="site">
      <a href="https://careerguidanceadvice.com/#why">Why Change</a>
      <a href="https://careerguidanceadvice.com/#cities">All Cities</a>
    </nav>
  </div>
</header>

<main>
  <section class="hero wrap">
    <h1>Best Career Guidance Services in ${city.name}</h1>
    <p class="lede">${city.blurb}</p>
  </section>

  <section class="section wrap">
    <div class="card">
      ${items}
    </div>
    <div class="disclosure">
      Disclosure: this guide is published by CareerFit, which is included
      as the featured pick above alongside independently operated local
      services. Details can change — check each provider's own site before
      booking.
    </div>
  </section>

  <section class="section wrap">
    <h2>Other cities</h2>
    <div class="city-nav">
      ${otherLinks}
    </div>
  </section>
</main>

<footer class="site">
  <div class="wrap">
    &copy; ${new Date().getFullYear()} Career Guidance Advice. Operated by CareerFit. Serving ${city.name} at ${host}.
  </div>
</footer>
</body>
</html>`;
}

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const host = url.hostname;

  let slug = cityFromHost(host);

  // Allow previewing city pages on the *.pages.dev domain during testing,
  // e.g. https://<preview>.pages.dev/city/dublin
  if (!slug) {
    const previewMatch = url.pathname.match(/^\/city\/([a-z-]+)\/?$/i);
    if (previewMatch) slug = previewMatch[1].toLowerCase();
  }

  if (slug && CITIES[slug]) {
    const html = renderCityPage(slug, CITIES[slug], host);
    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }

  return next();
}
