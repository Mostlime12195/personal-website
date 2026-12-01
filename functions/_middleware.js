// Send visitors on the old *.pages.dev address to mostli.me.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname.endsWith(".pages.dev")) {
    url.protocol = "https:";
    url.hostname = "mostli.me";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
