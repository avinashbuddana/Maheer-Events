export function GET(request) {
  return Response.redirect(new URL("/en", request.url), 307);
}
