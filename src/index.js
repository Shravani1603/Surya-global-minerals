export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact" && request.method === "POST") {
      const { name, email, phone, message } = await request.json();
      if (!name || !email) {
        return Response.json({ error: "Name and email required" }, { status: 400 });
      }
      await env.DB.prepare(
        "INSERT INTO leads (name, email, phone, message) VALUES (?, ?, ?, ?)"
      ).bind(name, email, phone || "", message || "").run();
      return Response.json({ success: true });
    }

    return env.ASSETS.fetch(request);
  }
};
