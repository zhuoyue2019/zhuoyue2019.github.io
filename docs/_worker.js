// Cloudflare Pages advanced-mode worker: password gate for the whole site.
// Credentials come from Pages environment variables BASIC_USER / BASIC_PASS.
// Fail closed: if they are not configured, nothing is served.
export default {
  async fetch(request, env) {
    if (!env.BASIC_USER || !env.BASIC_PASS) {
      return new Response("Site not configured", { status: 503 });
    }
    const expected = "Basic " + btoa(env.BASIC_USER + ":" + env.BASIC_PASS);
    const provided = request.headers.get("Authorization") || "";
    let ok = provided.length === expected.length;
    for (let i = 0; i < expected.length; i++) {
      if (provided.charCodeAt(i) !== expected.charCodeAt(i)) ok = false;
    }
    if (!ok) {
      return new Response("Authentication required", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="alex-kb", charset="UTF-8"' },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
