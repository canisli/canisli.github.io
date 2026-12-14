import { courses, directories } from "./paths.json";

// Static assets are served first. Handle directory URLs and large course pages.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.canis.li") {
      url.hostname = "canis.li";
      return Response.redirect(url, 301);
    }
    if (!["HEAD", "GET"].includes(request.method)) return new Response(null, { status: 405 });
    if (directories.includes(url.pathname)) {
      url.pathname += "/";
      return Response.redirect(url, 301);
    }
    if (url.pathname.endsWith("/")) url.pathname += "index.html";
    const key = url.pathname.slice(1);
    if (courses.includes(key)) {
      const object = request.method === "HEAD" ? await env.COURSES.head(key) : await env.COURSES.get(key);
      if (!object) return new Response("Not found", { status: 404 });
      return new Response(object.body, { headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Length": String(object.size),
        "ETag": object.httpEtag
      }});
    }
    return env.ASSETS.fetch(new Request(url, request));
  }
};
