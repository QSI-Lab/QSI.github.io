// Public, write-only receiver for GitHub Pages. D1 reads require account access.
const ORIGIN = "https://qsi-lab.github.io";

function eventFields(row) {
  if (!row || !["papers", "generator"].includes(row.page) ||
      !Object.values(row).every(v => typeof v === "string") ||
      !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(row.session)) return;
  const { page, session, event, source, paper, kind, filter, value } = row;
  const common = { page, session, event };
  if (event === "page_view" && ["direct", "internal", "external"].includes(source)) {
    return { ...common, source };
  }
  if (page !== "papers") return;
  if (event === "paper_click" && paper && /^[a-zA-Z0-9_.-]{1,128}$/.test(paper) &&
      ["link", "pdf", "doi"].includes(kind)) return { ...common, paper, kind };
  if (event === "filter" && filter && /^[a-zA-Z]{1,32}$/.test(filter) &&
      value && /^[^\x00-\x1f\x7f]{1,128}$/.test(value)) return { ...common, filter, value };
}

export default {
  async fetch(request, env) {
    if (request.method !== "POST" || new URL(request.url).pathname !== "/_visits")
      return new Response(null, { status: 404 });
    if (request.headers.get("Origin") !== ORIGIN)
      return new Response(null, { status: 403 });
    const size = Number(request.headers.get("content-length"));
    if (!(size > 0 && size <= 2048)) return new Response(null, { status: 413 });
    const row = await request.json().catch(() => null);
    const fields = eventFields(row);
    if (!fields || Object.keys(fields).length !== Object.keys(row).length)
      return new Response(null, { status: 400 });

    const record = { time: new Date().toISOString(), ...fields };
    const country = request.cf?.country;
    if (country && /^[A-Z]{2}$/.test(country)) record.country = country;
    await env.DB.prepare("INSERT INTO visits (record) VALUES (?)").bind(JSON.stringify(record)).run();
    return new Response(null, {
      status: 204, headers: { "Access-Control-Allow-Origin": ORIGIN, "Cache-Control": "no-store" },
    });
  },
};
