
export default {
  async fetch(request, env) {
    if (request.method !== "POST")
      return new Response("SEVER STORE BOT");

    if (!env.WEBHOOK_SECRET ||
        request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.WEBHOOK_SECRET)
      return new Response("Forbidden", { status: 403 });

    const update = await request.json();
    const msg = update.message;

    if (msg?.chat.type === "private" &&
        /^\/start(?:@\w+)?(?:\s|$)/.test(msg.text || "")) {
      const result = await fetch(
        `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: msg.chat.id,
            text: "Добро пожаловать в SEVER STORE! ✨",
            reply_markup: {
              inline_keyboard: [[{
                text: "🛍 Открыть магазин",
                web_app: {
                  url: "https://sever-store.pages.dev/"
                }
              }]]
            }
          })
        }
      );
      if (!result.ok)
        return new Response("Telegram error", { status: 502 });
    }

    return new Response("OK");
  }
};
