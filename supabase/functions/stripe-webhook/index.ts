// Webhook Stripe: segna l'ordine pagato, (le giacenze si scalano col trigger del database) invia le email.
// Secrets: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET. Deploy con --no-verify-jwt.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import { sendMail } from "./mail.ts";

async function verify(body: string, header: string, secret: string) {
  const t = /t=(\d+)/.exec(header)?.[1], sig = /v1=([a-f0-9]+)/.exec(header)?.[1];
  if (!t || !sig || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(`${t}.${body}`));
  return [...new Uint8Array(mac)].map((x) => x.toString(16).padStart(2, "0")).join("") === sig;
}
Deno.serve(async (req) => {
  const body = await req.text();
  if (!(await verify(body, req.headers.get("stripe-signature") || "", Deno.env.get("STRIPE_WEBHOOK_SECRET")!))) return new Response("firma non valida", { status: 400 });
  const ev = JSON.parse(body);
  if (ev.type === "checkout.session.completed" && ev.data.object.payment_status === "paid") {
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const id = ev.data.object.metadata?.order_id;
    const { data: o } = await sb.from("orders").select("*").eq("id", id).maybeSingle();
    if (o && o.status !== "pagato") {
      await sb.from("orders").update({ status: "pagato" }).eq("id", id);
      const { data: st } = await sb.from("settings").select("*");
      await sendMail(Object.fromEntries((st || []).map((x: any) => [x.key, x.value])), o, false);
    }
  }
  return new Response("ok");
});
