import { CITIES } from "../data/cities.js";

function cityFromHost(host) {
  const match = host.match(/^([a-z-]+)\.ie\.careerguidanceadvice\.com$/i);
  return match ? match[1].toLowerCase() : null;
}

const FAQS = [
  {
    q: "How much does career coaching cost?",
    a: "It varies a lot — from a single CV-review session to a multi-month program. Ask any coach for a clear breakdown of what's included before you commit, and whether pricing is per session or for a full package.",
  },
  {
    q: "Is online coaching as effective as in-person?",
    a: "For most career guidance work — clarifying direction, CVs, interview prep — online works just as well, and it's what makes it possible to work with a coach outside your own city. In-person can help for hands-on interview role-play or if you simply prefer it.",
  },
  {
    q: "How long does the process usually take?",
    a: "Getting genuine clarity on direction typically takes a small number of sessions over several weeks, not one conversation. Actually landing a new role on top of that depends on your industry, seniority and how much of a pivot you're making.",
  },
  {
    q: "Do I need to know what I want before I book a session?",
    a: "No — working out what you actually want is usually the first thing a good coach helps with. If you already know the destination, look for someone focused on execution (CV, interviews, negotiation) instead.",
  },
];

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
            <p class="best-for">${service.bestFor}</p>
            <p>${service.summary}</p>
          </div>
        </div>`;
    })
    .join("\n");

  const faqItems = FAQS.map(
    (f) => `
      <div class="faq-item">
        <h3>${f.q}</h3>
        <p>${f.a}</p>
      </div>`
  ).join("\n");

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
    <div class="card context-card">
      <p>${city.context}</p>
    </div>
  </section>

  <section class="section wrap">
    <h2>The shortlist</h2>
    <div class="card">
      ${items}
    </div>
  </section>

  <section class="section wrap">
    <h2>How to choose between them</h2>
    <div class="grid-2">
      <div class="card">
        <h3>Match the format to the problem</h3>
        <p>
          Still deciding on a direction? Look for someone who leads with
          discovery and assessment, not just CV editing. Already know where
          you're headed? Prioritise someone strong on interview prep,
          negotiation and getting applications actually seen.
        </p>
      </div>
      <div class="card">
        <h3>Ask about structure up front</h3>
        <p>
          A good first call should tell you how many sessions a typical
          engagement takes, what happens between sessions, and what "done"
          looks like. Vague answers here are a bigger red flag than price.
        </p>
      </div>
    </div>
  </section>

  <section class="section wrap">
    <h2>Frequently asked questions</h2>
    <div class="card">
      ${faqItems}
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
    &copy; ${new Date().getFullYear()} Career Guidance Advice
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
