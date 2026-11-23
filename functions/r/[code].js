export async function onRequest({ request, env, params }) {
  const { code } = params;
  if (request.method === "GET" && /^[a-f0-9]{16}$/.test(code)) {
    try {
      await env.LINKS_DB.prepare(
        `INSERT INTO link_visits (code)
         SELECT code FROM shared_links WHERE code = ?`,
      )
        .bind(code)
        .run();
    } catch (error) {
      console.error("Failed to record shared link visit", error);
    }
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: "/",
      "Cache-Control": "no-store",
    },
  });
}
