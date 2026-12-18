// Only the collector URL is public. Never put write credentials in this file.
(function () {
  "use strict";
  const endpoint = "https://qsi-lab-visits.qsi-lab.workers.dev/_visits";
  const local = ["localhost", "127.0.0.1"].includes(location.hostname) && location.port === "8765";
  const url = local ? "/_visits" : endpoint;
  if (!url || !/^https?:$/.test(location.protocol) || navigator.globalPrivacyControl ||
      navigator.doNotTrack === "1" || !window.crypto?.randomUUID) return;

  const page = location.pathname.endsWith("/gen_paper_json.html") ? "generator" : "papers";
  let session = crypto.randomUUID();
  function sessionId() {
    const key = "qsi-visit";
    try {
      const last = JSON.parse(sessionStorage.getItem(key) || "null");
      const now = Date.now();
      if (last && now - last.time < 1800000) session = last.id;
      else if (last) session = crypto.randomUUID();
      sessionStorage.setItem(key, JSON.stringify({ id: session, time: now }));
    } catch {
      // Blocked session storage only limits correlation across page loads.
    }
    return session;
  }

  function record(event, data = {}) {
    const body = JSON.stringify({ page, event, session: sessionId(), ...data });
    fetch(url, {
      method: "POST", body, keepalive: true, credentials: "omit",
      referrerPolicy: "no-referrer", redirect: "error",
    }).catch(() => {}); // A collector outage must not interrupt navigation.
  }

  function view() {
    if (document.visibilityState !== "visible") return;
    document.removeEventListener("visibilitychange", view);
    const source = !document.referrer ? "direct" :
      new URL(document.referrer).origin === location.origin ? "internal" : "external";
    record("page_view", { source });
  }
  document.addEventListener("visibilitychange", view);
  view();

  if (page === "papers") {
    document.addEventListener("click", event => {
      const link = event.target.closest("a[data-paper-id]");
      if (link) record("paper_click", { paper: link.dataset.paperId, kind: link.dataset.kind });
      const button = event.target.closest("#filterRows [data-filter]");
      if (button && button.getAttribute("aria-pressed") !== "true" && button.dataset.value !== "ALL") {
        record("filter", { filter: button.dataset.filter, value: button.dataset.value });
      }
    }, true);
  }
})();
