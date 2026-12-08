// This site is closed. Every request is sent to ph-document.com.
export async function onRequest({ request }) {
  const path = new URL(request.url).pathname;
  const dest = path.startsWith('/en') ? 'https://ph-document.com/en/' : 'https://ph-document.com/';
  return Response.redirect(dest, 301);
}
