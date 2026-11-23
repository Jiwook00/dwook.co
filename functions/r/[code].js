export async function onRequest({ request, env, params }) {
  const { code } = params;
  let location = "/";

  if (
    (request.method === "GET" || request.method === "HEAD") &&
    /^[a-f0-9]{16}$/.test(code)
  ) {
    try {
      const { LINKS_DB } = env;
      const link = await LINKS_DB.prepare(
        "SELECT target_path FROM shared_links WHERE code = ?",
      )
        .bind(code)
        .first();

      const targetPath = link?.target_path;
      if (
        targetPath?.startsWith("/") &&
        targetPath !== "/" &&
        !targetPath.startsWith("//") &&
        !/[\\\t\r\n]/.test(targetPath)
      ) {
        const source = new URL(request.url);
        const target = new URL(targetPath, source.origin);
        if (target.origin === source.origin) {
          location = target.href;
        }
      }

      if (link && request.method === "GET") {
        await LINKS_DB.prepare("INSERT INTO link_visits (code) VALUES (?)")
          .bind(code)
          .run();
      }
    } catch (error) {
      console.error("Failed to process shared link", error);
    }
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      "Cache-Control": "no-store",
    },
  });
}
